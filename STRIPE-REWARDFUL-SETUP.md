# Stripe + Rewardful Integration Setup Guide

This guide shows you how to properly implement Stripe payments with Rewardful affiliate tracking using customer metadata.

## ✅ What's Already Implemented

### 1. Rewardful Tracking Script
```html
<!-- Already in index.html and affiliate.html -->
<script>(function(w,r){w._rwq=r;w[r]=w[r]||function(){(w[r].q=w[r].q||[]).push(arguments)}})(window,'rewardful');</script>
<script async src='https://r.wdfl.co/rw.js' data-rewardful='8c3aa3'></script>
```

### 2. Waitlist Conversion Tracking
```javascript
// Already tracking waitlist signups with affiliate attribution
rewardful('convert', {
    email: email,
    amount: 0,
    currency: 'USD'
});
```

### 3. Complete Client-Side Integration
- ✅ Referral ID detection
- ✅ Customer metadata with `referral` key
- ✅ Session metadata for backend processing
- ✅ Email persistence for checkout

## 🔧 Setup Steps for Stripe Payments

### Step 1: Add Stripe to Your Pages
Add Stripe.js to pages where you want payment buttons:

```html
<script src="https://js.stripe.com/v3/"></script>
<script src="js/stripe-integration.js"></script>
```

### Step 2: Update Your Stripe Keys
In `js/stripe-integration.js`, update:
```javascript
const stripe = Stripe('pk_live_your_publishable_key_here'); // Use pk_test_ for testing
```

### Step 3: Create Payment Buttons
Add buttons to your website:
```html
<!-- Example: Platform subscription button -->
<button onclick="subscribeToPlatform()" class="btn btn-primary">
    Subscribe to Platform - $99/month
</button>

<!-- Example: Professional services -->
<button onclick="buyProfessionalServices()" class="btn btn-primary">
    Professional Services - $1,500
</button>
```

### Step 4: Deploy Backend Webhook (Required)
Deploy the `webhook-handler-example.js` to handle Stripe webhooks:

1. **Deploy to Vercel/Netlify/Heroku**
2. **Set environment variables:**
   ```
   STRIPE_SECRET_KEY=sk_live_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   REWARDFUL_API_TOKEN=your_token
   ```
3. **Configure Stripe webhook endpoint:**
   - URL: `https://yourdomain.com/stripe/webhook`
   - Events: `checkout.session.completed`, `customer.created`, `invoice.payment_succeeded`

## 📊 How It Works

### For New Customers:
1. **Visitor clicks affiliate link** → Rewardful sets cookie
2. **User signs up for waitlist** → Email saved, conversion tracked
3. **User decides to subscribe** → Checkout pre-filled with email
4. **Payment completed** → Customer created with `referral` metadata
5. **Rewardful detects metadata** → Commission attributed to affiliate

### Critical Flow:
```javascript
// 1. Detect referral
window.Rewardful.referral // → "abc-123-def"

// 2. Add to Stripe customer metadata
checkoutParams.metadata = {
    rewardful_referral: window.Rewardful.referral
};

// 3. Backend webhook transfers to customer
await stripe.customers.update(session.customer, {
    metadata: {
        referral: referralId // ← This key is what Rewardful checks
    }
});
```

## 🧪 Testing the Integration

### Test Affiliate Flow:
1. **Create test affiliate link:** `yoursite.com?rwrd=test123`
2. **Visit link and sign up for waitlist**
3. **Check browser console** for referral ID logs
4. **Test checkout process** (use Stripe test mode)
5. **Verify customer metadata** in Stripe dashboard

### Debug Checklist:
- [ ] Rewardful script loads without errors
- [ ] `window.Rewardful.referral` contains UUID after clicking affiliate link
- [ ] Waitlist signup logs show referral ID
- [ ] Stripe checkout includes metadata
- [ ] Customer record has `referral` metadata key
- [ ] Rewardful dashboard shows conversions

## 🎯 Expected Results

### In Stripe Dashboard:
```json
// Customer metadata
{
  "referral": "abc-123-def-456",
  "source": "affiliate"
}
```

### In Rewardful Dashboard:
- Affiliate gets credit for conversions
- Commission tracking shows proper attribution
- Payouts calculated based on referrals

## 🚨 Common Issues & Solutions

### Issue: "No referral detected"
**Solution:** Ensure visitor comes through affiliate link with `?rwrd=` parameter

### Issue: "Customer metadata missing"
**Solution:** Check webhook handler is receiving events and updating customers

### Issue: "Conversions not showing in Rewardful"
**Solution:** Verify the `referral` metadata key is exactly right (not `rewardful_referral`)

### Issue: "Webhook failing"
**Solution:** Check webhook secret and endpoint URL in Stripe dashboard

## 🔗 Key Files

- `js/stripe-integration.js` - Client-side payment handling
- `webhook-handler-example.js` - Server-side webhook processing
- `js/app.js` - Waitlist integration with referral tracking

## 🎉 Next Steps

1. **Test with Stripe test mode**
2. **Deploy webhook handler**
3. **Configure Stripe webhooks**
4. **Test end-to-end affiliate flow**
5. **Switch to live mode when ready**

The integration properly implements Rewardful's recommended approach using customer metadata for accurate affiliate attribution! 🎯