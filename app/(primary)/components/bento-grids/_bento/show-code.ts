export const title = "Bento Grids";
export const routepoint = "Bento Grids ";
export const description = "A bento grid is a compact, modular UI layout that arranges content blocks (cards) in a flexible grid resembling a bento box.";

export const cliscript = "add https://layrdui.dhruvtripathi.in/registry/bentogrid.json";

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

export const democode = String.raw`
// remove escape inner backticks 
"use client"
import { motion, Variants } from "motion/react";
import React, { useState, useEffect } from "react";
import { useMemo } from "react"
import { cn } from "@/lib/utils"
import { TbLayoutGrid } from 'react-icons/tb';
import { Button } from "@/components/ui/button";
import { VscListSelection } from "react-icons/vsc";
import { HiOutlineSelector } from "react-icons/hi";
type StepDetail = {
  title: string;
  description: string;
};

type GlideSelectProps = {
  steps?: StepDetail[];
};

const positions = [8, 62, 116, 170];

const GlideSelect = ({
  steps = [
    {
      title: "Start from Scratch",
      description: "Design and build everything your way.",
    },
    {
      title: "Use a Template",
      description: "Get a ready-made starter to save time.",
    },
    {
      title: "Remix an Existing UI",
      description: "Take inspiration and make it your own.",
    },
    {
      title: "Explore Component Library",
      description: "Drop in ready-made components with ease.",
    },
  ],
}: GlideSelectProps) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div
      className={cn(
        "relative",
        "flex w-full max-w-[430px] flex-col justify-center",
        "rounded-md px-0.5 pb-0.5 pt-0.5",
      )}
    >
      <div
        className={cn(
          "flex w-full flex-col justify-center",
          "border border-neutral-200 dark:border-neutral-900/50",
          "rounded-md px-1.5 pb-1.5 pt-1.5",
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between",
            "rounded-t-[6px] py-2.5 pl-[18px] pr-2.5",
            "border-x border-t border-neutral-200 dark:border-neutral-800/60",
            "bg-neutral-100 dark:bg-[#101010]",
            "text-[13px] text-neutral-700 dark:text-neutral-300",
          )}
        >
          <div className="flex items-center gap-2">
            <VscListSelection className="mt-0.5 size-[14px] text-neutral-600 dark:text-neutral-400" />

          </div>
          <span>
            <HiOutlineSelector className="mt-0.5 size-[14px] text-neutral-600 dark:text-neutral-400" />
          </span>
        </div>
        <div
          className={cn(
            "relative",
            "flex min-h-[235px] w-full flex-col gap-1 overflow-hidden",
            "rounded-b-[5px] border border-neutral-200 px-3 py-2 dark:border-neutral-800/60",
            "bg-neutral-100 dark:bg-[#101010]",
          )}
        >

          {steps.map((step, idx) => (
            <div
              key={idx}
              className={cn(
                "absolute flex h-[56px] w-full justify-center gap-2 rounded-md px-1 py-2 text-primary",
              )}
              style={{ top: \`\${positions[idx]}px\` }}
            >
              <div className="mt-1 flex h-full w-[5%] justify-center">
                <span
                  className={cn(
                    "h-[8px] w-[8px] rounded-[1px] transition-colors delay-100 duration-700 ease-in-out",
                    idx === currentStep ? "bg-primary/30" : "bg-primary/30",
                  )}
                />
              </div>
              <div className="flex h-full w-full flex-col gap-1 text-xs">
                <p className="text-xs text-primary">{step.title}</p>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-400">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// export default GlideSelect;
type TaskRow = {
  task: string
  assignees: string[]
  status: "Progress" | "Done" | "Paused" | "Not started"
  priority: "High" | "Medium" | "Low"
}
function SectionIntro() {
  return (
    <header className="pt-10 ml-8 sm:pt-16 lg:pt-20">
      <div className="mb-4">
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          <TbLayoutGrid className="size-4" />
          Adaptive
        </Button>
      </div>
      <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
        Stay agile with adaptive workflows
      </h1>
      <p className="mt-4 max-w-3xl text-pretty text-base text-muted-foreground sm:text-lg">
        AI streamlines your processes to adjust as priorities shift.
      </p>
    </header>
  )
}

function FeatureColumn({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn("flex flex-col gap-6 p-6 sm:p-8", className)}>
      <div>
        <p className="text-sm text-neutral-800 dark:text-neutral-300">{eyebrow}</p>
        <h3 className="mt-2 text-xl font-semibold">{title}</h3>
        <div className="mt-3 text-neutral-800 dark:text-neutral-300 leading-relaxed space-y-4">
          {children}
        </div>
      </div>
    </section>
  )
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("mt-6 rounded-xl border border-border bg-neutral-50 dark:bg-neutral-950 text-card-foreground shadow-sm", className)}>
      {children}
    </div>
  )
}

function TasksCard() {
  const rows: TaskRow[] = useMemo(
    () => [
      { task: "Main Flow Design", assignees: ["AB", "RA"], status: "Progress", priority: "High" },
      { task: "Prototype", assignees: ["AB"], status: "Progress", priority: "Medium" },
      { task: "User Onboarding", assignees: ["AB", "RA"], status: "Progress", priority: "Medium" },
      { task: "User Flow", assignees: ["AB"], status: "Done", priority: "Low" },
      { task: "Brand Guideline", assignees: ["AB"], status: "Paused", priority: "Low" },
      { task: "Defining MVP", assignees: [], status: "Not started", priority: "High" },
    ],
    [],
  )

  return (
    <Card>
      <div className="overflow-hidden">
        <table className="w-full table-fixed border-collapse">
          <thead className="bg-secondary/60 text-xs">
            <tr className="[&>th]:px-3 [&>th]:py-2 [&>th]:text-left">
              <th className="w-[40%]">Task</th>
              <th className="w-[20%]">Assigned</th>
              <th className="w-[20%]">Status</th>
              <th className="w-[20%]">Priority</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {rows.map((r, i) => (
              <tr key={r.task} className={cn("border-t border-border/70", i % 2 === 1 && "bg-secondary/30")}>
                <td className="truncate px-3 py-2">{r.task}</td>
                <td className="px-3 py-2">
                  <div className="flex -space-x-2">
                    {r.assignees.length === 0 ? (
                      <span className="text-muted-foreground">Unassigned</span>
                    ) : (
                      r.assignees.map((a) => (
                        <span
                          key={a}
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-border bg-accent text-[10px] font-medium"
                          aria-label={\`Assignee $\{a}\`}
                          title={a}
                        >
                          {a}
                        </span>
                      ))
                    )}
                  </div>
                </td>
                <td className="px-3 py-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-2 py-0.5 text-xs",
                      r.status === "Done"
                        ? "bg-[color:var(--color-chart-2)]/15 text-foreground"
                        : r.status === "Paused"
                          ? "bg-[color:var(--color-chart-4)]/15 text-foreground"
                          : r.status === "Progress"
                            ? "bg-[color:var(--color-chart-1)]/15 text-foreground"
                            : "bg-muted text-foreground",
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-foreground/70" />
                    {r.status}
                  </span>
                </td>
                <td className="px-3 py-2">
                  <span className="text-foreground/80">{r.priority}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

function MeetingCard() {
  return (
    <div className="mt-6">
      <GlideSelect steps={steps} />
    </div>
  )
}

function AnalyticsCard() {
  return (
    <div className="mt-6">

      <EventCard
        firstEvent="Solana Meet: BLR"
        firstEventTime="8:30–11PM"
        secondEvent="UX Testing Slot"
        secondEventTime="5:30–8:30PM"
        cardTitle="Event Timeline"
        cardDescription="Visualize and navigate your daily flow with beautifully animated, color-coded time blocks."
      />
    </div>
  )
}
const steps = [
  {
    title: "Start from Scratch",
    description: "Design and build everything your way.",
  },
  {
    title: "Use a Template",
    description: "Get a ready-made starter to save time.",
  },
  {
    title: "Remix an Existing UI",
    description: "Take inspiration and make it your own.",
  },
  {
    title: "Explore Component Library",
    description: "Drop in ready-made components with ease.",
  },
];


export default function BentoSection() {
  return (
    <div className="pb-16 lg:mx-0 md:mx-auto  px-4 sm:px-6 ">
      <SectionIntro />

      {/* Features grid */}
      <div className="mt-10 grid grid-cols-1 divide-y divide-border overflow-hidden  border border-border sm:mt-14 md:grid-cols-3 md:divide-x md:divide-y-0">
        <FeatureColumn eyebrow="Unified Scheduling" title="Unified Scheduling">
          Keep all your appointments and events in sync with seamless cross-platform calendar connectivity.
          <TasksCard />
        </FeatureColumn>

        <FeatureColumn
          eyebrow="Insightful Performance"
          title="Insightful Performance"
          className="border-t border-border md:border-t-0"
        >
          Get clear, real-time analytics tracking your progress, key milestones, focus hours, and completed tasks.
          <MeetingCard />
        </FeatureColumn>

        <FeatureColumn
          eyebrow="Effortless Tool Integrations"
          title="Effortless Tool Integrations"
          className="border-t border-border md:border-t-0"
        >
          Link your favorite apps and services to streamline work without switching between platforms.
          <AnalyticsCard />
        </FeatureColumn>
      </div>
    </div>
  )
}


type EventCardProps = {
  firstEvent?: string;
  firstEventTime?: string;
  secondEvent?: string;
  secondEventTime?: string;
  cardTitle?: string;
  cardDescription?: string;
};

const EventCard = ({
  firstEvent = "Solana Meet: BLR",
  firstEventTime = "8:30–11PM",
  cardTitle = "Event Timeline",
  cardDescription = "Visualize and navigate your daily flow with beautifully animated, color-coded time blocks.",
}: EventCardProps) => {
  const [, setIsHovered] = useState(false);
  const [screenSize, setScreenSize] = useState<'sm' | 'md' | 'lg'>('lg');

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setScreenSize('sm');
      } else if (width < 1024) {
        setScreenSize('md');
      } else {
        setScreenSize('lg');
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Get responsive values based on screen size
  const getResponsiveValues = () => {
    switch (screenSize) {
      case 'sm':
        return {
          containerWidth: 280,
          containerHeight: 200,
          gridWidth: 450,
          gridHeight: 240,
          calendarTransform: "translateY(-50px) translateX(-170px)",
          firstEventPosition: { left: 60, top: 60 },
          secondEventPosition: { left: 280, top: 120 },
          eventWidth: 120,
          gridCols: 7,
          gridItems: 28,
          cellSize: 60,
        };
      case 'md':
        return {
          containerWidth: 340,
          containerHeight: 240,
          gridWidth: 560,
          gridHeight: 280,
          calendarTransform: "translateY(-60px) translateX(-210px)",
          firstEventPosition: { left: 70, top: 70 },
          secondEventPosition: { left: 330, top: 140 },
          eventWidth: 128,
          gridCols: 8,
          gridItems: 32,
          cellSize: 70,
        };
      default: // lg
        return {
          containerWidth: 380,
          containerHeight: 280,
          gridWidth: 687,
          gridHeight: 300,
          calendarTransform: "translateY(-70px) translateX(-255px)",
          firstEventPosition: { left: 84, top: 85 },
          secondEventPosition: { left: 389, top: 164 },
          eventWidth: 128,
          gridCols: 9,
          gridItems: 36,
          cellSize: 80,
        };
    }
  };

  const responsiveValues = getResponsiveValues();

  const calendarVariant: Variants = {
    open: {
      transform: responsiveValues.calendarTransform,
      transition: {
        duration: 0.6,
        delay: 0.13,
        ease: "easeInOut",
      },
    },
    close: {
      transform: "translateY(0px) translateX(0px)",
      transition: {
        duration: 0.6,
        delay: 0.13,
        ease: "easeInOut",
      },
    },
  };

  const firstTimeVariant: Variants = {
    open: {
      opacity: 0,
      y: 5,
      height: 0,
      transition: { duration: 0.35, ease: "easeInOut", delay: 0 },
    },
    close: {
      opacity: 1,
      y: 0,
      height: "auto",
      transition: { duration: 0.35, ease: "easeInOut", delay: 0.45 },
    },
  };

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial="close"
      className={cn(
        "relative flex w-full flex-col justify-center rounded-md px-0.5 pb-0.5 pt-0.5",

        "max-w-[280px] sm:max-w-[340px] lg:max-w-[400px]"
      )}
    >
      <div
        className={cn(
          "flex w-full flex-col justify-center",
          "border border-neutral-200 dark:border-neutral-800/50",
          "rounded-md px-1.5 pb-1.5 pt-1.5",
        )}
      >
        <div
          className={cn(
            "relative flex w-full flex-col gap-1 overflow-hidden",
            "rounded-[6px] border border-neutral-200 dark:border-neutral-800/60",
            "bg-neutral-100 dark:bg-neutral-950",
            // Responsive heights
            "min-h-[200px] sm:min-h-[240px] lg:min-h-[280px]"
          )}
        >
          <div
            className="relative mx-auto w-full overflow-hidden"
            style={{
              height: \`\${responsiveValues.containerHeight}px\`,
              minWidth: \`\${responsiveValues.containerWidth}px\`,
              maxWidth: \`\${responsiveValues.containerWidth}px\`,
            }}
          >
            <motion.div
              variants={calendarVariant}
              className="absolute left-0 top-0"
              style={{
                height: \`\${responsiveValues.gridHeight}px\`,
                width: \`\${responsiveValues.gridWidth}px\`,
              }}
            >
              <div className="relative h-full w-full">
                <CalendarGrid
                  gridCols={responsiveValues.gridCols}
                  gridItems={responsiveValues.gridItems}
                  cellSize={responsiveValues.cellSize}
                />

                {/* First Event */}
                <div
                  className={cn(
                    "absolute flex min-h-8 items-center justify-between rounded-sm",
                    "bg-gradient-to-r from-green-600 to-green-400 p-1 dark:to-emerald-800",
                  )}
                  style={{
                    left: \`\${responsiveValues.firstEventPosition.left}px\`,
                    top: \`\${responsiveValues.firstEventPosition.top}px\`,
                    width: \`\${responsiveValues.eventWidth}px\`,
                  }}
                >
                  <div className="relative flex w-full items-center justify-between">
                    <span className={cn(
                      "rounded-sm bg-neutral-300 dark:bg-neutral-400",
                      // Responsive indicator size
                      "h-[8px] w-[2.5px] sm:h-[10px] sm:w-[3px]"
                    )} />
                    <div className="flex h-full w-full flex-col justify-center px-2">
                      <p className={cn(
                        "text-neutral-50 dark:text-neutral-200",
                        // Responsive text size
                        "text-[10px] sm:text-xs"
                      )}>
                        {firstEvent}
                      </p>
                      <motion.p
                        variants={firstTimeVariant}
                        className={cn(
                          "overflow-hidden text-neutral-100 dark:text-neutral-300",
                          // Responsive text size
                          "text-[9px] sm:text-[11px]"
                        )}
                      >
                        {firstEventTime}
                      </motion.p>
                    </div>
                    <span className={cn(
                      "rounded-sm bg-neutral-200 dark:bg-neutral-500",
                      // Responsive indicator size
                      "h-[8px] w-[2.5px] sm:h-[10px] sm:w-[3px]"
                    )} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          <ContainerMask />
        </div>
      </div>

      {/* Card Description */}
      <div className={cn(
        "absolute bottom-4 left-0 w-full",
        // Responsive padding
        "px-3 sm:px-4 lg:px-5"
      )}>
        <h3 className={cn(
          "font-semibold text-primary",
          // Responsive text size
          "text-xs sm:text-sm"
        )}>
          {cardTitle}
        </h3>
        <p className={cn(
          "text-neutral-800 dark:text-neutral-400",
          // Responsive text size and margin
          "mt-1 text-[10px] sm:mt-1.5 sm:text-xs"
        )}>
          {cardDescription}
        </p>
      </div>
    </motion.div>
  );
};

// export default EventCard;

type CalendarGridProps = {
  gridCols: number;
  gridItems: number;
  cellSize: number;
};

const CalendarGrid = ({ gridCols, gridItems, cellSize }: CalendarGridProps) => {
  const days = Array.from({ length: gridItems }, (_, i) => i + 1);

  return (
    <div
      className="grid w-fit gap-0"
      style={{
        gridTemplateColumns: \`repeat(\${gridCols}, 1fr)\`,
      }}
    >
      {days.map((day, idx) => (
        <div
          key={idx}
          className={cn(
            "flex items-end justify-start border-b border-r border-neutral-200 p-1",
            "text-neutral-400 dark:border-neutral-800/60 dark:text-neutral-700",
            // Responsive text size
            "text-[8px] sm:text-[10px]"
          )}
          style={{
            height: \`\${cellSize}px\`,
            width: \`\${cellSize}px\`,
          }}
        >
          {day}
        </div>
      ))}
    </div>
  );
};

const ContainerMask = () => {
  return (
    <>
      {/* Bottom fade */}
      <div className={cn(
        "absolute bottom-0 left-0 w-full",
        "[background-image:linear-gradient(to_top,theme(colors.neutral.100)_40%,transparent_100%)]",
        "dark:[background-image:linear-gradient(to_top,theme(colors.neutral.950)_40%,transparent_100%)]",
        // Responsive height
        "h-[80px] sm:h-[100px] lg:h-[120px]"
      )} />

      {/* Left fade */}
      <div className={cn(
        "absolute left-0 top-0 h-full",
        "[background-image:linear-gradient(to_right,theme(colors.neutral.100)_20%,transparent_100%)]",
        "dark:[background-image:linear-gradient(to_right,theme(colors.neutral.950)_20%,transparent_100%)]",
        // Responsive width
        "w-[20px] sm:w-[25px] lg:w-[30px]"
      )} />

      {/* Right fade */}
      <div className={cn(
        "absolute right-0 top-0 h-full",
        "[background-image:linear-gradient(to_left,theme(colors.neutral.100)_20%,transparent_100%)]",
        "dark:[background-image:linear-gradient(to_left,theme(colors.neutral.950)_20%,transparent_100%)]",
        // Responsive width
        "w-[20px] sm:w-[25px] lg:w-[30px]"
      )} />

      {/* Top fade */}
      <div className={cn(
        "absolute right-0 top-0 w-full",
        "[background-image:linear-gradient(to_bottom,theme(colors.neutral.100)_20%,transparent_100%)]",
        "dark:[background-image:linear-gradient(to_bottom,theme(colors.neutral.950)_20%,transparent_100%)]",
        // Responsive height
        "h-[20px] sm:h-[25px] lg:h-[30px]"
      )} />
    </>
  );
};`;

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
