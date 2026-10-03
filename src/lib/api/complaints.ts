export type ComplaintRequest = {
  issueType: string;
  description: string;
  attachment?: File | undefined;
};

export async function submitComplaint(payload: ComplaintRequest): Promise<void> {
  const body = new FormData();
  body.set("issueType", payload.issueType);
  body.set("description", payload.description);
  if (payload.attachment) body.set("attachment", payload.attachment);

  const response = await fetch("/complaints", {
    method: "POST",
    headers: { Accept: "application/json" },
    body,
  });

  const isJson = response.headers.get("content-type")?.includes("application/json");
  if (!response.ok || !isJson) {
    throw new Error("We couldn't submit this report. Please try again or email complaints@aoki-labs.com.");
  }
}