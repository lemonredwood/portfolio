/**
 * Typed content model for the portfolio.
 *
 * Every interface is immutable-friendly (`readonly` fields, `readonly` arrays)
 * so `content/profile.ts` can be treated as a single frozen source of truth and
 * components never mutate site copy. All copy lives in `profile.ts`; components
 * import these shapes, never hard-coded strings.
 *
 * The site is drawn as a metro map: the career is the main line, and each area
 * of work is a coloured branch line. Projects and skill groups name the line
 * they belong to; components turn that into a colour.
 */

/** A labeled hyperlink — the canonical `{ label, href }` shape used everywhere. */
export interface Link {
  readonly label: string;
  readonly href: string;
}

/** Known social/contact platforms. */
export type SocialPlatform =
  | "github"
  | "linkedin"
  | "leetcode"
  | "kaggle"
  | "email";

/** A social or contact link, tagged with its platform. */
export interface SocialLink extends Link {
  readonly platform: SocialPlatform;
}

/** The coloured branch lines, one per area of work. */
export type BranchLine = "ml" | "search" | "llm" | "data";

/** Any metro line: the career's main line or one of the branches. */
export type LineId = "main" | BranchLine;

/**
 * A headline number and what it measures, e.g. "0.43" and "MAP on 25 judged
 * TREC topics". Plain numbers ("0.43", "16") count up as they scroll into
 * view; anything else ("78.6% → 94.2%") is shown as written.
 */
export interface Metric {
  readonly value: string;
  readonly label: string;
}

/** A titled cluster of skills, drawn in its metro line's colour. */
export interface SkillGroup {
  /** Group heading, e.g. "Languages". */
  readonly name: string;
  readonly line: LineId;
  readonly skills: readonly string[];
  /** Where these skills were actually used, shown under the chips. */
  readonly usedIn: string;
}

/**
 * A schematic of distribution shift, drawn beside a workstream: the training
 * data, a new patient's raw data off to one side, and the same patient after
 * normalisation, back on top of the training data.
 */
export interface ShiftFigure {
  /** What the figure shows, for screen readers. */
  readonly label: string;
  /** Legend entries for the three curves. */
  readonly training: string;
  readonly raw: string;
  readonly normalised: string;
  /** Small print under the legend, e.g. that the curves are a schematic. */
  readonly note: string;
}

/** One body of work inside a {@link Role}: a stop on the experience line. */
export interface Workstream {
  readonly name: string;
  /** e.g. "Jan – Jul 2026". */
  readonly period: string;
  readonly metric?: Metric;
  readonly description: string;
  /** Optional diagram shown beside the description. */
  readonly figure?: ShiftFigure;
}

/** A position held, composed of one or more {@link Workstream}s. */
export interface Role {
  readonly company: string;
  readonly title: string;
  /** e.g. "Bangalore, India". */
  readonly location?: string;
  /** Human-readable tenure, e.g. "Feb 2025 – Jul 2026". */
  readonly period: string;
  readonly workstreams: readonly Workstream[];
}

/** One bar in a `bars` visual: a score between 0 and 1. */
export interface Bar {
  readonly label: string;
  readonly value: number;
}

/** One stop on a `route` visual. Planned stops are drawn dashed. */
export interface RouteStop {
  readonly name: string;
  readonly planned?: boolean;
}

/**
 * A small chart under a featured project's metric, drawn from real numbers or
 * the project's real design. `label` describes it for screen readers.
 * - `bars`: scores between 0 and 1; the first is the headline metric.
 * - `variants`: one answer graded once per patient variant (`rows` ×
 *   `columns` of them), to see whether the score moves.
 * - `route`: a pipeline drawn as a short metro line.
 */
export type ProjectVisual =
  | {
      readonly kind: "bars";
      readonly label: string;
      readonly bars: readonly Bar[];
    }
  | {
      readonly kind: "variants";
      readonly label: string;
      readonly rows: number;
      readonly columns: number;
      readonly caption: string;
    }
  | {
      readonly kind: "route";
      readonly label: string;
      readonly stops: readonly RouteStop[];
      readonly caption?: string;
    };

/**
 * A project. Featured projects get a full row with a metric; the rest get a
 * short card underneath.
 */
export interface Project {
  readonly name: string;
  /** The branch line it belongs to, which sets its colour and label. */
  readonly line: BranchLine;
  /** Shown after the line name on featured rows, e.g. "team project, TCD". */
  readonly context?: string;
  /** One or two sentences. */
  readonly summary: string;
  /** Tech used, most important first. */
  readonly stack: readonly string[];
  readonly featured?: boolean;
  readonly metric?: Metric;
  /** Small chart under the metric, on featured rows. */
  readonly visual?: ProjectVisual;
  /** Optional link to the deployed project. */
  readonly live?: Link;
  /** Optional link to the source repository. */
  readonly repo?: Link;
  /** Shown where the links would be when there are none yet, e.g. "Repo soon". */
  readonly note?: string;
}

/** A completed certification / course. */
export interface Certificate {
  readonly name: string;
  readonly issuer: string;
  readonly year: number;
}

/** An education entry. Only `institution` is required; the rest are optional. */
export interface Education {
  readonly institution: string;
  readonly degree?: string;
  /** e.g. "CGPA 8.96/10". */
  readonly detail?: string;
  /** e.g. "Sept 2022 – July 2026". */
  readonly period?: string;
  /**
   * `current`: enrolled now. `incoming`: not started yet. Either way the person
   * is not an alumnus yet, so schema.org `alumniOf` leaves the entry out; a
   * current programme is listed as an `affiliation` instead.
   */
  readonly status?: "current" | "incoming";
}

/** A club/society membership. */
export interface Society {
  readonly name: string;
  /** Optional role or focus, e.g. "Operations Lead". */
  readonly role?: string;
}

/** A volunteering commitment, listed in the footer. */
export interface Volunteering {
  /** Organisation or initiative, e.g. "Helping Hands Trust". */
  readonly name: string;
  /** Optional one-line description of the work. */
  readonly detail?: string;
  /** Year(s) of involvement, e.g. "2026". */
  readonly year: string;
}

/** A station label on the hero map: a bold name over a quieter detail line. */
export interface MapLabel {
  readonly name: string;
  readonly detail: string;
}

/**
 * The words on the hero's metro map. Their positions are hand-placed in
 * `components/metro-map.tsx`, so keep each label close to its current length.
 */
export interface MetroMap {
  /** What the map shows, for screen readers. */
  readonly description: string;
  /** Where the line starts. */
  readonly origin: MapLabel;
  /** Where the machine-learning branch leaves the line. */
  readonly interchange: MapLabel;
  /** Where the other three branches leave the line: now. */
  readonly current: MapLabel;
  /** Tag on the portrait at the current station, e.g. "You are here". */
  readonly here: string;
  /** The open station at the end of the line. */
  readonly next: MapLabel;
  /** The two stations on the machine-learning branch, left to right. */
  readonly mlStops: readonly [MapLabel, MapLabel];
  /** The station at the end of each branch that leaves the current station. */
  readonly search: MapLabel;
  readonly llm: MapLabel;
  readonly data: MapLabel;
}

/** One departure on the hero's board. */
export interface Departure {
  /** e.g. "Now", "Sep 2027". */
  readonly time: string;
  readonly destination: string;
  readonly status: string;
  /** Show the status in green, as open now. */
  readonly open?: boolean;
  /** Small print under the departure: the lines it calls at... */
  readonly callingAt?: readonly BranchLine[];
  /** ...or a short note, after an optional tag such as "Stamp 1G". */
  readonly note?: string;
  readonly tag?: string;
}

/** Availability, shown in the hero as a station departure board. */
export interface DepartureBoard {
  readonly title: string;
  /** Station name; the board shows its local time beside it. */
  readonly place: string;
  /** IANA time zone for that clock, e.g. "Europe/Dublin". */
  readonly timeZone: string;
  /** Column headings: time, destination, status. */
  readonly columns: readonly [string, string, string];
  /** Label before a departure's stops, e.g. "Calling at". */
  readonly callingAt: string;
  readonly rows: readonly Departure[];
  /** Label for the email at the foot of the board, e.g. "Enquiries". */
  readonly enquiries: string;
}

/** The closing call to action, just above the footer. */
export interface ContactBlock {
  readonly heading: string;
  readonly text: string;
  /** The station where every line ends, drawn beside the heading. */
  readonly terminus: { readonly name: string; readonly detail: string };
}

/** The complete, typed content model for the site. Populated in `profile.ts`. */
export interface Profile {
  /** Full name. */
  readonly name: string;
  /** Short professional headline, e.g. "Data & software engineer". Shown in the hero, the tab title and the share card. */
  readonly headline: string;
  /** Current position, shown after the headline in the hero. */
  readonly role: string;
  /** City / country. */
  readonly location: string;
  /** Primary contact email (bare address, no `mailto:`). */
  readonly email: string;
  /** One-sentence hero lede; also the site description. */
  readonly tagline: string;
  /** The short story behind the tagline, shown under the hero's map. */
  readonly intro: string;
  /** Availability, shown in the hero as a departure board. */
  readonly departures: DepartureBoard;
  /** Alt text for the illustrated portrait on the map's current station. */
  readonly portraitAlt: string;
  /** Display names of the branch lines. */
  readonly lines: Readonly<Record<BranchLine, string>>;
  /** The words on the hero's metro map. */
  readonly map: MetroMap;
  /** Social + contact links, in display order. */
  readonly socials: readonly SocialLink[];
  /** Grouped skills. */
  readonly skills: readonly SkillGroup[];
  /** Work history. */
  readonly experience: readonly Role[];
  /** Projects in display order; featured ones are shown first, as rows. */
  readonly projects: readonly Project[];
  /** The closing call to action. */
  readonly contact: ContactBlock;
  /** Awards and ranks, e.g. "Kaggle Expert". */
  readonly recognition: readonly string[];
  /** Certifications. */
  readonly certificates: readonly Certificate[];
  /** Education history. */
  readonly education: readonly Education[];
  /** Club / society memberships. */
  readonly societies: readonly Society[];
  /** Volunteering, newest first. */
  readonly volunteering: readonly Volunteering[];
  /** Path to the downloadable resume PDF. */
  readonly resumeUrl: string;
}
