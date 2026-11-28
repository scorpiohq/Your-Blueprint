import { redirect } from "next/navigation";

/**
 * Gouti conversion journey — shared form, then Lemon checkout.
 */
export default function GoutiFormPage() {
  redirect("/form");
}
