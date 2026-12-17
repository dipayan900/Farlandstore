import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";
export const dynamic="force-dynamic";
export async function GET(){const events=await prisma.serverEvent.findMany({where:{published:true,startsAt:{gte:new Date(Date.now()-86400000*7)}},orderBy:{startsAt:"asc"},take:50,select:{id:true,title:true,description:true,startsAt:true,endsAt:true}});return NextResponse.json({events},{headers:{"Cache-Control":"public, s-maxage=60, stale-while-revalidate=120"}})}
