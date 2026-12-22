import { Admission } from "./components/Admission";
import { Brief } from "./components/Brief";
import { Certificates } from "./components/Certificates";
import { Commitments } from "./components/Commitments";
import { Curriculum } from "./components/Curriculum";
import { Faq } from "./components/Faq";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";
import { AnnouncementBar, Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Lab } from "./components/Lab";
import { Location } from "./components/Location";
import { Marquee } from "./components/Marquee";
import { Offer } from "./components/Offer";
import { Outcomes } from "./components/Outcomes";
import { Packages } from "./components/Packages";
import { Process } from "./components/Process";
import { Projects } from "./components/Projects";
import { Toolbox } from "./components/Toolbox";
import { Training } from "./components/Training";
import { ErrorBoundary, FloatingActions, StructuredData } from "./components/Utilities";
import { AdmissionProvider } from "./context/admission";

export default function App() {
  return (
    <ErrorBoundary>
      <AdmissionProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-bold focus:text-cream"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Header />
        <main id="main">
          <Hero />
          <Marquee />
          <Brief />
          <Process />
          <Lab />
          <Packages />
          <Offer />
          <Curriculum />
          <Outcomes />
          <Projects />
          <Toolbox />
          <Certificates />
          <Training />
          <Location />
          <Commitments />
          <Admission />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
        <FloatingActions />
        <StructuredData />
      </AdmissionProvider>
    </ErrorBoundary>
  );
}
