import type { WorkedExampleData } from "@/data/types";
import DataTable from "./DataTable";

export default function WorkedExample({ example, nested = false }: { example: WorkedExampleData; nested?: boolean }) {
  const Heading = nested ? "h3" : "h2";
  return (
    <section id="worked-example" aria-labelledby="worked-example-heading" className="my-8">
      <p className="kw-label text-neutral-600 mb-2">Fictional example</p>
      <Heading id="worked-example-heading" className="font-serif text-2xl text-navy mb-3">
        {example.heading}
      </Heading>
      <p className="text-neutral-700 mb-4">{example.assumptions}</p>
      <DataTable table={example} />
      <p className="mt-4 text-neutral-700">{example.check}</p>
    </section>
  );
}
