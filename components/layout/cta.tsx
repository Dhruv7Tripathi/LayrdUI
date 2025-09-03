// import Link from "next/link";

// const Cta = () => {
//   return (
//     <div className="relative overflow-hidden bg-neutral-100/[1.08] dark:bg-neutral-900/[1.08] py-12">
//       <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center space-y-6 text-center">

//         {/* Grid behind text */}
//         <div
//           className="
//           absolute inset-0
//           h-full w-full
//           pointer-events-none
//           z-0
//           opacity-30
//           [background-size:35px_35px]
//           [background-position:0_0,0_0]
//           [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]
//           [-webkit-mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]
//           bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)]
//           dark:bg-[linear-gradient(to_right,#ffffff18_1px,transparent_1px),linear-gradient(to_bottom,#ffffff18_1px,transparent_1px)]
//         "
//           aria-hidden="true"
//         />

//         {/* Text content */}
//         <h1 className="relative z-10 text-3xl md:text-4xl font-bold">
//           Want a professional, extraordinary website tailored to your needs?
//         </h1>

//         <p className="relative z-10 text-muted-foreground max-w-4xl text-base md:text-lg">
//           Our expertise ensures your vision becomes a reality, no matter the complexity.
//           Partner with us for a seamless, innovative, and impactful web experience.
//           Save time and focus on building features that matter, not reinventing the basics.
//         </p>

//         <Link
//           href="https://twitter.com/dhruvtripathi77"
//           className="relative z-10 group w-40 mt-6 flex items-center justify-center gap-2 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-neutral-50 text-black dark:bg-neutral-950 px-5 py-3 text-sm font-semibold dark:text-white shadow-[inset_0px_0px_7px_1px_#535353] transition-all duration-300 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 md:text-[1rem]"
//         >
//           <TextGlitch text="Contact me" />
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default Cta;

// function TextGlitch({ text }: { text: string }) {
//   return (
//     <div className="relative overflow-hidden group h-[1em]">
//       <span className="invisible">{text}</span>
//       <span className="absolute left-0 top-0 font-semibold transition-transform duration-500 ease-in-out group-hover:-translate-y-full">
//         {text}
//       </span>
//       <span className="absolute left-0 top-0 translate-y-full font-semibold transition-transform duration-500 ease-in-out group-hover:translate-y-0">
//         {text}
//       </span>
//     </div>
//   );
// }
import React from 'react'
import Link from 'next/link'

const Cta = () => {
  return (
    <div className=" bg-neutral-100/[1.08] dark:bg-neutral-900/[1.08] ">
      <div className="flex py-12 ml-12 mr-12 border-neutral-900 border-t-2 border-b-2 border rounded-lg shadow-xs  max-w-8xl mx-auto border-l-2 border-r-2 border-dashed sm:px-6 lg:px-8 flex-col items-center justify-center space-y-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold">
          Want a professional, extraordinary website tailored to your needs?
        </h1>

        <p className="text-muted-foreground max-w-5xl text-base md:text-lg">
          Our expertise ensures your vision becomes a reality, no matter the complexity.
          Partner with us for a seamless, innovative, and impactful web experience.
          Save time and focus on building features that matter, not reinventing the basics.
        </p>

        <Link
          href="https://twitter.com/dhruvtripathi77"
          className="group w-40 mt-6 flex items-center justify-center gap-2 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-neutral-50 text-black dark:bg-neutral-950 px-5 py-3 text-sm font-semibold dark:text-white shadow-[inset_0px_0px_7px_1px_#535353] transition-all duration-300 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50 md:text-[1rem]"
        >
          <TextGlitch text="Contact me" />
        </Link>
      </div>
    </div>
  )
}

export default Cta

function TextGlitch({ text }: { text: string }) {
  return (
    <div className="relative overflow-hidden group">
      <span className="invisible">{text}</span>
      <span className="absolute left-0 top-0 font-semibold transition-transform duration-500 ease-in-out group-hover:-translate-y-full">
        {text}
      </span>
      <span className="absolute left-0 top-0 translate-y-full font-semibold transition-transform duration-500 ease-in-out group-hover:translate-y-0">
        {text}
      </span>
    </div>
  );
}
