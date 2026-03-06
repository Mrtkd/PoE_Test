import { getSortedArticlesData } from "@/lib/api";
import Link from "next/link";
import { Clock } from "lucide-react";

export default function Home() {
  const allArticlesData = getSortedArticlesData();

  return (
    <div className="space-y-8">
      <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h1 className="text-2xl md:text-3xl font-bold mb-4">
          Path of Exile 攻略まとめへようこそ
        </h1>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          本サイトはアクションRPG「Path of Exile (PoE)」の攻略情報をまとめた非公式ガイドです。<br />
          最新リーグの情報、おすすめスタータービルド、序盤の進め方や金策など、初心者から上級者まで役立つ情報を発信しています。<br />
          詳細なデータは左メニューの「PoE Wiki」や「PoEDB」のリンクもご活用ください。
        </p>
      </section>

      <div>
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b border-gray-200 dark:border-gray-700 pb-2">
          最新ニュース・記事
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allArticlesData.map(({ slug, date, title, excerpt }) => (
            <Link
              href={`/articles/${slug}`}
              key={slug}
              className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col h-full"
            >
              <div className="p-5 flex flex-col h-full">
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <Clock className="w-4 h-4 mr-1" />
                  <time dateTime={date}>{new Date(date).toLocaleDateString('ja-JP')}</time>
                </div>
                <h3 className="text-lg font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mt-auto">
                  {excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
