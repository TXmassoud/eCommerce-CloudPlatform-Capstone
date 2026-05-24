# AWS Deployment Guide

## 1. Push Project to GitHub

```bash
git init
git add .
git commit -m "Initial e-commerce cloud platform project"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_LINK
git push -u origin main
```

## 2. Deploy PostgreSQL with Amazon RDS

1. Open AWS Console.
2. Go to RDS.
3. Choose Create database.
4. Select PostgreSQL.
5. Choose Free tier if available.
6. Database name: ecommerce_db.
7. Save the endpoint, username, password, and port.

## 3. Deploy Flask Backend

Recommended option: AWS Elastic Beanstalk.

1. Open Elastic Beanstalk.
2. Create application.
3. Platform: Python.
4. Upload backend ZIP file.
5. Add environment variables from `.env.example`.
6. Deploy the backend.
7. Test backend URL in browser.

Expected output:

```json
{
  "message": "E-Commerce Cloud Platform Backend is running"
}
```

## 4. Deploy React Frontend with AWS Amplify

1. Open AWS Amplify.
2. Select New app.
3. Connect GitHub repository.
4. Select main branch.
5. Use the build settings below.

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - cd frontend
        - npm install
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: frontend/build
    files:
      - '**/*'
  cache:
    paths:
      - frontend/node_modules/**/*
```

## 5. Connect Frontend to Backend

Create frontend environment variable:

```text
REACT_APP_API_URL=https://your-backend-url.elasticbeanstalk.com
```

Then redeploy with Amplify.

## 6. Security Group Setup

Allow backend to connect to RDS:

```text
Type: PostgreSQL
Port: 5432
Source: Backend security group
```

## 7. CloudWatch Monitoring

Use CloudWatch to monitor:
- Backend logs
- Server errors
- RDS metrics
- API performance
```
