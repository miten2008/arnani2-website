# ARNANI Luxury Real Estate Website

A premium Next.js and Tailwind CSS landing website for ARNANI, focused on customer interest and lead generation.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Domain

The site is configured for `https://arnani.co.in`.

To make the website live on the domain:

1. Deploy this Next.js project to a hosting provider that supports Next.js API routes.
2. Add both `arnani.co.in` and `www.arnani.co.in` in the hosting provider's custom domain settings.
3. In the domain DNS panel, add the DNS records shown by the hosting provider.
4. Set the production environment variable:

```bash
NEXT_PUBLIC_SITE_URL=https://arnani.co.in
```

## Lead Capture

The lead form posts to `/api/leads`. Every valid submission is emailed to `info@arnani.in`.

Add these values in `.env.local` before deployment:

```bash
RESEND_API_KEY=your_resend_api_key
EMAIL_FROM=ARNANI Website <noreply@arnani.in>
```

`EMAIL_FROM` must use a sender/domain verified in the email provider. `LEADS_WEBHOOK_URL` can still be added to also forward validated submissions to a CRM or automation workflow.

## Assets

The ARNANI logo was converted from the provided Illustrator-compatible file. Project imagery and completed-project timeline content were prepared from the provided Green Group Timeline file and presented as ARNANI completed projects.
