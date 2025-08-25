import React from 'react'
import Link from 'next/link'

const Cta = () => {
  return (
    <div className="py-24 mt-6 ml-24 mr-24 px-24 mb-20  border-neutral-900 border-t-2 border-b-2 border border-l-2 border-r-2 border-dashed sm:px-6 lg:px-8 bg-neutral-100/[1.08] dark:bg-neutral-900/[1.08] rounded-lg shadow-xs  max-w-8xl mx-auto">
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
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
