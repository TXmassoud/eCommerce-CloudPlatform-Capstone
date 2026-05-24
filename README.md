# E-Commerce Cloud Platform

This is a full-stack capstone project for an E-Commerce Cloud Platform.  
The system uses React for the frontend, Python Flask for the backend API, PostgreSQL for the database, and AWS-ready architecture for cloud deployment.

## Technologies

- React
- Node.js / npm
- Python Flask
- PostgreSQL
- GitHub
- AWS Amplify, Elastic Beanstalk or EC2, RDS, S3, IAM, and CloudWatch

## Main Features

- User registration
- User login
- Product browsing
- Shopping cart
- Order placement
- REST API backend
- PostgreSQL database script
- AWS deployment plan
- Architecture documentation

## Project Structure

```text
ecommerce-cloud-platform/
├── backend/
├── frontend/
├── database/
├── docs/
├── screenshots/
├── README.md
└── .gitignore
```

## Run Backend Locally

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend URL:

```text
http://127.0.0.1:5000
```

## Run Frontend Locally

```bash
cd frontend
npm install
npm start
```

Frontend URL:

```text
http://localhost:3000
```

## Database

Use the SQL file in:

```text
database/schema.sql
```

## AWS Deployment

Deployment instructions are located in:

```text
docs/deployment-guide.md
```

## Architecture

Architecture diagrams are located in:

```text
docs/architecture.md
```
