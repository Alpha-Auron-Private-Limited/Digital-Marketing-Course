import { useState } from "react";
import { ExternalLink, Mail, MapPin, Navigation, Phone } from "lucide-react";
import signboard from "../assets/signboard.webp";
import { ACADEMY } from "../data/academy";
import { useInView } from "../hooks";
import { Reveal, SectionTag } from "./ui";

function MapPanel() {
  const [ref, near] = useInView<HTMLDivElement>({ rootMargin: "400px 0px", threshold: 0 });
  const [loaded, setLoaded] = useState(false);
  return (
    <div ref={ref} className="relative h-full min-h-[26rem] overflow-hidden rounded-[2rem] border-2 border-ink bg-butter">
      {!loaded && (
        <div className="absolute inset-0 grid place-items-center p-6 text-center">
          <div>
            <MapPin aria-hidden="true" className="mx-auto size-10" />
            <p className="mt-3 font-extrabold">Loading map…</p>
            <a href={ACADEMY.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-bold underline">
              Open in Google Maps instead
            </a>
          </div>
        </div>
      )}
      {near && (
        <iframe
          src={ACADEMY.mapsEmbedUrl}
          title="Map showing Alpha Auron Academy, Punganur"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoaded(true)}
          className="map-mono relative size-full border-0"
          allowFullScreen
        />
      )}
    </div>
  );
}

export function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className="bg-cream py-20 sm:py-28">
      <div className="wrap-site">
        <SectionTag index="12">Training centre location</SectionTag>
        <Reveal>
          <h2 id="location-title" className="display mt-8 text-[clamp(3.2rem,8vw,7.2rem)]">
            Learn in person in <span className="bg-gold px-[0.08em]">Punganur</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal from="left" className="flex flex-col lg:col-span-5">
            <p className="display text-3xl">{ACADEMY.name}</p>
            <address className="mt-4 flex gap-3 text-lg leading-relaxed font-semibold not-italic">
              <MapPin aria-hidden="true" className="mt-1.5 size-5 shrink-0" />
              <span>
                {ACADEMY.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </address>
            <ul className="mt-6 divide-y divide-ink/20 border-y-2 border-ink">
              <li>
                <a href={ACADEMY.phoneHref} className="flex items-center gap-3 py-3 font-extrabold hover:bg-butter">
                  <Phone aria-hidden="true" className="size-5" />
                  {ACADEMY.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${ACADEMY.email}`} className="flex items-center gap-3 py-3 font-extrabold break-all hover:bg-butter">
                  <Mail aria-hidden="true" className="size-5 shrink-0" />
                  {ACADEMY.email}
                </a>
              </li>
            </ul>
            <a href={ACADEMY.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-6 sm:self-start">
              <Navigation aria-hidden="true" className="size-4" />
              Get directions
              <ExternalLink aria-hidden="true" className="size-3.5" />
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>
            <figure className="photo-frame mt-8 -rotate-1 overflow-hidden rounded-3xl border-[10px] border-white bg-white shadow-[0_30px_50px_-30px_rgba(23,23,23,0.5)]">
              <div className="overflow-hidden rounded-xl">
                <img
                  src={signboard}
                  alt="Alpha Auron signboard with the office address at the entrance in Punganur"
                  width={640}
                  height={445}
                  loading="lazy"
                  className="photo-mono w-full"
                />
              </div>
              <figcaption className="px-1 pt-2 text-sm font-extrabold">Look for this signboard at the entrance</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-7">
            <MapPanel />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
