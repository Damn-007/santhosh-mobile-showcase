import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Bell,
  Code2,
  Database,
  Layers,
  Radio,
  Rocket,
  Server,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { ScrollGallery } from "@/components/portfolio/ScrollGallery";
import { HeroIcons } from "@/components/portfolio/icons";
import {
  contact,
  education,
  experience,
  links,
  projects,
  stackGroups,
  type Project,
} from "@/content/portfolio";

const title = "Santhosh Kumar — Flutter Developer & Mobile Application Engineer";
const description =
  "Flutter Developer with 2+ years of experience building cross-platform apps: blockchain, real-time communication, crypto exchanges and multi-chain wallets.";

// Public address of the site, used for the canonical link.
const siteUrl = "https://santhosh-mobile-showcase.lovable.app/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: siteUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: contact.name,
          jobTitle: "Flutter Developer",
          url: siteUrl,
          email: `mailto:${contact.email}`,
          telephone: contact.phoneHref,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Pudukkottai",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
          worksFor: { "@type": "Organization", name: experience.company },
          sameAs: [links.github, links.linkedin],
        }),
      },
    ],
  }),
  component: Index,
});

const nav = [
  { label: "Exp", href: "#exp" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "#resume" },
];

const stackIcons: Record<string, LucideIcon> = {
  Programming: Code2,
  "State Management": Workflow,
  Architecture: Layers,
  "Backend & Networking": Server,
  "Real-Time Communication": Radio,
  Storage: Database,
  Notifications: Bell,
  "Developer Tools": Wrench,
  Deployment: Rocket,
};

const shell = "mx-auto w-full max-w-[920px] px-6";
const quietLink =
  "label-caps text-muted-foreground transition-colors duration-300 hover:text-foreground";

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#content"
        className="label-caps sr-only rounded-md border border-border bg-background px-4 py-2 text-foreground focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-[70]"
      >
        Skip to content
      </a>
      <div className="page-frame" aria-hidden="true" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
        <div className={`${shell} flex flex-wrap items-center justify-between gap-x-6 py-2`}>
          <a href="#top" className="py-2 text-[13px] font-medium tracking-tight text-foreground">
            Santhosh Kumar<span className="text-muted-foreground">.</span>
          </a>
          <nav aria-label="Sections" className="flex items-center gap-5 sm:gap-7">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className={`${quietLink} py-2 text-subtle`}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section
          id="content"
          className={`${shell} flex min-h-dvh flex-col justify-center pt-28 pb-20`}
        >
          <h1 className="display text-[clamp(2.25rem,6.2vw,4.25rem)] text-foreground">
            Flutter Developer
            <br />
            <span className="text-subtle">&amp;</span> Mobile Application Engineer
          </h1>
          <p className="mt-8 max-w-[620px] text-[17px] leading-[1.65] text-muted-foreground">
            Building scalable cross-platform mobile applications with Flutter and Dart. Experienced
            in blockchain applications, real-time communication platforms, cryptocurrency exchanges,
            multi-chain wallets and backend integrations.
          </p>
          <p className="mt-4 text-[17px] leading-[1.65] text-muted-foreground">
            <span className="text-foreground">2+ Years</span> of Professional Experience
          </p>
          <div className="mt-10">
            <HeroIcons />
          </div>
          <a
            href="#work"
            className="group mt-12 inline-flex w-fit items-center gap-2 text-xs tracking-wide text-foreground uppercase"
          >
            View selected work
            <ArrowRight
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </a>
        </section>

        <Section id="exp" label="Experience">
          <h2 className="display text-3xl sm:text-4xl">{experience.company}</h2>
          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-muted-foreground">
            <span className="text-foreground">{experience.role}</span>
            <span>{experience.duration}</span>
            <span>{experience.location}</span>
          </div>
          <ul className="mt-10 border-t border-border">
            {experience.points.map((point, i) => (
              <li
                key={point}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-b border-border py-5"
              >
                <span className="label-caps pt-1 text-subtle">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] leading-relaxed text-muted-foreground">{point}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="work" label="Selected Work">
          <h2 className="display text-3xl sm:text-4xl">
            Eight applications across communication, fintech and commerce.
          </h2>
        </Section>
        <div className={shell}>
          {projects.map((project, i) => (
            <ProjectEntry key={project.name} project={project} index={i} />
          ))}
        </div>

        <Section id="stack" label="Tech Stack" heading>
          <div className="grid gap-x-12 sm:grid-cols-2">
            {stackGroups.map((group) => {
              const Icon = stackIcons[group.title] ?? Code2;
              return (
                <div key={group.title} className="border-t border-border py-7">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    <h3 className="label-caps">{group.title}</h3>
                  </div>
                  <p className="mt-4 text-[17px] leading-relaxed tracking-tight text-foreground">
                    {group.items.map((item, idx) => (
                      <span key={item}>
                        {idx > 0 && <span className="text-subtle"> · </span>}
                        {item}
                      </span>
                    ))}
                  </p>
                </div>
              );
            })}
          </div>
        </Section>

        <Section id="education" label="Education">
          <h2 className="display text-3xl sm:text-4xl">{education.degree}</h2>
          <p className="mt-5 text-[15px] text-muted-foreground">{education.school}</p>
          <div className="mt-2 flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-muted-foreground">
            <span>{education.years}</span>
            <span>
              CGPA: <span className="text-foreground">{education.cgpa}</span>
            </span>
          </div>
        </Section>

        <Section id="contact" label="Contact">
          <h2 className="display text-[clamp(2.25rem,6.2vw,4.25rem)]">Let&rsquo;s Work Together</h2>
          <dl className="mt-12 border-t border-border">
            <Row term="Name">{contact.name}</Row>
            <Row term="Email">
              <a href={`mailto:${contact.email}`} className="break-all hover:text-foreground">
                {contact.email}
              </a>
            </Row>
            <Row term="Phone">
              <a href={`tel:${contact.phoneHref}`} className="hover:text-foreground">
                {contact.phone}
              </a>
            </Row>
            <Row term="Location">{contact.location}</Row>
          </dl>

          <div id="resume" className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5">
            <ActionLink href={`mailto:${contact.email}`} label="Email Me" />
            <ActionLink href={links.github} label="GitHub" external />
            <ActionLink
              href={links.linkedin}
              label="LinkedIn"
              external
              icon={
                <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              }
            />
            <ActionLink
              href={links.resume}
              label="Download Resume"
              download={links.resumeFileName}
            />
          </div>
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className={`${shell} flex flex-wrap justify-between gap-2 py-8`}>
          <span className="label-caps text-subtle">Santhosh Kumar B</span>
          <span className="label-caps text-subtle">Flutter Developer</span>
        </div>
      </footer>
    </div>
  );
}

function Section({
  id,
  label,
  heading,
  children,
}: {
  id: string;
  label: string;
  /** Render the label as the section's heading when the section has no large title of its own. */
  heading?: boolean;
  children: ReactNode;
}) {
  const Label = heading ? "h2" : "p";
  return (
    <section id={id} className={`${shell} pt-28 pb-4 sm:pt-36`}>
      <Label className="label-caps mb-8 text-subtle">{label}</Label>
      {children}
    </section>
  );
}

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_minmax(0,1fr)] border-b border-border py-5 sm:grid-cols-[10rem_minmax(0,1fr)]">
      <dt className="label-caps pt-1 text-subtle">{term}</dt>
      <dd className="text-[17px] tracking-tight text-muted-foreground">{children}</dd>
    </div>
  );
}

function ActionLink({
  href,
  label,
  external,
  download,
  icon,
}: {
  href: string;
  label: string;
  external?: boolean;
  download?: string;
  icon?: ReactNode;
}) {
  if (!href) {
    return (
      <span className="label-caps text-subtle" title="Link not added yet" aria-disabled="true">
        {label}
      </span>
    );
  }
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...(download ? { download } : {})}
      className="group inline-flex items-center gap-2 text-xs tracking-wide text-foreground uppercase"
    >
      {icon}
      {label}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
      <ArrowRight
        className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
        strokeWidth={1.5}
      />
    </a>
  );
}

function ProjectEntry({ project, index }: { project: Project; index: number }) {
  return (
    <article className="mt-16 border-t border-border pt-12 sm:mt-24">
      <div className="grid gap-4 sm:grid-cols-[4rem_minmax(0,1fr)]">
        <span className="label-caps pt-2 text-subtle">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3 className="display text-3xl sm:text-[2.5rem]">{project.name}</h3>
          <p className="label-caps mt-4 text-muted-foreground">{project.category}</p>
          <p className="mt-8 max-w-[640px] text-[17px] leading-[1.65] text-muted-foreground">
            {project.overview}
          </p>

          <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-14">
            <div className="space-y-10">
              <div>
                <h4 className="label-caps text-subtle">Key Features</h4>
                <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-foreground">
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="label-caps text-subtle">Technologies</h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <h4 className="label-caps text-subtle">Technical Contributions</h4>
              <ul className="mt-4 border-t border-border">
                {project.contributions.map((c) => (
                  <li
                    key={c}
                    className="border-b border-border py-3 text-[15px] leading-relaxed text-muted-foreground"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {project.shots && <ScrollGallery title={project.name} shots={project.shots} />}
    </article>
  );
}
