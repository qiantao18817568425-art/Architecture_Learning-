// CommonMark leaves paired CJK emphasis literal before adjacent text.
// Work only on plain rendered text, never code, attributes or link destinations.
export function cjkStrong(html) {
  return html.replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>|<[^>]*>|[^<]+/gi, text =>
    text.startsWith('<') ? text : text.replace(/\*\*([^*\n]+[：。！？，；）])\*\*/g, '<strong>$1</strong>'));
}

export const galaxy = 'https://qiantao18817568425-art.github.io/Cockpit_Knowledge_Galaxy/';
export const galaxyLink = `<a href="${galaxy}">知识银河 ↗</a>`;
export const flow = '14.html#业务流程-flow-38';
export function practiceLinks(id, base, days) {
  const day = days.find(x => 'day-'+x.day === id);
  const links = day ? day.chapters.split('、').map(ch => `<a href="${base}architecture/${ch}.html">第 ${ch} 章</a>`) : [];
  if (['day-38','day-59'].includes(id) || id.startsWith('week-18-')) {
    links.push(`<a href="${base}architecture/${flow}">FLOW-38 · 休眠与唤醒</a>`);
  }
  return links.length ? `<nav class="practice-links" aria-label="关联章节">${links.join(' · ')}</nav>` : '';
}
