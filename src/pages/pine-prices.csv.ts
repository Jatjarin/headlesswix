import catalog from '../data/products.json';
import details from '../data/product-details.json';

export function GET() {
  const prices = new Map(details.products.map(item => [item.id, item.price]));
  const rows = [
    ['สินค้า', 'ราคาต่ำสุด (THB)', 'ราคาสูงสุด (THB)', 'วันที่อ้างอิง'],
    ...catalog.products.map(product => {
      const price = prices.get(product.id);
      return [product.name, price?.minValue?.amount, price?.maxValue?.amount, catalog.capturedAt];
    }),
  ];
  const csv = rows.map(row => row.map(value => {
    const text = String(value ?? '').replace(/^[=+@\-]/, "'$&");
    return '"' + text.replaceAll('"', '""') + '"';
  }).join(',')).join('\r\n');
  return new Response('\uFEFF' + csv, { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
