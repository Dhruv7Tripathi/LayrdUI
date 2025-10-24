"use client";
import React, { useState } from "react";
// import Dependencies from "@/components/content/dependencies";
import {
  // code,
  democode,
  title,
  description,
  routepoint,
  commandMap,
  // utilcode,
  // packagesMap
} from "./_heroSection/show-code";
import ToggleButtonGroup from "@/components/content/togglebuttongroup";
import MainTitle from "@/components/content/maintitle";
import PreviewComponentContainer from "@/components/content/previewcomponentcontainer";
import MainContentContainer from "@/components/content/maincontentcontainer";
// import ComponentNavigation from "@/components/layout/componentnavigation";
// import { getNavigationFeaturedItems } from "@/lib/getNavigationFeaturedItems";
// import { ComponentSource } from "@/components/code/componentsource";
import { CommandBlock } from "@/components/code/command-block";
// import ToggleManualCli from "@/components/content/togglemanualcli";
import { CodeBlock } from "@/components/code/CodeBlock";
import HeroSection from "./_heroSection/heroSection";

const HeroSectionPreview = () => {
  const [sourceCode1, setSourceCode1] = useState(false);
  // const [sourceManual1, setSourceManual1] = useState(true);

  // const nav = getNavigationFeaturedItems(title);

  return (
    <>
      <MainContentContainer>
        <MainTitle title={title} description={description} />
        <ToggleButtonGroup
          sourceCode={sourceCode1}
          setSourceCode={setSourceCode1}
          routepoint={routepoint}
        />
        {!sourceCode1 ? (
          <PreviewComponentContainer>
            < HeroSection />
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
        <CommandBlock
          npmCommand={commandMap.npm}
          pnpmCommand={commandMap.pnpm}
          yarnCommand={commandMap.yarn}
          bunCommand={commandMap.bun}
        />
        {/* ) : ( */}
        {/* <> */}
        {/* <Dependencies step={1} title="Install the packages">
              <CommandBlock
                npmCommand={packagesMap.npm}
                pnpmCommand={packagesMap.pnpm}
                yarnCommand={packagesMap.yarn}
                bunCommand={packagesMap.bun}
              />
            </Dependencies> */}
        {/* <Dependencies step={2} title="Add util file">
              <CodeBlock fileName="lib/util.ts" code={utilcode} />
            </Dependencies>
            <Dependencies step={3} title="Copy and paste the following code into your project">
              <ComponentSource>
                <CodeBlock fileName={`${routepoint}.tsx`} code={code} />
              </ComponentSource>
            </Dependencies>
            <Dependencies step={4} title="Update the import paths to match your project setup" /> */}
        {/* </> */}
        {/* )} */}
        {/* <ComponentNavigation previous={nav.previous} next={nav.next} /> */}
      </MainContentContainer>

    </>
  );
};

export default HeroSectionPreview;
