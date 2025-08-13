import React from 'react';
import { PricingSection } from '@/components/features/pricing';

export default function Pricing() {
  return (
    <div className="flex min-h-screen items-center justify-center py-12">
      <PricingSection
        plans={PLANS}
        heading="Need a Custom Components?"
        description="Whether you're just starting out or growing fast, our flexible pricing has you covered — with no hidden costs."
      />
    </div>
  );
}

const PLANS = [
  {
    id: 'basic',
    name: 'Basic Templates',
    info: 'All the components that are freely available',
    price: {
      monthly: 0,
      yearly: Math.round(7 * 12 * (1 - 0.12)),
    },
    features: [
      { id: 'basic-f1', text: 'Up to 3 Blog posts', limit: '100 tags' },
      { id: 'basic-f2', text: 'Awesome Templates' },
      { id: 'basic-f3', text: 'React / Next.js / Tailwind CSS code snippets' },
      { id: 'basic-f4', text: 'Markdown support', tooltip: 'Export content in Markdown format' },
      { id: 'basic-f5', text: 'Contact over chat for support', tooltip: 'Get answers your questions on discord' },
      { id: 'basic-f6', text: 'AI powered suggestions', tooltip: 'Get up to 100 AI powered suggestions' },
    ],
    btn: {
      text: 'Current Plan',
      href: '#',
    },
  },
  {
    highlighted: true,
    id: 'pro',
    name: 'Custom Templates',
    info: 'For small businesses',
    price: {
      monthly: 39.99,
      yearly: Math.round(39.99 * 12 * (1 - 0.12)),
    },
    features: [
      { id: 'pro-f1', text: 'Up to 500 Blog Posts', limit: '500 tags' },
      { id: 'pro-f2', text: 'Up to 500 Transcriptions' },
      { id: 'pro-f3', text: 'Up to 500 Posts stored' },
      { id: 'pro-f4', text: 'Unlimited Markdown support', tooltip: 'Export content in Markdown format' },
      { id: 'pro-f5', text: 'SEO optimization tools' },
      { id: 'pro-f6', text: 'Priority support', tooltip: 'Get 24/7 chat support' },
      { id: 'pro-f7', text: 'AI powered suggestions', tooltip: 'Get up to 500 AI powered suggestions' },
    ],
    btn: {
      text: 'Coming Soon',
      href: '#',
    },
  },
  {
    id: 'business',
    name: 'Custom Components',
    info: 'For large organizations',
    price: {
      monthly: 99.99,
      yearly: Math.round(99.99 * 12 * (1 - 0.12)),
    },
    features: [
      { id: 'business-f1', text: 'Unlimited Blog Posts' },
      { id: 'business-f2', text: 'Unlimited Transcriptions' },
      { id: 'business-f3', text: 'Unlimited Posts stored' },
      { id: 'business-f4', text: 'Unlimited Markdown support' },
      { id: 'business-f5', text: 'SEO optimization tools', tooltip: 'Advanced SEO optimization tools' },
      { id: 'business-f6', text: 'Priority support', tooltip: 'Get 24/7 chat support' },
      { id: 'business-f7', text: 'AI powered suggestions', tooltip: 'Get up to 500 AI powered suggestions' },
    ],
    btn: {
      text: 'Coming Soon',
      href: '#',
    },
  },
];
