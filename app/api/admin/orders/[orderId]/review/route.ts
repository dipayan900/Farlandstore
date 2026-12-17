import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { jsonError, sameOrigin } from "@/lib/http-security";
const schema=z.object({decision:z.enum(["approve","reject"]),note:z.string().trim().max(500).optional()});
export const runtime="nodejs";
export async function POST(request:NextRequest,{params}:{params:Promise<{orderId:string}>}) {
 if(!sameOrigin(request)) return jsonError("Invalid request origin.",403);
 const actor=await getCurrentUser();
 if(!actor||!["ADMIN","OWNER"].includes(actor.role)) return jsonError("Forbidden.",403);
 const parsed=schema.safeParse(await request.json().catch(()=>null)); if(!parsed.success) return jsonError("Invalid review decision.",400);
 const {orderId}=await params;
 try {
  const result=await prisma.$transaction(async tx=>{
   const order=await tx.order.findUnique({where:{id:orderId},include:{payment:true}});
   if(!order||order.status!=="PAYMENT_REVIEW"||order.payment?.status!=="SUBMITTED"||!order.payment.utr) throw new Error("ORDER_NOT_REVIEWABLE");
   if(parsed.data.decision==="approve") {
    await tx.payment.update({where:{orderId},data:{status:"VERIFIED",verifiedByUserId:actor.id,verifiedAt:new Date(),reviewerNote:parsed.data.note}});
    await tx.order.update({where:{id:orderId},data:{status:"PAID"}});
    await tx.deliveryJob.create({data:{orderId,idempotencyKey:"farland-order-"+orderId}});
    await tx.notification.create({data:{userId:order.userId,title:"Payment approved",body:"Your Farland order payment has been approved. Delivery is being queued."}});
   } else {
    await tx.payment.update({where:{orderId},data:{status:"REJECTED",verifiedByUserId:actor.id,reviewerNote:parsed.data.note||"Payment could not be verified."}});
    await tx.order.update({where:{id:orderId},data:{status:"REJECTED"}});
    await tx.notification.create({data:{userId:order.userId,title:"Payment not approved",body:"Your payment could not be verified. Please contact Farland support with your order reference."}});
   }
   await tx.auditLog.create({data:{actorUserId:actor.id,action:"ORDER_PAYMENT_"+parsed.data.decision.toUpperCase(),targetType:"Order",targetId:orderId,metadata:{note:parsed.data.note||null}}});
   return {status:parsed.data.decision==="approve"?"PAID":"REJECTED"};
  });
  return NextResponse.json(result,{headers:{"Cache-Control":"no-store"}});
 } catch(error) {
  if(error instanceof Error&&error.message==="ORDER_NOT_REVIEWABLE") return jsonError("Order is no longer awaiting review.",409);
  return jsonError("Could not process this review.",500);
 }
}
