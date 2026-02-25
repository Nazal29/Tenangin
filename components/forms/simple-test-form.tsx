"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { buttonStyles } from "@/components/ui/button";
import { categoryAdvice, type TestQuestion, scoreToCategory } from "@/lib/test-data";

export function SimpleTestForm({ questions }: { questions: TestQuestion[] }) {
  const [answers, setAnswers] = useState<number[]>(Array.from({ length: questions.length }, () => -1));
  const [result, setResult] = useState<{ score: number; category: string } | null>(null);
  const [message, setMessage] = useState("");

  const done = useMemo(() => answers.every((value) => value >= 0), [answers]);

  function setAnswer(index: number, value: number) {
    const copy = [...answers];
    copy[index] = value;
    setAnswers(copy);
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!done) {
      setMessage("Masih ada pertanyaan yang belum dijawab.");
      return;
    }
    const score = answers.reduce((acc, value) => acc + value, 0);
    const category = scoreToCategory(score, questions.length);
    setResult({ score, category });
    setMessage("Hasil tes tampil di bawah. Ini hanya screening ringan.");
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-amber-50 p-3 text-sm text-amber-900">
        Disclaimer: Tes ini bukan diagnosis medis dan tidak menggantikan psikolog/dokter.
      </div>

      <form onSubmit={onSubmit} className="space-y-4" aria-label="Form tes ringan">
        {questions.map((question, index) => (
          <fieldset key={question.id} className="rounded-2xl border border-emerald-100 bg-white p-4">
            <legend className="text-sm font-semibold text-zinc-800">
              {index + 1}. {question.question}
            </legend>
            <div className="mt-3 grid gap-2 text-sm text-zinc-700">
              {[0, 1, 2, 3].map((value) => (
                <label key={`${question.id}-${value}`} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name={`${question.id}`}
                    checked={answers[index] === value}
                    onChange={() => setAnswer(index, value)}
                  />
                  {value} - {value === 0 ? "Tidak pernah" : value === 1 ? "Kadang" : value === 2 ? "Sering" : "Hampir selalu"}
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        <button type="submit" className={buttonStyles("primary", "md")}>
          Lihat Hasil
        </button>
      </form>

      {message ? <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{message}</p> : null}

      {result ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-sm text-emerald-900">Skor: {result.score}</p>
          <p className="text-xl font-extrabold text-emerald-900">Kategori: {result.category}</p>
          <p className="mt-2 text-sm text-emerald-900">{categoryAdvice(result.category)}</p>
          {result.category === "Tinggi" ? (
            <Link href="/help/emergency" className={`${buttonStyles("accent", "sm")} mt-3`}>
              Butuh bantuan sekarang?
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
