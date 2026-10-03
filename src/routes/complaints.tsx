import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import { FormStatus } from "../components/form-status";
import { PageShell } from "../components/page-shell";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { submitComplaint } from "../lib/api/complaints";
import { useSubmissionMachine } from "../lib/submission-machine";

const ISSUE_TYPES = ["Automation failure", "Incorrect output", "Data or access concern", "Delivery or communication", "Billing", "Other"] as const;
const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED = ["image/png", "image/jpeg", "image/webp", "application/pdf", "text/plain", "text/csv"];

const schema = z.object({
  issueType: z.enum(ISSUE_TYPES, { message: "Select an issue type." }),
  description: z.string().trim().min(20, "Describe the issue in at least 20 characters.").max(3000, "Description must be 3,000 characters or fewer."),
  attachment: z
    .instanceof(File)
    .optional()
    .refine((f) => !f || f.size <= MAX_BYTES, "Attachment must be 10 MB or smaller.")
    .refine((f) => !f || ALLOWED.includes(f.type), "Attach a PNG, JPG, WEBP, PDF, TXT, or CSV file."),
});

type Errors = Partial<Record<"issueType" | "description" | "attachment", string>>;

export const Route = createFileRoute("/complaints")({
  head: () => ({ meta: [
    { title: "Complaints — Aoki Labs" },
    { name: "description", content: "Report an automation issue to Aoki Labs. Tell us what happened, what you expected, and how we can put it right." },
    { property: "og:title", content: "Complaints — Aoki Labs" },
    { property: "og:description", content: "Report an automation issue. Tell us what happened and how we can put it right." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Complaints,
});

function Complaints() {
  const [issueType, setIssueType] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | undefined>();
  const [errors, setErrors] = useState<Errors>({});
  const fileRef = useRef<HTMLInputElement>(null);
  const machine = useSubmissionMachine();
  const busy = machine.state === "VALIDATING" || machine.state === "SUBMITTING";
  const touch = (key: keyof Errors) => { machine.reset(); setErrors((c) => ({ ...c, [key]: undefined })); };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    machine.validating();
    const result = schema.safeParse({ issueType: issueType || undefined, description, attachment: file });
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) { const key = issue.path[0] as keyof Errors; if (!next[key]) next[key] = issue.message; }
      setErrors(next); machine.error("CHECK THE MARKED FIELDS"); return;
    }
    setErrors({}); machine.submitting();
    try {
      await submitComplaint(result.data);
      machine.success("REPORT RECEIVED");
      setIssueType(""); setDescription(""); setFile(undefined);
      if (fileRef.current) fileRef.current.value = "";
    } catch (error) {
      machine.error(error instanceof Error ? error.message : "Submission failed. Please try again.");
    }
  };

  return <PageShell index="05" eyebrow="Complaints / Resolution" title="Something off? Say it plainly." intro="Report an automation issue. Tell us what happened, what you expected, and how we can put it right." accent="coral">
    <form onSubmit={onSubmit} noValidate className="mt-14 max-w-4xl border border-border bg-background">
      <fieldset className="border-b border-border p-4 md:p-5" disabled={busy}>
        <legend className="sr-only">Issue type</legend>
        <p className="font-mono text-[9px] font-semibold uppercase">Issue Type</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {ISSUE_TYPES.map((type) => (
            <label key={type} className={`flex min-h-12 cursor-pointer items-center border px-3 font-mono text-[9px] uppercase transition-colors ${issueType === type ? "border-foreground bg-coral text-primary-foreground" : "border-border hover:bg-apricot"}`}>
              <input type="radio" name="issueType" value={type} checked={issueType === type} onChange={() => { setIssueType(type); touch("issueType"); }} className="sr-only" />
              {type}
            </label>
          ))}
        </div>
        {errors.issueType && <p className="mt-2 text-xs text-coral">{errors.issueType}</p>}
      </fieldset>
      <div className="border-b border-border p-4 md:p-5">
        <Label htmlFor="description" className="font-mono text-[9px] uppercase">Description</Label>
        <Textarea id="description" value={description} onChange={(e) => { setDescription(e.target.value); touch("description"); }} maxLength={3000} rows={7} disabled={busy} aria-invalid={Boolean(errors.description)} placeholder="What happened, when, and what did you expect instead?" className="mt-3 rounded-none" />
        {errors.description && <p className="mt-2 text-xs text-coral">{errors.description}</p>}
      </div>
      <div className="border-b border-border p-4 md:p-5">
        <Label htmlFor="attachment" className="font-mono text-[9px] uppercase">Attachment / Optional</Label>
        <input ref={fileRef} id="attachment" type="file" accept={ALLOWED.join(",")} disabled={busy} aria-invalid={Boolean(errors.attachment)} onChange={(e) => { setFile(e.target.files?.[0]); touch("attachment"); }} className="mt-3 block w-full border border-border p-3 font-mono text-[10px] file:mr-4 file:border-0 file:bg-foreground file:px-3 file:py-2 file:font-mono file:text-[9px] file:text-primary-foreground" />
        <p className="mt-2 font-mono text-[8px] text-muted-foreground">PNG / JPG / WEBP / PDF / TXT / CSV — MAX 10 MB</p>
        {errors.attachment && <p className="mt-2 text-xs text-coral">{errors.attachment}</p>}
      </div>
      <div className="grid gap-3 p-4 md:grid-cols-[1fr_auto] md:p-5">
        <FormStatus state={machine.state} message={machine.message} />
        <Button type="submit" disabled={busy} className="h-auto min-h-12 rounded-none bg-coral px-6 font-mono text-[10px] text-primary-foreground hover:bg-coral/90">{machine.state === "SUBMITTING" ? "SENDING…" : "SUBMIT REPORT ↗"}</Button>
      </div>
    </form>
    <a href="mailto:complaints@aoki-labs.com" className="mt-6 inline-flex border-b border-foreground pb-1 font-mono text-[9px]">EMAIL INSTEAD / COMPLAINTS@AOKI-LABS.COM ↗</a>
  </PageShell>;
}
