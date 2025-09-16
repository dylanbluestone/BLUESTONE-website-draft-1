/* ================================
   STRIPE + REWARDFUL INTEGRATION
   ================================ */

// This file shows how to integrate Stripe payments with Rewardful tracking
// IMPORTANT: This implements the correct metadata approach for Rewardful conversion tracking

function redirectToCheckout(priceId, mode = 'subscription', customerEmail = null) {
    // Base checkout parameters
    var checkoutParams = {
        lineItems: [{ price: priceId, quantity: 1 }],
        mode: mode,
        successUrl: window.location.origin + '/success?session_id={CHECKOUT_SESSION_ID}',
        cancelUrl: window.location.origin + '/cancel',
        allowPromotionCodes: true
    };

    // CRITICAL: Add Rewardful referral ID as customer metadata
    // This is how Rewardful tracks conversions for client-side payments
    var customerMetadata = {};

    if (window.Rewardful && window.Rewardful.referral) {
        // Add referral ID to customer metadata with key 'referral'
        customerMetadata.referral = window.Rewardful.referral;
        console.log('Rewardful referral ID added to metadata:', window.Rewardful.referral);
    }

    // If customer email is provided, pre-fill it
    if (customerEmail) {
        checkoutParams.customerEmail = customerEmail;
    }

    // Add customer creation parameters with metadata
    if (Object.keys(customerMetadata).length > 0) {
        checkoutParams.customerCreation = 'always';
        checkoutParams.customText = {
            submit: {
                message: 'Processing your subscription...'
            }
        };

        // Store metadata for customer creation
        // Note: We'll handle this in the backend webhook
        checkoutParams.metadata = customerMetadata;
    }

    // For client-side integration, we need to pass the referral through session metadata
    // The backend will then transfer this to the customer record
    if (window.Rewardful && window.Rewardful.referral) {
        checkoutParams.metadata = {
            ...checkoutParams.metadata,
            rewardful_referral: window.Rewardful.referral
        };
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
function getRewardfulReferralId() {
    if (window.Rewardful && window.Rewardful.referral) {
        return window.Rewardful.referral;
    }
    return null;
}

// Check if user came from affiliate link
function hasAffiliateReferral() {
    return window.Rewardful && window.Rewardful.referral;
}

// Get customer metadata object with referral info
function getCustomerMetadata() {
    const metadata = {};
    const referralId = getRewardfulReferralId();

    if (referralId) {
        metadata.referral = referralId;
        metadata.source = 'affiliate';
    } else {
        metadata.source = 'direct';
    }

    return metadata;
}

// Track successful payments (call this on your success page)
function trackSuccessfulPayment(sessionData) {
    if (typeof rewardful !== 'undefined' && sessionData.amount_total) {
        rewardful('convert', {
            email: sessionData.customer_details.email,
            amount: sessionData.amount_total / 100, // Convert from cents
            currency: sessionData.currency.toUpperCase()
        });

        console.log('Payment conversion tracked with Rewardful');
    }
}

// Enhanced checkout function with pre-filled email from waitlist
function checkoutWithWaitlistEmail(priceId, mode = 'subscription') {
    // Try to get email from waitlist form if available
    const waitlistEmail = localStorage.getItem('waitlist_email') ||
                         document.querySelector('#email')?.value;

    redirectToCheckout(priceId, mode, waitlistEmail);
}

// Function to save waitlist email for later use in checkout
function saveWaitlistEmail(email) {
    if (email) {
        localStorage.setItem('waitlist_email', email);
        console.log('Waitlist email saved for checkout:', email);
    }
}

// Add this to your waitlist form submission
function enhancedWaitlistSubmission(formData) {
    const email = formData.get('email');

    // Save email for future checkout
    saveWaitlistEmail(email);

    // Track waitlist conversion with affiliate attribution
    if (typeof rewardful !== 'undefined') {
        rewardful('convert', {
            email: email,
            amount: 0, // Waitlist signup
            currency: 'USD'
        });
    }

    // Log referral info for debugging
    const referralId = getRewardfulReferralId();
    if (referralId) {
        console.log('Waitlist signup with affiliate referral:', referralId);
    }
}