// Datas do frontmatter são "AAAA-MM-DD" e interpretadas como UTC;
// formatar em UTC evita mostrar o dia anterior em fusos negativos.
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
