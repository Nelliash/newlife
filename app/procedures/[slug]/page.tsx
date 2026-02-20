import { notFound } from "next/navigation";
import { procedures } from "@/app/content/procedures";
import ProcedurePageCatchAll from "@/app/components/ProcedurePageCatchAll";
import ProcedurePageStandard from "@/app/components/ProcedurePageStandard";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProcedurePage({ params }: PageProps) {
  const { slug } = await params;
  const data = procedures[slug];
  if (!data) notFound();

  if (data.template === "catchall") {
    return <ProcedurePageCatchAll data={data} />;
  }
  return <ProcedurePageStandard data={data} />;
}
