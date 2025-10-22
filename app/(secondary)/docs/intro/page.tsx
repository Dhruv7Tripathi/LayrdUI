export default function IntroductionPage() {
  return (
    <article className="container mx-auto max-w-6xl py-6 lg:pl-8">
      <div className="space-y-8">
        {/* Header */}
        <div id="introduction" className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Introduction
          </h1>
          <p className="leading-relaxed text-muted-foreground">
            <em>LayrdUI: UI blocks and templates for rapid development.</em> Effortlessly add modular components and ready-made templates to your app, accelerating your workflow at any scale.
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-6 text-base leading-relaxed">
          <p>
            LayrdUI is a library of flexible, production-ready UI block components and templates you can <strong>copy and paste</strong> directly into your projects. Each block is <em>customizable</em>, <em>accessible</em>, and <em>open-source</em>.
          </p>

          <p>
            Unlike traditional component libraries, LayrdUI provides both atomic UI blocks and complete templates, empowering you to build unique, scalable interfaces without being locked into a specific dependency or design system.
          </p>

          <div className="pt-4">
            <h2 className="mb-4 text-xl font-semibold text-foreground">
              What makes LayrdUI different?
            </h2>

            <p className="mb-4">
              LayrdUI is not distributed as an installable npm package. Instead, you <strong>select only the blocks or templates you need</strong> and integrate them by copying and pasting into your codebase. This gives you <em>full control over customization</em> and ensures the UI fits seamlessly into your application.
            </p>

            <p
              id="philosophy"
              className="border-l-2 border-border pl-4 italic text-muted-foreground"
            >
              Use LayrdUI as a foundation for building your own tailored component libraries and page templates.
            </p>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="space-y-4 border-t border-border pt-8">
          <h2 className="text-2xl font-bold tracking-tight">Philosophy</h2>

          <div className="space-y-4 text-base leading-relaxed">
            <p>
              We believe that <em>excellent design</em> and <em>reusable building blocks</em> are essential for delivering value in modern software. LayrdUI helps teams build <strong>trust with users</strong> by enabling consistent, high-quality interfaces.
            </p>

            <p>
              <strong className="text-destructive">Poor design</strong> can undermine your product’s credibility. LayrdUI’s curated blocks and templates help you avoid common pitfalls and present a polished, reliable experience.
            </p>

            <p>
              With LayrdUI, your team can focus on what matters—delivering features and value—while maintaining a <strong>professional and cohesive UI</strong> across your application.
            </p>
          </div>
        </div>

        {/* Integration Info */}
        <div className="space-y-4 rounded-lg bg-neutral-200/50 p-6 dark:bg-muted/50">
          <p className="text-sm text-muted-foreground">
            <strong>Designed for seamless compatibility</strong> with leading frameworks, LayrdUI empowers developers to streamline their workflow and create with ease using modular blocks and templates.
          </p>
        </div>
      </div>
    </article>
  );
}
