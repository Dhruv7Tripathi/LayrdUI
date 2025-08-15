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
  packagesMap,
  // footerProps,
} from "./show-code";
import {
  code2,
  democode2,
  title2,
  description2,
  routepoint2,
  commandMap2,
  utilcode2,
  // packagesMap,
  // footerProps,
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
// import PropsTable from "@/components/content/props-table";
import { Footer } from "./footer";
import Footer2 from "./footer2";

const FooterPreview = () => {
  const [sourceCode, setSourceCode] = useState(false);
  const [sourceManual, setSourceManual] = useState(true);
  const { previous, next } = getNavigationFeaturedItems(title);

  return (
    <>
      <MainContentContainer>
        <MainTitle title={title} description={description} />
        <ToggleButtonGroup
          sourceCode={sourceCode}
          setSourceCode={setSourceCode}
          routepoint={routepoint}
        />
        {!sourceCode ? (
          <>
            <PreviewComponentContainer>
              <Footer />
            </PreviewComponentContainer>
          </>
        ) : (
          <CodeBlock
            fileName={`${title.replace(/\s+/g, "")}Example.tsx`}
            code={democode}
          />
        )}
        <ToggleManualCli
          sourceManual={sourceManual}
          setSourceManual={setSourceManual}
        />
        {!sourceManual ? (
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
              <CodeBlock fileName={`lib/util.ts`} code={utilcode} />
            </Dependencies>
            <Dependencies
              step={3}
              title="Copy and paste the following code into your project"
            >
              <ComponentSource>
                <CodeBlock fileName={`${routepoint}.tsx`} code={code} />
              </ComponentSource>
            </Dependencies>
            <Dependencies
              step={4}
              title="Update the import paths to match your project setup"
            ></Dependencies>
          </>
        )}
        {/* <PropsTable propsData={footerProps} /> */}
        {/* <ComponentNavigation previous={previous} next={next} /> */}
      </MainContentContainer>
      <MainContentContainer>
        {/* <MainTitle title={title} description={description} /> */}
        <ToggleButtonGroup
          sourceCode={sourceCode}
          setSourceCode={setSourceCode}
          routepoint={routepoint}
        />
        {!sourceCode ? (
          <>
            <PreviewComponentContainer>
              <Footer2 />
            </PreviewComponentContainer>
          </>
        ) : (
          <CodeBlock
            fileName={`${title2.replace(/\s+/g, "")}Example.tsx`}
            code={democode2}
          />
        )}
        <ToggleManualCli
          sourceManual={sourceManual}
          setSourceManual={setSourceManual}
        />
        {!sourceManual ? (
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
              <CodeBlock fileName={`lib/util.ts`} code={utilcode2} />
            </Dependencies>
            <Dependencies
              step={3}
              title="Copy and paste the following code into your project"
            >
              <ComponentSource>
                <CodeBlock fileName={`${routepoint}.tsx`} code={code2} />
              </ComponentSource>
            </Dependencies>
            <Dependencies
              step={4}
              title="Update the import paths to match your project setup"
            ></Dependencies>
          </>
        )}
        {/* <PropsTable propsData={footerProps} /> */}
        <ComponentNavigation previous={previous} next={next} />
      </MainContentContainer>
    </>

  );
};

export default FooterPreview;