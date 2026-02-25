"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { categoryAdvice, type TestQuestion } from "@/lib/test-data";

type TestFormProps = {
  title: string;
  type: "ANXIETY" | "STRESS" | "BURNOUT";
  questions: TestQuestion[];
};

const answerLabels = [
  { value: 0, label: "0 - Tidak pernah" },
  { value: 1, label: "1 - Kadang" },
  { value: 2, label: "2 - Sering" },
  { value: 3, label: "3 - Hampir selalu" },
];

export function TestForm({ title, type, questions }: TestFormProps) {
  const [answers, setAnswers] = useState<number[]>(Array.from({ length: questions.length }, () => -1));
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<{ score: number; category: string } | null>(null);

  const allAnswered = useMemo(() => answers.every((value) => value >= 0), [answers]);

  const setAnswer = (index: number, value: number) => {
    const copy = [...answers];
    copy[index] = value;
    setAnswers(copy);
  };

  const submitTest = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    if (!allAnswered) {
      setMessage("Masih ada pertanyaan yang belum dijawab.");
      return;
    }

    setLoading(true);

    const response = await fetch("/api/tests/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ testType: type, answers }),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setMessage(data.error || "Gagal submit tes.");
      return;
    }

    setResult({
      score: data.result.score,
      category: data.result.category,
    });
    setMessage("Hasil tes tersimpan di riwayat.");
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
        <p className="font-semibold">Disclaimer</p>
        <p>Ini screening ringan, bukan diagnosis medis dan tidak menggantikan psikolog/dokter.</p>
      </div>

      <form onSubmit={submitTest} className="space-y-5" aria-label={`Form ${title}`}>
        {questions.map((question, index) => (
          <fieldset key={question.id} className="rounded-xl border border-slate-200 p-4">
            <legend className="font-semibold text-slate-900">
              {index + 1}. {question.question}
            </legend>
            <div className="mt-3 grid gap-2">
              {answerLabels.map((item) => (
                <label key={item.value} className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="radio"
                    name={question.id}
                    value={item.value}
                    checked={answers[index] === item.value}
                    onChange={() => setAnswer(index, item.value)}
                    aria-label={`${question.question} ${item.label}`}
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        {message ? <p className="rounded-lg bg-slate-100 p-2 text-sm text-slate-700">{message}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-70"
        >
          {loading ? "Menghitung..." : "Lihat Hasil"}
        </button>
      </form>

      {result ? (
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4">
          <p className="text-sm text-indigo-700">Skor: {result.score}</p>
          <p className="text-lg font-bold text-indigo-900">Kategori: {result.category}</p>
          <p className="mt-2 text-sm text-indigo-900">{categoryAdvice(result.category)}</p>
          {result.category === "Tinggi" ? (
            <div className="mt-3 rounded-lg bg-rose-100 p-3 text-sm text-rose-700">
              <p className="font-semibold">Kamu layak dapat dukungan profesional.</p>
              <Link href="/help/emergency" className="mt-2 inline-block font-semibold underline">
                Butuh bantuan sekarang?
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}


