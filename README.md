# AaxiomCrest Technologies website
Next.js 14 (App Router) · TypeScript · Tailwind · Framer Motion · static export.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in ./out

## Edit company details
`lib/config.ts` — phone/WhatsApp (+91 81439 11103), email, domain, address, hours, social links, form endpoint.
`lib/data.ts` — services, solutions, industries, technology, FAQs, why-us points.

**Before going live, confirm in `lib/config.ts`:** `url` (your domain), `email`, `address`, and add LinkedIn/Instagram links if you have them.

## Contact form
Without a backend, the form sends the enquiry via WhatsApp (prefilled) or email.
To receive submissions in your inbox automatically, create a free form at Formspree / Web3Forms
and paste its URL into `formEndpoint` — a "Send enquiry" button will appear.

## Deploy
Upload the contents of `out/` to any static host (Hostinger/cPanel public_html, Netlify, Vercel, S3, GitHub Pages).
Fonts are self-hosted, so the build works offline.
