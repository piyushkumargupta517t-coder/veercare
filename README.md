# VeerCare — Senior-First Grievance Portal for Veterans & Veer Naris

VeerCare is a calm, accessible, 6-language grievance portal prototype designed specifically for Indian Army veterans and Veer Naris (aged 75–85+).

## Key Features
- **Senior-First UI:** High-contrast Navy Blue & White theme, 18px+ text, large touch-friendly buttons, and a 24×7 helpline bar.
- **6-Language Support:** Instant toggle between English, Hindi, Punjabi, Marathi, Tamil, and Bengali.
- **Voice-to-Text Input:** Speak complaints directly using the Web Speech API (with a simulated voice fallback).
- **Citizen Portal (OTP Login):** Passwordless sign-in, instant Tracking ID (`VC-2025-XXXX`), visual case timeline, and printable/downloadable receipts.
- **Welfare Officer Dashboard (2FA):** Priority triage (`48h` High Priority vs. `7-Day` SLA), document request notices, deceased/blocked account protection, and an immutable Audit Log.
- **Ask VeerCare AI & Security:** Login-gated AI assistant (clears on logout, restores on re-login), simulated malware scanner for document uploads, and a Security & System Health tab.

## Demo Login Credentials
- **Citizen Portal (Veteran / Veer Nari):**
  - Mobile / Service ID: `9876543210`
  - OTP: `123456`
- **Welfare Officer Portal (Admin):**
  - Officer Service ID: `MAJ-VERMA-01`
  - Password / PIN: `army2025`
  - 2FA Code: `654321`

## Tech Stack
- HTML5, CSS3, Vanilla JavaScript, Browser `localStorage` (offline-ready frontend prototype).

## Note
This is a frontend hackathon prototype using simulated OTPs, AI rules, and malware scans. Production deployment would use a backend database (PostgreSQL), AES-256 encryption, ClamAV file scanning, and official SPARSH/DigiLocker integrations.
