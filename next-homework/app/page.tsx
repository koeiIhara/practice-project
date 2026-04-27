
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gray-900 min-h-screen p-8">

      {/* カード並べる用のコンテナ */}
      <div className="flex gap-8">

        {/* カード1 */}
        <div className="w-72 flex flex-col gap-2 bg-gray-800 rounded-2xl p-3">
          <div className="relative w-full aspect-video bg-red-400 rounded-xl overflow-hidden">
            <span className="absolute bottom-1 right-2 bg-gray-900 text-white text-sm px-1 rounded opacity-90">
              ここに動画時間
            </span>
          </div>
          <div className="flex gap-2 px-1 h-16">
            <div className="w-10 h-10 bg-blue-400 rounded-full flex-shrink-0" />
            <div className="flex flex-col flex-1 gap-px ">
              <span className="text-white font-bold text-sm">ここにタイトル</span>
              <span className="text-gray-400 text-xs mt-auto">ここにアーティスト</span>
              <span className="text-gray-400 text-xs mt-auto">ここに視聴回数と投稿日</span>
            </div>
            <div className="text-gray-400 text-xl text-white">⋮</div>
          </div>
        </div>

        {/* カード2（色違い） */}
        <div className="w-72 flex flex-col gap-2 bg-gray-800 rounded-2xl p-3">
          <div className="relative w-full aspect-video bg-green-400 rounded-xl overflow-hidden">
            <span className="absolute bottom-1 right-2 bg-gray-900 text-white text-sm px-1 rounded opacity-90">
              ここに動画時間
            </span>
          </div>
          <div className="flex gap-2 px-1">
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex-shrink-0" />
            <div className="flex flex-col flex-1 gap-px">
              <span className="text-white font-bold text-sm">ここにタイトル</span>
              <span className="text-gray-400 text-sm">ここにアーティスト</span>
              <span className="text-gray-400 text-sm">ここに視聴回数と投稿日</span>
            </div>
            <div className="text-gray-400 text-xl">⋮</div>
          </div>
        </div>

      </div>
    </div>
  )
}