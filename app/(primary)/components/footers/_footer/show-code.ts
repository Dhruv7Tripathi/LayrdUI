export const title = "Footer";
export const routepoint = "footer";
export const description = "Footer component with social media links and navigation.";

export const cliscript = "add https://layrdui.dhruvtripathi.in/registry/footer.json";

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

export const democode =
  `

"use client"

import Link from "next/link"
import {
IconBrandTwitter,
IconBrandGithub,
IconBrandLinkedin,
} from "@tabler/icons-react"
import { StackedLayersLogo } from "@/components/icons/logo"
import Footer from '@/components/layrdui/footer';

export const Footer = () => {
  return (
    <footer className="bg-white dark:bg-black">
      <div className="border-t ">
        <div className="mx-auto max-w-8xl ml-12 border-t px-4 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-16">
            <div className="lg:col-span-1">
              <Link
                href="/"
                aria-label="home"
                className=" flex items-center space-x-4">
                <StackedLayersLogo />
                <span className='text-2xl font-bold'>LayrdUI</span>
              </Link>
              <p className="text-muted-foreground mt-4 mb-6 text-sm leading-relaxed">
                Beautiful, responsive UI components and templates built with React, TypeScript, and Tailwind CSS. Ship
                faster with our production-ready blocks.
              </p>
              <div className="flex space-x-4">
                <Link
                  href="https://twitter.com/dhruvtripathi77"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Twitter"
                >
                  <IconBrandTwitter size={20} />
                </Link>
                <Link
                  href="/https:github.com/dhruv7tripathi"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="GitHub"
                >
                  <IconBrandGithub size={20} />
                </Link>
                <Link
                  href="https://www.linkedin.com/in/dhruv-tripathi-9848792aa/"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <IconBrandLinkedin size={20} />
                </Link>
              </div>
            </div>

            <div className="flex justify-end mr-28 mx-auto lg:col-span-2">
              <div className="flex space-x-24">
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Components Pack
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Templates
                    </Link>
                  </li>
                  <li>
                    <Link href="/docs/install-nextjs" className="text-muted-foreground hover:text-foreground transition-colors">
                      Docs
                    </Link>
                  </li>
                </ul>

                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Getting Started
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Terms & Conditions
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden w-full items-center justify-center md:flex">
        <h1 className="select-none bg-gradient-to-b from-neutral-200 to-neutral-400 bg-clip-text text-center text-3xl font-bold text-transparent dark:from-neutral-700 dark:to-neutral-900 md:text-7xl lg:text-[15rem]">
          Layrd UI
        </h1>
      </div>
      <div className="border-t-border-gray-200">
        <div className="mx-auto max-w-6xl px-6 py-6 flex justify-center items-center">
          <h1 className="flex items-center gap-2 text-center">
            Made with
            <span className="animate-pulse">❤️</span>
            heart by this guy
          </h1>
        </div>
      </div>
    </footer>
  )
}

`;

export const code = `"use client";

"use client"

import Link from "next/link"
import {
  IconBrandTwitter,
  IconBrandGithub,
  IconBrandLinkedin,
} from "@tabler/icons-react"
import { StackedLayersLogo } from "@/components/icons/logo"
export const Footer = () => {
  return (
    <footer className="bg-white dark:bg-black">
      <div className="border-t ">
        <div className="mx-auto max-w-8xl ml-12 border-t px-4 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-16">
            <div className="lg:col-span-1">
              <Link
                href="/"
                aria-label="home"
                className=" flex items-center space-x-4">
                <StackedLayersLogo />
                <span className='text-2xl font-bold'>LayrdUI</span>
              </Link>
              <p className="text-muted-foreground mt-4 mb-6 text-sm leading-relaxed">
                Beautiful, responsive UI components and templates built with React, TypeScript, and Tailwind CSS. Ship
                faster with our production-ready blocks.
              </p>
              <div className="flex space-x-4">
                <Link
                  href="https://twitter.com/dhruvtripathi77"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Twitter"
                >
                  <IconBrandTwitter size={20} />
                </Link>
                <Link
                  href="/https:github.com/dhruv7tripathi"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="GitHub"
                >
                  <IconBrandGithub size={20} />
                </Link>
                <Link
                  href="https://www.linkedin.com/in/dhruv-tripathi-9848792aa/"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <IconBrandLinkedin size={20} />
                </Link>
              </div>
            </div>

            <div className="flex justify-end mr-28 mx-auto lg:col-span-2">
              <div className="flex space-x-24">
                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Components Pack
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Templates
                    </Link>
                  </li>
                  <li>
                    <Link href="/docs/install-nextjs" className="text-muted-foreground hover:text-foreground transition-colors">
                      Docs
                    </Link>
                  </li>
                </ul>

                <ul className="space-y-3 text-sm">
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Getting Started
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Terms & Conditions
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden w-full items-center justify-center md:flex">
        <h1 className="select-none bg-gradient-to-b from-neutral-200 to-neutral-400 bg-clip-text text-center text-3xl font-bold text-transparent dark:from-neutral-700 dark:to-neutral-900 md:text-7xl lg:text-[15rem]">
          Layrd UI
        </h1>
      </div>
      <div className="border-t-border-gray-200">
        <div className="mx-auto max-w-6xl px-6 py-6 flex justify-center items-center">
          <h1 className="flex items-center gap-2 text-center">
            Made with
            <span className="animate-pulse">❤️</span>
            heart by this guy
          </h1>
        </div>
      </div>
    </footer>
  )
}
export default Footer
`;