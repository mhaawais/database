"use client";
import { useEffect, useState } from "react";

export default function Toast({ message, type = "success", show, onClose }:{
  message: string; type?: "success"|"error"; show: boolean; onClose: () => void;
}) {
  const [open, setOpen] = useState(show);
  useEffect(()=>setOpen(show),[show]);
  useEffect(()=>{
    if(!open) return;
    const t = setTimeout(()=>{ setOpen(false); onClose(); }, 2200);
    return ()=>clearTimeout(t);
  },[open,onClose]);

  if(!open) return null;
  return (
    <div className="fixed bottom-4 left-0 right-0 flex justify-center z-50">
      <div className={`rounded-xl px-4 py-2.5 text-sm shadow-lg border
        ${type==="success" ? "bg-white border-green-200 text-green-700" : "bg-white border-red-200 text-red-700"}`}>
        {message}
      </div>
    </div>
  );
}
