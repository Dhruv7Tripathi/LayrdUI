import React from 'react'
import Link from 'next/link'
const Cta = () => {
  return (
    <section className="text-white py-12 px-6 md:px-16">
      <div className="max-w-8xl justify-center items-center dark:bg-neutral-950 mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 border border-neutral-700 border-dashed rounded-lg overflow-hidden">

        <div className="p-8 flex flex-col">
          <h2 className="text-3xl md:text-3xl font-bold leading-snug">
            Want a professional, extraordinary website tailored to your needs? {" "}
            <span className="text-white font-extrabold">Get in touch</span>
          </h2>
          <p className="mt-4 text-gray-300">
            We&apos;ve helped thousands of <span className="text-white font-serif">founders and teams</span> build their products
            and apps from scratch, and we can help you too.
          </p>
          <Link href="https://twitter.com/dhruvtripathi77">
            <button className="mt-6 inline-block bg-white text-black font-medium px-6 py-3 rounded-lg shadow hover:bg-gray-200 transition">
              Talk to us
            </button>
          </Link>
        </div>

        <div className="bg-black border-l dark:bg-neutral-950 border-neutral-800 p-8 flex flex-col justify-center">
          <p className="text-neutral-300">
            Layrd literally took our requirements and quite literally ran with them.
            To anyone reading this – I can&apos;t recommend Layrd enough, your job will be done exceptionally well,
            and you will be delighted with the end result.
          </p>
          <p className="mt-6 font-bold text-white">Rhaegar</p>
          <p className="text-gray-400 text-sm">Founder – Codister.in</p>
        </div>

      </div>
    </section>

  )
}

export default Cta
