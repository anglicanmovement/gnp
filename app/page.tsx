import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <section className="mx-auto flex min-h-dvh max-w-(--container-content) flex-col items-start justify-center px-6 py-32 md:px-8">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.07em] text-(--color-secondary-dark)">
            Wellington · Aotearoa New Zealand
          </p>
          <h1 className="font-display text-[40px] leading-[1.1] text-(--color-ink) md:text-[56px]">
            Navbar preview
          </h1>
          <p className="mt-4 max-w-prose text-[--text-body] text-(--color-stone)">
            Scroll the page to see the sticky navbar pick up its blurred linen
            backing and hairline border. Resize below 768px to see the mobile
            menu.
          </p>
          {/* Spacer so there's something to scroll past */}
          <div className="h-[160vh]" aria-hidden />
        </section>
      </main>
    </>
  );
}
