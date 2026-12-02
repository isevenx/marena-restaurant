// AUTO-GENERATED ⚠️ – do not edit by hand
import { type Fields, type FimoString, type Populate, type PopulatedResult, type ProjectedWithPopulate, type Query, type Sort, type Where, type WithReferences } from "fimo-next";

/*───────────────────────────────────────────────────────────────*/
/*  ────────────  📄  Type definitions  ────────────             */
/*───────────────────────────────────────────────────────────────*/

/**
 * SiteSettings entity interface
 */
export interface SiteSettingsFimoMeta {
  contentType: "SiteSettings";
}

export interface SiteSettings extends WithReferences<SiteSettingsReferences> {
  id: string;
  entryId: string;
  documentId: string;
  slug: FimoString;
  locale: string;
  createdAt: string;
  updatedAt: string;
  __fimo: SiteSettingsFimoMeta;
  address: FimoString;
  brandName: FimoString;
  demoBadge: FimoString;
  email: FimoString;
  footerNote: FimoString;
  hours: FimoString;
  locationLine: FimoString;
  social: FimoString;
}

export interface SiteSettingsInput {
  slug?: string;
  locale?: string;
  address?: string;
  brandName: string;
  demoBadge?: string;
  email?: string;
  footerNote?: string;
  hours?: string;
  locationLine?: string;
  social?: string;
}


export type SiteSettingsReferences = Record<never, never>;

export type SiteSettingsPopulate = Populate<SiteSettings>;

/*───────────────────────────────────────────────────────────────*/
/*  ────────────  🔎  Query types  ────────────                  */
/*───────────────────────────────────────────────────────────────*/

export type SiteSettingsWhere = Where<SiteSettings>;
export type SiteSettingsSort = Sort<SiteSettings>;
export type SiteSettingsFields = Fields<SiteSettings>;
export type SiteSettingsQuery<
  TFields extends SiteSettingsFields | undefined = SiteSettingsFields | undefined,
  TPopulate extends SiteSettingsPopulate | undefined = SiteSettingsPopulate | undefined,
> = Query<SiteSettings, TFields, TPopulate>;
export type SiteSettingsResult<
  TFields extends SiteSettingsFields | undefined = undefined,
  TPopulate extends SiteSettingsPopulate | undefined = undefined,
> = ProjectedWithPopulate<PopulatedResult<SiteSettings, TPopulate>, TFields, TPopulate>;
