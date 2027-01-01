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
      className="flex min-h-16 w-full items-center justify-center rounded-3xl border border-white/70 bg-white/40 px-6 py-4 text-center font-semibold shadow-[inset_0_1px_0_rgb(255_255_255/0.8),0_10px_28px_-14px_rgb(122_62_30/0.35)] backdrop-blur-xl transition-colors duration-200 hover:bg-white/65 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink dark:border-white/15 dark:bg-white/8 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_10px_28px_-14px_rgb(0_0_0/0.6)] dark:hover:bg-white/14 dark:focus-visible:outline-cream"
    >
      {title}
    </a>
  );
}
