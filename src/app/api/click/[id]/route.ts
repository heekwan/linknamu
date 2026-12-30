import { links } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

// ponytail: 중복 클릭이나 봇을 거르지 않음. 숫자가 부풀면 요청 횟수 제한을 추가할 것.
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!links.some((link) => link.id === id)) {
    return new Response(null, { status: 404 });
  }

  try {
    await recordClick(id);
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return new Response(null, { status: 503 });
  }
  return new Response(null, { status: 204 });
}
