import { NextResponse } from "next/server";

type CompilerLanguage = "JavaScript" | "Python" | "Java" | "C++";

type ExecuteRequest = {
  language?: CompilerLanguage;
  code?: string;
  stdin?: string;
};

type PistonResponse = {
  compile?: {
    stdout?: string;
    stderr?: string;
    code?: number;
    output?: string;
  };
  run?: {
    stdout?: string;
    stderr?: string;
    code?: number;
    signal?: string;
    output?: string;
  };
};

const LANGUAGE_MAP: Record<CompilerLanguage, { language: string; version: string }> = {
  JavaScript: { language: "javascript", version: "18.15.0" },
  Python: { language: "python", version: "3.10.0" },
  Java: { language: "java", version: "15.0.2" },
  "C++": { language: "c++", version: "10.2.0" },
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ExecuteRequest;
    const selectedLanguage = body.language;
    const code = body.code?.trim();

    if (!selectedLanguage || !(selectedLanguage in LANGUAGE_MAP)) {
      return NextResponse.json(
        {
          ok: false,
          output: "Unsupported language selection.",
        },
        { status: 400 },
      );
    }

    if (!code) {
      return NextResponse.json(
        {
          ok: false,
          output: "Code is required before execution.",
        },
        { status: 400 },
      );
    }

    const runtime = LANGUAGE_MAP[selectedLanguage];
    const pistonResponse = await fetch(
      process.env.PISTON_API_URL || "https://emkc.org/api/v2/piston/execute",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language: runtime.language,
          version: runtime.version,
          files: [{ content: code }],
          stdin: body.stdin || "",
          compile_timeout: 10000,
          run_timeout: 3000,
        }),
        cache: "no-store",
      },
    );

    if (!pistonResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          output: `Compiler provider error: ${pistonResponse.status}`,
        },
        { status: 502 },
      );
    }

    const result = (await pistonResponse.json()) as PistonResponse;
    const compileOutput =
      result.compile?.stderr || result.compile?.stdout || result.compile?.output || "";
    const runOutput = result.run?.stdout || result.run?.stderr || result.run?.output || "";
    const exitCode = result.run?.code;

    const combinedOutput = [
      compileOutput ? `Compile:\n${compileOutput.trim()}` : "",
      runOutput ? `Run:\n${runOutput.trim()}` : "",
      typeof exitCode === "number" ? `Exit code: ${exitCode}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    return NextResponse.json({
      ok: true,
      output: combinedOutput || "Program finished with no output.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        output: "Unexpected server error while running code.",
      },
      { status: 500 },
    );
  }
}
