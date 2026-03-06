import { getAllPostSlugs, getPostData } from '@/lib/posts';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

export function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({
    slug: slug.slug,
  }));
}

export default function Post({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const postData = getPostData(slug);

  return (
    <article className="min-h-screen p-8 max-w-4xl mx-auto prose dark:prose-invert">
      <div className="mb-8 border-b pb-4">
        <Link href="/" className="text-blue-500 hover:underline mb-4 inline-block">
          ← トップへ戻る
        </Link>
        <h1 className="text-4xl font-bold mb-2">{postData.title}</h1>
        <div className="text-gray-500 flex gap-4">
          <span>{postData.date}</span>
          <span className="bg-gray-200 dark:bg-gray-700 px-2 rounded text-sm flex items-center">
            {postData.category}
          </span>
        </div>
      </div>

      <div className="markdown-body">
        <ReactMarkdown>{postData.content}</ReactMarkdown>
      </div>
    </article>
  );
}
