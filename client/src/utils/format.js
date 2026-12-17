const dateFmt = new Intl.DateTimeFormat('de-AT', { day: 'numeric', month: 'short', year: 'numeric' });
const timeFmt = new Intl.DateTimeFormat('de-AT', { hour: '2-digit', minute: '2-digit' });

export const formatDate = (iso) => dateFmt.format(new Date(iso));
export const formatDateTime = (iso) => `${dateFmt.format(new Date(iso))}, ${timeFmt.format(new Date(iso))}`;

// "Urban-Loritz-Platz 2a, 1070 Wien (Hauptbücherei)" -> "Hauptbücherei · Urban-Loritz-Platz 2a, 1070 Wien"
export function shortPlace(address = '') {
  const match = address.match(/^(.*?)\s*\((.+)\)\s*$/);
  return match ? `${match[2]} · ${match[1]}` : address;
}

// Markdown-Inhalt als kurzer Fließtext für die Listenansicht
export function plainText(markdown = '') {
  return markdown
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/[*_`#>]/g, '')
    .replace(/^\s*[-+]\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}
