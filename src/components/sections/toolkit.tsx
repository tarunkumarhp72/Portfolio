import { Section } from "@/components/layout/section";
import { toolkit } from "@/data/profile";

export function ToolkitSection() {
  return (
    <Section
      id="toolkit"
      index="04"
      title="What I work with"
      description="A deliberately short list. Depth in a few tools beats a wall of logos."
    >
      <div className="grid gap-px border border-line bg-line md:grid-cols-3">
        {toolkit.map((group) => (
          <div key={group.group} className="bg-paper p-6 sm:p-7">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-lg tracking-[-0.02em]">
                {group.group}
              </h3>
            </div>
            <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted-foreground">
              {group.caption}
            </p>

            <ul className="mt-6">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-3 border-t border-line py-2.5"
                >
                  <span className="text-sm text-ink">{item.name}</span>
                  <span className="flex items-center gap-2 text-right">
                    {item.note && (
                      <span className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-muted-foreground">
                        {item.note}
                      </span>
                    )}
                    <span className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-signal-deep">
                      {item.level}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-5 max-w-[62ch] text-xs leading-relaxed text-muted-foreground">
        &ldquo;Core&rdquo; means day-to-day work. &ldquo;Certified&rdquo; means
        a credential or formal training behind it. &ldquo;Working&rdquo; means
        I have used it in practice, without claiming mastery.
      </p>
    </Section>
  );
}
