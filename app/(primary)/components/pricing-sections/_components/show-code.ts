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

export const democode = `
"use client";
import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { CheckCircleIcon, StarIcon } from 'lucide-react';
import Link from 'next/link';
import { motion, Transition } from 'framer-motion';

type FREQUENCY = 'monthly' | 'yearly';
const frequencies: FREQUENCY[] = ['monthly', 'yearly'];

interface Plan {
  id: string;
  name: string;
  info: string;
  price: {
    monthly: number;
    yearly: number;
  };
  features: {
    id: string;
    text: string;
    tooltip?: string;
  }[];
  btn: {
    text: string;
    href: string;
  };
  highlighted?: boolean;
}

interface PricingSectionProps extends React.ComponentProps<'div'> {
  plans: Plan[];
  heading: string;
  description?: string;
}

function PricingSection({
  plans,
  heading,
  description,
  ...props
}: PricingSectionProps) {
  const [frequency, setFrequency] = React.useState<FREQUENCY>('monthly');

  return (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-center space-y-5 p-4',
        props.className,
      )}
      {...props}
    >
      <div className="mx-auto max-w-xl space-y-2">
        <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
          {heading}
        </h2>
        {description && (
          <p className="text-muted-foreground text-center text-sm md:text-base">
            {description}
          </p>
        )}
      </div>
      <PricingFrequencyToggle
        frequency={frequency}
        setFrequency={setFrequency}
      />
      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard plan={plan} key={plan.id} frequency={frequency} />
        ))}
      </div>
    </div>
  );
}

type PricingFrequencyToggleProps = React.ComponentProps<'div'> & {
  frequency: FREQUENCY;
  setFrequency: React.Dispatch<React.SetStateAction<FREQUENCY>>;
};

function PricingFrequencyToggle({
  frequency,
  setFrequency,
  ...props
}: PricingFrequencyToggleProps) {
  return (
    <div
      className={cn(
        'bg-muted/30 mx-auto flex w-fit rounded-full border p-1',
        props.className,
      )}
      {...props}
    >
      {frequencies.map((freq) => (
        <button
          key={freq} // ✅ fixed missing key
          onClick={() => setFrequency(freq)}
          className="relative px-4 py-1 text-sm capitalize"
        >
          <span className="relative z-10">{freq}</span>
          {frequency === freq && (
            <motion.span
              layoutId="frequency"
              transition={{ type: 'spring', duration: 0.4 }}
              className="bg-foreground absolute inset-0 z-10 rounded-full mix-blend-difference"
            />
          )}
        </button>
      ))}
    </div>
  );
}

type PricingCardProps = React.ComponentProps<'div'> & {
  plan: Plan;
  frequency?: FREQUENCY;
};

export function PricingCard({
  plan,
  className,
  frequency = frequencies[0],
  ...props
}: PricingCardProps) {
  return (
    <div
      key={plan.id}
      className={cn(
        'relative flex w-full flex-col rounded-lg border',
        className,
      )}
      {...props}
    >
      {plan.highlighted && (
        <BorderTrail
          style={{
            boxShadow:
              '0px 0px 60px 30px rgb(255 255 255 / 50%), 0 0 100px 60px rgb(0 0 0 / 50%), 0 0 140px 90px rgb(0 0 0 / 50%)',
          }}
          size={100}
        />
      )}
      <div
        className={cn(
          'bg-muted/20 rounded-t-lg border-b p-4',
          plan.highlighted && 'bg-muted/40',
        )}
      >
        <div className="absolute top-2 right-2 z-10 flex items-center gap-2">
          {plan.highlighted && (
            <p className="bg-background flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs">
              <StarIcon className="h-3 w-3 fill-current" />
              Popular
            </p>
          )}
          {frequency === 'yearly' && (
            <p className="bg-primary text-primary-foreground flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs">
              {Math.round(
                ((plan.price.monthly * 12 - plan.price.yearly) /
                  plan.price.monthly /
                  12) *
                100,
              )}
              % off
            </p>
          )}
        </div>

        <div className="text-lg font-medium">{plan.name}</div>
        <p className="text-muted-foreground text-sm font-normal">{plan.info}</p>
        <h3 className="mt-2 flex items-end gap-1">
          <span className="text-3xl font-bold">\${plan.price[frequency]}</span>
          <span className="text-muted-foreground">
            {plan.name !== 'Free'
              ? '/' + (frequency === 'monthly' ? 'month' : 'year')
              : ''}
          </span>
        </h3>
      </div>
      <div
        className={cn(
          'text-muted-foreground space-y-4 px-4 py-6 text-sm',
          plan.highlighted && 'bg-muted/10',
        )}
      >
        {plan.features.map((feature) => (
          <div key={feature.id} className="flex items-center gap-2">
            <CheckCircleIcon className="text-foreground h-4 w-4" />
            <TooltipProvider>
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <p
                    className={cn(
                      feature.tooltip &&
                      'cursor-pointer border-b border-dashed',
                    )}
                  >
                    {feature.text}
                  </p>
                </TooltipTrigger>
                {feature.tooltip && (
                  <TooltipContent>
                    <p>{feature.tooltip}</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          </div>
        ))}
      </div>
      <div
        className={cn(
          'mt-auto w-full border-t p-3',
          plan.highlighted && 'bg-muted/40',
        )}
      >
        <Button
          className="w-full"
          variant={plan.highlighted ? 'default' : 'outline'}
          asChild
        >
          <Link href={plan.btn.href}>{plan.btn.text}</Link>
        </Button>
      </div>
    </div>
  );
}

type BorderTrailProps = {
  className?: string;
  size?: number;
  transition?: Transition;
  delay?: number;
  onAnimationComplete?: () => void;
  style?: React.CSSProperties;
};

export function BorderTrail({
  className,
  size = 60,
  transition,
  delay,
  onAnimationComplete,
  style,
}: BorderTrailProps) {
  const BASE_TRANSITION = {
    repeat: Infinity,
    duration: 5,
  };

  return (
    <div className='pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]'>
      <motion.div
        className={cn('absolute aspect-square bg-zinc-500', className)}
        style={{
          width: size,
          offsetPath: \`rect(0 auto auto 0 round \${size}px)\`,
          ...style,
        }}
        animate={{
          offsetDistance: ['0%', '100%'],
        }}
        transition={{
          ...(transition ?? BASE_TRANSITION),
          delay: delay,
        }}
        onAnimationComplete={onAnimationComplete}
      />
    </div>
  );
}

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

export const code = `"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { CheckCircleIcon, StarIcon } from 'lucide-react';
import Link from 'next/link';
import { motion, Transition } from 'framer-motion';

type FREQUENCY = 'monthly' | 'yearly';
const frequencies: FREQUENCY[] = ['monthly', 'yearly'];

interface Plan {
  id: string;
  name: string;
  info: string;
  price: {
    monthly: number;
    yearly: number;
  };
  features: {
    id: string;
    text: string;
    tooltip?: string;
  }[];
  btn: {
    text: string;
    href: string;
  };
  highlighted?: boolean;
}

interface PricingSectionProps {
  plans: Plan[];
  heading: string;
  description?: string;
  className?: string;
}

export function PricingSection({
  plans,
  heading,
  description,
  className,
}: PricingSectionProps) {
  const [frequency, setFrequency] = React.useState<FREQUENCY>('monthly');

  return (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-center space-y-5 p-4',
        className
      )}
    >
      <div className="mx-auto max-w-xl space-y-2">
        <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
          {heading}
        </h2>
        {description && (
          <p className="text-muted-foreground text-center text-sm md:text-base">
            {description}
          </p>
        )}
      </div>

      <PricingFrequencyToggle
        frequency={frequency}
        setFrequency={setFrequency}
      />

      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <PricingCard plan={plan} key={plan.id} frequency={frequency} />
        ))}
      </div>
    </div>
  );
}

type PricingFrequencyToggleProps = {
  frequency: FREQUENCY;
  setFrequency: React.Dispatch<React.SetStateAction<FREQUENCY>>;
  className?: string;
};

export function PricingFrequencyToggle({
  frequency,
  setFrequency,
  className,
}: PricingFrequencyToggleProps) {
  return (
    <div
      className={cn(
        'bg-muted/30 mx-auto flex w-fit rounded-full border p-1',
        className
      )}
    >
      {frequencies.map((freq) => (
        <button
          key={freq}
          onClick={() => setFrequency(freq)}
          className="relative px-4 py-1 text-sm capitalize"
        >
          <span className="relative z-10">{freq}</span>
          {frequency === freq && (
            <motion.span
              layoutId="frequency"
              transition={{ type: 'spring', duration: 0.4 }}
              className="bg-foreground absolute inset-0 z-10 rounded-full mix-blend-difference"
            />
          )}
        </button>
      ))}
    </div>
  );
}

type PricingCardProps = {
  plan: Plan;
  frequency?: FREQUENCY;
  className?: string;
};

export function PricingCard({
  plan,
  className,
  frequency = frequencies[0],
}: PricingCardProps) {
  return (
    <div
      key={plan.id}
      className={cn('relative flex w-full flex-col rounded-lg border', className)}
    >
      {plan.highlighted && (
        <BorderTrail
          style={{
            boxShadow:
              '0px 0px 60px 30px rgb(255 255 255 / 50%), 0 0 100px 60px rgb(0 0 0 / 50%), 0 0 140px 90px rgb(0 0 0 / 50%)',
          }}
          size={100}
        />
      )}
      <div
        className={cn(
          'bg-muted/20 rounded-t-lg border-b p-4',
          plan.highlighted && 'bg-muted/40'
        )}
      >
        <div className="absolute top-2 right-2 z-10 flex items-center gap-2">
          {plan.highlighted && (
            <p className="bg-background flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs">
              <StarIcon className="h-3 w-3 fill-current" />
              Popular
            </p>
          )}
          {frequency === 'yearly' && (
            <p className="bg-primary text-primary-foreground flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs">
              {Math.round(
                ((plan.price.monthly * 12 - plan.price.yearly) /
                  (plan.price.monthly * 12)) *
                  100
              )}
              % off
            </p>
          )}
        </div>

        <div className="text-lg font-medium">{plan.name}</div>
        <p className="text-muted-foreground text-sm font-normal">{plan.info}</p>
        <h3 className="mt-2 flex items-end gap-1">
          <span className="text-3xl font-bold">{plan.price[frequency]}</span>
          <span className="text-muted-foreground">
            {plan.name !== 'Free'
              ? '/' + (frequency === 'monthly' ? 'month' : 'year')
              : ''}
          </span>
        </h3>
      </div>

      <div
        className={cn(
          'text-muted-foreground space-y-4 px-4 py-6 text-sm',
          plan.highlighted && 'bg-muted/10'
        )}
      >
        {plan.features.map((feature) => (
          <div key={feature.id} className="flex items-center gap-2">
            <CheckCircleIcon className="text-foreground h-4 w-4" />
            <TooltipProvider>
              <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                  <p
                    className={cn(
                      feature.tooltip && 'cursor-pointer border-b border-dashed'
                    )}
                  >
                    {feature.text}
                  </p>
                </TooltipTrigger>
                {feature.tooltip && (
                  <TooltipContent>
                    <p>{feature.tooltip}</p>
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          </div>
        ))}
      </div>

      <div
        className={cn(
          'mt-auto w-full border-t p-3',
          plan.highlighted && 'bg-muted/40'
        )}
      >
        <Button
          className="w-full"
          variant={plan.highlighted ? 'default' : 'outline'}
          asChild
        >
          <Link href={plan.btn.href}>{plan.btn.text}</Link>
        </Button>
      </div>
    </div>
  );
}

type BorderTrailProps = {
  className?: string;
  size?: number;
  transition?: Transition;
  delay?: number;
  onAnimationComplete?: () => void;
  style?: React.CSSProperties;
};

export function BorderTrail({
  className,
  size = 60,
  transition,
  delay,
  onAnimationComplete,
  style,
}: BorderTrailProps) {
  const BASE_TRANSITION = {
    repeat: Infinity,
    duration: 5,
  };

  return (
    <div className='pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]'>
      <motion.div
        className={cn('absolute aspect-square bg-zinc-500', className)}
        style={{
          width: size,
          offsetPath: \`rect(0 auto auto 0 round \${size}px)\`,
          ...style,
        }}
        animate={{
          offsetDistance: ['0%', '100%'],
        }}
        transition={{
          ...(transition ?? BASE_TRANSITION),
          delay: delay,
        }}
        onAnimationComplete={onAnimationComplete}
      />
    </div>
  );
}
`;
