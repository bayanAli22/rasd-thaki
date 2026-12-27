"use client";

import { useState } from "react";

export default function Home() {
  const [report, setReport] = useState("");
  const [location, setLocation] = useState("");
  const [submitted, setSubmitted] = useState<{
    report: string;
    location: string;
  } | null>(null);
  const [result, setResult] = useState("");
  async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  setSubmitted({ report, location });

  const res = await fetch("/api/triage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ report, location }),
  });
  const data = await res.json();
  setResult(data.result);
}

  return (
    <main dir="rtl" className="mx-auto flex min-h-screen max-w-xl flex-col gap-6 p-8">
      <header className="text-center">
        <h1 className="text-4xl font-bold">رصد ذكي</h1>
        <p className="text-gray-500">Smart Field Triage</p>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-2">
          وصف البلاغ
          <textarea
            value={report}
            onChange={(e) => setReport(e.target.value)}
            placeholder="صف الخطر أو المشكلة اللي شفتها…"
            required
            rows={4}
            className="rounded-lg border p-3"
          />
        </label>

        <label className="flex flex-col gap-2">
          الموقع (اختياري)
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="المبنى / المنطقة"
            className="rounded-lg border p-3"
          />
        </label>

        <button
          type="submit"
          className="rounded-lg bg-black p-3 font-bold text-white"
        >
          إرسال البلاغ
        </button>
      </form>

      {submitted && (
        <section className="rounded-lg border bg-gray-50 p-4">
          <h2 className="font-bold">تم استلام البلاغ ✅</h2>
          <p>{submitted.report}</p>
          {submitted.location && (
            <p className="text-gray-500">الموقع: {submitted.location}</p>
          )}
        </section>
      )}
      {result && <pre className="rounded-lg border p-4 whitespace-pre-wrap">{result}</pre>}
    </main>
  );
}
