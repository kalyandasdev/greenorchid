import Hero1, { Nav1 } from "@/components/demo1/Hero1";
import { Dining1, Footer1, Gallery1, Intro1, Location1, Spa1, Suites1 } from "@/components/demo1/Sections1";
import Services1 from "@/components/demo1/Services1";
import { D1_ROOT_ID, D1_THEME_SCRIPT } from "@/components/demo1/theme";

/** Home page: clean bright theme by default, with a cinematic dark version (toggle in the navbar). */
export default function Home() {
  return (
    // data-theme may be set by the script below before React hydrates, hence suppressHydrationWarning
    <div id={D1_ROOT_ID} data-theme="light" suppressHydrationWarning className="d1 overflow-x-clip bg-d1-bg text-d1-text">
      <script dangerouslySetInnerHTML={{ __html: D1_THEME_SCRIPT }} />
      <Nav1 />
      <main className="flex-1">
        <Hero1 />
        <Intro1 />
        <Suites1 />
        <Dining1 />
        <Spa1 />
        <Services1 />
        <Gallery1 />
        <Location1 />
      </main>
      <Footer1 />
    </div>
  );
}
