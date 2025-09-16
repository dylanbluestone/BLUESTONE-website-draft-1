# Bluestone AI Website

A modern, professional website for Bluestone AI Inc., a Canadian mental health platform that uses AI to provide personalized therapy recommendations, clinical insights, and comprehensive mental wellness support.

## Features

- **Modern Design**: Clean, trustworthy medical aesthetic with Spotify-inspired design system
- **Responsive**: Fully responsive design optimized for mobile, tablet, and desktop
- **AI-Powered Branding**: Neural network visualizations and modern animations
- **Waitlist Integration**: Supabase integration for collecting early user signups
- **Affiliate Program**: Complete affiliate program page with Rewardful tracking
- **Legal Compliance**: Comprehensive Terms of Service and Privacy Policy (PIPEDA compliant)
- **SEO Optimized**: Semantic HTML, meta tags, and performance optimized
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support

## Design System

### Colors
- **Primary Green**: `#1DB954` (Spotify Green)
- **Deep Black**: `#191414` (Headers, primary text)
- **Rich Black**: `#121212` (Background sections)
- **Pure White**: `#FFFFFF` (Main background, cards)
- **Accent Colors**: Teal (`#4ECDC4`), Light Blue (`#45B7D1`), Sage Green (`#96CEB4`)

### Typography
- **Primary Font**: Inter (with Helvetica Neue, Arial fallbacks)
- **Font Sizes**: Responsive clamp values for optimal scaling
- **Font Weights**: 300-900 range for visual hierarchy

### Layout
- **Container**: 1200px max-width with responsive padding
- **Grid**: CSS Grid with auto-fit columns
- **Spacing**: 8px base unit system (8, 16, 24, 32, 48, 64, 96px)

## File Structure

```
BLUESTONE WEBSITE/
├── index.html              # Main homepage
├── terms.html              # Terms of Service
├── privacy.html            # Privacy Policy
├── affiliate.html          # Affiliate Program
├── README.md              # This file
├── styles/
│   ├── globals.css        # Global styles and design tokens
│   ├── components.css     # Component-specific styles
│   └── animations.css     # Animations and transitions
└── js/
    └── app.js            # Main JavaScript functionality
```

## Setup Instructions

### 1. Basic Setup
1. Download all files to your web server or hosting provider
2. Ensure all files maintain the directory structure shown above
3. The website is built with vanilla HTML, CSS, and JavaScript - no build process required

### 2. Supabase Configuration
To enable the waitlist functionality:

1. **Create a Supabase project** at [supabase.com](https://supabase.com)
2. **Create a waitlist table** with the following schema:
   ```sql
   CREATE TABLE waitlist (
     id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
     email text NOT NULL,
     name text,
     role text NOT NULL,
     created_at timestamp with time zone DEFAULT now(),
     source text DEFAULT 'website'
   );
   ```
3. **Update the Supabase configuration** in `js/app.js`:
   ```javascript
   const supabaseUrl = 'YOUR_SUPABASE_URL';
   const supabaseKey = 'YOUR_SUPABASE_ANON_KEY';
   ```

### 3. Rewardful Affiliate Tracking
To enable affiliate tracking:

1. **Sign up for Rewardful** at [getrewardful.com](https://getrewardful.com)
2. **Get your Rewardful ID** from your dashboard
3. **Update the tracking code** in both `index.html` and `affiliate.html`:
   ```html
   <script async src='https://r.wdfl.co/rw.js' data-rewardful='YOUR_REWARDFUL_ID'></script>
   ```

### 4. Email Configuration
For contact forms and notifications:

1. **Update email addresses** in the following files:
   - `index.html`: Update contact email in footer
   - `terms.html`: Update legal contact information
   - `privacy.html`: Update privacy officer contact
   - `affiliate.html`: Update affiliate support email

### 5. Company Information
Update the following placeholders throughout the site:

- **Company Address**: Replace `[Company Address]` in legal pages
- **Phone Numbers**: Replace `+1 (XXX) XXX-XXXX` with actual numbers
- **Legal Entity**: Confirm "Bluestone AI Inc." is the correct legal name

## Customization

### Updating Colors
Colors are defined as CSS custom properties in `styles/globals.css`:
```css
:root {
  --primary-green: #1DB954;
  --deep-black: #191414;
  /* ... other colors */
}
```

### Adding Content
- **Features**: Update the features section in `index.html`
- **Testimonials**: Replace testimonial content and images
- **Blog Integration**: Add blog links to navigation and footer

### Images and Assets
- **Hero Images**: Replace Unsplash URLs with your own images
- **Favicon**: Replace `favicon.ico` with your brand favicon
- **OG Images**: Create and upload Open Graph images for social sharing

## Performance Optimization

### Images
- Use WebP format for better compression
- Implement lazy loading for images below the fold
- Optimize images for different screen sizes

### Code Optimization
- Minify CSS and JavaScript for production
- Enable gzip compression on your server
- Use a CDN for static assets

### Monitoring
- Set up Google Analytics or similar tracking
- Monitor Core Web Vitals and page speed
- Implement error tracking (Sentry, LogRocket, etc.)

## Browser Support

- **Modern Browsers**: Chrome 88+, Firefox 85+, Safari 14+, Edge 88+
- **CSS Features**: CSS Grid, CSS Custom Properties, CSS Flexbox
- **JavaScript Features**: ES6+, Async/Await, Intersection Observer
- **Progressive Enhancement**: Core functionality works without JavaScript

## Accessibility Features

- **Semantic HTML**: Proper heading hierarchy and landmark elements
- **Keyboard Navigation**: Tab navigation and focus management
- **Screen Readers**: ARIA labels and descriptions
- **Color Contrast**: WCAG AA compliant color ratios
- **Reduced Motion**: Respects `prefers-reduced-motion` setting

## SEO Features

- **Meta Tags**: Title, description, and Open Graph tags
- **Structured Data**: Schema.org markup for healthcare organization
- **Semantic HTML**: Proper heading structure and content hierarchy
- **Mobile-First**: Responsive design optimized for mobile indexing
- **Performance**: Fast loading times with optimized assets

## Legal Compliance

### Canadian Privacy Laws
- **PIPEDA Compliant**: Privacy policy meets Canadian requirements
- **Health Information**: Special protections for mental health data
- **Consent Management**: Clear consent mechanisms for data collection

### Terms of Service
- **Canadian Law**: Governed by Ontario law with Toronto jurisdiction
- **Medical Disclaimer**: Clear statements about AI not replacing medical care
- **Liability Limitations**: Appropriate limitations for healthcare technology

## Deployment

### Static Hosting (Recommended)
- **Netlify**: Connect to Git repository for automatic deployments
- **Vercel**: Similar to Netlify with excellent performance
- **AWS S3 + CloudFront**: More control and integration options

### Traditional Hosting
- **Shared Hosting**: Upload files via FTP/SFTP
- **VPS/Dedicated**: Full control over server configuration
- **CDN**: Use a CDN for better global performance

## Maintenance

### Regular Updates
- **Content**: Keep testimonials and feature descriptions current
- **Legal**: Review and update legal pages annually
- **Dependencies**: Monitor for security updates to third-party services
- **Performance**: Regular audits and optimization

### Monitoring
- **Uptime**: Monitor website availability
- **Forms**: Test form submissions regularly
- **Analytics**: Review traffic and conversion metrics
- **Security**: Monitor for security vulnerabilities

## Support

For questions about this website template:

- **Email**: hello@bluestoneai.com
- **Documentation**: This README file
- **Issues**: Check browser console for JavaScript errors

## License

This website template is proprietary to Bluestone AI Inc. Unauthorized copying or distribution is prohibited.

---

**Built with ❤️ for mental healthcare innovation**