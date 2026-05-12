import { NextResponse } from "next/server";
import { model } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { resumeText, jobDescription } = await req.json();

    const prompt = `
    Analyze this resume.

    Resume:
    ${resumeText}

    Job Description:
    ${jobDescription}

    Give:
    1. ATS Score
    2. Missing Skills
    3. Improvements
    4. Strengths
    `;

    const result = await model.generateContent(prompt);

    const response = result.response.text();

    return NextResponse.json({
      success: true,
      response,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
    });
  }
}
