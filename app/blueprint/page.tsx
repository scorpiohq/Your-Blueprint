import { permanentRedirect } from "next/navigation";
import { SIGNIN_PATH } from "@/lib/site-paths";

/** No public template — sign in to open your Blueprint. */
export default function BlueprintIndexPage() {
  permanentRedirect(SIGNIN_PATH);
}