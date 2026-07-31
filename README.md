# AI-Powered UGC Ads Portfolio Website

A premium, minimal, single-page portfolio website for **Muhammad Uzair Hayat**, built with **Next.js 14**, **TypeScript**, **TailwindCSS**, and **Framer Motion**, featuring a working Contact API route with Nodemailer SMTP support.

---

## 🚀 Quick Start (Local Development)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Test
```bash
npm run build
npm run start
```

---

## 📧 Email & Contact Form Configuration

The website includes a contact form submission route located at `src/app/api/contact/route.ts`.

### Default Behavior (Zero-Config Development)
By default, when a user submits the form, the API route logs the inquiry directly to the server console and returns a success response.

### Enabling Real Email Dispatch (SMTP with Nodemailer)
To receive inquiries directly in your inbox:

1. Create a `.env.local` file in the root directory:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=m.uzairhayatofficial@gmail.com
EMAIL_PASS=your_app_password_here
EMAIL_TO=m.uzairhayatofficial@gmail.com
```

> **Note for Gmail Users**: Use an **App Password** generated from your Google Account security settings (2-Step Verification required) as `EMAIL_PASS`.

---

## 🌐 Deployment to Vercel

1. Push your code to GitHub / GitLab.
2. Import the repository into [Vercel](https://vercel.com).
3. Add your Environment Variables (`EMAIL_HOST`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_TO`) in Vercel's project settings.
4. Click **Deploy**.

---

## 👤 Brand & Contact Details

- **Name**: Muhammad Uzair Hayat
- **Role**: AI-Powered UGC Ad Creator for E-Commerce Brands
- **Location**: Rawalpindi, Pakistan
- **Email**: [m.uzairhayatofficial@gmail.com](mailto:m.uzairhayatofficial@gmail.com)
- **Instagram**: [@ch_uzair_hayat](https://instagram.com/ch_uzair_hayat)
- **WhatsApp**: +92 300 1234567
