import React from "react";
import FooterPreview from "./preview";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bento Grids | LayrdUI",
  description:
    "LayrdUI's Bento Grids component helps developers create visually engaging and interactive layouts with smooth animations using React, Tailwind CSS, and Framer Motion. Perfect for modern web apps, landing pages, and SaaS products, it ensures a seamless user experience with accessible and customizable design patterns. Easily copy-paste and integrate this high-quality layout component into your projects.",
  keywords: [
    "Bento Grids Component",
    "React Layout Animation",
    "Framer Motion Layouts",
    "Tailwind CSS Layouts",
    "LayrdUI Components",
    "UI Animation Library",
    "Smooth Layout Transitions",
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
      "Bento Grids Component for React — Smooth UI/UX with Framer Motion | LayrdUI",
    description:
      "Build stunning Bento Grids with LayrdUI's React component. Smooth UX, accessible design, and easy integration with Tailwind CSS & Framer Motion. Perfect for modern web apps and SaaS products.",
    url: "https://layrd.vercel.app/components/bentogrids",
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
  return (
    <div>

      <FooterPreview />
    </div>
  );
};

export default Page;