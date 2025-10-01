# Stripe Integration Setup

This document explains how to set up Stripe payment processing for the apartment rental platform.

## Required Environment Variables

Add the following environment variables to your `.env.local` file:

```bash
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# For production, use live keys:
# STRIPE_SECRET_KEY=sk_live_...
# STRIPE_PUBLISHABLE_KEY=pk_live_...
# STRIPE_WEBHOOK_SECRET=whsec_...
```

## Getting Your Stripe Keys

### 1. Create a Stripe Account
- Go to [stripe.com](https://stripe.com)
- Sign up for a free account
- Complete the account setup

### 2. Get Your API Keys
1. Log into your Stripe Dashboard
2. Go to **Developers** > **API Keys**
3. Copy your **Publishable key** and **Secret key**
4. Add them to your `.env.local` file

### 3. Set Up Webhooks
1. In your Stripe Dashboard, go to **Developers** > **Webhooks**
2. Click **Add endpoint**
3. Set the endpoint URL to: `https://yourdomain.com/api/stripe/webhook`
4. Select these events:
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `payment_intent.canceled`
5. Copy the **Signing secret** and add it to your `.env.local` file

## Features Included

### 1. Comprehensive Pricing System
- **Base Price**: Per-night rate
- **Cleaning Fee**: One-time cleaning charge
- **Security Deposit**: Refundable deposit
- **Service Fee**: Platform service charge
- **VAT/Tax**: Configurable tax rate
- **Extra Guest Fee**: Additional charge per extra guest
- **Pet Fee**: Pet-friendly property fee
- **Late Checkout Fee**: Extended checkout charge
- **Early Check-in Fee**: Early arrival charge

### 2. Automatic Calculations
- Real-time price calculation
- VAT/tax computation
- Subtotal and total pricing
- Price breakdown display

### 3. Stripe Payment Integration
- Secure card processing
- Payment intent creation
- Webhook handling
- Payment success/failure handling
- Multiple currency support

### 4. Mobile-Optimized Forms
- Touch-friendly inputs
- Responsive design
- Mobile payment flow
- Real-time validation

## Testing

### Test Cards
Use these test card numbers for testing:

- **Successful payment**: `4242 4242 4242 4242`
- **Declined payment**: `4000 0000 0000 0002`
- **Requires authentication**: `4000 0025 0000 3155`

### Test Scenarios
1. **Successful Payment**: Use test card `4242 4242 4242 4242`
2. **Failed Payment**: Use test card `4000 0000 0000 0002`
3. **3D Secure**: Use test card `4000 0025 0000 3155`

## Production Deployment

### 1. Switch to Live Keys
- Replace test keys with live keys in production
- Update webhook endpoints to production URLs
- Test with real payment methods

### 2. Security Considerations
- Never expose secret keys in client-side code
- Use environment variables for all sensitive data
- Enable webhook signature verification
- Implement proper error handling

### 3. Monitoring
- Set up Stripe Dashboard monitoring
- Configure webhook failure notifications
- Monitor payment success rates
- Track failed payments

## Support

For Stripe-related issues:
- Check Stripe Dashboard for payment status
- Review webhook logs
- Contact Stripe support for API issues
- Check our documentation for integration help

## Pricing Structure

The platform supports flexible pricing models:

### Standard Pricing
- Base price per night
- Cleaning fee (one-time)
- Service fee (platform fee)
- VAT/tax (configurable)

### Additional Fees
- Extra guest charges
- Pet fees
- Early check-in/late checkout
- Security deposits

### Currency Support
- USD ($)
- EUR (€)
- GBP (£)
- CAD (C$)

This comprehensive pricing system ensures accurate billing and transparent pricing for both property owners and guests.
