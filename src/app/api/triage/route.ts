import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  const { report, location } = await req.json();
  const res = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `أنت نظام فرز بلاغات ميدانية. البلاغ: ${report} الموقع: ${location || "غير محدد"}. رد JSON فقط فيه: hazard, priority, team, action بالعربي.`,
  });
  return NextResponse.json({ result: res.text });
}