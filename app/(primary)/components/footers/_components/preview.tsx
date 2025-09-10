"use client";
import React, { useState } from "react";
import Dependencies from "@/components/content/dependencies";
import {
  democode,
  title,
  description,
  routepoint,
  commandMap,
  utilcode,
  packagesMap
} from "./show-code";
import ToggleButtonGroup from "@/components/content/togglebuttongroup";
import MainTitle from "@/components/content/maintitle";
import PreviewComponentContainer from "@/components/content/previewcomponentcontainer";
import MainContentContainer from "@/components/content/maincontentcontainer";
import { CommandBlock } from "@/components/code/command-block";
import ToggleManualCli from "@/components/content/togglemanualcli";
import { CodeBlock } from "@/components/code/CodeBlock";
import { Footer } from "./footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
export default function FooterPreview() {

  const [sourceCode1, setSourceCode1] = useState(false);
  const [sourceManual1, setSourceManual1] = useState(true);
  // const [sourceCode2, setSourceCode2] = useState(false);
  // const [sourceManual2, setSourceManual2] = useState(true);

  // const nav1 = getNavigationFeaturedItems(title);
  // const nav2 = getNavigationFeaturedItems(title2);

  return (
    <>
      <MainContentContainer>
        <MainTitle title={title} description={description} />
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1" className="bg-neutral-900 p-3 mt-4 mb-4 rounded-lg border border-neutral-800">
            <AccordionTrigger className="text-3xl ">Installation</AccordionTrigger>
            <AccordionContent>
              <Dependencies step={1} title="Install the packages">
                <CommandBlock
                  npmCommand={packagesMap.npm}
                  pnpmCommand={packagesMap.pnpm}
                  yarnCommand={packagesMap.yarn}
                  bunCommand={packagesMap.bun}
                />
              </Dependencies>
              <Dependencies step={2} title="Add util file">
                <CodeBlock fileName="lib/util.ts" code={utilcode} />
              </Dependencies>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <ToggleButtonGroup
          sourceCode={sourceCode1}
          setSourceCode={setSourceCode1}
          routepoint={routepoint}
        />
        {!sourceCode1 ? (
          <PreviewComponentContainer>
            <Footer />
          </PreviewComponentContainer>
        ) : (
          <CodeBlock
            fileName={`${title.replace(/\s+/g, "")}Example.tsx`}
            code={democode}
          />
        )}
        {/* <ToggleManualCli
          sourceManual={sourceManual1}
          setSourceManual={setSourceManual1}
        /> */}
        {/* {!sourceManual1 ? ( */}
        <ToggleManualCli
          sourceManual={sourceManual1}
          setSourceManual={setSourceManual1}
        />
        <CommandBlock
          npmCommand={commandMap.npm}
          pnpmCommand={commandMap.pnpm}
          yarnCommand={commandMap.yarn}
          bunCommand={commandMap.bun}
        />
      </MainContentContainer>
    </>
  );
};
