// "use client";
// import React, { useState } from "react";
// import Dependencies from "@/components/content/dependencies";
// import {
//   democode,
//   title,
//   description,
//   routepoint,
//   commandMap,
//   utilcode,
//   packagesMap
// } from "./_footer/show-code";
// import ToggleButtonGroup from "@/components/content/togglebuttongroup";
// import MainTitle from "@/components/content/maintitle";
// import PreviewComponentContainer from "@/components/content/previewcomponentcontainer";
// import MainContentContainer from "@/components/content/maincontentcontainer";
// import { CommandBlock } from "@/components/code/command-block";
// import ToggleManualCli from "@/components/content/togglemanualcli";
// import { CodeBlock } from "@/components/code/CodeBlock";
// import { Footer } from "./_footer/footer";
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion"
// export default function FooterPreview() {

//   const [sourceCode1, setSourceCode1] = useState(false);
//   const [sourceManual1, setSourceManual1] = useState(true);
//   // const [sourceCode2, setSourceCode2] = useState(false);
//   // const [sourceManual2, setSourceManual2] = useState(true);

//   // const nav1 = getNavigationFeaturedItems(title);
//   // const nav2 = getNavigationFeaturedItems(title2);

//   return (
//     <>
//       <MainContentContainer>
//         <MainTitle title={title} description={description} />
//         <Accordion type="single" collapsible>
//           <AccordionItem value="item-1" className="dark:bg-neutral-900 bg-neutral-50 p-3 mt-4 mb-4 rounded-lg border border-neutral-200 dark:border-neutral-800">
//             <AccordionTrigger className="text-3xl ">Installation</AccordionTrigger>
//             <AccordionContent>
//               <Dependencies step={1} title="Install the packages">
//                 <CommandBlock
//                   npmCommand={packagesMap.npm}
//                   pnpmCommand={packagesMap.pnpm}
//                   yarnCommand={packagesMap.yarn}
//                   bunCommand={packagesMap.bun}
//                 />
//               </Dependencies>
//               <Dependencies step={2} title="Add util file">
//                 <CodeBlock fileName="lib/util.ts" code={utilcode} />
//               </Dependencies>
//             </AccordionContent>
//           </AccordionItem>
//         </Accordion>
//         <ToggleButtonGroup
//           sourceCode={sourceCode1}
//           setSourceCode={setSourceCode1}
//           routepoint={routepoint}
//         />
//         {!sourceCode1 ? (
//           <PreviewComponentContainer>
//             <Footer />
//           </PreviewComponentContainer>
//         ) : (
//           <CodeBlock
//             fileName={`${title.replace(/\s+/g, "")}Example.tsx`}
//             code={democode}
//           />
//         )}
//         {/* <ToggleManualCli
//           sourceManual={sourceManual1}
//           setSourceManual={setSourceManual1}
//         /> */}
//         {/* {!sourceManual1 ? ( */}
//         <ToggleManualCli
//           sourceManual={sourceManual1}
//           setSourceManual={setSourceManual1}
//         />
//         <CommandBlock
//           npmCommand={commandMap.npm}
//           pnpmCommand={commandMap.pnpm}
//           yarnCommand={commandMap.yarn}
//           bunCommand={commandMap.bun}
//         />
//       </MainContentContainer>
//     </>
//   );
// };
"use client";
import React, { useState } from "react";
import Dependencies from "@/components/content/dependencies";
import {
  democode as democode1,
  title as title1,
  description as description1,
  routepoint as routepoint1,
  commandMap as commandMap1,
  utilcode as utilcode1,
  packagesMap as packagesMap1
} from "./_footer/show-code";

import {
  democode as democode2,
  title as title2,
  description as description2,
  routepoint as routepoint2,
  commandMap as commandMap2,
} from "./_footer/show-code";

import ToggleButtonGroup from "@/components/content/togglebuttongroup";
import MainTitle from "@/components/content/maintitle";
import PreviewComponentContainer from "@/components/content/previewcomponentcontainer";
import MainContentContainer from "@/components/content/maincontentcontainer";
import { CommandBlock } from "@/components/code/command-block";
import ToggleManualCli from "@/components/content/togglemanualcli";
import { CodeBlock } from "@/components/code/CodeBlock";
import { Footer as Footer1 } from "./_footer/footer";
import { Footer as Footer2 } from "./_footer/footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FooterPreview() {
  const [sourceCode1, setSourceCode1] = useState(false);
  const [sourceManual1, setSourceManual1] = useState(true);

  const [sourceCode2, setSourceCode2] = useState(false);
  const [sourceManual2, setSourceManual2] = useState(true);

  return (
    <MainContentContainer>
      {/* Installation Section (Only once) */}
      <MainTitle title="Footers" description="Explore different footer designs." />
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
      <MainTitle title={title1} description={description1} />
      <ToggleButtonGroup
        sourceCode={sourceCode1}
        setSourceCode={setSourceCode1}
        routepoint={routepoint1}
      />
      {!sourceCode1 ? (
        <PreviewComponentContainer>
          <Footer1 />
        </PreviewComponentContainer>
      ) : (
        <CodeBlock
          fileName={`${title1.replace(/\s+/g, "")}Example.tsx`}
          code={democode1}
        />
      )}
      <ToggleManualCli sourceManual={sourceManual1} setSourceManual={setSourceManual1} />
      <CommandBlock
        npmCommand={commandMap1.npm}
        pnpmCommand={commandMap1.pnpm}
        yarnCommand={commandMap1.yarn}
        bunCommand={commandMap1.bun}
      />

      {/* ===== Footer 2 ===== */}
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
      <ToggleManualCli sourceManual={sourceManual2} setSourceManual={setSourceManual2} />
      <CommandBlock
        npmCommand={commandMap2.npm}
        pnpmCommand={commandMap2.pnpm}
        yarnCommand={commandMap2.yarn}
        bunCommand={commandMap2.bun}
      />
    </MainContentContainer>
  );
}
