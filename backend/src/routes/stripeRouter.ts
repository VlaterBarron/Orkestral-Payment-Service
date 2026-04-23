import 'dotenv/config';
import express from 'express';
import Stripe from 'stripe';

const stripeRouter = express.Router();
const STRIPE_API_KEY = process.env.STRIPE_API_KEY || "";
const stripe = new Stripe(STRIPE_API_KEY);

const YOUR_DOMAIN = "http://localhost:5173";

stripeRouter.post('/create-checkout-session', async (req, res) => {
  const prices = await stripe.prices.list({
    lookup_keys: [req.body.lookup_key],
    expand: ['data.product'],
  });

  if(!prices || !prices.data || prices.data.length === 0) {
    return res.status(400).json({ error: 'Price not found' });
  }

  const session = await stripe.checkout.sessions.create({
    billing_address_collection: 'auto',
    line_items: [
      {
        price: prices.data[0]!.id,
        // For usage-based billing, don't pass quantity
        quantity: 1,

      },
    ],
    mode: 'subscription',
    success_url: `${YOUR_DOMAIN}/?success=true&session_id={CHECKOUT_SESSION_ID}`,
    subscription_data: {
      trial_period_days: 7,
    },
  });

  res.redirect(303, session.url!);
});

stripeRouter.post('/create-portal-session', async (req, res) => {
  // For demonstration purposes, we're using the Checkout session to retrieve the customer_account ID.
  // Typically this is stored alongside the authenticated user in your database.
  const { session_id } = req.body;
  const checkoutSession = await stripe.checkout.sessions.retrieve(session_id);

  // This is the url to which the customer will be redirected when they're done
  // managing their billing with the portal.
  const returnUrl = YOUR_DOMAIN;

  const portalSession = await stripe.billingPortal.sessions.create({
    customer_account: checkoutSession.customer_account!,
    return_url: returnUrl,
  });

  res.redirect(303, portalSession.url);
});

export default stripeRouter;