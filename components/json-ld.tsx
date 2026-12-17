import { profile } from "@/content/profile";
import { siteUrl } from "@/app/site-url";

/**
 * `Person` structured data (schema.org / JSON-LD), built entirely from the
 * content model. Rendered as a `<script type="application/ld+json">` so search
 * engines can attach the name, headline, contact, social profiles and education
 * to a single entity.
 */
export default function JsonLd() {
  // `sameAs` = the public web profiles (everything but the mailto: link).
  const sameAs = profile.socials
    .filter((social) => social.href.startsWith("http"))
    .map((social) => social.href);

  // Alma maters = finished degree programmes only: schooling without a degree
  // isn't useful here, and current or incoming students aren't alumni yet.
  const almaMaters = profile.education.filter(
    (entry) => entry.degree && !entry.status,
  );
  // Where the person studies now.
  const affiliations = profile.education.filter(
    (entry) => entry.status === "current",
  );
  const university = (name: string) => ({
    "@type": "CollegeOrUniversity",
    name,
  });

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl.href,
    jobTitle: profile.headline,
    email: `mailto:${profile.email}`,
    sameAs,
    ...(affiliations.length > 0
      ? { affiliation: affiliations.map((entry) => university(entry.institution)) }
      : {}),
    ...(almaMaters.length > 0
      ? { alumniOf: almaMaters.map((entry) => university(entry.institution)) }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      // The payload is derived from static, trusted site content.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
    />
  );
}
