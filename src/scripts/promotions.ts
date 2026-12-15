import { wixFetch } from '../wix/sdk';

export type Promotion = {
  _id?: string; title?: string; description?: string; imageUrl?: string;
  linkUrl?: string; buttonLabel?: string; originalPrice?: number; salePrice?: number;
  startDate?: string | { $date?: string }; endDate?: string | { $date?: string };
  active?: boolean; announcement?: boolean; titleEn?: string; titleRu?: string;
};
export const dateValue = (value: Promotion['startDate']) => {
  if (!value) return null;
  return Date.parse(typeof value === 'string' ? value : value.$date || '');
};
export const safeLink = (value?: string) => {
  try {
    const url = new URL(value || '/catalog/', location.origin);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '/catalog/';
  } catch { return '/catalog/'; }
};
async function readPromotions() {
    const items: Promotion[] = [];
    for (let offset = 0; ; offset += 100) {
      const response = await wixFetch('/wix-data/v2/items/query', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dataCollectionId: 'HomepagePromotions', query: { paging: { limit: 100, offset } } }),
      });
      if (!response.ok) throw new Error('Promotion query failed');
      const data = await response.json();
      const page = data.dataItems || [];
      items.push(...page.map((item: { data: Promotion }) => item.data));
      if (page.length < 100) break;
    }
    return items;
}

let pending: Promise<Promotion[]> | undefined;
export function getPromotions() {
  return pending ??= readPromotions();
}

export function isActive(item: Promotion, now = Date.now()) {
  const start = dateValue(item.startDate);
  const end = dateValue(item.endDate);
  return item.active === true && !!item.title?.trim() &&
    (start === null || start <= now) && (end === null || end >= now);
}
