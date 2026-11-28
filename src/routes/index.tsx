import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, Mail, Phone, MapPin, Linkedin, Menu, X, GraduationCap, Briefcase, Users, Award, Languages } from "lucide-react";
import { AuthButton } from "@/components/AuthButton";
import portrait from "@/assets/faria-portrait.png.asset.json";
import { education, experience, activities, skills, certifications, languages, contact } from "@/lib/cv";

const TITLE = "Faria Aziz Rifa — BBA Graduate, Management Information Systems";
const DESC =
  "Faria Aziz Rifa is a BBA graduate in Management Information Systems from the University of Dhaka, with HR internship, AI data and event coordination experience.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Faria Aziz Rifa",
          jobTitle: "BBA Graduate, Management Information Systems",
          email: `mailto:${contact.email}`,
          alumniOf: "University of Dhaka",
          sameAs: [contact.linkedin],
        }),
      },
    ],
  }),
  component: Index,
});

const NAV = [
  ["about", "About"],
  ["education", "Education"],
  ["experience", "Experience"],
  ["activities", "Activities"],
  ["skills", "Skills"],
  ["certifications", "Certifications"],
  ["contact", "Contact"],
] as const;

const CV_HREF = "/downloads/Faria_Aziz_Rifa_CV.pdf";

function SectionHead({ icon: Icon, kicker, title }: { icon: typeof Mail; kicker: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-primary">
        <Icon className="h-4 w-4" aria-hidden /> {kicker}
      </p>
      <h2 className="mt-2 text-3xl text-foreground md:text-4xl">{title}</h2>
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-display text-xl text-foreground">
            Faria<span className="text-primary">.</span>
          </a>
          <ul className="hidden items-center gap-6 text-sm lg:flex">
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-muted-foreground transition-colors hover:text-primary">{label}</a>
              </li>
            ))}
          </ul>
          <a href={CV_HREF} download className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-maroon-deep lg:inline-flex">
            <Download className="h-4 w-4" aria-hidden /> Download CV
          </a>
          <div className="flex items-center gap-3">
          <AuthButton />
          <button className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
          </div>
        </nav>
        {open && (
          <ul className="space-y-1 border-t border-border px-5 py-4 lg:hidden">
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-2 text-foreground">{label}</a>
              </li>
            ))}
            <li>
              <a href={CV_HREF} download className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground">
                <Download className="h-4 w-4" aria-hidden /> Download CV
              </a>
            </li>
          </ul>
        )}
      </header>

      <main id="main">
        <section id="top" className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-8 md:grid-cols-[1.2fr_1fr] md:gap-12 md:py-24">
          <div className="animate-rise">
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary">BBA Graduate · MIS</p>
            <h1 className="mt-4 text-5xl leading-[1.05] text-foreground md:text-7xl">
              Faria Aziz <em className="text-primary">Rifa</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Management Information Systems graduate from the University of Dhaka, with hands-on experience in HR
              documentation, AI data work and large-scale event coordination.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CV_HREF} download className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:bg-maroon-deep">
                <Download className="h-4 w-4" aria-hidden /> Download CV
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-6 py-3 font-medium text-primary transition hover:bg-secondary">
                Get in touch
              </a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground transition hover:text-primary">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div className="animate-rise order-first mx-auto w-full max-w-56 md:order-none md:max-w-sm md:[animation-delay:150ms]">
            <div className="portrait-ring relative aspect-square overflow-hidden rounded-[2rem]">
              <img src={portrait.url} alt="Portrait of Faria Aziz Rifa" className="h-full w-full object-cover" width={500} height={500} />
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">University of Dhaka · Class of 2026</p>
          </div>
        </section>

        <section id="about" className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_2fr]">
            <SectionHead icon={Users} kicker="About" title="A little about me" />
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                Recent BBA graduate with experience in documentation, record-keeping, and coordination, gained through an
                internship, along with event planning and logistics through volunteer work. Comfortable with
                administrative and organizational tasks, and continuing to develop skills in teamwork and coordination.
                Open to opportunities across different departments.
              </p>
              <dl className="grid grid-cols-3 gap-4 border-t border-border pt-6 text-center">
                {[["2", "Professional roles"], ["2+ yrs", "Event volunteering"], ["6", "Certifications"]].map(([n, l]) => (
                  <div key={l}>
                    <dt className="sr-only">{l}</dt>
                    <dd className="font-display text-3xl text-primary">{n}</dd>
                    <dd className="mt-1 text-sm">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="education" className="mx-auto max-w-6xl px-5 py-20">
          <SectionHead icon={GraduationCap} kicker="Education" title="Academic background" />
          <div className="grid gap-5 md:grid-cols-3">
            {education.map((e) => (
              <article key={e.degree} className="rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/40">
                <p className="text-sm text-muted-foreground">{e.years}</p>
                <h3 className="mt-2 text-xl text-foreground">{e.degree}</h3>
                <p className="mt-1 text-muted-foreground">{e.school}</p>
                <p className="mt-4 inline-block rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">{e.score}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="bg-maroon-deep text-primary-foreground">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-gold">
              <Briefcase className="h-4 w-4" aria-hidden /> Experience
            </p>
            <h2 className="mb-12 mt-2 text-3xl md:text-4xl">Where I've worked</h2>
            <ol className="space-y-10 border-l border-primary-foreground/20 pl-8">
              {experience.map((x) => (
                <li key={x.org} className="relative">
                  <span className="absolute -left-[2.4rem] top-2 h-3 w-3 rounded-full bg-gold" aria-hidden />
                  <p className="text-sm text-primary-foreground/70">{x.dates}</p>
                  <h3 className="mt-1 text-2xl">{x.role} <span className="text-gold">· {x.org}</span></h3>
                  <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-primary-foreground/85">
                    {x.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="activities" className="mx-auto max-w-6xl px-5 py-20">
          <SectionHead icon={Users} kicker="Extra-curricular" title="Leadership & activities" />
          {activities.map((a) => (
            <article key={a.org} className="rounded-2xl border border-border bg-card p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-2xl text-foreground">{a.role}</h3>
                <p className="text-sm text-muted-foreground">{a.dates}</p>
              </div>
              <p className="text-primary">{a.org}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
                {a.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section id="skills" className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
            <div>
              <SectionHead icon={Award} kicker="Skills" title="What I bring" />
              <ul className="flex flex-wrap gap-3">
                {skills.map((s) => (
                  <li key={s} className="rounded-full border border-primary/30 bg-background px-4 py-2 text-foreground">{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHead icon={Languages} kicker="Languages" title="I speak" />
              <ul className="space-y-4">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-center justify-between border-b border-border pb-3">
                    <span className="font-display text-xl text-foreground">{l.name}</span>
                    <span className="text-muted-foreground">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="certifications" className="mx-auto max-w-6xl px-5 py-20">
          <SectionHead icon={Award} kicker="Certifications" title="Courses & credentials" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <li key={c.name} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-medium text-foreground">{c.name}</p>
                <p className="mt-1 text-sm text-primary">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="bg-secondary">
          <div className="mx-auto max-w-6xl px-5 py-20 text-center">
            <h2 className="text-4xl text-foreground md:text-5xl">Let's work together</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Open to opportunities across different departments. Feel free to reach out.</p>
            <ul className="mx-auto mt-10 grid max-w-3xl gap-4 text-left sm:grid-cols-2">
              <ContactItem icon={Mail} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
              <ContactItem icon={Phone} label="Phone" value={contact.phone} href={`tel:${contact.phone}`} />
              <ContactItem icon={Linkedin} label="LinkedIn" value="linkedin.com/in/fariaazizRifa" href={contact.linkedin} />
              <ContactItem icon={MapPin} label="Location" value={contact.location} />
            </ul>
            <a href={CV_HREF} download className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:bg-maroon-deep">
              <Download className="h-4 w-4" aria-hidden /> Download CV
            </a>
          </div>
        </section>
      </main>
      <footer className="py-8 text-center text-sm text-muted-foreground">© 2026 Faria Aziz Rifa</footer>
    </div>
  );
}

function ContactItem({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href?: string }) {
  const inner = (
    <>
      <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
      <span>
        <span className="block text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className="break-all text-foreground">{value}</span>
      </span>
    </>
  );
  const cls = "flex items-center gap-4 rounded-2xl bg-card p-5 transition hover:shadow-md";
  return (
    <li>
      {href ? (
        <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </li>
  );
}
