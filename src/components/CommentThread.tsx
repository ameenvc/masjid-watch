"use client";

import { FormEvent, useEffect, useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { fetchComments, postComment } from "@/lib/api";
import type { MasjidComment } from "@/lib/types";

export function CommentThread({ slug }: { slug: string }) {
  const { lang } = useLang();
  const [comments, setComments] = useState<MasjidComment[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetchComments(slug).then(setComments).catch(() => undefined);
  }, [slug]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const body = String(data.get("body") || "").trim();
    if (!name || !body) {
      setError(lang === "en" ? "Name and comment are required." : "नाम और टिप्पणी आवश्यक हैं।");
      return;
    }
    setBusy(true);
    try {
      const created = await postComment(slug, { name, body });
      setComments((list) => [created, ...list]);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not post");
    } finally {
      setBusy(false);
    }
  };

  const field = "w-full border border-rule-strong bg-paper px-3 py-3";

  return (
    <section className="mx-auto mt-14 max-w-6xl px-4 pb-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
        {lang === "en" ? "Reactions" : "प्रतिक्रियाएँ"}
      </p>
      <h2 className="mt-2 font-display text-3xl">
        {lang === "en" ? "Leave a comment." : <span className="font-deva">टिप्पणी लिखें।</span>}
      </h2>
      <p className="mt-2 max-w-2xl font-serif text-ink-muted">
        {lang === "en"
          ? "A note on this file — memory, correction, or witness. This is not the site-wide petition."
          : "इस फ़ाइल पर एक नोट — स्मृति, संशोधन, या गवाही। यह पूरी साइट की याचिका नहीं है।"}
      </p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4 md:grid-cols-[220px_1fr]">
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
            {lang === "en" ? "Your name" : "आपका नाम"} *
          </span>
          <input name="name" required maxLength={80} className={`${field} mt-2`} />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
            {lang === "en" ? "Comment" : "टिप्पणी"} *
          </span>
          <textarea name="body" required rows={3} maxLength={2000} className={`${field} mt-2`} />
        </label>
        <div className="md:col-span-2 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={busy}
            className="bg-ink px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-paper disabled:opacity-60"
          >
            {lang === "en" ? "Post comment" : "टिप्पणी दर्ज करें"}
          </button>
          {error ? <p className="text-sm text-danger">{error}</p> : null}
        </div>
      </form>

      <ul className="mt-8 divide-y divide-rule border-y border-rule">
        {comments.length === 0 ? (
          <li className="py-6 font-serif text-ink-muted">
            {lang === "en" ? "No comments on this file yet." : "इस फ़ाइल पर अभी कोई टिप्पणी नहीं।"}
          </li>
        ) : (
          comments.map((item) => (
            <li key={item.id} className="py-5">
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-ink">
                {item.name}
                <span className="mx-2 text-ink-muted">·</span>
                {new Date(item.createdAt).toLocaleDateString()}
              </p>
              <p className="mt-2 font-serif text-[16px] leading-7 text-ink-soft">{item.body}</p>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
