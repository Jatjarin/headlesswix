import { wixAuth } from '../sdk';
import { refreshMember } from './member-store';

const key = 'sak-wix-oauth-request';
function auth() {
  const client = wixAuth();
  if (!client) throw new Error('ยังไม่ได้ตั้งค่าการเชื่อมต่อสมาชิก');
  return client;
}
export async function startWixLogin() {
  const client = auth();
  const callback = new URL('/account/callback/', window.location.origin).href;
  const original = new URL('/account/', window.location.origin).href;
  const request = client.generateOAuthData(callback, original);
  sessionStorage.setItem(key, JSON.stringify(request));
  const { authUrl } = await client.getAuthUrl(request);
  window.location.assign(authUrl);
}
export async function finishWixLogin() {
  const client = auth();
  const saved = sessionStorage.getItem(key);
  if (!saved) throw new Error('ไม่พบข้อมูลการเข้าสู่ระบบ กรุณาเริ่มใหม่อีกครั้ง');
  const returned = client.parseFromUrl();
  if (returned.error) throw new Error(returned.errorDescription || returned.error);
  if (!returned.code || !returned.state) throw new Error('Wix ไม่ได้ส่งข้อมูลการเข้าสู่ระบบกลับมา');
  const request = JSON.parse(saved);
  const tokens = await client.getMemberTokens(returned.code, returned.state, request);
  client.setTokens(tokens);
  sessionStorage.removeItem(key);
  await refreshMember();
}
