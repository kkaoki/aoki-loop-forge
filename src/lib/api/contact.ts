export type ContactRequest = {
  name: string;
  email: string;
  company: string;
  workflow: string;
  additionalDetails: string;
};

export async function submitContact(payload: ContactRequest): Promise<void> {
  const response = await fetch("/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });

  const isJson = response.headers.get("content-type")?.includes("application/json");
  if (!response.ok || !isJson) {
    throw new Error("We couldn't send your request. Please try again or email hello@aoki-labs.com.");
  }
}