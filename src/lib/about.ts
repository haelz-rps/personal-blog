import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const aboutFile = path.join(process.cwd(), 'content', 'sobre.md');

export async function getAboutData() {
  const matterResult = matter(fs.readFileSync(aboutFile, 'utf8'));
  const processedContent = await remark().use(html).process(matterResult.content);

  return {
    contentHtml: processedContent.toString(),
    ...(matterResult.data as { name: string; headline: string; location: string; linkedin: string; photo: string }),
  };
}
