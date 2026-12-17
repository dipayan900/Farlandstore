import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { jsonError, sameOrigin } from "@/lib/http-security";
const schema = z.object({ items: z.array(z.object({ productId: z.string().min(1), quantity: z.number().int().min(1).max(20) })).min(1).max(20), giftRecipientUuid: z.string().uuid().optional() });
export const runtime = "nodejs";
export async function GET() {
 const user=await getCurrentUser();if(!user)return jsonError("Sign in required.",401);
 const orders=await prisma.order.findMany({where:{userId:user.id},include:{items:true,payment:{select:{status:true,utr:true}},deliveryJobs:{select:{status:true,attempts:true,deliveredAt:true}}},orderBy:{createdAt:"desc"},take:50});
 return NextResponse.json({orders},{headers:{"Cache-Control":"no-store"}});
}
export async function POST(request: NextRequest) {
 if (!sameOrigin(request)) return jsonError("Invalid request origin.",403);
 const user = await getCurrentUser();
 if (!user || user.disabledAt) return jsonError("Sign in to continue.",401);
 if (!user.emailVerifiedAt || !await prisma.minecraftAccount.findUnique({where:{userId:user.id}})) return jsonError("Verify your email and link a verified Minecraft account before checkout.",403);
 const parsed=schema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success) return jsonError("Invalid cart.",400);
 const ids=[...new Set(parsed.data.items.map(x=>x.productId))];
 const products=await prisma.product.findMany({where:{id:{in:ids},active:true}});
 if(products.length!==ids.length) return jsonError("One or more products are unavailable.",400);
 let giftRecipientName:string|undefined;
 if(parsed.data.giftRecipientUuid){const recipient=await prisma.minecraftAccount.findUnique({where:{uuid:parsed.data.giftRecipientUuid}});if(!recipient)return jsonError("Gift recipient must link and verify their Minecraft account first.",400);giftRecipientName=recipient.username;}
 const rows=parsed.data.items.map(item=>({product:products.find(p=>p.id===item.productId)!,quantity:item.quantity}));
 const subtotal=rows.reduce((sum,row)=>sum+row.product.pricePaise*row.quantity,0);
 if(!Number.isSafeInteger(subtotal)||subtotal<=0) return jsonError("Invalid order total.",400);
 const order=await prisma.order.create({data:{orderNumber:"FAR-"+crypto.randomUUID().slice(0,8).toUpperCase(),userId:user.id,subtotalPaise:subtotal,totalPaise:subtotal,giftRecipientUuid:parsed.data.giftRecipientUuid,giftRecipientName,items:{create:rows.map(row=>({productId:row.product.id,productNameSnapshot:row.product.name,unitPricePaise:row.product.pricePaise,quantity:row.quantity}))},payment:{create:{provider:"UPI_MANUAL",status:"INITIATED"}}},select:{id:true,orderNumber:true,status:true,totalPaise:true,currency:true}});
 return NextResponse.json({order}, {status:201,headers:{"Cache-Control":"no-store"}});
}