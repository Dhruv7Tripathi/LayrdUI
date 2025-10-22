export const title = "FAQs";
export const routepoint = "FAQSection";
export const description = "FAQ section with a list of questions and answers.";

export const cliscript = "add https://layrdui.dhruvtripathi.in/registry/faqSection.json";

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

export const democode = `// run CMD "npx shadcn@latest add accordion" from SHADCN UI
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HelpCircle } from "lucide-react"

export default function FAQ() {
  const faqData = [
    {
      question: "What is the Linear template?",
      answer:
        "The Linear template is a pre-built project structure designed to help you quickly start building modern web applications with best practices and efficient workflows.",
    },
    {
      question: "Why should I use the Linear template?",
      answer:
        "Using the Linear template saves you time by providing a solid foundation, including optimized configurations, reusable components, and integration with popular tools.",
    },
    {
      question: "Can I customize the Linear template?",
      answer:
        "Yes, the Linear template is fully customizable. You can modify components, styles, and configurations to fit your specific project requirements.",
    },
    {
      question: "Does the Linear template support TypeScript?",
      answer:
        "Absolutely. The Linear template is built with TypeScript, ensuring type safety and improved developer experience.",
    },
    {
      question: "How do I get started with the Linear template?",
      answer:
        "Simply clone the repository, install dependencies, and follow the documentation to launch your project in minutes.",
    },
    {
      question: "Is there documentation available?",
      answer:
        "Yes, comprehensive documentation is provided to guide you through setup, customization, and deployment.",
    },
  ]
  return (
    <div className="min-h-screen border-t border-neutral-200 dark:border-neutral-900 bg-white dark:bg-black">
      {/* FAQ Button and Header */}
      <div className="px-4 lg:mx-0 md:mx-auto sm:px-3 md:px-6 lg:px-8 xl:px-12 pt-6 sm:pt-8 md:pt-10">
        <div className="mb-6 sm:mb-8">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <HelpCircle className="size-4" />
            FAQ
          </Button>
        </div>

        <div className="mb-8 sm:mb-10 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-neutral-100 mb-3 sm:mb-4 text-balance">
            Everything You Need to Know
          </h1>
          <p className="text-neutral-700 dark:text-neutral-300 text-sm sm:text-base md:text-lg max-w-2xl lg:max-w-3xl leading-relaxed">
            Looking for quick answers? Check out our{" "}
            <span className="text-foreground underline cursor-pointer">FAQ section</span>.
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pb-8 sm:pb-12 md:pb-16">
        <div className="max-w-4xl mx-auto">
          {/* FAQ Accordion */}
          <div className="space-y-3 sm:space-y-4">
            <Accordion type="single" collapsible className="w-full">
              {faqData.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={"item-" + index}
                  className="border border-border rounded-lg px-4 sm:px-6 mb-3 sm:mb-4 last:mb-0"
                >
                  <AccordionTrigger className="text-left text-sm sm:text-base md:text-lg font-medium hover:no-underline py-4 sm:py-5 md:py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-4 sm:pb-5 md:pb-6 text-sm sm:text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  )
}`;

export const code = `// run CMD "npx shadcn@latest add accordion" from SHADCN UI
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HelpCircle } from "lucide-react"

export default function FAQ() {
  const faqData = [
    {
      question: "What is the Linear template?",
      answer:
        "The Linear template is a pre-built project structure designed to help you quickly start building modern web applications with best practices and efficient workflows.",
    },
    {
      question: "Why should I use the Linear template?",
      answer:
        "Using the Linear template saves you time by providing a solid foundation, including optimized configurations, reusable components, and integration with popular tools.",
    },
    {
      question: "Can I customize the Linear template?",
      answer:
        "Yes, the Linear template is fully customizable. You can modify components, styles, and configurations to fit your specific project requirements.",
    },
    {
      question: "Does the Linear template support TypeScript?",
      answer:
        "Absolutely. The Linear template is built with TypeScript, ensuring type safety and improved developer experience.",
    },
    {
      question: "How do I get started with the Linear template?",
      answer:
        "Simply clone the repository, install dependencies, and follow the documentation to launch your project in minutes.",
    },
    {
      question: "Is there documentation available?",
      answer:
        "Yes, comprehensive documentation is provided to guide you through setup, customization, and deployment.",
    },
  ]
  return (
    <div className="min-h-screen border-t border-neutral-200 dark:border-neutral-900 bg-white dark:bg-black">
      {/* FAQ Button and Header */}
      <div className="px-4 lg:mx-0 md:mx-auto sm:px-3 md:px-6 lg:px-8 xl:px-12 pt-6 sm:pt-8 md:pt-10">
        <div className="mb-6 sm:mb-8">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <HelpCircle className="size-4" />
            FAQ
          </Button>
        </div>

        <div className="mb-8 sm:mb-10 md:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-neutral-100 mb-3 sm:mb-4 text-balance">
            Everything You Need to Know
          </h1>
          <p className="text-neutral-700 dark:text-neutral-300 text-sm sm:text-base md:text-lg max-w-2xl lg:max-w-3xl leading-relaxed">
            Looking for quick answers? Check out our{" "}
            <span className="text-foreground underline cursor-pointer">FAQ section</span>.
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pb-8 sm:pb-12 md:pb-16">
        <div className="max-w-4xl mx-auto">
          {/* FAQ Accordion */}
          <div className="space-y-3 sm:space-y-4">
            <Accordion type="single" collapsible className="w-full">
              {faqData.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={"item-" + index}
                  className="border border-border rounded-lg px-4 sm:px-6 mb-3 sm:mb-4 last:mb-0"
                >
                  <AccordionTrigger className="text-left text-sm sm:text-base md:text-lg font-medium hover:no-underline py-4 sm:py-5 md:py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-4 sm:pb-5 md:pb-6 text-sm sm:text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  )
}
`;
