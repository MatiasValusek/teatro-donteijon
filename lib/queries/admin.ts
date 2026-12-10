import type { TableRow } from "@/types/database";
import type {
  AdminContactMessageListItem,
  AdminReservationListItem,
} from "@/types/inbox";
import { getAdminQueryClient } from "@/lib/admin/auth";
import { resolveStorageImageUrl } from "@/lib/supabase/storage";
import {
  FUNCTIONS_COLUMNS,
  formatArgentinaDateTimeLabel,
  GROUP_INFO_COLUMNS,
  isMissingColumnError,
  MEMBERS_COLUMNS,
  NEWS_POSTS_COLUMNS,
  WORKS_BASE_COLUMNS,
  WORKS_COLUMNS,
} from "@/lib/queries/shared";

export type AdminWorkRow = TableRow<"works">;
export type AdminFunctionRow = TableRow<"functions">;
export type AdminNewsPostRow = TableRow<"news_posts">;
export type AdminMemberRow = TableRow<"members">;
export type AdminGroupInfoRow = TableRow<"group_info">;

export type AdminFunctionListItem = AdminFunctionRow & {
  workTitle: string | null;
  startsAtLabel: string;
};

export type AdminNewsListItem = AdminNewsPostRow & {
  publishedAtLabel: string;
};

export async function getAdminDashboardSummary() {
  const client = await getAdminQueryClient();

  const [worksResult, functionsResult, newsResult, membersResult, groupResult] =
    await Promise.all([
      client.from("works").select("id", { count: "exact", head: true }),
      client.from("functions").select("id", { count: "exact", head: true }),
      client.from("news_posts").select("id", { count: "exact", head: true }),
      client.from("members").select("id", { count: "exact", head: true }),
      client.from("group_info").select("id", { count: "exact", head: true }),
    ]);

  return {
    worksCount: worksResult.count ?? 0,
    functionsCount: functionsResult.count ?? 0,
    newsCount: newsResult.count ?? 0,
    membersCount: membersResult.count ?? 0,
    hasGroupInfo: (groupResult.count ?? 0) > 0,
    reservationsCount: 0,
    contactMessagesCount: 0,
  };
}

/** Completa edad y ficha técnica si la base todavía no tiene esas columnas. */
function withWorkDefaults(row: Partial<AdminWorkRow>): AdminWorkRow {
  return { age_rating: null, technical_sheet: [], ...row } as AdminWorkRow;
}

export async function getAdminWorks(): Promise<AdminWorkRow[]> {
  const client = await getAdminQueryClient();
  const listWorks = (columns: string) =>
    client
      .from("works")
      .select(columns)
      .order("sort_order", { ascending: true })
      .order("featured", { ascending: false })
      .order("title", { ascending: true });

  let { data, error } = await listWorks(WORKS_COLUMNS);

  if (isMissingColumnError(error)) {
    ({ data, error } = await listWorks(WORKS_BASE_COLUMNS));
  }

  if (error) {
    throw error;
  }

  return ((data ?? []) as Partial<AdminWorkRow>[]).map(withWorkDefaults);
}

export async function getAdminWorkById(id: string): Promise<AdminWorkRow | null> {
  const client = await getAdminQueryClient();
  const findWork = (columns: string) =>
    client.from("works").select(columns).eq("id", id).maybeSingle();

  let { data, error } = await findWork(WORKS_COLUMNS);

  if (isMissingColumnError(error)) {
    ({ data, error } = await findWork(WORKS_BASE_COLUMNS));
  }

  if (error) {
    throw error;
  }

  return data ? withWorkDefaults(data as Partial<AdminWorkRow>) : null;
}

export async function getAdminWorkOptions() {
  const rows = await getAdminWorks();

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
  }));
}

export async function getAdminFunctions() {
  const client = await getAdminQueryClient();

  const [functionsResult, works] = await Promise.all([
    client
      .from("functions")
      .select(FUNCTIONS_COLUMNS)
      .order("starts_at", { ascending: true }),
    getAdminWorkOptions(),
  ]);

  if (functionsResult.error) {
    throw functionsResult.error;
  }

  const workMap = new Map(works.map((work) => [work.id, work.title]));

  return (functionsResult.data ?? []).map((row) => {
    return {
      ...row,
      workTitle: workMap.get(row.work_id) ?? null,
      startsAtLabel: formatArgentinaDateTimeLabel(row.starts_at),
    };
  });
}

export async function getAdminFunctionById(id: string) {
  const client = await getAdminQueryClient();

  const { data, error } = await client
    .from("functions")
    .select(FUNCTIONS_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function getAdminNewsPosts() {
  const client = await getAdminQueryClient();

  const { data, error } = await client
    .from("news_posts")
    .select(NEWS_POSTS_COLUMNS)
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []).map((row) => ({
    ...row,
    publishedAtLabel: row.published_at
      ? formatArgentinaDateTimeLabel(row.published_at)
      : "Sin fecha",
  }));
}

export async function getAdminNewsPostById(id: string) {
  const client = await getAdminQueryClient();

  const { data, error } = await client
    .from("news_posts")
    .select(NEWS_POSTS_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function getAdminMembers() {
  const client = await getAdminQueryClient();

  const { data, error } = await client
    .from("members")
    .select(MEMBERS_COLUMNS)
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function getAdminMemberById(id: string) {
  const client = await getAdminQueryClient();

  const { data, error } = await client
    .from("members")
    .select(MEMBERS_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function getAdminGroupInfo() {
  const client = await getAdminQueryClient();

  const { data, error } = await client
    .from("group_info")
    .select(GROUP_INFO_COLUMNS)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

export async function getAdminReservations(): Promise<AdminReservationListItem[]> {
  return [];
}

export async function getAdminContactMessages(): Promise<
  AdminContactMessageListItem[]
> {
  return [];
}

export type AdminGalleryImage = {
  id: string;
  imageUrl: string;
  previewUrl: string;
  altText: string;
};

function mapAdminGalleryRows(
  rows: { id: string; image_url: string; alt_text: string }[] | null,
): AdminGalleryImage[] {
  return (rows ?? []).map((row) => ({
    id: row.id,
    imageUrl: row.image_url,
    previewUrl: resolveStorageImageUrl(row.image_url),
    altText: row.alt_text,
  }));
}

export async function getAdminWorkGallery(workId: string) {
  const client = await getAdminQueryClient();
  const { data, error } = await client
    .from("work_gallery")
    .select("id, image_url, alt_text")
    .eq("work_id", workId)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  // Si la galería falla (por ejemplo, falta la tabla), el resto de la página sigue andando.
  if (error) {
    console.error("No se pudo leer la galería de la obra:", error.message);
    return [];
  }

  return mapAdminGalleryRows(data);
}

export async function getAdminGroupGallery(groupInfoId: string) {
  const client = await getAdminQueryClient();
  const { data, error } = await client
    .from("group_gallery")
    .select("id, image_url, alt_text")
    .eq("group_info_id", groupInfoId)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  // Si la galería falla (por ejemplo, falta la tabla), el resto de la página sigue andando.
  if (error) {
    console.error("No se pudo leer la galería del grupo:", error.message);
    return [];
  }

  return mapAdminGalleryRows(data);
}
