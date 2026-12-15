const province = document.querySelector('#province');
const amount = document.querySelector('#amount');
const status = document.querySelector('#calculator-status');
const results = document.querySelector('#delivery-results');
const rate4 = document.querySelector('#rate-4');
const rate6 = document.querySelector('#rate-6');
const rate4Note = document.querySelector('#rate-4-note');

function rateText(value) {
  const text = String(value ?? '').trim();
  if (!text) return 'สอบถามทีมงาน';
  if (/^\d[\d,.]*$/.test(text)) return `${Number(text.replaceAll(',', '')).toLocaleString('th-TH')} บาท`;
  return text;
}

async function initCalculator() {
  try {
    const response = await fetch('/data/delivery-rates.json');
    if (!response.ok) throw new Error('Unable to load delivery rates');
    const data = await response.json();
    const names = data.provinces.map((name, index) => ({ name, index })).filter(item => item.name).sort((a, b) => a.name.localeCompare(b.name, 'th'));
    const amounts = data.amounts.map((name, index) => ({ name, index })).filter(item => item.name).sort((a, b) => a.name.localeCompare(b.name, 'th', { numeric: true }));
    province.replaceChildren(new Option('เลือกจังหวัด', ''), ...names.map(item => new Option(item.name, String(item.index))));
    amount.replaceChildren(new Option('เลือกมูลค่าคำสั่งซื้อ', ''), ...amounts.map(item => new Option(item.name.replace(/^\d+\.\s*/, ''), String(item.index))));
    province.disabled = false;
    amount.disabled = false;
    status.textContent = 'เลือกจังหวัดและมูลค่าคำสั่งซื้อ';
    function update() {
      if (province.value === '' || amount.value === '') {
        results.hidden = true;
        status.textContent = 'เลือกจังหวัดและมูลค่าคำสั่งซื้อ';
        return;
      }
      const matching = data.rates.filter(row => row.province === Number(province.value) && row.amount === Number(amount.value));
      if (matching.length !== 1) {
        results.hidden = true;
        status.textContent = 'ไม่พบอัตราที่ตรงกัน กรุณาสอบถามทีมงาน';
        return;
      }
      const row = matching[0];
      rate4.textContent = rateText(row.w4);
      rate6.textContent = rateText(row.w6);
      rate4Note.textContent = /^\d/.test(String(row.w4 ?? '')) ? 'จัดส่งโดยรถบรรทุก 4 ล้อ' : 'กรุณาติดต่อฝ่ายขายเพื่อยืนยัน';
      results.hidden = false;
      status.textContent = `อัตราสำหรับ ${data.provinces[row.province]} · ${data.amounts[row.amount].replace(/^\d+\.\s*/, '')}`;
    }
    province.addEventListener('change', update);
    amount.addEventListener('change', update);
  } catch (error) {
    console.error('Delivery calculator:', error);
    status.textContent = 'ไม่สามารถโหลดอัตราค่าขนส่งได้ กรุณาติดต่อทีมงานผ่าน LINE';
  }
}
initCalculator();
