import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import MainLayout from "@/components/molecules/MainLayout";
import { Link } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("NotFound");
  return { title: t("metaTitle") };
}

export default async function NotFound() {
  const t = await getTranslations("NotFound");
  return (
    <MainLayout>
      <div className="container h-[800px] flex items-center justify-center flex-col gap-10">
        <h1 className="text-3xl font-semibold">
          {t("title")}
        </h1>

        <Link href="/">
          <span className="bg-white font-semibold px-5 py-4 inline-block rounded-full hover:bg-b-pink hover:text-white">
            {t("cta")}
          </span>
        </Link>
      </div>
    </MainLayout>
  );
}
