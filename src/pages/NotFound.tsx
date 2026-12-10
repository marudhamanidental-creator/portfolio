import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Seo } from "../components/ui/Seo";
import { Illustration } from "../components/illustrations/Illustration";
import { Reveal } from "../components/animations/Reveal";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you were looking for could not be found." path="/404" noindex />
      <section className="grain flex min-h-[90svh] items-center pt-[var(--nav-h)]">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Error 404</p>
            <h1 className="mt-5 t-display">This page has been <em className="text-gold-deep">extracted.</em></h1>
            <p className="mt-8 max-w-lg t-lead">The page you were looking for does not exist or has moved. These may help instead:</p>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              {[["/", "Home"], ["/profile", "Professional profile"], ["/expertise", "Expertise"], ["/journal", "Journal"], ["/contact", "Contact"]].map(([to, l]) => (
                <li key={to}><Link to={to} className="link-draw">{l} <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden /></Link></li>
              ))}
            </ul>
          </div>
          <Reveal className="hidden text-navy/70 lg:col-span-4 lg:col-start-9 lg:block">
            <Illustration name="wisdom" className="w-full" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
