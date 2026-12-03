import { redirect } from "next/navigation";

/**
 * Gouti conversion journey — shared form, then Polar checkout.
 */
export default function GoutiFormPage() {
  redirect("/form");
}
