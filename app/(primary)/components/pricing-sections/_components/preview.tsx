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
} from "./show-code";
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
import { PricingSection } from "./pricing";

const PricingPreview = () => {
  const [sourceCode1, setSourceCode1] = useState(false);
  // const [sourceManual1, setSourceManual1] = useState(true);

  // const nav = getNavigationFeaturedItems(title);
  const PLANS = [
    {
      id: 'basic',
      name: 'Basic Templates',
      info: 'All the components that are freely available',
      price: {
        monthly: 0,
        yearly: Math.round(7 * 12 * (1 - 0.12)),
      },
      features: [
        { id: 'basic-f1', text: 'Up to 3 Blog posts', limit: '100 tags' },
        { id: 'basic-f2', text: 'Awesome Templates' },
        { id: 'basic-f3', text: 'React / Next.js / Tailwind CSS code snippets' },
        { id: 'basic-f4', text: 'Markdown support', tooltip: 'Export content in Markdown format' },
        { id: 'basic-f5', text: 'Contact over chat for support', tooltip: 'Get answers your questions on discord' },
        { id: 'basic-f6', text: 'AI powered suggestions', tooltip: 'Get up to 100 AI powered suggestions' },
      ],
      btn: {
        text: 'Current Plan',
        href: '#',
      },
    },
    {
      highlighted: true,
      id: 'pro',
      name: 'Custom Templates',
      info: 'For small businesses',
      price: {
        monthly: 39.99,
        yearly: Math.round(39.99 * 12 * (1 - 0.12)),
      },
      features: [
        { id: 'pro-f1', text: 'Up to 500 Blog Posts', limit: '500 tags' },
        { id: 'pro-f2', text: 'Up to 500 Transcriptions' },
        { id: 'pro-f3', text: 'Up to 500 Posts stored' },
        { id: 'pro-f4', text: 'Unlimited Markdown support', tooltip: 'Export content in Markdown format' },
        { id: 'pro-f5', text: 'SEO optimization tools' },
        { id: 'pro-f6', text: 'Priority support', tooltip: 'Get 24/7 chat support' },
        { id: 'pro-f7', text: 'AI powered suggestions', tooltip: 'Get up to 500 AI powered suggestions' },
      ],
      btn: {
        text: 'Coming Soon',
        href: '#',
      },
    },
    {
      id: 'business',
      name: 'Custom Components',
      info: 'For large organizations',
      price: {
        monthly: 99.99,
        yearly: Math.round(99.99 * 12 * (1 - 0.12)),
      },
      features: [
        { id: 'business-f1', text: 'Unlimited Blog Posts' },
        { id: 'business-f2', text: 'Unlimited Transcriptions' },
        { id: 'business-f3', text: 'Unlimited Posts stored' },
        { id: 'business-f4', text: 'Unlimited Markdown support' },
        { id: 'business-f5', text: 'SEO optimization tools', tooltip: 'Advanced SEO optimization tools' },
        { id: 'business-f6', text: 'Priority support', tooltip: 'Get 24/7 chat support' },
        { id: 'business-f7', text: 'AI powered suggestions', tooltip: 'Get up to 500 AI powered suggestions' },
      ],
      btn: {
        text: 'Coming Soon',
        href: '#',
      },
    },
  ];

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
            <PricingSection
              plans={PLANS}
              heading="Need a Custom Components?"
              description="Whether you're just starting out or growing fast, our flexible pricing has you covered — with no hidden costs."
            />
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
        {/* ) : (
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
        <ComponentNavigation previous={nav.previous} next={nav.next} /> */}
      </MainContentContainer>

    </>
  );
};

export default PricingPreview;
