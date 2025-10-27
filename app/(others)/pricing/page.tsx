"use client";

import React from "react";
import { PricingSection } from "@/components/features/pricing";
import { motion } from "framer-motion";

export default function PricingPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex min-h-screen items-center justify-center py-16"
    >
      <PricingSection
        plans={PLANS}
        heading="LayrdUI Pricing"
        description="LayrdUI gives you access to free components and templates — pay once for a premium template, and own it forever."
      />
    </motion.div>
  );
}

const PLANS = [
  {
    id: "free",
    name: "Free Plan",
    info: "Perfect for developers and creators getting started.",
    price: { monthly: "0.00" },
    features: [
      { id: "f1", text: "Access to all free templates" },
      { id: "f2", text: "Complete UI component library" },
      { id: "f3", text: "Built with Next.js, Tailwind, and TypeScript" },
      { id: "f4", text: "Lifetime updates" },
      { id: "f5", text: "Community support" },
    ],
    btn: {
      text: "Get Started Free",
      href: "/templates",
    },
  },
  {
    id: "premium",
    highlighted: true,
    name: "Premium Template",
    info: "One-time access to PolarAuth — premium boilerplate with Auth + Payments.",
    price: { oneTime: "29.00" },
    features: [
      { id: "p1", text: "PolarAuth Premium Template" },
      { id: "p2", text: "NextAuth.js Authentication" },
      { id: "p3", text: "Integrated Polar Payment Gateway" },
      { id: "p4", text: "TypeScript, Tailwind, Framer Motion setup" },
      { id: "p5", text: "Lifetime access + future updates" },
    ],
    btn: {
      text: "Buy Now $29",
      href: "/templates/polar-auth",
    },
  },
  {
    id: "coming-soon",
    name: "More Premium Templates",
    info: "Advanced templates and dashboard UIs launching soon.",
    price: { upcoming: true },
    features: [
      { id: "c1", text: "Next.js + Prisma SaaS Boilerplates" },
      { id: "c2", text: "Admin Dashboards and Landing Pages" },
      { id: "c3", text: "Authentication + Payment Integrations" },
      { id: "c4", text: "Priority lifetime access" },
      { id: "c5", text: "Early-bird discounts for loyal users" },
    ],
    btn: {
      text: "Coming Soon",
      href: "https://x.com/dhruvtripathi77",
    },
  },
];
