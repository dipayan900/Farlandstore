"use client";
import {useEffect,useState} from "react";
type Status={online:boolean|null;players:number|null;maxPlayers:number|null;version:string|null;source:string};
export default function ServerStatus(){const [data,setData]=useState<Status|null>(null);
useEffect(()=>{let live=true;const load=async()=>{try{const r=await fetch("/api/server-status",{cache:"no-store"});const d=await r.json();if(live)setData(d);}catch{if(live)setData({online:null,players:null,maxPlayers:null,version:null,source:"unavailable"});}};load();const id=window.setInterval(load,30000);return()=>{live=false;window.clearInterval(id)}},[]);
return <div className="glass flex items-center gap-3 rounded-full px-4 py-2 text-xs"><span className={"h-2 w-2 rounded-full "+(data?.online===true?"bg-emerald-300":data?.online===false?"bg-rose-400":"bg-slate-500")}/><span className="font-semibold">{data?.online===true?"Server online":data?.online===false?"Server offline":"Status unavailable"}</span><span className="text-slate-500">{data?.players!==null&&data?.players!==undefined?data.players+" online": "play.farland.in"}</span></div>}
