import { redirect } from "next/navigation";

// No content for this section exists yet; send visitors to the closest real page.
export default function Page() {
  redirect("/what-we-do/core-capabilities");
}
