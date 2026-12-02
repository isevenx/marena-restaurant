// AUTO-GENERATED ⚠️ – do not edit by hand
import { type Fields, type FimoMedia, type FimoString, type Populate, type PopulatedResult, type ProjectedWithPopulate, type Query, type Sort, type Where, type WithReferences } from "fimo-next";

/*───────────────────────────────────────────────────────────────*/
/*  ────────────  📄  Type definitions  ────────────             */
/*───────────────────────────────────────────────────────────────*/

/**
 * What a media field stores: a reference to a media-library asset. Point at the
 * asset by `id`, or by the `url` an upload returned and Fimo resolves the `id`
 * for you. `alt` belongs to the entry, so it survives replacing the asset. The
 * facts the asset owns are never copied in, so they cannot go stale.
 */
export type FimoMediaRef = ({ id: string; url?: string } | { id?: string; url: string }) & {
  alt?: string;
  source?: "local" | "external";
};

/**
 * What a read returns for a media field it named in `populate`: the reference
 * plus the facts the asset owns as of that read. `name`, `mime`, `width`, and
 * `height` remain optional when the asset is external, missing, or incomplete.
 * A read that did not name the field returns `FimoMedia` with those facts absent.
 */
export type FimoPopulatedMedia = FimoMedia & { name?: string; mime?: string };

/**
 * HomePage entity interface
 */
export interface HomePageFimoMeta {
  contentType: "HomePage";
}

export interface HomePage extends WithReferences<HomePageReferences> {
  id: string;
  entryId: string;
  documentId: string;
  slug: FimoString;
  locale: string;
  createdAt: string;
  updatedAt: string;
  __fimo: HomePageFimoMeta;
  eveningEyebrow: FimoString;
  eveningHeading: FimoString;
  eveningHeadingAccent: FimoString;
  eveningIntro: FimoString;
  heroEyebrow: FimoString;
  heroImage: FimoMedia;
  heroTagline: FimoString;
  kitchenEyebrow: FimoString;
  kitchenFeatures: { _key: string; body?: FimoString; title: FimoString }[];
  kitchenHeading: FimoString;
  kitchenHeadingAccent: FimoString;
  kitchenImage: FimoMedia;
  kitchenQuote: FimoString;
  kitchenQuoteBy: FimoString;
  manifesto: FimoString;
  menuEyebrow: FimoString;
  menuHeading: FimoString;
  menuHeadingAccent: FimoString;
  menuNote: FimoString;
  moments: { _key: string; body?: FimoString; image?: FimoMedia; time: FimoString; title: FimoString }[];
  pressQuotes: { _key: string; quote: FimoString; source?: FimoString }[];
  reserveEyebrow: FimoString;
  reserveHeading: FimoString;
  reserveIntro: FimoString;
  reserveNotice: FimoString;
  reserveNoticeTitle: FimoString;
  reserveTimes: { _key: string; time: FimoString }[];
  roomEyebrow: FimoString;
  roomImage: FimoMedia;
  roomNote: FimoString;
  seatingOptions: { _key: string; name: FimoString }[];
  stats: { _key: string; label: FimoString; value: FimoString }[];
  visitHeading: FimoString;
}

export interface HomePageInput {
  slug?: string;
  locale?: string;
  eveningEyebrow?: string;
  eveningHeading?: string;
  eveningHeadingAccent?: string;
  eveningIntro?: string;
  heroEyebrow?: string;
  heroImage?: FimoMediaRef;
  heroTagline?: string;
  kitchenEyebrow?: string;
  kitchenFeatures?: { _key?: string; body?: string; title: string }[];
  kitchenHeading?: string;
  kitchenHeadingAccent?: string;
  kitchenImage?: FimoMediaRef;
  kitchenQuote?: string;
  kitchenQuoteBy?: string;
  manifesto?: string;
  menuEyebrow?: string;
  menuHeading?: string;
  menuHeadingAccent?: string;
  menuNote?: string;
  moments?: { _key?: string; body?: string; image?: FimoMediaRef; time: string; title: string }[];
  pressQuotes?: { _key?: string; quote: string; source?: string }[];
  reserveEyebrow?: string;
  reserveHeading?: string;
  reserveIntro?: string;
  reserveNotice?: string;
  reserveNoticeTitle?: string;
  reserveTimes?: { _key?: string; time: string }[];
  roomEyebrow?: string;
  roomImage?: FimoMediaRef;
  roomNote?: string;
  seatingOptions?: { _key?: string; name: string }[];
  stats?: { _key?: string; label: string; value: string }[];
  visitHeading?: string;
}


/**
 * What each populatable field returns when a read names it in `populate`: a
 * reference field resolves to its target entry, a media field to the asset's
 * current facts, a blocks field to the same items with every media value
 * inside them filled. Fields absent here are returned as stored.
 */
export interface HomePageReferences {
  heroImage: FimoPopulatedMedia;
  kitchenImage: FimoPopulatedMedia;
  moments: { _key: string; body?: FimoString; image?: FimoMedia; time: FimoString; title: FimoString }[];
  roomImage: FimoPopulatedMedia;
}

export type HomePagePopulate = Populate<HomePage>;

/*───────────────────────────────────────────────────────────────*/
/*  ────────────  🔎  Query types  ────────────                  */
/*───────────────────────────────────────────────────────────────*/

export type HomePageWhere = Where<HomePage>;
export type HomePageSort = Sort<HomePage>;
export type HomePageFields = Fields<HomePage>;
export type HomePageQuery<
  TFields extends HomePageFields | undefined = HomePageFields | undefined,
  TPopulate extends HomePagePopulate | undefined = HomePagePopulate | undefined,
> = Query<HomePage, TFields, TPopulate>;
export type HomePageResult<
  TFields extends HomePageFields | undefined = undefined,
  TPopulate extends HomePagePopulate | undefined = undefined,
> = ProjectedWithPopulate<PopulatedResult<HomePage, TPopulate>, TFields, TPopulate>;
