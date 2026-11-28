/** Anclas de la home usadas por el scroll-spy del header. */
export const HOME_SECTION_IDS = ["hero", "cases", "method", "about"] as const;

export type HomeSectionId = (typeof HOME_SECTION_IDS)[number];

export const HOME_NAV_SECTION_IDS = ["cases", "method", "about"] as const;

export type HomeNavSectionId = (typeof HOME_NAV_SECTION_IDS)[number];
