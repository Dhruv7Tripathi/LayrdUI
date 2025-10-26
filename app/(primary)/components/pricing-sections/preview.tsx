"use client";
import React, { useState } from "react";
import Dependencies from "@/components/content/dependencies";
import {
  democode as democode1,
  title as title1,
  routepoint as routepoint1,
  commandMap as commandMap1,
  utilcode as utilcode1,
  packagesMap as packagesMap1
} from "./_components/show-code";

import {
  democode,
  title,
  routepoint,
  commandMap,
} from "./_linear-pricing/show-code";

import ToggleButtonGroup from "@/components/content/togglebuttongroup";
import MainTitle from "@/components/content/maintitle";
import PreviewComponentContainer from "@/components/content/previewcomponentcontainer";
import MainContentContainer from "@/components/content/maincontentcontainer";
import { CommandBlock } from "@/components/code/command-block";
import { CodeBlock } from "@/components/code/CodeBlock";
import { PricingPage } from "./_components/pricing";
import { Pricing } from "./_linear-pricing/pricing";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FooterPreview() {
  const [sourceCode1, setSourceCode1] = useState(false);
  // const [sourceManual1, setSourceManual1] = useState(true);

  const [sourceCode2, setSourceCode2] = useState(false);
  // const [sourceManual2, setSourceManual2] = useState(true);

  return (
    <MainContentContainer>
      <MainTitle title="Pricing Sections" description="Explore different pricing sections designs." />
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1" className="dark:bg-neutral-900 bg-neutral-50 p-3 mt-4 mb-4 rounded-lg border border-neutral-200 dark:border-neutral-800">
          <AccordionTrigger className="text-3xl ">Installation</AccordionTrigger>
          <AccordionContent>
            <Dependencies step={1} title="Install the packages">
              <CommandBlock
                npmCommand={packagesMap1.npm}
                pnpmCommand={packagesMap1.pnpm}
                yarnCommand={packagesMap1.yarn}
                bunCommand={packagesMap1.bun}
              />
            </Dependencies>
            <Dependencies step={2} title="Add util file">
              <CodeBlock fileName="lib/util.ts" code={utilcode1} />
            </Dependencies>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* ===== Footer 1 ===== */}
      <ToggleButtonGroup
        sourceCode={sourceCode1}
        setSourceCode={setSourceCode1}
        routepoint={routepoint1}
      />
      {!sourceCode1 ? (
        <PreviewComponentContainer>
          <PricingPage />
        </PreviewComponentContainer>
      ) : (
        <CodeBlock
          fileName={`${title1.replace(/\s+/g, "")}Example.tsx`}
          code={democode1}
        />
      )}
      <CommandBlock
        npmCommand={commandMap1.npm}
        pnpmCommand={commandMap1.pnpm}
        yarnCommand={commandMap1.yarn}
        bunCommand={commandMap1.bun}
      />

      {/* ===== Footer 2 ===== */}
      <ToggleButtonGroup
        sourceCode={sourceCode2}
        setSourceCode={setSourceCode2}
        routepoint={routepoint}
      />
      {!sourceCode2 ? (
        <PreviewComponentContainer>
          <Pricing />
        </PreviewComponentContainer>
      ) : (
        <CodeBlock
          fileName={`${title.replace(/\s+/g, "")}Example.tsx`}
          code={democode}
        />
      )}
      <CommandBlock
        npmCommand={commandMap.npm}
        pnpmCommand={commandMap.pnpm}
        yarnCommand={commandMap.yarn}
        bunCommand={commandMap.bun}
      />
    </MainContentContainer>
  );
}
