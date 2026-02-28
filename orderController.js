
import Order from "../models/Order.js";
import Stripe from "stripe";

export const createOrder = async(req,res)=>{
  const {items,total}=req.body;
  const order = await Order.create({user:req.user.id,items,total});
  res.json(order);
};

export const stripePayment = async(req,res)=>{
  const stripe = new Stripe(process.env.STRIPE_SECRET);
  const payment = await stripe.paymentIntents.create({
    amount:req.body.amount,
    currency:"inr"
  });
  res.json(payment);
};
