import { Section } from "@/components/layout/section";
import { awards, certifications, education } from "@/data/profile";

export function CredentialsSection() {
  return (
    <Section
      id="credentials"
      index="05"
      title="The record"
      description="Education, recognition, and the certificates that back the toolkit."
    >
      <div>
        <p className="eyebrow text-muted-foreground">Education</p>
        <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2">
          {education.map((entry) => (
            <div key={entry.qualification} className="bg-paper p-6 sm:p-7">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-signal-deep">
                {entry.period}
              </p>
              <h3 className="mt-2 font-display text-xl leading-tight tracking-[-0.02em]">
                {entry.qualification}
              </h3>
              <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
                {entry.institution}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
            <p className="eyebrow text-muted-foreground">Recognition</p>
            <p className="font-mono text-[0.65rem] tabular-nums text-muted-foreground">
              {String(awards.length).padStart(2, "0")}
            </p>
          </div>
          <ol>
            {awards.map((award) => (
              <li key={award.title} className="border-b border-line py-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-sm font-medium text-ink">
                    {award.title}
                  </h3>
                  <span className="shrink-0 font-mono text-[0.65rem] tabular-nums text-muted-foreground">
                    {award.date}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{award.organisation}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
            <p className="eyebrow text-muted-foreground">Certifications</p>
            <p className="font-mono text-[0.65rem] tabular-nums text-muted-foreground">
              {String(certifications.length).padStart(2, "0")}
            </p>
          </div>
          <ol>
            {certifications.map((cert) => (
              <li
                key={`${cert.title}-${cert.date}`}
                className="grid grid-cols-[3.25rem_1fr] items-baseline gap-3 border-b border-line py-2.5 sm:grid-cols-[4rem_1fr_auto] sm:gap-4"
              >
                <span className="font-mono text-[0.65rem] tabular-nums text-muted-foreground">
                  {cert.date}
                </span>
                <span className="text-sm leading-snug text-ink">
                  {cert.title}
                </span>
                <span className="col-start-2 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-muted-foreground sm:col-start-auto sm:text-right">
                  {cert.issuer}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
