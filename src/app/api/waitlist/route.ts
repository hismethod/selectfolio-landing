import { NextRequest, NextResponse } from "next/server";

// 간단한 메모리 저장소 (실제로는 데이터베이스 사용)
const waitlist = new Map<string, { email: string; userType: "B2C" | "B2B"; createdAt: Date }>();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, userType } = body;

    // 유효성 검사
    if (!email || !userType) {
      return NextResponse.json(
        { message: "이메일과 고객 유형을 입력해주세요." },
        { status: 400 }
      );
    }

    // 이메일 형식 검사
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: "올바른 이메일 형식이 아닙니다." },
        { status: 400 }
      );
    }

    // 고객 유형 검사
    if (userType !== "B2C" && userType !== "B2B") {
      return NextResponse.json(
        { message: "올바른 고객 유형을 선택해주세요." },
        { status: 400 }
      );
    }

    // 중복 체크
    if (waitlist.has(email)) {
      return NextResponse.json(
        { message: "이미 등록된 이메일입니다." },
        { status: 409 }
      );
    }

    // 대기 명단에 추가
    waitlist.set(email, {
      email,
      userType,
      createdAt: new Date(),
    });

    // 실제 프로덕션에서는 여기서 이메일 서비스를 통해 확인 메일을 보낼 수 있습니다.
    // await sendWelcomeEmail(email);

    // Google Analytics 이벤트 트래킹을 위한 정보도 포함할 수 있습니다.
    return NextResponse.json(
      { 
        message: "성공적으로 등록되었습니다.",
        data: {
          email,
          userType,
          registeredAt: new Date().toISOString(),
        }
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Waitlist registration error:", error);
    return NextResponse.json(
      { message: "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 }
    );
  }
}

// 대기 명단 조회 (관리자용)
export async function GET(request: NextRequest) {
  // 실제로는 인증 확인 필요
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.ADMIN_API_KEY}`) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  const entries = Array.from(waitlist.values());
  return NextResponse.json({
    total: entries.length,
    b2c: entries.filter(e => e.userType === "B2C").length,
    b2b: entries.filter(e => e.userType === "B2B").length,
    entries: entries.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
  });
}