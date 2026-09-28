import PageMeta from "../components/common/PageMeta";

export default function SamplePage() {
  return (
    <>
      <PageMeta
        title="Home"
        description="ADYANTA Technologies Pvt. Ltd. — custom software development, enterprise applications, AI automation, cloud, cybersecurity and digital transformation solutions."
      />

      <main className="min-h-screen bg-background">
        <section
          aria-labelledby="home-page-heading"
          className="bg-background py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-4xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">
                ADYANTA Technologies
              </p>

              <h1
                id="home-page-heading"
                className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
              >
                Build Smarter. Grow Faster.
              </h1>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
                Custom software development, enterprise applications,
                AI automation, cloud, cybersecurity and digital
                transformation solutions for modern organizations.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}