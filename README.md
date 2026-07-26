# Apex Recruitment Agency Website

Production-oriented public recruitment website built with Next.js, Prisma, persistent database storage, secure CV uploads, validation, email notification integration, SEO routes, and admin-only public job management.

## Stack
- Next.js App Router + React + TypeScript
- Prisma ORM
- SQLite for local development; set `DATABASE_URL` to PostgreSQL in production
- Server Actions for validated submissions
- Nodemailer SMTP integration
- Local persistent upload directory; mount persistent disk/object-storage-backed volume in production

## Setup
```bash
cp .env.example .env
npm install
npm run db:push
npm run db:seed
npm run dev
```

## Required environment
See `.env.example`. Email sends only when SMTP variables and recipient variables are configured. If SMTP is missing, submissions are still saved and marked `EMAIL_FAILED` rather than pretending delivery succeeded.

## Admin job management
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD`, run the app, then visit `/admin/jobs`. Admin can create, edit, publish, close, and delete public job listings.

## Deployment
Use a Node.js host that supports Next.js. Configure production `DATABASE_URL` (PostgreSQL recommended), `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, SMTP variables, and a persistent `UPLOAD_DIR` volume. Run `npm run build`, apply migrations with `npm run db:push` or migration workflow, then `npm run start`.
