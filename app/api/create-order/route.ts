import {NextRequest,NextResponse} from 'next/server';
import razorpay from '../../../../lib/razorpay';
export async function POST(req:NextRequest){
 const {amount,productName}=await req.json();
 const order=await razorpay.orders.create({amount:Number(amount)*100,currency:'INR',receipt:'rcpt',notes:{productName}});
 return NextResponse.json(order);
}