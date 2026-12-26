import { createClient as createBrowserClient } from "@/lib/supabase/client";
import { servicesData, ServiceItem, ServiceDisplayMode } from "@/data/servicesData";
import { ExtendedPortfolioItem, transformDbProjectToItem } from "@/lib/data/projects";

const DEFAULT_SLIDER_SLUGS = new Set([
  "graphic-design",
  "printing-services",
  "promotional-gifts",
]);

export function resolveServiceDisplayMode(
  slug: string,
  dbMode?: string | null
): ServiceDisplayMode {
  if (dbMode === "slider" || dbMode === "case_study") {
    return dbMode;
  }
  return DEFAULT_SLIDER_SLUGS.has(slug) ? "slider" : "case_study";
}

export interface DbService {
  id: string;
  slug: string;
  number: string;
  display_mode?: ServiceDisplayMode | null;
  title_ar: string;
  title_en: string;
  tagline_ar?: string | null;
  tagline_en?: string | null;
  short_description_ar: string;
  short_description_en: string;
  overview_ar: string;
  overview_en: string;
  key_metrics?: Array<{ value: string; label: { ar: string; en: string } }> | null;
  deliverables?: Array<{ title: { ar: string; en: string }; desc: { ar: string; en: string } }> | null;
  process?: Array<{ step: string; title: { ar: string; en: string }; desc: { ar: string; en: string } }> | null;
  tech_stack?: string[] | null;
  gallery?: Array<{ title: { ar: string; en: string }; desc: { ar: string; en: string }; image: string; tag: { ar: string; en: string } }> | null;
  is_visible: boolean;
  sort_order: number;
  created_at: string;
  updated_at?: string;
}

/**
 * Transforms a Supabase service row into the frontend ServiceItem shape.
 */
export function transformDbServiceToItem(db: DbService): ServiceItem {
  // Ensure gallery has at least one valid item
  const gallery =
    Array.isArray(db.gallery) && db.gallery.length > 0
      ? db.gallery
      : [
          {
            title: { ar: db.title_ar, en: db.title_en },
            desc: { ar: db.tagline_ar || "", en: db.tagline_en || "" },
            image: `/images/services/${db.slug}.svg`,
            tag: { ar: "خدمة رئيسية", en: "Core Service" },
          },
        ];

  return {
    slug: db.slug,
    number: db.number || "01",
    display_mode: resolveServiceDisplayMode(db.slug, db.display_mode),
    title: { ar: db.title_ar, en: db.title_en },
    tagline: { ar: db.tagline_ar || "", en: db.tagline_en || "" },
    shortDescription: { ar: db.short_description_ar, en: db.short_description_en },
    overview: { ar: db.overview_ar, en: db.overview_en },
    keyMetrics: Array.isArray(db.key_metrics) ? db.key_metrics : [],
    deliverables: Array.isArray(db.deliverables) ? db.deliverables : [],
    process: Array.isArray(db.process) ? db.process : [],
    techStack: Array.isArray(db.tech_stack) ? db.tech_stack : [],
    gallery,
  };
}

/**
 * Fetches all active visible services for public display.
 * Falls back to baseline servicesData if Supabase is offline or empty.
 */
export async function getPublicServices(): Promise<ServiceItem[]> {
  try {
    const supabase = createBrowserClient();

    const { data: services, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_visible", true)
      .order("sort_order", { ascending: true });

    if (error) {
      console.warn("[getPublicServices] Supabase query failed, fallback to baseline:", error.message);
      return servicesData;
    }

    if (!services || services.length === 0) {
      return servicesData;
    }

    return (services as DbService[]).map(transformDbServiceToItem);
  } catch (err) {
    console.warn("[getPublicServices] Exception encountered, fallback to servicesData:", err);
    return servicesData;
  }
}

export interface PublicServiceDetailResult {
  service: ServiceItem;
  relatedProjects: ExtendedPortfolioItem[];
  prevService?: ServiceItem | null;
  nextService?: ServiceItem | null;
}

const SERVICE_SLUG_ALIASES: Record<string, string> = {
  "web-design": "website-design-development",
  "web-development": "website-design-development",
  "website-development": "website-design-development",
  "web-apps": "web-applications-development",
  "web-applications": "web-applications-development",
  "software-development": "software-systems-development",
  "software-systems": "software-systems-development",
  "ai-automation": "ai-automation-solutions",
  "ai": "ai-automation-solutions",
  "branding": "graphic-design",
  "visual-identity": "graphic-design",
  "logos": "graphic-design",
  "print": "printing-services",
  "printing": "printing-services",
  "gifts": "promotional-gifts",
};

function safeDecodeSlug(rawSlug: string): string {
  try {
    return decodeURIComponent(rawSlug).trim();
  } catch {
    return rawSlug.trim();
  }
}

function resolveServiceSlugAlias(decodedSlug: string): string {
  const lower = decodedSlug.toLowerCase();
  return SERVICE_SLUG_ALIASES[lower] || lower;
}

/**
 * Fetches a single visible service by its unique slug, including linked published projects.
 */
export async function getPublicServiceBySlug(
  rawSlug: string
): Promise<PublicServiceDetailResult | null> {
  const decodedSlug = safeDecodeSlug(rawSlug);
  const canonicalSlug = resolveServiceSlugAlias(decodedSlug);

  try {
    const supabase = createBrowserClient();

    // Query all visible services to establish ordering for Prev/Next
    const { data: allServices, error: allErr } = await supabase
      .from("services")
      .select("*")
      .eq("is_visible", true)
      .order("sort_order", { ascending: true });

    const servicesList: ServiceItem[] =
      !allErr && allServices && allServices.length > 0
        ? (allServices as DbService[]).map(transformDbServiceToItem)
        : servicesData;

    const currentIndex = servicesList.findIndex(
      (s) => s.slug === decodedSlug || s.slug === canonicalSlug
    );
    if (currentIndex === -1) {
      // Check baseline static data with alias support
      const fallbackIdx = servicesData.findIndex(
        (s) => s.slug === decodedSlug || s.slug === canonicalSlug
      );
      if (fallbackIdx === -1) return null;
      return {
        service: servicesData[fallbackIdx],
        prevService:
          servicesData[(fallbackIdx - 1 + servicesData.length) % servicesData.length],
        nextService: servicesData[(fallbackIdx + 1) % servicesData.length],
        relatedProjects: [],
      };
    }

    const currentService = servicesList[currentIndex];
    const prevService =
      servicesList[(currentIndex - 1 + servicesList.length) % servicesList.length];
    const nextService = servicesList[(currentIndex + 1) % servicesList.length];

    // Query published projects linked to this service
    let relatedProjects: ExtendedPortfolioItem[] = [];
    try {
      const { data: rawProjects, error: projErr } = await supabase
        .from("project_services")
        .select(`
          is_primary,
          projects (
            id,
            slug,
            number,
            title_ar,
            title_en,
            summary_ar,
            summary_en,
            cover_image,
            gallery,
            preview_url,
            status,
            is_concept,
            year,
            created_at,
            project_services (
              is_primary,
              services (
                id,
                slug,
                title_ar,
                title_en
              )
            )
          ),
          services!inner (
            slug
          )
        `)
        .eq("services.slug", currentService.slug);

      interface RawProjectRow {
        projects?: (Record<string, unknown> & {
          status?: string;
          project_services?: Array<{
            is_primary?: boolean | null;
            services?: {
              id: string;
              slug: string;
              title_ar: string;
              title_en: string;
            } | null;
          }> | null;
        }) | null;
      }

      if (!projErr && rawProjects) {
        relatedProjects = (rawProjects as unknown as RawProjectRow[])
          .map((row) => {
            const p = row.projects;
            if (!p || p.status !== "published") return null;

            const services = (p.project_services || [])
              .map((ps) => {
                if (!ps.services) return null;
                return {
                  id: ps.services.id,
                  slug: ps.services.slug,
                  title_ar: ps.services.title_ar,
                  title_en: ps.services.title_en,
                  is_primary: Boolean(ps.is_primary),
                };
              })
              .filter(Boolean);

            return transformDbProjectToItem({ ...p, services } as unknown as Parameters<typeof transformDbProjectToItem>[0]);
          })
          .filter((p): p is ExtendedPortfolioItem => p !== null);
      }
    } catch (pe) {
      console.warn("[getPublicServiceBySlug] Error fetching related projects:", pe);
    }

    return {
      service: currentService,
      relatedProjects,
      prevService,
      nextService,
    };
  } catch (err) {
    console.warn(`[getPublicServiceBySlug] Exception for "${decodedSlug}":`, err);
    const fallbackIdx = servicesData.findIndex(
      (s) => s.slug === decodedSlug || s.slug === canonicalSlug
    );
    if (fallbackIdx === -1) return null;
    return {
      service: servicesData[fallbackIdx],
      prevService:
        servicesData[(fallbackIdx - 1 + servicesData.length) % servicesData.length],
      nextService: servicesData[(fallbackIdx + 1) % servicesData.length],
      relatedProjects: [],
    };
  }
}
