import Link from "next/link";
import { procedures } from "@/app/content/procedures";

export default function ProceduresIndexPage() {
  const slugs = Object.keys(procedures);
  return (
    <div className="mx-auto max-w-md px-6 py-12">
      <h1 className="mb-6 text-2xl font-semibold text-zinc-900">Procedures</h1>
      <ul className="list-inside list-disc space-y-2 text-zinc-700">
        {slugs.map((slug) => (
          <li key={slug}>
            <Link
              href={`/procedures/${slug}`}
              className="text-blue-600 hover:underline"
            >
              {slug}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
