"use client";
import React, { useState } from "react";
import Dependencies from "@/components/content/dependencies";
import {
  code,
  democode,
  title,
  description,
  routepoint,
  commandMap,
  utilcode,
  packagesMap
} from "./show-code";
import {
  code2,
  democode2,
  title2,
  description2,
  routepoint2,
  commandMap2,
  utilcode2,
  packagesMap as packagesMap2
} from "./show-code-f2";
import ToggleButtonGroup from "@/components/content/togglebuttongroup";
import MainTitle from "@/components/content/maintitle";
import PreviewComponentContainer from "@/components/content/previewcomponentcontainer";
import MainContentContainer from "@/components/content/maincontentcontainer";
import ComponentNavigation from "@/components/layout/componentnavigation";
import { getNavigationFeaturedItems } from "@/lib/getNavigationFeaturedItems";
import { ComponentSource } from "@/components/code/componentsource";
import { CommandBlock } from "@/components/code/command-block";
import ToggleManualCli from "@/components/content/togglemanualcli";
import { CodeBlock } from "@/components/code/CodeBlock";
import { Footer } from "./footer";
import Footer2 from "./footer2";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
const FooterPreview = () => {

  const [sourceCode1, setSourceCode1] = useState(false);
  const [sourceManual1, setSourceManual1] = useState(true);
  const [sourceCode2, setSourceCode2] = useState(false);
  const [sourceManual2, setSourceManual2] = useState(true);

  // const nav1 = getNavigationFeaturedItems(title);
  const nav2 = getNavigationFeaturedItems(title2);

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
        <ToggleManualCli
          sourceManual={sourceManual1}
          setSourceManual={setSourceManual1}
        />
        {!sourceManual1 ? (
          <CommandBlock
            npmCommand={commandMap.npm}
            pnpmCommand={commandMap.pnpm}
            yarnCommand={commandMap.yarn}
            bunCommand={commandMap.bun}
          />
        ) : (
          <>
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
            <Dependencies step={3} title="Copy and paste the following code into your project">
              <ComponentSource>
                <CodeBlock fileName={`${routepoint}.tsx`} code={code} />
              </ComponentSource>
            </Dependencies>
            <Dependencies step={4} title="Update the import paths to match your project setup" />
          </>
        )}
      </MainContentContainer>

      {/* <MainContentContainer>
        <MainTitle title={title2} description={description2} />
        <ToggleButtonGroup
          sourceCode={sourceCode2}
          setSourceCode={setSourceCode2}
          routepoint={routepoint2}
        />
        {!sourceCode2 ? (
          <PreviewComponentContainer>
            <Footer2 />
          </PreviewComponentContainer>
        ) : (
          <CodeBlock
            fileName={`${title2.replace(/\s+/g, "")}Example.tsx`}
            code={democode2}
          />
        )}
        <ToggleManualCli
          sourceManual={sourceManual2}
          setSourceManual={setSourceManual2}
        />
        {!sourceManual2 ? (
          <CommandBlock
            npmCommand={commandMap2.npm}
            pnpmCommand={commandMap2.pnpm}
            yarnCommand={commandMap2.yarn}
            bunCommand={commandMap2.bun}
          />
        ) : (
          <>
            <Dependencies step={1} title="Install the packages">
              <CommandBlock
                npmCommand={packagesMap2.npm}
                pnpmCommand={packagesMap2.pnpm}
                yarnCommand={packagesMap2.yarn}
                bunCommand={packagesMap2.bun}
              />
            </Dependencies>
            <Dependencies step={2} title="Add util file">
              <CodeBlock fileName="lib/util.ts" code={utilcode2} />
            </Dependencies>
            <Dependencies step={3} title="Copy and paste the following code into your project">
              <ComponentSource>
                <CodeBlock fileName={`${routepoint2}.tsx`} code={code2} />
              </ComponentSource>
            </Dependencies>
            <Dependencies step={4} title="Update the import paths to match your project setup" />
          </>
        )}
        <ComponentNavigation previous={nav2.previous} next={nav2.next} />
      </MainContentContainer> */}
    </>
  );
};

export default FooterPreview;
