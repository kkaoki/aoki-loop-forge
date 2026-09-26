import type { ReactNode } from "react";

export type LegalSection = {
  id: string;
  number: string;
  title: string;
  content: ReactNode;
};

export function LegalDocument({ documentId, sections, children }: { documentId: string; sections: LegalSection[]; children?: ReactNode }) {
  return (
    <div className="mt-16 border-t border-border">
      <div className="grid border-b border-border font-mono text-[9px] sm:grid-cols-2 lg:grid-cols-4">
        <Meta label="DOCUMENT" value={documentId} />
        <Meta label="STATUS" value="PUBLIC DRAFT" />
        <Meta label="VERSION" value="[VERSION PENDING]" />
        <Meta label="EFFECTIVE" value="[DATE PENDING]" />
      </div>
      <div className="grid lg:grid-cols-[15rem_1fr]">
        <nav aria-label="Document sections" className="border-b border-border p-5 lg:border-b-0 lg:border-r lg:p-6">
          <p className="font-mono text-[9px] font-semibold text-muted-foreground">INDEX / {String(sections.length).padStart(2, "0")}</p>
          <ol className="mt-6 space-y-3">
            {sections.map((section) => (
              <li key={section.id}><a href={`#${section.id}`} className="font-mono text-[9px] uppercase text-muted-foreground transition-colors hover:text-foreground">{section.number} / {section.title}</a></li>
            ))}
          </ol>
        </nav>
        <div>
          {children}
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 border-b border-border p-5 md:p-8">
              <p className="font-mono text-[9px] font-semibold text-coral">SECTION / {section.number}</p>
              <h2 className="mt-4 font-display text-2xl font-semibold uppercase md:text-4xl">{section.title}</h2>
              <div className="mt-6 max-w-3xl space-y-4 text-sm leading-7 text-foreground md:text-base">{section.content}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return <div className="border-b border-r border-border p-4 last:border-r-0 sm:border-b-0"><span className="text-muted-foreground">{label} / </span>{value}</div>;
}