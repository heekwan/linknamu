import Image from "next/image";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-8 py-20">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="size-40 overflow-hidden rounded-full border-4 border-white/80 shadow-[0_18px_40px_-12px_rgb(122_62_30/0.45),0_4px_10px_-4px_rgb(122_62_30/0.25)] dark:border-white/15 dark:shadow-[0_18px_40px_-12px_rgb(0_0_0/0.7)]">
        {/* 세로로 긴 사진이라 얼굴과 만두가 다 보이도록 확대한다. 사진을 바꾸면 위치(68%)와 배율(1.33)도 맞출 것. */}
        <Image
          src={profile.photo}
          alt={`${profile.name} 프로필 사진`}
          width={320}
          height={320}
          priority
          className="size-full scale-133 object-cover object-[50%_68%]"
        />
      </div>
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2.5 text-center text-ink/80 dark:text-cream/75">
        {profile.bio}
      </p>
      <ul className="mt-12 flex w-full flex-col gap-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
