/* ================================
   STRIPE + REWARDFUL INTEGRATION
   ================================ */

// This file shows how to integrate Stripe payments with Rewardful tracking
// Add this when you're ready to accept payments

function redirectToCheckout(priceId, mode = 'subscription') {
    // Base checkout parameters
    var checkoutParams = {
        lineItems: [{ price: priceId, quantity: 1 }],
        mode: mode,
        successUrl: window.location.origin + '/success?session_id={CHECKOUT_SESSION_ID}',
        cancelUrl: window.location.origin + '/cancel',
        allowPromotionCodes: true
    };

    // Add Rewardful referral ID if present
    if (window.Rewardful && window.Rewardful.referral) {
        checkoutParams.clientReferenceId = window.Rewardful.referral;
        console.log('Rewardful referral ID:', window.Rewardful.referral);
    } else {
        // Stripe requires clientReferenceId to not be blank
        checkoutParams.clientReferenceId = 'direct';
    }

    // Initialize Stripe (you'll need to add your publishable key)
    const stripe = Stripe('pk_test_your_stripe_publishable_key_here');

    // Redirect to checkout
    stripe.redirectToCheckout(checkoutParams).then(function(result) {
        if (result.error) {
            console.error('Stripe checkout error:', result.error);
            alert('Payment error: ' + result.error.message);
        }
    });
}

// Example usage for different subscription tiers
function subscribeToPlatform() {
    redirectToCheckout('price_platform_monthly', 'subscription');
}

function buyProfessionalServices() {
    redirectToCheckout('price_professional_services', 'payment');
}

function subscribeToEnterprise() {
    redirectToCheckout('price_enterprise_monthly', 'subscription');
}

// Helper function to get referral ID (useful for custom implementations)
function getClientReferenceId() {
    if (window.Rewardful && window.Rewardful.referral) {
        return window.Rewardful.referral;
    }
    return 'direct'; // Fallback to avoid Stripe errors
}

// Track successful payments (call this on your success page)
function trackSuccessfulPayment(sessionData) {
    if (typeof rewardful !== 'undefined' && sessionData.amount_total) {
        rewardful('convert', {
            email: sessionData.customer_details.email,
            amount: sessionData.amount_total / 100, // Convert from cents
            currency: sessionData.currency.toUpperCase()
        });
    }
}