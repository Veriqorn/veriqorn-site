const fallbackSiteUrl = "https://veriqorn.vercel.app";

const envSiteUrl = import.meta.env.VITE_SITE_URL;
const envPlatformVersion = import.meta.env.VITE_PLATFORM_VERSION;

const siteUrl =
  typeof envSiteUrl === "string" && envSiteUrl.trim().length > 0
    ? envSiteUrl.trim().replace(/\/+$/, "")
    : fallbackSiteUrl;

const platformVersion =
  typeof envPlatformVersion === "string" && envPlatformVersion.trim().length > 0
    ? envPlatformVersion.trim()
    : "v0.2.40";

const envContactEmail = import.meta.env.VITE_CONTACT_EMAIL;

// Where to ask about the paid services. A personal address until the project has
// a domain of its own; VITE_CONTACT_EMAIL replaces it without a code change.
const contactEmail =
  typeof envContactEmail === "string" && envContactEmail.trim().length > 0
    ? envContactEmail.trim()
    : "artamonov.ps@gmail.com";

export const siteConfig = {
  contactEmail,
  name: "Veriqorn",
  siteUrl,
  platformVersion,
  repositoryUrl: "https://github.com/Veriqorn/veriqorn",
  latestReleaseManifestUrl:
    "https://raw.githubusercontent.com/Veriqorn/veriqorn/main/docs/releases/latest.json",
};
