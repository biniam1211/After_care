"use client";

/**
 * Locale-aware home hero copy and CTAs.
 */
import Link from "next/link";
import { useLocale } from "@/lib/i18n/locale-context";
import { ORG_STATUS } from "@/lib/trust-copy";

/**
 * @returns {JSX.Element}
 */
export function HomeHeroCopy() {
  const { t, locale } = useLocale();
  return (
    <>
      <p className="mk-deck">{t("hero.deck")}</p>
      <div className="mk-cta-row">
        <Link href="/directory" className="mk-btn mk-btn-primary">
          {t("hero.directory")}
        </Link>
        <Link
          href="/app"
          className="mk-btn mk-btn-ghost"
          style={{ color: "#f3e6cc", borderColor: "#f3e6cc" }}
        >
          {t("hero.ask")}
        </Link>
      </div>
      <div className="mk-hero-meta">
        <span>{t("hero.noWorker")}</span>
        <span>{t("hero.zip")}</span>
        <span>{locale === "es" ? t("footer.status") : ORG_STATUS}</span>
      </div>
    </>
  );
}
