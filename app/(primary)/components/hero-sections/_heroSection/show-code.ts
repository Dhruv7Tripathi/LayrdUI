export const title = "Hero Section";
export const routepoint = "HeroSection";
export const description = "Hero section with a background image and call to action.";

export const cliscript = "add https://layrdui.dhruvtripathi.in/registry/heroSection.json";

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

export const democode = `import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
export default function HeroSection() {
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }
  return (
    <div>
      <div className="min-h-screen bg-white dark:bg-black">
        <div className="">
          <div className="container justify-center text-center mx-auto px-4 py-8 mt-24">
            <h1 className="text-7xl ml-12 max-w-8xl font-bold text-center">
              Empowering Businesses <br /> with Intelligent AI Agents
            </h1>
            <p className="text-neutral-200 text-center max-w-[800px] mt-4 mx-auto">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit . Porro eveniet dolore earum nesciunt fuga,
              repudiandae, inventore nisi labore, aperiam error itaque. Culpa vero dolores non. Iste similique ex
              blanditiis aperiam!
            </p>
          </div>
          <div className="flex mt-4 space-x-2 justify-center mb-12">
            <button>
              <Link href="/#" className="ml-4 bg-blue-600 font-semibold text-lg text-white px-4 py-2 rounded-4xl">
                Get Started
              </Link>
            </button>
            <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
              <Button
                size="lg"
                className="text-base w-full sm:w-auto bg-white dark:bg-black text-neutral-900 dark:text-neutral-100 group"
              >
                Learn More
                <motion.span whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                  <ChevronRight className="size-5 hover:size-6 text-blue-500 transition-transform group-hover:translate-x-1" />
                </motion.span>
              </Button>
            </motion.div>
          </div>
          <motion.div
            className="bottom-4 w-full z-20 text-center text-sm text-gray-800 dark:text-gray-200"
            variants={itemVariants}
          >
            <p className="flex justify-center gap-4">
              <span className="text-blue-400">✓</span> No credit card
              <span className="text-blue-400">✓</span> 14-day trial
              <span className="text-blue-400">✓</span> Cancel anytime
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative py-8 mx-auto max-w-7xl"
          >
            <div className="relative z-10 py-8 rounded-2xl w-[1250px] h-[800px] bg-neutral-900/60  backdrop-blur-md mx-auto mt-8 overflow-hidden">
              <Image src="/others/dashboard.png" alt="AI-powered SaaS Dashboard" fill className="rounded-3xl " priority />
              <div className="absolute bottom-0 left-0 h-[480px] w-full bg-gradient-to-t dark:from-black from-white via-transparent to-transparent z-20" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}`;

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

interface HeroSectionProps {
  plans: Plan[];
  heading: string;
  description?: string;
  className?: string;
}

export function HeroSection({
  plans,
  heading,
  description,
  className,
}: HeroSectionProps) {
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

      <HeroFrequencyToggle
        frequency={frequency}
        setFrequency={setFrequency}
      />

      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <HeroCard plan={plan} key={plan.id} frequency={frequency} />
        ))}
      </div>
    </div>
  );
}

type HeroFrequencyToggleProps = {
  frequency: FREQUENCY;
  setFrequency: React.Dispatch<React.SetStateAction<FREQUENCY>>;
  className?: string;
};

export function HeroFrequencyToggle({
  frequency,
  setFrequency,
  className,
}: HeroFrequencyToggleProps) {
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

type HeroCardProps = {
  plan: Plan;
  frequency?: FREQUENCY;
  className?: string;
};

export function HeroCard({
  plan,
  className,
  frequency = frequencies[0],
}: HeroCardProps) {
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
