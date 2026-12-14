import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { useLang } from "./i18n/LanguageProvider";
import { ui } from "./i18n/strings";

export default function App() {
  const { t } = useLang();

  return (
    <div className="min-h-dvh bg-page text-ink">
      {/* Skip link for keyboard users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        {t(ui.skipToContent)}
      </a>

      <Navbar />
      <Sidebar />

      {/* Desktop: content sits to the right of the fixed 20rem sidebar */}
      <div className="lg:pl-80">
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
      </div>
    </div>
  );
}
