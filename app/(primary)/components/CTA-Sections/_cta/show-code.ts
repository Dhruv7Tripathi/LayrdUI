export const title = "Pricing Section";
export const routepoint = "pricingSection";
export const description = "Pricing section with different plans and features.";

export const cliscript = "add https://layrd.vercel.app/registry/pricingSection.json";

export const commandMap = {
  npm: `npx shadcn@latest ${cliscript}`,
  pnpm: `pnpm dlx shadcn@latest ${cliscript}`,
  yarn: `npx shadcn@latest ${cliscript}`,
  bun: `bunx --bun shadcn@latest ${cliscript}`,
};

export const utilcode = `import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`;

const packagescript = "motion react-icons clsx tailwind-merge";

export const packagesMap = {
  npm: `npm i ${packagescript}`,
  pnpm: `pnpm add ${packagescript}`,
  yarn: `yarn add ${packagescript}`,
  bun: `bun add ${packagescript}`,
};

export const democode = `import PricingSection from '@/components/layrdui/pricing';

export function ${title.replace(/\s+/g, "")}Example() {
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

`;

export const code = `import React from 'react'
import Link from 'next/link'

export default function CTA() {
  return (
    <div className="bg-black flex flex-col justify-center  items-center min-h-screen space-y-4 p-6 rounded-lg shadow-lg">
      <div className='text-center bg-neutral-950  justify-center w-full rounded-xl p-12 ml-12 mr-12  border border-dashed border-neutral-800 flex flex-col items-center  mx-auto'>

        <h2 className="bg-gradient-stop mx-auto max-w-6xl text-balance bg-gradient-to-br from-neutral-800 via-neutral-800 to-neutral-900/30 dark:from-neutral-100 dark:via-neutral-100 via-50% dark:to-neutral-100/30 bg-clip-text py-2 px-2 text-6xl font-bold leading-[1.1] tracking-tighter text-transparent md:text-6xl lg:text-7xl">
          Ready to get started?
        </h2>
        <p className="mt-2 mb-8 max-w-xl text-center text-white text-base">
          Join thousands of users who&apos;ve already boosted their productivity with our tools.
          Whether you&apos;re managing tasks or planning big projects — we&apos;ve got you covered.
          Sign up now and take control of your time.
        </p>
        <Link
          href={"/createTodo"}
          className="group w-40 flex items-center justify-center gap-2 rounded-xl border border-neutral-600 bg-neutral-950 px-5 py-3 text-sm font-semibold text-white shadow-[inset_0px_0px_7px_1px_#535353] transition-all duration-300 hover:bg-neutral-800/50 md:text-[1rem]"
        >
          <TextGlitch text={"Get Started"} />
        </Link>
      </div>
    </div>
  )
}

function TextGlitch({ text }: { text: string }) {
  return (
    <div className="relative overflow-hidden">
      <span className="invisible">{text}</span>
      <span className="absolute left-0 top-0 font-semibold transition-transform duration-500 ease-in-out hover:duration-300 group-hover:-translate-y-full">
        {text}
      </span>
      <span className="absolute left-0 top-0 translate-y-full font-semibold transition-transform duration-500 ease-in-out hover:duration-300 group-hover:translate-y-0">
        {text}
      </span>
    </div>
  )
}`;
