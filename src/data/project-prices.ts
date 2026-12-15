import snapshot from './pine-retail-en.json';
import catalog from './products.json';
import config from '../../wix.config.json';

export interface PriceRow {
  title: string;
  size: string;
  productId?: string;
  code?: string;
  source?: string;
  piece: number;
  weight?: number;
  meter?: number;
  cubicFoot?: number;
  sqm?: number;
  pack?: number;
  quantity?: number;
  cca?: number;
  ccaPack?: number;
  ccaCubicFoot?: number;
  ccaSqm?: number;
  discount?: number;
}

// Static builds without a server credential use the verified CMS import source.
function snapshotRows() {
  const names = new Map(catalog.products.map(product => [product.id, product.name]));
  return Object.entries(snapshot).flatMap(([id, records]) => records.map(record => {
    const { size, code, source, ...values } = record as Record<string, string>;
    const prices = Object.fromEntries(Object.entries(values).map(([key, value]) =>
      [key, Number(value.replace(/[,฿\s]|kg/g, ''))]));
    return {
      title: names.get(id) ?? 'ไม้โครง 45 × 45 มม.',
      productId: names.has(id) ? id : undefined,
      size, code, source, ...prices,
    } as PriceRow;
  }));
}

export async function projectPrices(): Promise<PriceRow[]> {
  const key = process.env.WIX_CMS_READ_KEY;
  if (!key) return snapshotRows();
  const rows: PriceRow[] = [];
  const limit = 100;
  while (true) {
    const response = await fetch('https://www.wixapis.com/wix-data/v2/items/query', {
      method: 'POST',
      headers: { Authorization: key, 'wix-site-id': config.siteId, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dataCollectionId: 'PineRetailEN',
        query: { paging: { limit, offset: rows.length }, sort: [{ fieldName: '_id', order: 'ASC' }] },
      }),
    });
    if (!response.ok) throw new Error('PineRetailEN read failed: ' + response.status);
    const { dataItems } = await response.json();
    for (const { data } of dataItems) {
      if (!data.title || !data.size || !Number.isFinite(data.piece)) throw new Error('Incomplete PineRetailEN row');
      rows.push(data);
    }
    if (dataItems.length < limit) break;
  }
  if (!rows.length) throw new Error('Empty PineRetailEN collection');
  return rows;
}
