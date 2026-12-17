import { PrismaClient, ProductCategory } from "@prisma/client";
import { products } from "../lib/catalog";
const prisma = new PrismaClient();
const categoryMap: Record<string,ProductCategory> = { "Ranks":"RANK", "Crate Keys":"CRATE_KEY", "Bundles":"BUNDLE", "Claim Blocks":"CLAIM_BLOCK" };
async function main() {
 for (const item of products) {
  await prisma.product.upsert({ where:{slug:item.id}, update:{name:item.name,category:categoryMap[item.category],description:item.description,pricePaise:item.price*100,active:true,featured:Boolean(item.badge),metadata:{perks:item.perks,cadence:item.cadence??null,badge:item.badge??null}}, create:{slug:item.id,name:item.name,category:categoryMap[item.category],description:item.description,pricePaise:item.price*100,active:true,featured:Boolean(item.badge),metadata:{perks:item.perks,cadence:item.cadence??null,badge:item.badge??null}} });
 }
 console.log("Seeded "+products.length+" Farland products.");
}
main().finally(()=>prisma.$disconnect());
