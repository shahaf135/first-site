"use client";

import { FormEvent, useState } from "react";

const services = [
  {
    title: "אימון אישי",
    text: "תוכנית אימון מותאמת ליעדים, ללוח הזמנים וליכולת שלך, עם ליווי צמוד בכל אימון.",
  },
  {
    title: "ליווי תזונה",
    text: "תפריט פשוט ובר-קיימא שמתאים לאורח החיים שלך, בלי דיאטות קיצון ובלי ניחושים.",
  },
  {
    title: "אימוני קבוצות",
    text: "אימונים קטנים בקצב אחיד, עם אנרגיה של קבוצה ותשומת לב אישית לכל משתתף.",
  },
];

export default function Home() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <div className="flex flex-1 flex-col bg-[#f7f6f3] text-stone-900">
      <header className="sticky top-0 z-10 border-b border-stone-200/80 bg-[#f7f6f3]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-4">
          <a href="#top" className="text-lg font-semibold tracking-tight">
            דניאל כהן
          </a>
          <nav aria-label="תפריט ראשי" className="flex items-center gap-5 text-sm font-medium text-stone-600">
            <a href="#services" className="transition-colors hover:text-stone-900">
              שירותים
            </a>
            <a href="#about" className="transition-colors hover:text-stone-900">
              אודות
            </a>
            <a
              href="#contact"
              className="rounded-full bg-stone-900 px-4 py-2 text-stone-50 transition-colors hover:bg-stone-700"
            >
              יצירת קשר
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="scroll-mt-24 mx-auto flex w-full max-w-5xl flex-1 flex-col px-5">
        <section className="py-16 sm:py-24">
          <p className="mb-4 text-sm font-medium tracking-wide text-emerald-800">מאמן כושר אישי</p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
           מאמן כושר אישי.
          </h1>
          <p id="about" className="scroll-mt-24 mt-6 max-w-xl text-lg leading-8 text-stone-600">
            ליווי אישי למי שרוצה להתאמן בעקביות, לאכול פשוט יותר ולהרגיש חזק יותר ביום-יום. בלי רעש, בלי הבטחות מוגזמות.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex h-12 items-center rounded-full bg-amber-500 px-6 text-sm font-medium text-white transition-colors hover:bg-emerald-900"
          >
            קבעו שיחת היכרות
          </a>
        </section>

        <section id="services" className="pb-16">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">השירותים</h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {services.map((service) => (
              <li key={service.title} className="rounded-2xl border border-stone-200 bg-white p-6">
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">{service.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="scroll-mt-24b -16 rounded-3xl bg-stone-900 px-6 py-10 text-stone-50 sm:px-10">
          <h2 className="text-2xl font-semibold tracking-tight">יצירת קשר</h2>
          <p className="mt-2 max-w-lg text-sm leading-7 text-stone-300">
            השאירו שם וטלפון, ואחזור אליכם לשיחה קצרה בלי התחייבות.
          </p>

          {sent ? (
            <p className="mt-8 rounded-2xl bg-white/10 px-5 py-4 text-sm" role="status">
              תודה, ההודעה נקלטה. אחזור אליכם בהקדם.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm">
                שם מלא
                <input
                  name="name"
                  required
                  autoComplete="name"
                  className="h-11 rounded-xl border border-white/10 bg-white/5 px-3 text-stone-50 outline-none ring-emerald-400 focus:ring-2"
                />
              </label>
              <label className="grid gap-2 text-sm">
                טלפון
                <input
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  className="h-11 rounded-xl border border-white/10 bg-white/5 px-3 text-stone-50 outline-none ring-emerald-400 focus:ring-2"
                />
              </label>
              <label className="grid gap-2 text-sm sm:col-span-2">
                הודעה
                <textarea
                  name="message"
                  rows={4}
                  required
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-stone-50 outline-none ring-emerald-400 focus:ring-2"
                />
              </label>
              <button
                type="submit"
                className="h-11 rounded-full bg-white text-sm font-medium text-stone-900 transition-colors hover:bg-stone-200 sm:col-span-2 sm:w-fit sm:px-8"
              >
                שליחה
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
