import { getArticleData, getSortedArticlesData } from "@/lib/api";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const posts = getSortedArticlesData();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  let articleData;
  try {
    articleData = getArticleData(slug);
  } catch {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-xl p-6 md:p-10 shadow-sm border border-gray-100 dark:border-gray-800">
      <Link
        href="/"
        className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline mb-8"
      >
        <ArrowLeft className="mr-2 w-4 h-4" />
        トップページに戻る
      </Link>

      <header className="mb-10 border-b border-gray-200 dark:border-gray-800 pb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-gray-900 dark:text-white">
          {articleData.title}
        </h1>
        <div className="flex items-center text-gray-500 dark:text-gray-400">
          <Clock className="w-5 h-5 mr-2" />
          <time dateTime={articleData.date} className="font-medium">
            {new Date(articleData.date).toLocaleDateString('ja-JP')}
          </time>
        </div>
      </header>

      <div className="prose prose-lg dark:prose-invert max-w-none
          prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white
          prose-a:text-blue-600 dark:prose-a:text-blue-400 hover:prose-a:text-blue-500
          prose-img:rounded-xl prose-img:shadow-md">
        <ReactMarkdown>{articleData.content}</ReactMarkdown>
      </div>
    </article>
  );
}
