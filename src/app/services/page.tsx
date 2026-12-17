import { PageHero } from "@/components/layout/page-hero";
import { PrimaryButton } from "@/components/ui/primary-button";
import { pageMeta } from "@/lib/metadata";
import { Cloud, Code2, GitBranch, Server, ShieldCheck, Workflow } from "lucide-react";

export const metadata = pageMeta(
  "Services",
  "Professional security, cloud, DevOps, and implementation services, delivered with DevCoreBit.",
  "/services",
);

const services = [
  {
    icon: ShieldCheck,
    title: "Application & API security review",
    body: "Code and architecture review against OWASP risks, authentication and authorization testing, and a prioritized fix list your team can act on.",
    tint: "bg-[var(--pastel-lilac)]",
  },
  {
    icon: Cloud,
    title: "Cloud security baseline",
    body: "AWS, Azure, or GCP account hardening: identity, logging, network boundaries, encryption defaults, and guardrails that stay on.",
    tint: "bg-[var(--pastel-sky)]",
  },
  {
    icon: Workflow,
    title: "DevSecOps pipelines",
    body: "CI/CD with dependency scanning, secret detection, image signing, and infrastructure as code checks built into every merge.",
    tint: "bg-[var(--pastel-mint)]",
  },
  {
    icon: Server,
    title: "Kubernetes & container hardening",
    body: "Resource sizing, pod security, network policies, and runtime configuration reviewed against production workloads.",
    tint: "bg-[var(--pastel-sand)]",
  },
  {
    icon: GitBranch,
    title: "Infrastructure implementation",
    body: "Production-ready Nginx, databases, observability, and deployment setups, implemented and documented for your team.",
    tint: "bg-[var(--pastel-lilac)]",
  },
  {
    icon: Code2,
    title: "Engineering standards & training",
    body: "Coding standards, review practices, and workshops tailored to your stack, built from the same material we publish.",
    tint: "bg-[var(--pastel-sky)]",
  },
];

const process = [
  { title: "Scope", body: "A short call to understand your system, risks, and goals. You get a written scope and estimate." },
  { title: "Assess", body: "Hands-on review of code, configuration, and infrastructure with findings ranked by impact." },
  { title: "Implement", body: "Fixes delivered alongside your team, or a clear plan your engineers can execute themselves." },
  { title: "Hand over", body: "Documentation, runbooks, and a walkthrough so the improvements outlast the engagement." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero kicker="Services" title="From reading about it to running it in production.">
        When teams need hands-on help, CYBER STUDIO LAB can connect training outcomes with practical engineering work
        across security, cloud, DevOps, and implementation.
      </PageHero>
      <div className="bg-[#f7f7f8] px-5 pb-20 md:px-8 md:pb-24">
        <div className="mx-auto max-w-[1200px]">
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map(({ icon: Icon, title, body, tint }) => (
              <li key={title} className={`premium-card p-6 md:p-7 ${tint}`}>
                <Icon className="h-6 w-6 text-purple" aria-hidden="true" />
                <h2 className="mt-5 font-sans text-xl font-semibold tracking-[-0.02em] text-paper">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-mist">{body}</p>
              </li>
            ))}
          </ul>

          <section className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div>
              <p className="text-sm font-medium text-purple">How engagements work</p>
              <h2 className="mt-3 font-sans text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-[-0.03em] text-paper">
                Clear scope. Practical outcomes.
              </h2>
              <p className="mt-4 max-w-md text-mist">
                CYBER STUDIO LAB stays focused on education first. Implementation support is scoped separately so
                teaching stays practical and vendor-neutral.
              </p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {process.map((step, index) => (
                <li key={step.title} className="premium-card bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-purple">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-sans text-xl font-semibold tracking-[-0.02em] text-paper">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-mist">{step.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="relative mt-14 overflow-hidden rounded-[1.75rem] bg-[linear-gradient(145deg,#673de6_0%,#2f1c6a_55%,#1c0f45_100%)] px-6 py-10 shadow-[0_28px_70px_rgba(47,28,106,0.3)] md:flex md:items-center md:justify-between md:px-10 md:py-12">
            <div className="relative max-w-xl">
              <h2 className="font-sans text-2xl font-bold tracking-[-0.03em] text-white md:text-3xl">
                Have a project in mind?
              </h2>
              <p className="mt-2 text-sm text-white/70 md:text-base">
                Tell us about your stack and what you need. We will reply with next steps.
              </p>
            </div>
            <div className="relative mt-6 md:mt-0">
              <PrimaryButton href="/contact" tone="inverse">
                Discuss a project
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
