import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const postsDirectory = path.join(process.cwd(), 'posts');

export function getSortedPostsData() {
  // Get file names under /posts
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    // Remove ".md" from file name to get id
    const id = fileName.replace(/\.md$/, '');

    // Read markdown file as string
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    // Use gray-matter to parse the post metadata section
    const matterResult = matter(fileContents);

    // Generate a snippet
    const snippet = matterResult.content
      .replace(/^#+\s/gm, '') // Remove headings
      .replace(/(\[(.*?)\]\(.*?\))|(!\[(.*?)\]\(.*?\))/g, '') // Remove links and images
      .replace(/\*\*|\*/g, '') // Remove bold/italic markers
      .trim()
      .substring(0, 150) + '...';

    // Combine the data with the id
    return {
      id,
      snippet,
      ...(matterResult.data as { title: string; date: string; author: string; author_image: string; post_image: string; tags: string[] }),
    };
  });

  // Sort posts by date
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export type PostSummary = ReturnType<typeof getSortedPostsData>[number];

export function getAllTags(): string[] {
  return [...new Set(getSortedPostsData().flatMap((post) => post.tags ?? []))];
}

export function getPostsByTag(tag: string): PostSummary[] {
  return getSortedPostsData().filter((post) => post.tags?.includes(tag));
}

export function getAllPostIds() {
  const fileNames = fs.readdirSync(postsDirectory);

  return fileNames.map((fileName) => {
    return {
      params: {
        id: fileName.replace(/\.md$/, ''),
      },
    };
  });
}

export async function getPostData(id: string) {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  // Use gray-matter to parse the post metadata section
  const matterResult = matter(fileContents);

  // Use remark to convert markdown into HTML string
  const processedContent = await remark()
    .use(html)
    .process(matterResult.content);
  const contentHtml = processedContent.toString();

  // Combine the data with the id and contentHtml
  return {
    id,
    contentHtml,    
    ...(matterResult.data as { title: string; date: string; author: string; author_image: string; tags: string[]; post_image: string; }),
  };
}
