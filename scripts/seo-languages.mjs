import { readFileSync } from 'node:fs';
import { localized } from '../public/i18n/terms.js';

const copy = {
  faq: [
    ['Frequently asked questions','How to request a quote, estimate delivery costs, see wood samples and calculate how many boards you need.'],
    ['Частые вопросы','Как запросить расчёт, узнать стоимость доставки, посмотреть образцы древесины и рассчитать количество досок.']
  ],
  downloads: [
    ['Downloads','Download the SAK WoodWorks company profile and pine price list or view our wood catalog.'],
    ['Документы','Скачайте презентацию SAK WoodWorks и прайс-лист на сосну или откройте каталог древесины.']
  ],
  services: [
    ['Wholesale timber and delivery','Plan a wholesale wood order, discuss project quantities and estimate delivery costs with SAK WoodWorks.'],
    ['Оптовые поставки и доставка древесины','Подберите древесину для проекта, уточните объём оптового заказа и рассчитайте стоимость доставки.']
  ],
  products: [
    ['Pine timber and wood products','Browse lumber, wall cladding, flooring, doors and other wood products from SAK WoodWorks.'],
    ['Пиломатериалы и изделия из сосны','Выберите пиломатериалы, вагонку, напольные покрытия, двери и другие изделия из дерева от SAK WoodWorks.']
  ],
  teak: [
    ['Thai teak flooring and cladding','Explore Thai teak parquet, flooring, cladding and custom sizes for your project.'],
    ['Полы и облицовка из тайского тика','Посмотрите размеры паркета, половых досок и облицовки из тайского тика для вашего проекта.']
  ],
  'wood-calculator': [
    ['Wood calculator','Estimate the number of boards required based on your area and board dimensions.'],
    ['Калькулятор древесины','Рассчитайте количество досок по площади покрытия и размерам выбранной доски.']
  ]
};
export const languages = ['th','en','ru'];
export const translatedRoutes = new Set(Object.keys(copy));
const dictionaries = Object.fromEntries(['en','ru'].map(lang=>[lang,JSON.parse(readFileSync(new URL('../public/i18n/'+lang+'/site.json',import.meta.url),'utf8'))]));
export function localizePage(lang,route,html,title,summary) {
  if(lang==='th') return {html,title,summary};
  const [name,desc]=copy[route][lang==='en'?0:1];
  const translate = text => {
    const key=text.trim().replace(/\s+/g,' ');
    if(!/[ก-๙]/.test(key)) return text;
    const source=key.replace(/^\/ /,'').replace(/ →$/,'');
    const exact=localized(key,lang,dictionaries[lang]);
    if (exact!==key && !/[ก-๙]/.test(exact)) return text.replace(text.trim(),()=>exact.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'));
    const result=localized(source,lang,dictionaries[lang]);
    if(result===source) return text;
    return text.replace(text.trim(),()=>key.replace(source,()=>result.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')));
  };
  // Preserve scripts, styles, markup, and the original language names.
  const output=html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>|<[^>]+>|[^<]+/gi,part=>{
    if(/^<(script|style)\b/i.test(part))return part;
    if(part.startsWith('<'))return part.replace(/(\s(?:aria-label|placeholder|title|alt)=")([^"]*)"/g,(_,prefix,value)=>prefix+translate(value)+'"');
    return part.trim()==='ไทย'?part:translate(part);
  }).replace('<html lang="th"','<html lang="'+lang+'"').replace(/(class="language-code"[^>]*>)ไทย/, '$1'+(lang==='en'?'English':'Русский'));
  return {html:output,title:name+' | SAK WoodWorks',summary:desc};
}
