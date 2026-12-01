import Link from 'next/link';
import PostList from '@/components/PostList';
import { getAllTags, getPostsByTag } from '@/lib/posts';

// Apenas as tags existentes nos posts; qualquer outra responde 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }) {
  // O parâmetro chega codificado quando a tag tem acento ou espaço
  const tag = decodeURIComponent((await params).tag);
  return { title: `Tag: ${tag}` };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  // O parâmetro chega codificado quando a tag tem acento ou espaço
  const tag = decodeURIComponent((await params).tag);

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h1 className="fw-bolder border-bottom pb-3">Tag: {tag}</h1>
        <PostList posts={getPostsByTag(tag)} />
        <Link href="/" className="btn btn-outline-secondary mt-4">← Voltar para a Home</Link>
      </div>
    </div>
  );
}
