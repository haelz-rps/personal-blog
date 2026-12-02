import PostList from '@/components/PostList';
import { getSortedPostsData } from '@/lib/posts';

export default function Home() {
  const allPostsData = getSortedPostsData();

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <PostList posts={allPostsData} />
      </div>
    </div>
  );
}
