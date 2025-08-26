import React from "react";
import PricingPreview from "./_components/preview";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing Section | LayrdUI",
  description:
    "LayrdUI's Pricing Section component helps developers create visually engaging and interactive pricing tables with smooth animations using React, Tailwind CSS, and Framer Motion. Perfect for modern web apps, landing pages, and SaaS products, it ensures a seamless user experience with accessible and customizable design patterns. Easily copy-paste and integrate this high-quality pricing component into your projects.",
  keywords: [
    "Pricing Section Component",
    "React Pricing Table",
    "Framer Motion Pricing",
    "Tailwind CSS Pricing",
    "LayrdUI Components",
    "UI Animation Library",
    "Smooth Form Transitions",
    "React UI Kit",
    "Open Source UI Components",
    "Frontend Design System",
    "Accessible React Components",
    "Customizable UI Components",
    "Copy Paste UI Components",
    "Next.js UI Components",
    "Beautiful Forms UI",
    "Developer Tools",
    "SaaS UI Components",
    "Interactive Forms React",
    "LayrdUI by Dhruv Tripathi",
    "React Form UI",
    "Reusable Form Components",
    "Motion UI React",
    "Frontend Engineer Tools",
  ],
  authors: [{ name: "Dhruv Tripathi", url: "https://dhruvtripathi.in" }],
  creator: "Dhruv Tripathi",
  publisher: "Dhruv Tripathi",
  openGraph: {
    title:
      "Pricing Section Component for React — Smooth UI/UX with Framer Motion | LayrdUI",
    description:
      "Build stunning Pricing Sections with LayrdUI's React component. Smooth UX, accessible design, and easy integration with Tailwind CSS & Framer Motion. Perfect for modern web apps and SaaS products.",
    url: "https://layrd.vercel.app/components/pricing-sections",
    siteName: "LayrdUI",
    images: [
      {
        url: "https://layrd.vercel.app/LayrdUI-ogimage-v2.png",
        width: 1200,
        height: 630,
        alt: "LayrdUI Open Graph Image",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Footer Component for React — Smooth UI/UX with Framer Motion | LayrdUI",
    description:
      "LayrdUI's Footer component enables smooth, accessible, and customizable forms in React apps. Powered by TailwindCSS & Framer Motion.",
    images: ["https://layrd.vercel.app/LayrdUI-ogimage-v2.png"],
    site: "@dhruv7tripathi",
    creator: "@dhruv7tripathi",
  },
  icons: {
    icon: "/favicon.ico",
  },
  category: "developer",
};
const Page = () => {
  return <PricingPreview />;
};

export default Page;