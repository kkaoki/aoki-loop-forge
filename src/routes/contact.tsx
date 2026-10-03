import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { FormStatus } from "../components/form-status";
import { PageShell } from "../components/page-shell";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { submitContact } from "../lib/api/contact";
import { useSubmissionMachine } from "../lib/submission-machine";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(255, "Email must be 255 characters or fewer."),
  company: z.string().trim().min(1, "Enter your company or team name.").max(120, "Company must be 120 characters or fewer."),
  workflow: z.string().trim().min(10, "Describe the workflow in at least 10 characters.").max(1500, "Workflow must be 1,500 characters or fewer."),
  additionalDetails: z.string().trim().max(2000, "Additional details must be 2,000 characters or fewer."),
});

type ContactFields = z.infer<typeof contactSchema>;
const initialFields: ContactFields = { name: "", email: "", company: "", workflow: "", additionalDetails: "" };

export const Route = createFileRoute("/contact")({ head: () => ({ meta: [{ title: "Show Us the Loop — Aoki Labs" }, { name: "description", content: "Start a conversation with Aoki Labs about your next automation system." }, { property: "og:title", content: "Show Us the Loop — Aoki Labs" }, { property: "og:description", content: "Bring us the work that keeps repeating." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Contact });

function Contact() {
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFields, string>>>({});
  const machine = useSubmissionMachine();
  const busy = machine.state === "VALIDATING" || machine.state === "SUBMITTING";
  const update = (key: keyof ContactFields, value: string) => { machine.reset(); setFields((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: undefined })); };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    machine.validating();
    const result = contactSchema.safeParse(fields);
    if (!result.success) {
      const nextErrors: Partial<Record<keyof ContactFields, string>> = {};
      for (const issue of result.error.issues) { const key = issue.path[0] as keyof ContactFields; if (!nextErrors[key]) nextErrors[key] = issue.message; }
      setErrors(nextErrors); machine.error("CHECK THE MARKED FIELDS"); return;
    }
    setErrors({}); machine.submitting();
    try { await submitContact(result.data); machine.success("REQUEST RECEIVED"); setFields(initialFields); }
    catch (error) { machine.error(error instanceof Error ? error.message : "Submission failed. Please try again."); }
  };

  return <PageShell index="04" eyebrow="Contact / Signal open" title="Show us the loop." intro="Bring us the task, handoff, spreadsheet, or process your team never wants to repeat again." accent="coral">
    <form onSubmit={onSubmit} noValidate className="mt-14 max-w-4xl border border-border bg-background">
      <div className="grid sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name}><Input id="name" value={fields.name} onChange={(e) => update("name", e.target.value)} maxLength={100} autoComplete="name" disabled={busy} aria-invalid={Boolean(errors.name)} /></Field>
        <Field id="email" label="Email" error={errors.email}><Input id="email" type="email" value={fields.email} onChange={(e) => update("email", e.target.value)} maxLength={255} autoComplete="email" disabled={busy} aria-invalid={Boolean(errors.email)} /></Field>
      </div>
      <Field id="company" label="Company" error={errors.company}><Input id="company" value={fields.company} onChange={(e) => update("company", e.target.value)} maxLength={120} autoComplete="organization" disabled={busy} aria-invalid={Boolean(errors.company)} /></Field>
      <Field id="workflow" label="Workflow / Problem" error={errors.workflow}><Textarea id="workflow" value={fields.workflow} onChange={(e) => update("workflow", e.target.value)} maxLength={1500} rows={6} disabled={busy} aria-invalid={Boolean(errors.workflow)} placeholder="What repeats, who touches it, and where does it break?" /></Field>
      <Field id="additionalDetails" label="Additional Details / Optional" error={errors.additionalDetails}><Textarea id="additionalDetails" value={fields.additionalDetails} onChange={(e) => update("additionalDetails", e.target.value)} maxLength={2000} rows={4} disabled={busy} aria-invalid={Boolean(errors.additionalDetails)} /></Field>
      <div className="grid gap-3 border-t border-border p-4 md:grid-cols-[1fr_auto] md:p-5"><FormStatus state={machine.state} message={machine.message} /><Button type="submit" disabled={busy} className="h-auto min-h-12 rounded-none bg-coral px-6 font-mono text-[10px] text-primary-foreground hover:bg-coral/90">{machine.state === "SUBMITTING" ? "SENDING…" : "SEND THE LOOP ↗"}</Button></div>
    </form>
    <a href="mailto:hello@aoki-labs.com" className="mt-6 inline-flex border-b border-foreground pb-1 font-mono text-[9px]">EMAIL INSTEAD / HELLO@AOKI-LABS.COM ↗</a>
  </PageShell>;
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string | undefined; children: React.ReactNode }) {
  return <div className="border-b border-border p-4 sm:border-r md:p-5"><Label htmlFor={id} className="font-mono text-[9px] uppercase">{label}</Label><div className="mt-3 [&_input]:h-12 [&_input]:rounded-none [&_textarea]:rounded-none">{children}</div>{error && <p id={`${id}-error`} className="mt-2 text-xs text-coral">{error}</p>}</div>;
}