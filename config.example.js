/* ================================
   CONFIGURATION FILE EXAMPLE
   ================================ */

// Copy this file to config.js and update with your actual values
// Add config.js to your .gitignore file to keep credentials secure

const CONFIG = {
    // Supabase Configuration
    // Get these values from your Supabase project dashboard
    supabase: {
        url: 'https://your-project-id.supabase.co',
        anonKey: 'your-anon-key-here'
    },

    // Rewardful Configuration
    // Get this from your Rewardful dashboard
    rewardful: {
        id: 'your-rewardful-id-here'
    },

    // Company Information
    company: {
        name: 'Bluestone AI Inc.',
        email: 'hello@bluestoneai.com',
        supportEmail: 'support@bluestoneai.com',
        affiliateEmail: 'affiliates@bluestoneai.com',
        privacyEmail: 'privacy@bluestoneai.com',
        legalEmail: 'legal@bluestoneai.com',
        phone: '+1 (XXX) XXX-XXXX',
        address: {
            street: '[Company Address]',
            city: 'Toronto',
            province: 'ON',
            country: 'Canada',
            postalCode: 'XXX XXX'
        }
    },

    // Analytics Configuration (optional)
    analytics: {
        googleAnalyticsId: 'GA-XXXXXXXXX',
        facebookPixelId: 'XXXXXXXXXXXXXXX'
    },

    // Feature Flags
    features: {
        enableWaitlist: true,
        enableAffiliateProgram: true,
        enableDemo: false, // Set to true when demo is ready
        enableBlog: false  // Set to true when blog is implemented
    }
};

// Export for use in other files
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
} else if (typeof module !== 'undefined') {
    module.exports = CONFIG;
}