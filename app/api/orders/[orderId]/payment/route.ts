import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { jsonError, sameOrigin } from "@/lib/http-security";
const schema=z.object({utr:z.string().trim().min(8).max(32).regex(/^[A-Za-z0-9-]+$/)});
export const runtime="nodejs";
export async function POST(request:NextRequest,{params}:{params:Promise<{orderId:string}>}) {
 if(!sameOrigin(request)) return jsonError("Invalid request origin.",403);
 const user=await getCurrentUser(); if(!user) return jsonError("Sign in to continue.",401);
 const {orderId}=await params; const parsed=schema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success) return jsonError("Enter a valid UPI transaction reference.",400);
 const order=await prisma.order.findFirst({where:{id:orderId,userId:user.id},select:{id:true,status:true,payment:{select:{status:true}}}});
 if(!order) return jsonError("Order not found.",404);
 if(order.status!=="PENDING_PAYMENT"||order.payment?.status!=="INITIATED") return jsonError("This order is not awaiting payment submission.",409);
 try {
  await prisma.$transaction([
   prisma.payment.update({where:{orderId},data:{utr:parsed.data.utr,status:"SUBMITTED",submittedAt:new Date()}}),
   prisma.order.update({where:{id:orderId},data:{status:"PAYMENT_REVIEW"}}),
   prisma.notification.create({data:{userId:user.id,title:"Payment submitted",body:"Your payment reference was submitted. The order is awaiting manual verification."}})
  ]);
 } catch { return jsonError("This transaction reference may already be used or the order has changed.",409); }
 return NextResponse.json({ok:true,status:"PAYMENT_REVIEW"},{headers:{"Cache-Control":"no-store"}});
}
