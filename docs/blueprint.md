# **App Name**: AgriChain

## Core Features:

- Role-Based Authentication: Secure authentication flow with role selection (Farmer, FPO, Government, Consumer) and redirection to respective dashboards. Authenticate users via email and password, OTP, or government authorization, directing them to their role-specific dashboard.
- Frontpage with Dynamic Content: Landing page showcasing value propositions, featured farmers/FPOs, crop categories, and a global search bar with autosuggest.
- Consumer Marketplace: Browse and filter crop batches, view product details with QR verification, and access farmer/FPO profiles. Offer guest checkout or account-based ordering for consumers.
- Farmer Crop Management: Enable farmers to register crop batches, generate QR codes, view sales requests, and track payouts. A tool using an LLM to estimate the expected crop yield and pricing, with suggestions for IoT data attachment for quality reporting will assist in accurately determining their potential income.
- FPO Procurement Management: Facilitate procurement order management, farmer approvals, pricing, payment processing, and report generation for FPOs. Batch QR code scanning and verification ensure crop authenticity.
- Government Oversight & Analytics: Provide government access to registered entities, compliance metrics, blockchain audit trails, and tools for flagging suspicious activities. A dashboard for visualizing crop statistics, production analytics, and compliance data supports decision-making.
- Blockchain-Based Traceability: Implement QR code scanning and verification to show full crop journey details, including farmer origin, FPO movement, and blockchain transaction data.

## Style Guidelines:

- The need for secure data handling evokes the use of darker background and cooler temperature palettes; The primary color will be a deep teal: #16A38F. The use case evokes a lush landscape.
- The background color will be a dark, desaturated version of the primary color: #1E293B.
- The accent color will be analogous to the primary, with a desaturated but visible brightness that ensures clear contrast for interactive elements: #3B82F6.
- Headline font: 'Playfair', a modern serif giving an elegant feel. Body Font: 'PT Sans' (sans-serif) because longer text is anticipated in blocks of text
- Use a consistent style of outline icons from a library like Feather or Tabler Icons, emphasizing clarity and scannability.
- Implement a responsive, mobile-first layout using TailwindCSS grid and flexbox, with a maximum width container for larger screens.
- Subtle Framer Motion entrance animations for page transitions and interactive element feedback (e.g., button hover states).