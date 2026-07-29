# Serverless Web Application & Cloud API

A cloud computing project built for internship submission. Demonstrates Platform-as-a-Service (PaaS), Serverless Microservices, and Automated CI/CD.

## 🚀 Key Features
- **Frontend Layer:** HTML5/CSS3 client hosted across a Global Content Delivery Network (CDN).
- **Backend Layer:** Event-driven Node.js Serverless Function deployed on Vercel Cloud.
- **CI/CD Pipeline:** Instant automated deployments directly on git push events.

## 🏗️ Technical Architecture
1. Client sends HTTP request via browser interface.
2. Request hits Vercel Edge Serverless Infrastructure.
3. Container spins up, executes `api/server-info.js`, returns JSON payload, and spins back down automatically.
