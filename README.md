# AgriCred

**AgriCred** (internally codenamed *AgriChain*) is a blockchain-inspired agricultural traceability and marketplace platform that connects **Farmers**, **Farmer Producer Organizations (FPOs)**, **Government bodies**, and **Consumers** on a single, transparent supply chain.

Every crop batch is registered, tracked, and QR-verified — from the field to the final buyer — giving consumers confidence in what they're eating and giving farmers a fairer, more direct route to market.

---

## 👥 User Roles

| Role | What they can do |
|---|---|
| **Farmer** | Register crop batches, generate QR codes, get AI yield/price estimates, track payouts |
| **FPO** | Approve farmers, manage procurement & pricing, verify batches, generate reports |
| **Government** | Monitor compliance, view audit trails, flag suspicious activity, analyze crop data |
| **Consumer** | Browse the marketplace, scan QR codes to verify origin, purchase produce |

---


## Core Features

- ** Role-Based Authentication** — Secure sign-in with role selection (Farmer, FPO, Government, Consumer), each redirected to a tailored dashboard. Supports email/password, OTP, and government-authorized login.
- ** Dynamic Landing Page** — Showcases value propositions, featured farmers/FPOs, crop categories, and a global autosuggest search.
- **Consumer Marketplace** — Browse and filter crop batches, view detailed product pages with QR verification, explore farmer/FPO profiles, and check out as a guest or registered user.
- **Farmer Crop Management** — Register crop batches, generate QR codes, manage sales requests, and track payouts. Includes an **AI-powered yield & pricing estimator** with suggestions for IoT-based quality reporting.
- **FPO Procurement Management** — Manage procurement orders, approve farmers, set pricing, process payments, generate reports, and verify crop authenticity via batch QR scanning.
- **Government Oversight & Analytics** — Dashboards for registered entities, compliance metrics, blockchain audit trails, suspicious-activity flagging, and crop/production analytics.
- **Blockchain-Based Traceability** — Scan a QR code to see a crop's full journey — farmer origin, FPO handling, and on-chain transaction history.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router, Turbopack) |
| Language | TypeScript |
| UI | React 18, [Tailwind CSS](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [shadcn/ui](https://ui.shadcn.com/) components |
| Forms & Validation | React Hook Form + Zod |
| Charts | Recharts |
| AI / LLM | [Genkit](https://firebase.google.com/docs/genkit) with Google AI (Gemini 2.5 Flash) for yield/price estimation |
| Backend Services | Firebase |


---

## 📁 Project Structure

```
AgriCred/
├── docs/
│   └── blueprint.md        # Product spec: features & style guidelines
├── src/
│   ├── ai/                 # Genkit flows (e.g. crop yield estimation)
│   ├── actions/            # Server actions
│   ├── app/                 # Next.js App Router routes
│   │   ├── farmer/          # Farmer dashboard
│   │   ├── fpo/              # FPO dashboard
│   │   ├── gov/               # Government dashboard
│   │   ├── consumer/           # Consumer dashboard
│   │   ├── marketplace/         # Public marketplace
│   │   ├── product/[id]/         # Product detail + QR traceability
│   │   ├── scan/                  # QR scanner
│   │   ├── login/                 # Authentication
│   │   └── about/                  # About page
│   ├── components/          # Reusable UI components
│   ├── hooks/                # Custom React hooks
│   └── lib/                   # Utilities & shared logic
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (LTS recommended)
- npm
- A Google AI API key (for Genkit's Gemini integration)
- A Firebase project (for auth/hosting features)

### Installation

```bash
git clone https://github.com/Vignesh1056/AgriCred.git
cd AgriCred
npm install
```

### Environment Variables

Create a `.env` file in the project root with your credentials, e.g.:

```env
GOOGLE_GENAI_API_KEY=your_google_ai_api_key
# Add your Firebase config keys as required
```

### Run the development server

```bash
npm run dev
```

The app will be available at **http://localhost:9002**.

### Run Genkit AI flows locally

```bash
npm run genkit:dev
# or with hot-reload
npm run genkit:watch
```

### Other useful scripts

```bash
npm run build       # Production build
npm run start        # Start production server
npm run lint          # Lint the codebase
npm run typecheck      # TypeScript type checking
```

---

