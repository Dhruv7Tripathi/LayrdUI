"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { IconChevronDown, IconHelpCircle } from "@tabler/icons-react"

const faqData = [
  {
    question: "What is UIBlocks and how does it work?",
    answer:
      "UIBlocks is a comprehensive library of pre-built UI components and templates built with React, TypeScript, and Tailwind CSS. Simply copy the components you need, paste them into your project, and customize them to match your design requirements. All components are production-ready and fully responsive.",
  },
  {
    question: "Do I need to install any dependencies?",
    answer:
      "UIBlocks components are built on top of popular libraries like React, TypeScript, Tailwind CSS, and Framer Motion. Most components only require these core dependencies which are likely already in your project. Specific components may require additional packages, which are clearly documented.",
  },
  {
    question: "Can I use UIBlocks with Next.js?",
    answer:
      "UIBlocks is optimized for Next.js and follows Next.js best practices. All components support both the App Router and Pages Router, server-side rendering, and include proper TypeScript definitions. Many components also include Server Components variants.",
  },
  {
    question: "Are the components accessible?",
    answer:
      "Yes, accessibility is a core priority. All components follow WCAG 2.1 guidelines and include proper ARIA attributes, keyboard navigation, focus management, and screen reader support. We regularly test with assistive technologies to ensure the best experience for all users.",
  },
  {
    question: "Can I use UIBlocks in commercial projects?",
    answer:
      "Yes, UIBlocks comes with a commercial-friendly license that allows you to use all components in personal and commercial projects without restrictions. You can build and sell products using UIBlocks components without any additional licensing fees.",
  },
  {
    question: "Do you provide support and updates?",
    answer:
      "We provide comprehensive documentation, examples, and community support through our Discord server. Premium users get priority support and early access to new components. We regularly release updates with new components, bug fixes, and improvements.",
  },
  {
    question: "How often do you add new components?",
    answer:
      "We release new components and templates every week. Our roadmap is driven by community feedback and current design trends. Premium subscribers get early access to new releases and can request specific components.",
  },
  {
    question: "Can I contribute to UIBlocks?",
    answer:
      "We welcome community contributions! You can submit component ideas, report bugs, or contribute code through our GitHub repository. We also have a contributor program that rewards active community members with premium access and recognition.",
  },
]

interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
  index: number
}

const FAQItem = ({ question, answer, isOpen, onToggle, index }: FAQItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className=" rounded-lg overflow-hidden bg-card"
    >
      <motion.button
        onClick={onToggle}
        className="w-full px-6 py-4 text-left flex items-center justify-between  transition-colors"
        whileHover={{ backgroundColor: "hsl(var(--muted) / 0.5)" }}
        whileTap={{ scale: 0.995 }}
      >
        <span className="font-medium text-foreground pr-4">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="flex-shrink-0"
        >
          <IconChevronDown size={20} className="text-muted-foreground" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <motion.div
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              exit={{ y: -10 }}
              transition={{ duration: 0.2, delay: 0.1 }}
              className="px-6 pb-4 text-muted-foreground leading-relaxed"
            >
              {answer}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export const FAQSection = () => {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center bg-background mb-12 lg:mb-16"
        >

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
          >
            Frequently Asked Questions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Everything you need to know about UIBlocks. Can't find the answer you're looking for?
            <motion.span whileHover={{ color: "hsl(var(--primary))" }} className="cursor-pointer transition-colors">
              {" "}
              Contact our support team.
            </motion.span>
          </motion.p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4 bg-background">
          {faqData.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openItems.includes(index)}
              onToggle={() => toggleItem(index)}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
