# Deployment Guide for Render

This guide will help you deploy the Cooking Assistant app to Render.

## Prerequisites

- GitHub account
- Render account (free tier available)
- MongoDB Atlas account (free tier available)
- Google Gemini API key (free tier available)

## Step-by-Step Deployment

### 1. Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up or log in
3. Click "Create" to create a new cluster
4. Choose:
   - **Cloud Provider**: AWS, Google Cloud, or Azure (free tier available on all)
   - **Region**: Choose closest to your Render region (US East recommended)
   - **Cluster Tier**: M0 Sandbox (Free Forever)
5. Click "Create Cluster" (takes 1-3 minutes)
6. Once created:
   - Click "Database Access" → "Add New Database User"
   - Create username and password (save these!)
   - Set privileges to "Read and write to any database"
7. Click "Network Access" → "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - This is needed for Render to connect
8. Click "Database" → "Connect" → "Connect your application"
9. Copy the connection string (looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/`)
10. Replace `<password>` with your actual password
11. Add database name before the `?` (e.g., `/cooking-app?retryWrites=true`)

**Final MongoDB URI format:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/cooking-app?retryWrites=true&w=majority
```

### 2. Get Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Select existing project or create new one
5. Copy the API key (save it securely!)

**Note**: Free tier limits:
- 15 requests per minute
- 1500 requests per day

### 3. Push Code to GitHub

```bash
# Navigate to project directory
cd C:\Users\ameya\Projects\CookingApp

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Cooking Assistant app"

# Create main branch
git branch -M main

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/cooking-app.git

# Push to GitHub
git push -u origin main
```

### 4. Deploy to Render

#### Create Web Service

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Sign up or log in (can use GitHub OAuth)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository:
   - Click "Connect account" if first time
   - Select the cooking-app repository
   - Click "Connect"

#### Configure Service

**Basic Settings:**
- **Name**: `cooking-assistant` (or your preferred name)
- **Region**: Oregon (US West) or closest to you
- **Branch**: `main`
- **Root Directory**: Leave blank
- **Runtime**: Node
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`

**Instance Type:**
- Free (0$/month) - Note: spins down after inactivity, cold starts take ~30 seconds

**Advanced Settings:**
- **Auto-Deploy**: Yes (deploys automatically on git push)

#### Add Environment Variables

1. Scroll to "Environment Variables" section
2. Click "Add Environment Variable"
3. Add the following:

**Variable 1:**
- Key: `MONGODB_URI`
- Value: Your MongoDB connection string from Step 1

**Variable 2:**
- Key: `GEMINI_API_KEY`
- Value: Your Gemini API key from Step 2

**Variable 3 (Optional for Node.js):**
- Key: `NODE_VERSION`
- Value: `18.17.0` (or latest LTS)

4. Click "Create Web Service"

### 5. Monitor Deployment

1. Render will now:
   - Clone your repository
   - Install dependencies (`npm install`)
   - Build your Next.js app (`npm run build`)
   - Start the server (`npm start`)

2. Watch the build logs in real-time
3. Deployment typically takes 3-5 minutes
4. Once complete, you'll see "Live" status

### 6. Access Your App

Your app will be available at:
```
https://cooking-assistant.onrender.com
```
(Replace with your actual service name)

**Add to Home Screen on Mobile:**
1. Open the URL in mobile browser (Safari/Chrome)
2. Tap share button
3. Select "Add to Home Screen"
4. App will now work like a native app!

## Post-Deployment

### Test Your App

1. **Inventory**: Add some ingredients
2. **Assistant**: Ask a cooking question
3. **Recipe Generation**: Request a recipe
4. **Save Recipe**: Save a generated recipe
5. **Recipes**: View saved recipes

### Monitor Usage

**Render Dashboard:**
- View deployment logs
- Monitor uptime
- Check resource usage

**MongoDB Atlas:**
- Monitor database connections
- View storage usage (512MB free tier)
- Check query performance

**Gemini API:**
- Track API usage at [Google Cloud Console](https://console.cloud.google.com/)
- Monitor rate limits

## Troubleshooting

### Build Failed

**Error: Module not found**
- Check `package.json` has all dependencies
- Run `npm install` locally to verify

**Error: Build timeout**
- Render free tier has 15-minute build timeout
- Optimize build process or upgrade to paid tier

### App Not Starting

**Check Environment Variables:**
```bash
# In Render dashboard, verify:
# - MONGODB_URI is correct
# - GEMINI_API_KEY is set
# - No extra spaces or quotes
```

**Check Logs:**
- View deployment logs in Render dashboard
- Look for error messages about missing env vars or MongoDB connection

### MongoDB Connection Failed

**Common Issues:**
1. Password contains special characters - URL encode them
2. IP not whitelisted - Use 0.0.0.0/0 for Render
3. Wrong database name in connection string

**Test Connection:**
```bash
# Add this to a test API route to verify
console.log('MongoDB URI:', process.env.MONGODB_URI?.substring(0, 20) + '...')
```

### Gemini API Errors

**Rate Limit Exceeded:**
- Wait 1 minute and try again
- Implement client-side rate limiting
- Cache responses (already implemented in Q&A mode)

**Invalid API Key:**
- Verify key in Google AI Studio
- Re-generate if needed
- Update environment variable in Render

### Cold Starts (Free Tier)

**Problem**: App spins down after 15 minutes of inactivity

**Solutions:**
1. **Upgrade to Paid Tier** ($7/month) - always on
2. **Use a Ping Service**: Services like UptimeRobot can ping your app every 5 minutes
3. **Accept Cold Starts**: First request after spin-down takes 30-60 seconds

## Custom Domain (Optional)

1. Buy a domain (e.g., Namecheap, Google Domains)
2. In Render dashboard → Settings → Custom Domains
3. Add your domain
4. Update DNS records as shown
5. SSL certificate auto-generated

## Updates and Redeployment

**Automatic (Recommended):**
```bash
# Make changes locally
git add .
git commit -m "Update feature X"
git push origin main

# Render auto-deploys!
```

**Manual:**
- In Render dashboard, click "Manual Deploy" → "Deploy latest commit"

## Backup Strategy

**MongoDB:**
1. MongoDB Atlas has automatic backups (paid tier)
2. Free tier: Export data manually from Atlas UI
3. Consider implementing data export feature in app

**Code:**
- Always pushed to GitHub (your backup)
- Consider using branches for major changes

## Performance Optimization

**After Deployment:**

1. **Enable Compression**
   - Already enabled in Next.js by default

2. **Monitor Performance**
   - Use Render metrics
   - Check MongoDB query performance

3. **Optimize Images** (if added later)
   - Use Next.js Image component
   - Implement lazy loading

## Security Checklist

- [x] Environment variables stored securely
- [x] API keys not in code
- [x] MongoDB IP whitelist configured
- [x] HTTPS enabled (automatic on Render)
- [ ] Consider adding authentication (future enhancement)
- [ ] Rate limiting on API routes (consider for production)

## Cost Estimate

**Current Setup (Free Tier):**
- Render Web Service: $0/month (with cold starts)
- MongoDB Atlas: $0/month (512MB storage)
- Gemini API: $0/month (1500 requests/day)
- **Total: $0/month**

**Recommended Upgrade Path:**
- Render Starter: $7/month (always-on, no cold starts)
- MongoDB: Still free (plenty for personal use)
- Gemini: Still free (1500 requests/day is generous)
- **Total: $7/month**

## Support

**Issues?**
1. Check Render logs
2. Verify environment variables
3. Test MongoDB connection
4. Check Gemini API quota

**Need Help?**
- Render Docs: https://render.com/docs
- MongoDB Docs: https://docs.mongodb.com/
- Next.js Docs: https://nextjs.org/docs

---

**Congratulations! Your Cooking Assistant app is now live!** 🎉👨‍🍳
