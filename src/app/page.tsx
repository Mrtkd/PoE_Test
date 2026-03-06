import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export default function Home() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Path of Exile 攻略・最新情報</h1>

      <section>
        <h2 className="text-2xl font-semibold mb-4">記事一覧</h2>
        {posts.length === 0 ? (
          <p>記事がありません。</p>
        ) : (
          <ul className="space-y-4">
            {posts.map((post) => (
              <li key={post.slug} className="border p-4 rounded hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                <Link href={`/posts/${post.slug}`} className="block">
                  <h3 className="text-xl font-medium text-blue-600 dark:text-blue-400">
                    {post.title}
                  </h3>
                  <div className="text-sm text-gray-500 mt-2 flex gap-4">
                    <span>{post.date}</span>
                    <span className="bg-gray-200 dark:bg-gray-700 px-2 rounded">
                      {post.category}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
