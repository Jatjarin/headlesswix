import { useEffect, useState } from 'react';
import { fetchProducts } from '../wix/storefront/catalog';
import type { ProductSummary } from '../wix/storefront/types';
import { useMember } from '../hooks/members/useMember';
import LoginForm from './members/LoginForm';
import CartButton from './storefront/CartButton';
import CartDrawer from './storefront/CartDrawer';
import QuickAdd from './storefront/QuickAdd';
import { setCartOpen } from '../wix/storefront/cart-store';

export default function WixTest() {
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const member = useMember();
  useEffect(() => { if (window.location.hash === '#cart') setCartOpen(true); }, []);
  useEffect(() => { fetchProducts({limit: 12}).then(setProducts).catch(e => setError(e instanceof Error ? e.message : String(e))).finally(() => setLoading(false)); }, []);
  return <div className="mx-auto max-w-6xl px-5 py-10 text-foreground">
    <header className="flex items-center justify-between gap-4 border-b border-border pb-5"><a href="/" className="font-bold text-lg">SAK WOODWORKS</a><CartButton /></header>
    <h1 className="mt-8 text-3xl font-bold">ทดลองระบบสมาชิกและตะกร้า</h1>
    <p className="mt-3 text-muted-foreground">หน้านี้เชื่อมข้อมูลสินค้าจากร้าน Wix โดยตรง ราคาและสต็อกแสดงตามข้อมูลล่าสุด</p>
    <div className="mt-8 grid gap-8 md:grid-cols-[300px_1fr]">
      <section id="member"><h2 className="mb-4 text-xl font-bold">สมาชิก</h2>{member.loading ? <p>กำลังตรวจสอบสถานะ...</p> : member.loggedIn ? <><p>เข้าสู่ระบบแล้ว: {member.member?.displayName ?? 'สมาชิก'}</p><button className="mt-4 rounded-control bg-secondary px-4 py-2" onClick={() => void member.logout('/wix-test/')}>ออกจากระบบ</button></> : <LoginForm onSuccess={() => void member.refresh()} />}</section>
      <section><h2 className="mb-4 text-xl font-bold">สินค้าจาก Wix</h2>{loading && <p>กำลังโหลดสินค้า...</p>}{error && <p role="alert" className="text-destructive">เชื่อมต่อสินค้าไม่สำเร็จ: {error}</p>}{!loading && !error && products.length === 0 && <p>ไม่พบสินค้า</p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{products.map(p => <article className="relative flex flex-col rounded-lg border border-border p-4" key={p.id}>{p.imageUrl && <img className="h-36 w-full object-contain" src={p.imageUrl} alt="" />}<h3 className="mt-3 font-semibold">{p.name}</h3><p className="mb-3 text-sm">{p.price}{p.maxPrice !== p.price ? ` – ${p.maxPrice}` : ''}</p><QuickAdd product={p} /></article>)}</div>
      </section>
    </div><CartDrawer />
  </div>;
}
