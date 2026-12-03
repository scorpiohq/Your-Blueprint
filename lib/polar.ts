import { createPolar, type Environment } from "@polar-sh/sdk/2026-10";

function requireEnv(name: string) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`${name} is not set`);
  }
  return value;
}

function getPolarEnvironment(): Environment {
  const raw = (process.env.POLAR_ENVIRONMENT ?? "sandbox").trim().toLowerCase();
  if (raw === "production" || raw === "sandbox") {
    return raw;
  }
  throw new Error('POLAR_ENVIRONMENT must be "sandbox" or "production"');
}

let polarClient: ReturnType<typeof createPolar> | null = null;

export function getPolarClient() {
  if (!polarClient) {
    polarClient = createPolar({
      accessToken: requireEnv("POLAR_ACCESS_TOKEN"),
      environment: getPolarEnvironment(),
    });
  }
  return polarClient;
}

export async function createBlueprintCheckout({
  submissionId,
  email,
  name,
  redirectUrl,
}: {
  submissionId: string;
  email: string;
  name: string;
  redirectUrl: string;
}) {
  const polar = getPolarClient();
  const productId = requireEnv("POLAR_PRODUCT_ID");

  const checkout = await polar.checkouts.create({
    products: [productId],
    success_url: redirectUrl,
    customer_email: email,
    customer_name: name || undefined,
    metadata: {
      submission_id: String(submissionId),
    },
  });

  if (!checkout.url) {
    throw new Error("Polar did not return a checkout URL");
  }

  return checkout.url;
}
