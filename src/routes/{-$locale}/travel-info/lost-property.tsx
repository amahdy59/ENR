import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { StubPage, stubHead } from "@/components/site/StubPage";
import { useBi } from "@/i18n/bi";

export const Route = createFileRoute("/{-$locale}/travel-info/lost-property")({
  head: stubHead(
    "Lost property",
    "Report and recover lost items on ENR services.",
    "/travel-info/lost-property",
    "المفقودات",
    "الإبلاغ عن المفقودات واستردادها في خدمات الهيئة القومية لسكك حديد مصر.",
  ),
  component: LostPropertyPage,
});

function LostPropertyPage() {
  const bi = useBi();
  return (
    <StubPage
      eyebrow={bi("Travel info", "معلومات السفر")}
      title={bi("Lost property", "المفقودات")}
      subtitle={bi("Report an item you lost on our services.", "أبلغ عن شيء فقدته في خدماتنا.")}
    >
      <form
        className="flex flex-col gap-6 rounded-2xl border border-[color:var(--color-border-default)] bg-[color:var(--color-background-elevated)] p-5"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget as HTMLFormElement;
          toast.success(
            bi(
              "Lost property report submitted. We'll contact you within 48 hours.",
              "تم إرسال بلاغ المفقودات. سنتواصل معك خلال 48 ساعة.",
            ),
          );
          form.reset();
        }}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-semibold text-[color:var(--color-text-primary)]">
            {bi("Your name", "اسمك")}
          </label>
          <input
            id="name"
            required
            placeholder={bi("e.g. Ahmed Mansour", "مثلاً: أحمد منصور")}
            className="h-11 rounded-lg border border-[color:var(--color-border-default)] px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand-primary)]"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-semibold text-[color:var(--color-text-primary)]">
            {bi("Contact email", "البريد الإلكتروني للتواصل")}
          </label>
          <input
            id="email"
            required
            placeholder="ahmed.m@example.com"
            type="email"
            className="h-11 rounded-lg border border-[color:var(--color-border-default)] px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand-primary)]"
            dir="ltr"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="route" className="text-sm font-semibold text-[color:var(--color-text-primary)]">
            {bi("Route", "المسار")}
          </label>
          <input
            id="route"
            required
            placeholder={bi("e.g. Cairo → Luxor", "مثال: القاهرة ← الأقصر")}
            className="h-11 rounded-lg border border-[color:var(--color-border-default)] px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand-primary)]"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="date" className="text-sm font-semibold text-[color:var(--color-text-primary)]">
            {bi("Date of loss", "تاريخ الفقد")}
          </label>
          <input
            id="date"
            required
            type="date"
            className="h-11 rounded-lg border border-[color:var(--color-border-default)] px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand-primary)]"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="desc" className="text-sm font-semibold text-[color:var(--color-text-primary)]">
            {bi("Describe the item", "صف الشيء المفقود")}
          </label>
          <textarea
            id="desc"
            required
            placeholder={bi("e.g. A black leather wallet...", "مثال: محفظة جلدية سوداء...")}
            rows={4}
            className="rounded-lg border border-[color:var(--color-border-default)] p-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-brand-primary)]"
          />
        </div>
        <button
          type="submit"
          className="mt-2 h-11 rounded-lg bg-[color:var(--color-brand-primary)] text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[color:var(--color-brand-primary)]"
        >
          {bi("Submit report", "إرسال البلاغ")}
        </button>
      </form>
    </StubPage>
  );
}
