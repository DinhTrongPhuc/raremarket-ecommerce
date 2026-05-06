# DEPLOYMENT_GUIDE.md

# RareMarket Deployment Guide

## Prerequisites

- AWS/Heroku/DigitalOcean account
- Domain name
- MongoDB Atlas account
- Domain DNS configured

## Backend Deployment

### Option 1: Heroku Deployment

1. **Install Heroku CLI**

```bash
npm install -g heroku
```

2. **Login to Heroku**

```bash
heroku login
```

3. **Create Heroku App**

```bash
cd backend
heroku create raremarket-api
```

4. **Add MongoDB**

```bash
# Using MongoDB Atlas
heroku config:set MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/raremarket
```

5. **Set Environment Variables**

```bash
heroku config:set JWT_SECRET=your_strong_secret_key
heroku config:set NODE_ENV=production
heroku config:set CORS_ORIGIN=https://yourdomain.com
```

6. **Deploy**

```bash
git push heroku main
```

7. **Verify**

```bash
heroku logs --tail
```

### Option 2: AWS EC2 Deployment

1. **Launch EC2 Instance**
   - Choose Ubuntu 20.04 LTS
   - Configure security groups (80, 443, 5000)
   - Create/use key pair

2. **Connect via SSH**

```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

3. **Install Dependencies**

```bash
sudo apt update
sudo apt install -y nodejs npm git mongodb
```

4. **Clone Repository**

```bash
git clone your-repo-url
cd RareMarket/backend
```

5. **Install & Build**

```bash
npm install
npm run build
```

6. **Configure PM2**

```bash
npm install -g pm2
pm2 start dist/src/index.js --name "raremarket-api"
pm2 startup
pm2 save
```

7. **Configure Nginx**

```bash
sudo apt install nginx
# Configure reverse proxy to localhost:5000
```

### Option 3: Docker with Container Registry

1. **Build Docker Image**

```bash
cd backend
docker build -t raremarket-api:latest .
```

2. **Push to Docker Hub**

```bash
docker tag raremarket-api:latest username/raremarket-api:latest
docker push username/raremarket-api:latest
```

3. **Deploy to Kubernetes/ECS/Cloud Run**

```bash
# Example for Google Cloud Run
gcloud run deploy raremarket-api \
  --image gcr.io/project/raremarket-api:latest \
  --environment MONGODB_URI=...
```

## Frontend Deployment

### Option 1: Vercel Deployment (Recommended for Next.js/Vite)

1. **Install Vercel CLI**

```bash
npm install -g vercel
```

2. **Deploy**

```bash
cd frontend
vercel
```

3. **Configure Environment**

```bash
# Set VITE_API_URL in Vercel dashboard
```

### Option 2: Netlify Deployment

1. **Connect GitHub Repository**
   - Link to Netlify
   - Configure build command: `npm run build`
   - Set publish directory: `dist`

2. **Set Environment Variables**
   - Add `VITE_API_URL` in Netlify dashboard

### Option 3: AWS S3 + CloudFront

1. **Build Project**

```bash
npm run build
```

2. **Upload to S3**

```bash
aws s3 sync dist/ s3://your-bucket-name/
```

3. **Configure CloudFront**
   - Create distribution
   - Set origin to S3 bucket
   - Set default root object to `index.html`

### Option 4: GitHub Pages

1. **Update vite.config.ts**

```typescript
export default defineConfig({
  base: "/raremarket/",
  // ...
});
```

2. **Deploy**

```bash
npm run build
git add dist/
git commit -m "build: deploy to github pages"
git push origin main
```

## Database Setup

### MongoDB Atlas

1. **Create Account**
   - Sign up at mongodb.com/cloud/atlas

2. **Create Cluster**
   - Choose free tier
   - Select region near users

3. **Create Database User**
   - Set username and password
   - Note connection string

4. **Add IP to Whitelist**
   - Add 0.0.0.0/0 for production (or restrict to your IPs)

### Backup Strategy

```bash
# Automated backups via Atlas
# Or manually backup:
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/raremarket"
```

## SSL/HTTPS Configuration

### Using Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d yourdomain.com
```

### Update Nginx

```nginx
server {
    listen 443 ssl;
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
}
```

## Performance Optimization

### Backend

```javascript
// Enable compression
app.use(compression());

// Add caching headers
app.use(
  express.static("public", {
    maxAge: "1d",
  }),
);

// Implement rate limiting
const rateLimit = require("express-rate-limit");
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
});
app.use("/api/", limiter);
```

### Frontend

- Enable gzip compression
- Implement code splitting
- Use CDN for static assets
- Optimize images

## Monitoring & Logging

### Application Monitoring

```javascript
// Use services like:
// - Datadog
// - New Relic
// - Sentry for error tracking
import * as Sentry from "@sentry/node";

Sentry.init({ dsn: process.env.SENTRY_DSN });
```

### Log Management

```bash
# Using PM2
pm2 logs raremarket-api

# Or centralized logging with ELK stack
```

## Scaling Considerations

### Horizontal Scaling

- Load balancer (Nginx, HAProxy)
- Multiple API instances
- Database replication

### Vertical Scaling

- Increase server resources
- Optimize queries
- Cache strategies

## Rollback Plan

```bash
# Heroku rollback
heroku releases:rollback

# Git rollback
git revert <commit>
git push origin main

# Docker rollback
docker run raremarket-api:previous-tag
```

## Health Check Endpoints

### Backend

```
GET /api/health
Response: { status: "OK", message: "Server is running" }
```

### Monitoring Setup

```bash
# Configure uptime monitoring
# - Pingdom
# - StatusCake
# - Uptime Robot

URL: https://api.yourdomain.com/api/health
Interval: 5 minutes
Alert on: Down, Slow response
```

## Security Checklist

- [ ] All secrets in environment variables
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] SQL injection prevention (if using SQL)
- [ ] XSS protection
- [ ] CSRF tokens (if needed)
- [ ] Input validation
- [ ] API authentication required
- [ ] Database backups automated
- [ ] Error messages don't leak info
- [ ] Secrets not in git history

## Post-Deployment

1. **Test Endpoints**

```bash
curl https://api.yourdomain.com/api/health
curl https://yourdomain.com
```

2. **Monitor Performance**
   - Check response times
   - Monitor error rates
   - Track user analytics

3. **Notify Users**
   - Send announcement
   - Update documentation
   - Post on social media

## Maintenance

### Regular Tasks

- Monitor logs daily
- Check performance metrics
- Review error tracking
- Update dependencies monthly
- Backup databases weekly

### Security Updates

- Apply patches immediately
- Update dependencies
- Security audit quarterly

## Disaster Recovery

### Backup Strategy

```bash
# Daily automated backups
0 2 * * * mongodump --uri "mongodb://..." --out /backups/$(date +\%Y-\%m-\%d)

# Keep 30 days of backups
find /backups -type d -mtime +30 -exec rm -rf {} \;
```

### Recovery Procedure

```bash
# Restore from backup
mongorestore --uri "mongodb://..." /backups/2024-01-15
```

## Troubleshooting

### Common Issues

**502 Bad Gateway**

- Check backend server status
- Verify database connection
- Check logs

**CORS Errors**

- Verify CORS_ORIGIN matches frontend URL
- Clear browser cache
- Check headers

**Database Connection Issues**

- Verify MONGODB_URI
- Check IP whitelist
- Test connection string

**Slow Performance**

- Optimize database queries
- Implement caching
- Scale resources
- Check CDN configuration

---

For additional help, see documentation:

- Backend: README.md
- Frontend: README.md
- API: API_EXAMPLES.md
