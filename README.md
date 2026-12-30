# 링크나무

내 모든 링크를 한 페이지에 모아 URL 하나로 공유하는 서비스입니다.

- 실행: `npm run dev` 후 http://localhost:3000 접속
- 이름, 소개, 사진, 링크 수정: `src/data/profile.ts`
- 클릭 수 저장: `.env.example`을 `.env.local`로 복사하고 `MONGODB_URI` 입력
  (`linknamu` 데이터베이스의 `clicks` 컬렉션에 링크별 횟수가 쌓입니다)
