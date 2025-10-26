"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
export default function IntroductionPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)

  const offerings = [
    {
      title: "Free Templates",
      description:
        "Ready-to-use page templates for common use cases. Perfect for getting started quickly with pre-built layouts.",
      icon: "📋",
      features: ["Landing pages", "Blog layouts", "Dashboard templates", "E-commerce pages"],
    },
    {
      title: "Premium Boilerplates",
      description:
        "Full-featured starter projects with authentication, database setup, and advanced configurations included.",
      icon: "⚡",
      features: ["Complete project setup", "Auth integration", "Database ready", "Production-optimized"],
    },
    {
      title: "Free Components Pack",
      description:
        "Comprehensive collection of reusable UI components. Copy and paste into your projects with full customization.",
      icon: "🎨",
      features: ["50+ components", "Fully customizable", "Accessible", "Dark mode support"],
    },
  ]

  const faqs = [
    {
      question: "What is LayrdUI?",
      answer:
        "LayrdUI is a library of flexible, production-ready UI blocks and templates that you can copy and paste directly into your projects. Unlike traditional component libraries, LayrdUI gives you full control over customization without being locked into a specific dependency.",
    },
    {
      question: "How do I use LayrdUI components?",
      answer:
        "Simply browse the LayrdUI library, select the components or templates you need, and copy them directly into your codebase. Each component is self-contained and can be customized to match your design system.",
    },
    {
      question: "Is LayrdUI free?",
      answer:
        "Yes! LayrdUI offers free templates, free components pack, and free basic templates. We also offer premium boilerplates for developers who want complete starter projects with advanced features.",
    },
    {
      question: "Do I need to install LayrdUI as a dependency?",
      answer:
        "No. LayrdUI is not distributed as an npm package. You copy and paste the code you need directly into your project. This gives you complete control and no dependency management overhead.",
    },
    {
      question: "Can I customize LayrdUI components?",
      answer:
        "Since you own the code, you can customize every aspect of LayrdUI components to match your brand, design system, and specific requirements.",
    },
    {
      question: "What frameworks does LayrdUI support?",
      answer:
        "LayrdUI is designed for seamless compatibility with leading frameworks including React, Next.js, Vue, and Svelte. Components are built with modern web standards in mind.",
    },
    {
      question: "Is LayrdUI accessible?",
      answer:
        "Yes, all LayrdUI components are built with accessibility in mind, following WCAG guidelines and best practices for semantic HTML and ARIA attributes.",
    },
    {
      question: "Can I use LayrdUI in commercial projects?",
      answer:
        "Yes! LayrdUI is open-source and can be used in both personal and commercial projects. Check the license for specific terms.",
    },
  ]

  return (
    <article className="min-h-screen bg-white dark:bg-black">
      {/* Hero Section */}
      <section className="border-b border-border  px-4 py-12 sm:py-16 md:py-24 lg:py-24">
        <div className="container mx-auto max-w-6xl space-y-6">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl text-balance">
              LayrdUI
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl text-balance">
              <em>UI blocks and templates for rapid development.</em> Effortlessly add modular components and ready-made
              templates to your app, accelerating your workflow at any scale.
            </p>
          </div>
          {/* <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">
              Browse Components
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              View Documentation
            </Button>
          </div> */}
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto max-w-6xl px-4 py-12 sm:py-16 md:py-20 lg:py-24 space-y-12">
        {/* Introduction */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-3xl font-bold tracking-tight">What is LayrdUI?</h2>
            <p className="text-base sm:text-base md:text-lg lg:text-lg text-muted-foreground leading-relaxed">
              LayrdUI is a library of flexible, production-ready UI block components and templates you can{" "}
              <strong>copy and paste</strong> directly into your projects. Each block is <em>customizable</em>,{" "}
              <em>accessible</em>, and <em>open-source</em>.
            </p>
          </div>

          <p className="text-sm sm:text-base md:text-base lg:text-base leading-relaxed">
            Unlike traditional component libraries, LayrdUI provides both atomic UI blocks and complete templates,
            empowering you to build unique, scalable interfaces without being locked into a specific dependency or
            design system.
          </p>

          <div className="rounded-lg border border-border bg-muted/50 p-4 sm:p-6 md:p-6 lg:p-6">
            <p className="italic text-sm sm:text-base md:text-base lg:text-base text-muted-foreground">
              <strong>Philosophy:</strong> Use LayrdUI as a foundation for building your own tailored component
              libraries and page templates.
            </p>
          </div>
        </div>

        {/* What Makes LayrdUI Different */}
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-3xl font-bold tracking-tight">
            What makes LayrdUI different?
          </h2>
          <p className="text-sm sm:text-base md:text-base lg:text-base leading-relaxed">
            LayrdUI is not distributed as an installable npm package. Instead, you{" "}
            <strong>select only the blocks or templates you need</strong> and integrate them by copying and pasting into
            your codebase. This gives you <em>full control over customization</em> and ensures the UI fits seamlessly
            into your application.
          </p>
        </div>

        {/* Offerings Grid */}
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-3xl font-bold tracking-tight">What We Offer</h2>
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((offering, index) => (
              <Card
                key={index}
                className="border border-border bg-card p-4 sm:p-6 md:p-6 lg:p-6 hover:shadow-lg transition-shadow"
              >
                <div className="space-y-4">
                  <div className="text-3xl sm:text-4xl md:text-4xl lg:text-4xl">{offering.icon}</div>
                  <h3 className="text-lg sm:text-xl md:text-xl lg:text-xl font-semibold text-foreground">
                    {offering.title}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-sm lg:text-sm text-muted-foreground leading-relaxed">
                    {offering.description}
                  </p>
                  <ul className="space-y-2">
                    {offering.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-xs sm:text-sm md:text-sm lg:text-sm text-muted-foreground"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="space-y-6 border-t border-border pt-8 sm:pt-12 md:pt-12 lg:pt-12">
          <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-3xl font-bold tracking-tight">Our Philosophy</h2>
          <div className="space-y-4 text-sm sm:text-base md:text-base lg:text-base leading-relaxed">
            <p>
              We believe that <em>excellent design</em> and <em>reusable building blocks</em> are essential for
              delivering value in modern software. LayrdUI helps teams build <strong>trust with users</strong> by
              enabling consistent, high-quality interfaces.
            </p>
            <p>
              <strong>Poor design</strong> can undermine your product&apos;s credibility. LayrdUI&apos;s curated blocks and
              templates help you avoid common pitfalls and present a polished, reliable experience.
            </p>
            <p>
              With LayrdUI, your team can focus on what matters—delivering features and value—while maintaining a{" "}
              <strong>professional and cohesive UI</strong> across your application.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-border  px-4 py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="container mx-auto max-w-3xl space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-3xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base md:text-base lg:text-base text-muted-foreground">
              Everything you need to know about LayrdUI
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-border rounded-lg bg-card overflow-hidden transition-all">
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full px-4 sm:px-6 md:px-6 lg:px-6 py-3 sm:py-4 md:py-4 lg:py-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
                >
                  <h3 className="font-semibold text-sm sm:text-base md:text-base lg:text-base text-foreground">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`h-4 w-4 sm:h-5 sm:w-5 md:h-5 md:w-5 lg:h-5 lg:w-5 text-muted-foreground transition-transform flex-shrink-0 ml-2`}
                  />
                </button>
                {openFaqIndex === index && (
                  <div className="border-t border-border px-4 sm:px-6 md:px-6 lg:px-6 py-3 sm:py-4 md:py-4 lg:py-4 bg-muted/20">
                    <p className="text-xs sm:text-sm md:text-sm lg:text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border px-4 py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="container mx-auto max-w-3xl text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-3xl lg:text-3xl font-bold tracking-tight">
            Ready to get started?
          </h2>
          <p className="text-base sm:text-lg md:text-lg lg:text-lg text-muted-foreground">
            Explore LayrdUI&apos;s collection of components, templates, and boilerplates to accelerate your next project.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 pt-4">
            <Link href="/templates">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">
                Explore All Templates
              </Button>
            </Link>
            <Link href="/components">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                View  Components
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </article>
  )
}
