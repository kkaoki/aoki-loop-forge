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

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp", "application/pdf"];

const complaintSchema = z.object({
  issueType: z.string().trim().min(1, "Select an issue type."),
  description: z.string().trim().min(20, "Describe the issue in at least 20 characters.").max(2000, "Description must be 2,000 characters or fewer."),
});

const issueTypes = ["AUTOMATION FAILURE", "UNEXPECTED BEHAVIOUR", "DATA CONCERN", "ACCESS / PERMISSIONS", "SERVICE QUALITY", "OTHER"];

export const Route = createFileRoute("/complaints")({
  head: () => ({ meta: [
    { title: "Complaints — Aoki Labs" },
    { name: "description", content: "We take concerns seriously. Tell us what happened, what you expected, and how we can put it right." },
    { property: "og:title", content: "Complaints — Aoki Labs" },
    { property: "og:description", content: "We take concerns seriously. Tell us what happened, what you expected, and how we can put it right." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Complaints,
});

function Complaints() {
  const [issueType, setIssueType] = useState("");
  const [description, setDescription] = useState("");
  const [attachment, setAttachment] = useState<File | undefined>(undefined);
  const [errors, setErrors] = useState<{ issueType?: string | undefined; description?: string | undefined; attachment?: string | undefined }>({});
  const fileInput = useRef<HTMLInputElement>(null);
  const machine = useSubmissionMachine();
  const busy = machine.state === "VALIDATING" || machine.state === "SUBMITTING";

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    machine.validating();

    const nextErrors: typeof errors = {};
    const result = complaintSchema.safeParse({ issueType, description });
    if (!result.success) {
      for (const issue of result.error.issues) {
        const key = issue.path[0] as "issueType" | "description";
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
    }
    if (attachment) {
      if (!ACCEPTED_TYPES.includes(attachment.type)) nextErrors.attachment = "Attachments must be PNG, JPG, WEBP, or PDF.";
      else if (attachment.size > MAX_FILE_SIZE) nextErrors.attachment = "Attachments must be 5 MB or smaller.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      machine.error("CHECK THE MARKED FIELDS");
      return;
    }

    setErrors({});
    machine.submitting();
    try {
      await submitComplaint({ issueType: result.data!.issueType, description: result.data!.description, attachment });
      machine.success("REPORT RECEIVED");
      setIssueType("");
      setDescription("");
      setAttachment(undefined);
      if (fileInput.current) fileInput.current.value = "";
    } catch (error) {
      machine.error(error instanceof Error ? error.message : "Submission failed. Please try again.");
    }
  };

  return <PageShell index="05" eyebrow="Complaints / Resolution" title="Something off? Say it plainly." intro="We take concerns seriously. Tell us what happened, what you expected, and how we can put it right." accent="coral">
    <form onSubmit={onSubmit} noValidate className="mt-14 max-w-4xl border border-border bg-background">
      <div className="border-b border-border p-4 md:p-5">
        <Label className="font-mono text-[9px] uppercase">Issue Type</Label>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Issue type">
          {issueTypes.map((type) => (
            <Button key={type} type="button" variant="outline" disabled={busy} aria-pressed={issueType === type} onClick={() => { machine.reset(); setIssueType(type); setErrors((current) => ({ ...current, issueType: undefined })); }} className={`h-auto rounded-none border-foreground px-4 py-2 font-mono text-[9px] ${issueType === type ? "bg-coral text-primary-foreground hover:bg-coral/90" : "hover:bg-apricot hover:text-foreground"}`}>{type}</Button>
          ))}
        </div>
        {errors.issueType && <p className="mt-2 text-xs text-coral">{errors.issueType}</p>}
      </div>
      <div className="border-b border-border p-4 md:p-5">
        <Label htmlFor="description" className="font-mono text-[9px] uppercase">Description</Label>
        <div className="mt-3 [&_textarea]:rounded-none">
          <Textarea id="description" value={description} onChange={(e) => { machine.reset(); setDescription(e.target.value); setErrors((current) => ({ ...current, description: undefined })); }} maxLength={2000} rows={6} disabled={busy} aria-invalid={Boolean(errors.description)} placeholder="What happened, what you expected, and what would put it right?" />
        </div>
        {errors.description && <p className="mt-2 text-xs text-coral">{errors.description}</p>}
      </div>
      <div className="border-b border-border p-4 md:p-5">
        <Label htmlFor="attachment" className="font-mono text-[9px] uppercase">Attachment / Optional</Label>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <input ref={fileInput} id="attachment" type="file" accept=".png,.jpg,.jpeg,.webp,.pdf" disabled={busy} className="font-mono text-[10px] file:mr-3 file:rounded-none file:border file:border-foreground file:bg-background file:px-4 file:py-2 file:font-mono file:text-[9px] hover:file:bg-apricot" onChange={(e) => { machine.reset(); setAttachment(e.target.files?.[0]); setErrors((current) => ({ ...current, attachment: undefined })); }} />
          <span className="font-mono text-[8px] text-muted-foreground">PNG / JPG / WEBP / PDF — MAX 5 MB</span>
        </div>
        {errors.attachment && <p className="mt-2 text-xs text-coral">{errors.attachment}</p>}
      </div>
      <div className="grid gap-3 p-4 md:grid-cols-[1fr_auto] md:p-5">
        <FormStatus state={machine.state} message={machine.message} />
        <Button type="submit" disabled={busy} className="h-auto min-h-12 rounded-none bg-coral px-6 font-mono text-[10px] text-primary-foreground hover:bg-coral/90">{machine.state === "SUBMITTING" ? "SENDING…" : "FILE THE REPORT ↗"}</Button>
      </div>
    </form>
    <a href="mailto:complaints@aoki-labs.com" className="mt-6 inline-flex border-b border-foreground pb-1 font-mono text-[9px]">EMAIL INSTEAD / COMPLAINTS@AOKI-LABS.COM ↗</a>
  </PageShell>;
}
