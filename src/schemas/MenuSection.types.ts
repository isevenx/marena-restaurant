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
 * MenuSection entity interface
 */
export interface MenuSectionFimoMeta {
  contentType: "MenuSection";
}

export interface MenuSection extends WithReferences<MenuSectionReferences> {
  id: string;
  entryId: string;
  documentId: string;
  slug: FimoString;
  locale: string;
  createdAt: string;
  updatedAt: string;
  __fimo: MenuSectionFimoMeta;
  blurb: FimoString;
  dishes: { _key: string; name: FimoString; note?: FimoString; price?: FimoString }[];
  image: FimoMedia;
  label: FimoString;
  position: number;
}

export interface MenuSectionInput {
  slug?: string;
  locale?: string;
  documentId?: string;
  blurb?: string;
  dishes?: { _key?: string; name: string; note?: string; price?: string }[];
  image?: FimoMediaRef;
  label: string;
  position?: number;
}


/**
 * What each populatable field returns when a read names it in `populate`: a
 * reference field resolves to its target entry, a media field to the asset's
 * current facts, a blocks field to the same items with every media value
 * inside them filled. Fields absent here are returned as stored.
 */
export interface MenuSectionReferences {
  image: FimoPopulatedMedia;
}

export type MenuSectionPopulate = Populate<MenuSection>;

/*───────────────────────────────────────────────────────────────*/
/*  ────────────  🔎  Query types  ────────────                  */
/*───────────────────────────────────────────────────────────────*/

export type MenuSectionWhere = Where<MenuSection>;
export type MenuSectionSort = Sort<MenuSection>;
export type MenuSectionFields = Fields<MenuSection>;
export type MenuSectionQuery<
  TFields extends MenuSectionFields | undefined = MenuSectionFields | undefined,
  TPopulate extends MenuSectionPopulate | undefined = MenuSectionPopulate | undefined,
> = Query<MenuSection, TFields, TPopulate>;
export type MenuSectionResult<
  TFields extends MenuSectionFields | undefined = undefined,
  TPopulate extends MenuSectionPopulate | undefined = undefined,
> = ProjectedWithPopulate<PopulatedResult<MenuSection, TPopulate>, TFields, TPopulate>;
