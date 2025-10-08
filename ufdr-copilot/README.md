# UFDR Copilot

AI-driven Forensic Investigation Portal for Government Use

## Overview

UFDR Copilot is a secure, government-grade digital forensics platform designed for Investigating Officers. It provides comprehensive tools for evidence ingestion, natural language querying, entity intelligence, case workspace management, and WORM-compliant report generation.

## Features

- **Secure Authentication**: JWT-based role-based access control
- **Evidence Ingestion**: File upload with SHA-256 hashing and metadata storage
- **Natural Query Interface**: AI-powered search with entity detection
- **Entity Intelligence**: Graph visualization and pattern analysis
- **Case Workspace**: Collaborative AI copilot for case management
- **Reports Dashboard**: WORM-sealed forensic report generation
- **Encryption Layer**: AES-256 encryption for all local data
- **Tamper Detection**: System integrity monitoring and alerts

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

---
## 🚀 Deployment Guide

### Local test

```bash
npm run build:prod
npm start:prod
```

### Docker

```bash
docker compose up --build
```

### Environment Variables

| Variable | Purpose |
|-----------|----------|
| NEXT_PUBLIC_ENCRYPT_KEY | AES-256 encryption key |
| NEXT_PUBLIC_JWT_SECRET | JWT token signing key |
| NEXT_PUBLIC_FORCE_HTTPS | Force HTTPS in production |

### Security Checklist

- All data AES-256 encrypted  
- JWT sessions expire 8 hours  
- Non-root Docker user  
- WORM seal applied to reports  
- Tamper detection banner active  
- HTTPS redirect enabled  

### Compliance Notes

UFDR Copilot aligns with:
- **ISO 27001** (data security)  
- **CERT-IN** (Indian Gov Cyber Response standards)  
- **NIST SP 800-53** (access control and audit logging)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
