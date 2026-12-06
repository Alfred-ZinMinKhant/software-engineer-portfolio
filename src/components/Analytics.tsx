import Script from "next/script";

// Privacy-friendly analytics (Umami Cloud, US region, free Hobby plan).
// UTM parameters (e.g. from /go/tiktok) show up in Umami's reports
// automatically. The website ID is public (it appears in the page source), so
// it lives in code; the env vars below only override it, e.g. for local dev.
const WEBSITE_ID =
  process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ??
  "0bca20b5-3ad4-4240-b509-39c68704b8f8";
const SRC =
  process.env.NEXT_PUBLIC_UMAMI_SRC ?? "https://cloud.umami.is/script.js";

export function Analytics() {
  if (!WEBSITE_ID) return null;
  return (
    <Script
      src={SRC}
      data-website-id={WEBSITE_ID}
      strategy="afterInteractive"
    />
  );
}
