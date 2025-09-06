"use client"
import React from 'react'
import Templates from '@/components/landingpage/templates'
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

export default function Products() {
  return (
    <div>
      <Templates />
      <div className="min-h-screen mt-4 bg-neutral-900/[1.98]  text-white">
        <div className="container mx-auto px-4 py-16">
          <div className="relative  z-10   mb-12">
            <h1 className="text-4xl font-bold mb-4">
              <span className="dark:text-white text-neutral-950 font-serif">Component Packs</span>
            </h1>
            <p className="dark:text-neutral-400 text-neutral-700 text-lg max-w-2xl ">
              A growing collection of building blocks for your website.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {componentPacks.map((pack) => (
              <ComponentPackCard key={pack.id} {...pack} />
            ))}
          </div>
          {/* <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-background via-background/50 to-transparent" /> */}
        </div>
      </div>
    </div>
  )
}

