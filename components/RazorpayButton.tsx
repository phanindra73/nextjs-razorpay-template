"use client";
import { loadRazorpay } from "../lib/loadRazorpay";
export default function RazorpayButton({amount,productName}:{amount:number;productName:string}){
const handlePayment=async()=>{
 await loadRazorpay();
 const r=await fetch('/api/create-order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({amount,productName})});
 const order=await r.json();
 const rz=new (window as any).Razorpay({
 key:process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
 amount:order.amount,currency:order.currency,order_id:order.id,
 name:'The Sun Technologies',description:productName,
 handler:async(resp:any)=>{
 const vr=await fetch('/api/verify-payment',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(resp)});
 const result=await vr.json();
 window.location.href=result.success?'/payment-success':'/payment-failed';
 }});
 rz.open();
};
return <button onClick={handlePayment}>Pay ₹{amount}</button>;
}