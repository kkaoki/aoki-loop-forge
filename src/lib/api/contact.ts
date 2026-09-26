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

  if (!response.ok) {
    throw new Error("We couldn't send your request. Please try again or email hello@aoki-labs.com.");
  }
}