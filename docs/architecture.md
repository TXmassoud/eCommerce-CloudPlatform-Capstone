# System Architecture

## Local Development Architecture

```text
User Browser
     ↓
React Frontend
     ↓
Python Flask REST API
     ↓
PostgreSQL Database
```

## AWS Cloud Deployment Architecture

```text
+----------------+
|     Users      |
+-------+--------+
        |
        v
+------------------------+
| React Frontend          |
| AWS Amplify or S3       |
+-----------+------------+
            |
            v
+------------------------+
| Python Flask Backend    |
| Elastic Beanstalk / EC2 |
+-----------+------------+
            |
            v
+------------------------+
| PostgreSQL Database     |
| Amazon RDS              |
+-----------+------------+
            |
            v
+------------------------+
| CloudWatch Monitoring   |
| Logs and Metrics        |
+------------------------+
```

## Mermaid Diagram

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend - AWS Amplify]
    B --> C[Python Flask Backend - Elastic Beanstalk or EC2]
    C --> D[Amazon RDS PostgreSQL]
    C --> E[Amazon CloudWatch Logs]
    B --> F[GitHub Repository]
```

## Module Design

### User Module
- Input: full name, email, password
- Output: registered user or login response
- Methodology: password hashing and input validation

### Product Module
- Input: product request
- Output: list of products
- Methodology: REST API returns product data

### Cart Module
- Input: selected product
- Output: updated shopping cart
- Methodology: user adds products before checkout

### Order Module
- Input: cart items and total amount
- Output: confirmed order
- Methodology: order is created after checkout

### Database Module
- Input: user, product, cart, and order data
- Output: stored and retrieved records
- Methodology: PostgreSQL relational database design
```
