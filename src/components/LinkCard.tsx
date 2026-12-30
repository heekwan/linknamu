"use client";

type Props = { id: string; title: string; url: string };

export default function LinkCard({ id, title, url }: Props) {
  // sendBeacon은 응답을 기다리지 않으므로 기록에 실패해도 링크는 바로 열린다.
  const track = () => navigator.sendBeacon(`/api/click/${id}`);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={track}
      onAuxClick={(event) => {
        if (event.button === 1) track(); // 마우스 가운데 버튼으로 새 탭 열기
      }}
      className="flex min-h-14 w-full items-center justify-center rounded-2xl border border-emerald-900/15 bg-white px-5 py-3 text-center font-medium transition-colors hover:border-emerald-700 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-emerald-100/15 dark:bg-emerald-950 dark:hover:border-emerald-400 dark:hover:bg-emerald-900"
    >
      {title}
    </a>
  );
}
