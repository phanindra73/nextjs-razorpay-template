import crypto from 'crypto';
import {NextRequest,NextResponse} from 'next/server';
export async function POST(req:NextRequest){
 const {razorpay_order_id,razorpay_payment_id,razorpay_signature}=await req.json();
 const sig=crypto.createHmac('sha256',process.env.RAZORPAY_KEY_SECRET!).update(razorpay_order_id+'|'+razorpay_payment_id).digest('hex');
 return NextResponse.json({success:sig===razorpay_signature});
}