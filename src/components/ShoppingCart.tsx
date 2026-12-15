import { useCart } from '../hooks/storefront/useCart';
import './shopping.css';

export default function ShoppingCart() {
  const { cart, busy, error, updateQuantity, removeLine, checkout, refresh } = useCart();
  // Rejections are reported in the shared store.
  const run = (operation: Promise<void>) => operation.catch(() => {});
  return <div className="shopping" aria-busy={busy}>
    {error && <div role="alert">ดำเนินการไม่สำเร็จ กรุณาตรวจสอบรายการอีกครั้ง
      <button disabled={busy} onClick={() => run(refresh())}>โหลดตะกร้าใหม่</button>
    </div>}
    {!cart?.lines.length && !error && <p role="status">{busy ? 'กำลังโหลด…' : 'ยังไม่มีสินค้าในตะกร้า'}</p>}
    {cart?.lines.map(line => <article key={line.lineItemId}>
      {line.imageUrl && <img src={line.imageUrl} width="88" height="88" alt="" />}
      <div>
        <h2>{line.productName}</h2>
        <p>{line.descriptionLines.join(' · ')}</p>
        {line.status !== 'IN_STOCK' && <p role="alert">สินค้านี้ยังไม่พร้อมจำหน่าย กรุณาปรับจำนวนหรือลบรายการ</p>}
        <p>{line.linePrice || line.unitPrice}</p>
        <button aria-label="ลดจำนวน" disabled={busy || line.quantity <= 1}
          onClick={() => run(updateQuantity(line.lineItemId, line.quantity - 1))}>−</button>
        <output> {line.quantity} </output>
        <button aria-label="เพิ่มจำนวน" disabled={busy || (line.availableQuantity != null && line.quantity >= line.availableQuantity)}
          onClick={() => run(updateQuantity(line.lineItemId, line.quantity + 1))}>+</button>
        <button disabled={busy} onClick={() => run(removeLine(line.lineItemId))}>ลบ</button>
      </div>
    </article>)}
    {cart && cart.lines.length > 0 && <>
      <strong>ยอดก่อนค่าจัดส่ง {cart.total || cart.subtotal}</strong>
      <button disabled={busy || cart.lines.some(line => line.status !== 'IN_STOCK')}
        onClick={() => run(checkout())}>ดำเนินการชำระเงิน</button>
    </>}
  </div>;
}
