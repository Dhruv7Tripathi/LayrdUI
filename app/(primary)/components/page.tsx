import React from 'react'
import { ComponentPackCard } from '@/components/landingpage/componentsCards'


const componentPacks = [
  {
    id: "hero-sections",
    title: "Hero Sections",
    description: "A collection of hero sections that are modern and stand out",
    componentCount: 9,
    originalPrice: 18,
    currentPrice: 12,
    previewImage: "/products/aiagent.png",
    href: "/components/herosections",
  },
  {
    id: "footers",
    title: "Footers",
    description: "A collection of logo clouds with micro interactions and minimal animations",
    componentCount: 3,
    originalPrice: 15,
    currentPrice: 10,
    previewImage: "/others/footers.png",
    href: "/components/footers",
  },
  {
    id: "pricing-sections",
    title: "Pricing Sections",
    description: "A set of feature sections ranging from bento grids to simple layouts",
    componentCount: 4,
    originalPrice: 14,
    currentPrice: 9,
    previewImage: "/others/pricing.png",
    href: "/components/pricing",
  },
  {
    id: "cta",
    title: "Call to Action",
    description: "A collection of call-to-action sections that drive conversions",
    componentCount: 6,
    originalPrice: 15,
    currentPrice: 9,
    previewImage: "/others/ctas.png",
    href: "/components/cta",
  },
  {
    id: "bento-grids",
    title: "Bento Grids",
    description: "A set of bento grids for unique layouts",
    componentCount: 3,
    originalPrice: 18,
    currentPrice: 12,
    previewImage: "/others/bentogrid.png",
    href: "/components/bentogrids",
  },
  {
    id: "faqs",
    title: "FAQs",
    description: "Frequently asked questions sections",
    componentCount: 2,
    originalPrice: 15,
    currentPrice: 9,
    previewImage: "/others/faqs.png",
    href: "/components/faqs",
  },
]
export default function Components() {
  return (
    <div className="relative min-h-screen bg-neutral-900/[1.98] text-white">
      {/* Background Grid */}
      <div
        className="
          absolute inset-0
          h-full w-full
          pointer-events-none
          z-0
          opacity-30
          [background-size:35px_35px]
          [background-position:0_0,0_0]
          [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]
          [-webkit-mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]
          bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)]
          dark:bg-[linear-gradient(to_right,#ffffff18_1px,transparent_1px),linear-gradient(to_bottom,#ffffff18_1px,transparent_1px)]
        "
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative container mx-auto px-4 py-16">
        <div className="mb-32 border-b border-neutral-800 pb-44 flex mt-6 flex-col items-center justify-center gap-6 text-center">
          <h1 className="text-4xl sm:text-6xl bg-gradient-stop mx-auto max-w-6xl text-balance bg-gradient-to-br from-neutral-800 via-neutral-800 to-neutral-900/30 dark:from-neutral-100 dark:via-neutral-100 via-50% dark:to-neutral-100/30 bg-clip-text py-2 font-medium leading-[1.1] tracking-tighter text-transparent md:text-6xl lg:text-7xl">
            LayrdUI Components Pack
          </h1>
          <p className="max-w-3xl text-neutral-400 text-base sm:text-lg">
            LayrdUI is a modern React component library focused on simplicity and flexibility.
            Build beautiful, responsive interfaces quickly with customizable, accessible components.
            Perfect for developers who want to accelerate their workflow without sacrificing quality.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {componentPacks.map((pack) => (
            <ComponentPackCard key={pack.id} {...pack} />
          ))}
        </div>
        {/* <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-background via-background/50 to-transparent" /> */}
      </div>
      {/* </div> */}
    </div>
  )
}
