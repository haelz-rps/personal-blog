// next/link já aplica o basePath; <img> e o HTML gerado do Markdown não.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function withBasePath(src: string): string {
  return src.startsWith('/') && !src.startsWith('//') ? `${basePath}${src}` : src;
}

export function withBasePathInHtml(html: string): string {
  return html.replace(/(<img\b[^>]*?\ssrc=")([^"]*)"/g, (_, start, src) => `${start}${withBasePath(src)}"`);
}
