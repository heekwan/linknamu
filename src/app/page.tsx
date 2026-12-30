import Image from "next/image";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    // 휴대폰에서는 화면을 꽉 채우고, 넓은 화면에서는 와이어프레임처럼 둥근 테두리를 두른다.
    <main className="relative mx-auto flex w-full max-w-sm flex-col items-center px-10 pt-14 pb-14 sm:my-10 sm:min-h-[48rem] sm:rounded-[2.5rem] sm:border-2 sm:border-emerald-900/25 dark:sm:border-emerald-100/25">
      <div className="absolute top-3 right-3">
        <ThemeToggle />
      </div>
      <Image
        src={profile.photo}
        alt={`${profile.name} 프로필 사진`}
        width={208}
        height={208}
        priority
        className="size-52 rounded-full object-cover"
      />
      <h1 className="mt-8 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-3 text-center text-emerald-900/75 dark:text-emerald-100/75">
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
