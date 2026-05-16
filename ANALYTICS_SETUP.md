# Vercel Web Analytics Setup

This project has been configured with Vercel Web Analytics.

## What Was Done

1. **Package Installation**: Added `@vercel/analytics` package to track the dependency
   - Version: ^2.0.1
   - Installed via npm

2. **Analytics Script Integration**: Added the Vercel Analytics script to both HTML files:
   - `index.html.html`
   - `md_store.html`
   
   The following script tag was added before the closing `</body>` tag:
   ```html
   <!-- Vercel Web Analytics -->
   <script defer src="/_vercel/insights/script.js"></script>
   ```

3. **Configuration Files**: 
   - Created `package.json` to manage the project dependencies
   - Created `vercel.json` for Vercel platform configuration

## How It Works

The analytics script (`/_vercel/insights/script.js`) is automatically served by Vercel when you:
1. Enable Web Analytics in your Vercel dashboard
2. Deploy this project to Vercel

The script will:
- Track page views automatically
- Collect Web Vitals metrics
- Send data to your Vercel Analytics dashboard
- Respect user privacy and GDPR compliance

## Next Steps

1. **Enable Analytics in Vercel Dashboard**:
   - Go to your project in Vercel
   - Navigate to the Analytics tab
   - Click "Enable Web Analytics"

2. **Deploy Your Project**:
   ```bash
   vercel deploy
   ```

3. **View Analytics**:
   - After deployment, analytics data will be available in your Vercel dashboard
   - Data typically appears within a few hours of receiving traffic

## Files Modified

- `index.html.html` - Added analytics script
- `md_store.html` - Added analytics script
- `package.json` - Created with @vercel/analytics dependency
- `vercel.json` - Created for Vercel configuration

## Documentation

For more information, visit:
- [Vercel Web Analytics Documentation](https://vercel.com/docs/analytics)
- [Vercel Web Analytics Quickstart](https://vercel.com/docs/analytics/quickstart)
