import { Suspense } from "react";
import Landing2BlogChrome from "@/components/gouti/landing2/Landing2BlogChrome";
import Landing2SignInForm from "@/components/gouti/landing2/Landing2SignInForm";

/** Soft sign-in — landing2 chrome + blog intro band. */
export default function SignInPage() {
  return (
    <Landing2BlogChrome
      sectionId="signin"
      badge="Welcome back"
      title="Sign in"
      lead="Enter your name & email to sign back into your Blueprint."
      showNudge={false}
      sideDecor
      cta={
        <Suspense fallback={null}>
          <Landing2SignInForm />
        </Suspense>
      }
    >
      {null}
    </Landing2BlogChrome>
  );
}