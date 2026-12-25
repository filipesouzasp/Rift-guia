import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { CHAMPION_BY_ID } from '../data/champions';
import { ITEMS, RUNES } from '../data/itemsAndRunes';
import { OperationType, db, handleFirestoreError } from './firebase';
import { COMMUNITY_RANKS, CommunityRank } from '../components/RankBadge';

export { COMMUNITY_RANKS };
export type { CommunityRank };

export const COMMUNITY_MODES = [
  'normal',
  'aram',
  'aaa_aram',
  'arena',
  'rift_rumble',
  'urf',
] as const;

export type CommunityMode = (typeof COMMUNITY_MODES)[number];

export const COMMUNITY_PATCHES = ['7.3', '7.2', '7.1', '7.0'] as const;

export type CommunityPatch = (typeof COMMUNITY_PATCHES)[number];

export const DEFAULT_COMMUNITY_RANK: CommunityRank = 'esmeralda';
export const DEFAULT_COMMUNITY_PATCH: CommunityPatch = '7.3';

// Blueprint-synced constraints from firebase-blueprint.json
export const BUILD_CONSTRAINTS = {
  AUTHOR_NAME_MIN: 1,
  AUTHOR_NAME_MAX: 40,
  TITLE_MIN: 3,
  TITLE_MAX: 60,
  NOTES_MAX: 300,
  CORE_ITEMS_COUNT: 5,
  MINOR_RUNES_COUNT: 4,
  CHAMPION_ID_REGEX: /^[a-z0-9_]+$/,
  LIST_LIMIT: 60,
} as const;

export interface CommunityBuild {
  id: string;
  authorId: string;
  authorName: string;
  championId: string;
  mode: CommunityMode;
  title: string;
  coreItems: [string, string, string, string, string];
  boots: string;
  enchantment: string;
  keystone: string;
  runes: [string, string, string, string];
  notes: string;
  rank?: CommunityRank;
  patch?: CommunityPatch;
  visibility: 'public';
  likesCount: number;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface CommunityBuildDraft {
  authorName: string;
  championId: string;
  mode: CommunityMode;
  title: string;
  coreItems: string[];
  boots: string;
  enchantment: string;
  keystone: string;
  runes: string[];
  notes: string;
  rank: CommunityRank;
  patch: CommunityPatch;
}

export type BuildValidationErrorCode =
  | 'authorName_length'
  | 'authorName_email'
  | 'champion_invalid'
  | 'mode_invalid'
  | 'rank_invalid'
  | 'patch_invalid'
  | 'title_length'
  | 'coreItems_invalid'
  | 'coreItems_duplicate'
  | 'boots_invalid'
  | 'enchantment_invalid'
  | 'keystone_invalid'
  | 'runes_invalid'
  | 'runes_duplicate'
  | 'notes_length';

export function deriveSafeDefaultNickname(displayName: string | null | undefined): string {
  if (!displayName) return '';
  const cleaned = displayName.replace(/@.*/, '').trim();
  const firstPart = cleaned.split(/\s+/)[0] || cleaned;
  return firstPart.slice(0, BUILD_CONSTRAINTS.AUTHOR_NAME_MAX);
}

export function validateCommunityBuildDraft(
  draft: CommunityBuildDraft
): { valid: true; sanitized: Omit<CommunityBuildDraft, 'coreItems' | 'runes'> & { coreItems: [string, string, string, string, string]; runes: [string, string, string, string] } } | { valid: false; code: BuildValidationErrorCode } {
  const authorName = draft.authorName.trim().slice(0, BUILD_CONSTRAINTS.AUTHOR_NAME_MAX);
  const title = draft.title.trim();
  const notes = draft.notes.trim();

  if (
    authorName.length < BUILD_CONSTRAINTS.AUTHOR_NAME_MIN ||
    authorName.length > BUILD_CONSTRAINTS.AUTHOR_NAME_MAX
  ) {
    return { valid: false, code: 'authorName_length' };
  }
  if (authorName.includes('@')) {
    return { valid: false, code: 'authorName_email' };
  }
  if (
    !draft.championId ||
    !BUILD_CONSTRAINTS.CHAMPION_ID_REGEX.test(draft.championId) ||
    !CHAMPION_BY_ID[draft.championId]
  ) {
    return { valid: false, code: 'champion_invalid' };
  }
  if (!COMMUNITY_MODES.includes(draft.mode)) {
    return { valid: false, code: 'mode_invalid' };
  }
  if (!COMMUNITY_RANKS.includes(draft.rank)) {
    return { valid: false, code: 'rank_invalid' };
  }
  if (!COMMUNITY_PATCHES.includes(draft.patch)) {
    return { valid: false, code: 'patch_invalid' };
  }
  if (
    title.length < BUILD_CONSTRAINTS.TITLE_MIN ||
    title.length > BUILD_CONSTRAINTS.TITLE_MAX
  ) {
    return { valid: false, code: 'title_length' };
  }
  if (notes.length > BUILD_CONSTRAINTS.NOTES_MAX) {
    return { valid: false, code: 'notes_length' };
  }

  if (draft.coreItems.length !== BUILD_CONSTRAINTS.CORE_ITEMS_COUNT) {
    return { valid: false, code: 'coreItems_invalid' };
  }
  const coreValid = draft.coreItems.every((id) => {
    const item = ITEMS[id];
    return item && item.category !== 'botas' && item.category !== 'encantamento';
  });
  if (!coreValid) {
    return { valid: false, code: 'coreItems_invalid' };
  }
  if (new Set(draft.coreItems).size !== BUILD_CONSTRAINTS.CORE_ITEMS_COUNT) {
    return { valid: false, code: 'coreItems_duplicate' };
  }

  const bootsItem = ITEMS[draft.boots];
  if (!bootsItem || bootsItem.category !== 'botas') {
    return { valid: false, code: 'boots_invalid' };
  }

  const enchantItem = ITEMS[draft.enchantment];
  if (!enchantItem || enchantItem.category !== 'encantamento') {
    return { valid: false, code: 'enchantment_invalid' };
  }

  const keystoneRune = RUNES[draft.keystone];
  if (!keystoneRune || keystoneRune.tree !== 'Chave') {
    return { valid: false, code: 'keystone_invalid' };
  }

  if (draft.runes.length !== BUILD_CONSTRAINTS.MINOR_RUNES_COUNT) {
    return { valid: false, code: 'runes_invalid' };
  }
  const runesValid = draft.runes.every((id) => {
    const rune = RUNES[id];
    return rune && rune.tree !== 'Chave';
  });
  if (!runesValid) {
    return { valid: false, code: 'runes_invalid' };
  }
  if (new Set(draft.runes).size !== BUILD_CONSTRAINTS.MINOR_RUNES_COUNT) {
    return { valid: false, code: 'runes_duplicate' };
  }

  return {
    valid: true,
    sanitized: {
      authorName,
      championId: draft.championId,
      mode: draft.mode,
      title,
      coreItems: [
        draft.coreItems[0],
        draft.coreItems[1],
        draft.coreItems[2],
        draft.coreItems[3],
        draft.coreItems[4],
      ],
      boots: draft.boots,
      enchantment: draft.enchantment,
      keystone: draft.keystone,
      runes: [draft.runes[0], draft.runes[1], draft.runes[2], draft.runes[3]],
      notes,
      rank: draft.rank,
      patch: draft.patch,
    },
  };
}

function toMillis(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  return Date.now();
}

function parseBuildDoc(id: string, data: Record<string, unknown>): CommunityBuild | null {
  if (
    typeof data.authorId !== 'string' ||
    typeof data.authorName !== 'string' ||
    typeof data.championId !== 'string' ||
    typeof data.mode !== 'string' ||
    !COMMUNITY_MODES.includes(data.mode as CommunityMode) ||
    typeof data.title !== 'string' ||
    !Array.isArray(data.coreItems) ||
    data.coreItems.length !== 5 ||
    typeof data.boots !== 'string' ||
    typeof data.enchantment !== 'string' ||
    typeof data.keystone !== 'string' ||
    !Array.isArray(data.runes) ||
    data.runes.length !== 4 ||
    typeof data.notes !== 'string'
  ) {
    return null;
  }

  return {
    id,
    authorId: data.authorId,
    authorName: data.authorName,
    championId: data.championId,
    mode: data.mode as CommunityMode,
    title: data.title,
    coreItems: [
      String(data.coreItems[0]),
      String(data.coreItems[1]),
      String(data.coreItems[2]),
      String(data.coreItems[3]),
      String(data.coreItems[4]),
    ],
    boots: data.boots,
    enchantment: data.enchantment,
    keystone: data.keystone,
    runes: [
      String(data.runes[0]),
      String(data.runes[1]),
      String(data.runes[2]),
      String(data.runes[3]),
    ],
    notes: data.notes,
    rank:
      typeof data.rank === 'string' && COMMUNITY_RANKS.includes(data.rank as CommunityRank)
        ? (data.rank as CommunityRank)
        : undefined,
    patch:
      typeof data.patch === 'string' && COMMUNITY_PATCHES.includes(data.patch as CommunityPatch)
        ? (data.patch as CommunityPatch)
        : undefined,
    visibility: 'public',
    likesCount: typeof data.likesCount === 'number' ? data.likesCount : 0,
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

export async function fetchCommunityBuilds(): Promise<CommunityBuild[]> {
  const path = 'communityBuilds';
  try {
    const q = query(
      collection(db, path),
      where('visibility', '==', 'public'),
      limit(BUILD_CONSTRAINTS.LIST_LIMIT)
    );
    const snap = await getDocs(q);
    const builds: CommunityBuild[] = [];
    snap.forEach((docSnap) => {
      const parsed = parseBuildDoc(docSnap.id, docSnap.data());
      if (parsed) builds.push(parsed);
    });
    return builds.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchUserLikedBuildIds(
  buildIds: string[],
  userId: string
): Promise<Set<string>> {
  const liked = new Set<string>();
  const targetIds = buildIds.slice(0, 24);
  if (targetIds.length === 0) return liked;

  try {
    const checks = await Promise.all(
      targetIds.map(async (buildId) => {
        const ref = doc(db, 'communityBuilds', buildId, 'likes', userId);
        const snap = await getDoc(ref);
        return snap.exists() ? buildId : null;
      })
    );
    checks.forEach((id) => {
      if (id) liked.add(id);
    });
    return liked;
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.GET,
      `communityBuilds/*/likes/${userId}`
    );
  }
}

export async function createCommunityBuild(
  userId: string,
  draft: CommunityBuildDraft
): Promise<CommunityBuild> {
  const validation = validateCommunityBuildDraft(draft);
  if (!validation.valid) {
    throw new Error(`VALIDATION:${validation.code}`);
  }
  const s = validation.sanitized;
  const colRef = collection(db, 'communityBuilds');
  const newRef = doc(colRef);
  const path = `communityBuilds/${newRef.id}`;

  try {
    await setDoc(newRef, {
      authorId: userId,
      authorName: s.authorName,
      championId: s.championId,
      mode: s.mode,
      title: s.title,
      coreItems: s.coreItems,
      boots: s.boots,
      enchantment: s.enchantment,
      keystone: s.keystone,
      runes: s.runes,
      notes: s.notes,
      rank: s.rank,
      patch: s.patch,
      visibility: 'public',
      likesCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  const now = Date.now();
  return {
    id: newRef.id,
    authorId: userId,
    authorName: s.authorName,
    championId: s.championId,
    mode: s.mode,
    title: s.title,
    coreItems: s.coreItems,
    boots: s.boots,
    enchantment: s.enchantment,
    keystone: s.keystone,
    runes: s.runes,
    notes: s.notes,
    rank: s.rank,
    patch: s.patch,
    visibility: 'public',
    likesCount: 0,
    createdAtMs: now,
    updatedAtMs: now,
  };
}

export async function updateCommunityBuild(
  buildId: string,
  draft: CommunityBuildDraft
): Promise<void> {
  const validation = validateCommunityBuildDraft(draft);
  if (!validation.valid) {
    throw new Error(`VALIDATION:${validation.code}`);
  }
  const s = validation.sanitized;
  const path = `communityBuilds/${buildId}`;

  try {
    await updateDoc(doc(db, 'communityBuilds', buildId), {
      authorName: s.authorName,
      championId: s.championId,
      mode: s.mode,
      title: s.title,
      coreItems: s.coreItems,
      boots: s.boots,
      enchantment: s.enchantment,
      keystone: s.keystone,
      runes: s.runes,
      notes: s.notes,
      rank: s.rank,
      patch: s.patch,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCommunityBuild(buildId: string): Promise<void> {
  const path = `communityBuilds/${buildId}`;
  try {
    await deleteDoc(doc(db, 'communityBuilds', buildId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function toggleBuildLike(
  buildId: string,
  userId: string
): Promise<{ liked: boolean; delta: 1 | -1 }> {
  const buildRef = doc(db, 'communityBuilds', buildId);
  const likeRef = doc(db, 'communityBuilds', buildId, 'likes', userId);
  const path = `communityBuilds/${buildId}/likes/${userId}`;

  try {
    const existingLike = await getDoc(likeRef);
    const batch = writeBatch(db);

    if (existingLike.exists()) {
      batch.delete(likeRef);
      batch.update(buildRef, {
        likesCount: increment(-1),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      return { liked: false, delta: -1 };
    } else {
      batch.set(likeRef, {
        userId,
        createdAt: serverTimestamp(),
      });
      batch.update(buildRef, {
        likesCount: increment(1),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      return { liked: true, delta: 1 };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function formatDaysAgo(createdAtMs: number, lang: 'pt' | 'en'): string {
  const diffMs = Math.max(0, Date.now() - createdAtMs);
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (days <= 0) return lang === 'en' ? 'Today' : 'Hoje';
  if (days === 1) return lang === 'en' ? '1 day ago' : 'Há 1 dia';
  return lang === 'en' ? `${days} days ago` : `Há ${days} dias`;
}

export function isQuotaError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error);
  return msg.toLowerCase().includes('quota exceeded');
}
