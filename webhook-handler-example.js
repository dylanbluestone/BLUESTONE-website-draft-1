/* ================================
   STRIPE WEBHOOK HANDLER FOR REWARDFUL
   ================================ */

// This is a backend webhook handler example (Node.js/Express)
// Deploy this to handle Stripe webhooks and transfer referral metadata

const express = require('express');
const stripe = require('stripe')('sk_test_your_stripe_secret_key_here');
const app = express();

// Stripe webhook endpoint
app.post('/stripe/webhook', express.raw({type: 'application/json'}), async (req, res) => {
    const sig = req.headers['stripe-signature'];
    const endpointSecret = 'whsec_your_webhook_secret_here';

    let event;

    try {
        event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
    } catch (err) {
        console.log(`Webhook signature verification failed.`, err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
        case 'checkout.session.completed':
            await handleCheckoutCompleted(event.data.object);
            break;
        case 'customer.created':
            await handleCustomerCreated(event.data.object);
            break;
        case 'invoice.payment_succeeded':
            await handlePaymentSucceeded(event.data.object);
            break;
        default:
            console.log(`Unhandled event type ${event.type}`);
    }

    res.json({received: true});
});

// Handle successful checkout completion
async function handleCheckoutCompleted(session) {
    console.log('Checkout completed:', session.id);

    try {
        // Get the referral ID from session metadata
        const referralId = session.metadata?.rewardful_referral;

        if (referralId && session.customer) {
            // Update the customer with referral metadata
            await stripe.customers.update(session.customer, {
                metadata: {
                    referral: referralId // This is the key field Rewardful looks for
                }
            });

            console.log(`Added referral ${referralId} to customer ${session.customer}`);
        }

        // Trigger Rewardful conversion tracking
        if (referralId) {
            await triggerRewardfulConversion({
                customer_id: session.customer,
                email: session.customer_details?.email,
                amount: session.amount_total,
                currency: session.currency,
                referral_id: referralId,
                session_id: session.id
            });
        }

    } catch (error) {
        console.error('Error handling checkout completion:', error);
    }
}

// Handle customer creation
async function handleCustomerCreated(customer) {
    console.log('Customer created:', customer.id);

    // The referral metadata should already be set from the checkout session
    if (customer.metadata?.referral) {
        console.log(`Customer ${customer.id} has referral: ${customer.metadata.referral}`);
    }
}

// Handle successful payment (recurring subscriptions)
async function handlePaymentSucceeded(invoice) {
    console.log('Payment succeeded:', invoice.id);

    try {
        // For subscription renewals, check if customer has referral metadata
        if (invoice.customer && invoice.subscription) {
            const customer = await stripe.customers.retrieve(invoice.customer);

            if (customer.metadata?.referral) {
                // Track recurring commission for affiliate
                await triggerRewardfulConversion({
                    customer_id: customer.id,
                    email: customer.email,
                    amount: invoice.amount_paid,
                    currency: invoice.currency,
                    referral_id: customer.metadata.referral,
                    invoice_id: invoice.id,
                    type: 'recurring'
                });
            }
        }
    } catch (error) {
        console.error('Error handling payment success:', error);
    }
}

// Trigger Rewardful conversion via API
async function triggerRewardfulConversion(data) {
    try {
        // Option 1: Use Rewardful API to manually trigger conversion
        const rewardfulResponse = await fetch('https://api.getrewardful.com/v1/conversions', {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer your_rewardful_api_token_here',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                referral_id: data.referral_id,
                email: data.email,
                amount_cents: data.amount, // Stripe amounts are in cents
                currency: data.currency.toUpperCase(),
                external_id: data.session_id || data.invoice_id,
                metadata: {
                    customer_id: data.customer_id,
                    type: data.type || 'initial'
                }
            })
        });

        if (rewardfulResponse.ok) {
            console.log('Rewardful conversion tracked successfully');
        } else {
            console.error('Failed to track Rewardful conversion:', await rewardfulResponse.text());
        }

    } catch (error) {
        console.error('Error triggering Rewardful conversion:', error);
    }
}

// Alternative: Simpler client-side conversion tracking
// Add this to your success page if you prefer client-side tracking
function trackClientSideConversion(sessionData) {
    if (typeof rewardful !== 'undefined' && sessionData.amount_total) {
        rewardful('convert', {
            email: sessionData.customer_details.email,
            amount: sessionData.amount_total / 100, // Convert from cents to dollars
            currency: sessionData.currency.toUpperCase()
        });

        console.log('Client-side Rewardful conversion tracked');
    }
}

// Example environment variables you'll need:
// STRIPE_SECRET_KEY=sk_test_...
// STRIPE_WEBHOOK_SECRET=whsec_...
// REWARDFUL_API_TOKEN=your_token_here

module.exports = app;