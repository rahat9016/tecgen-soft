import { OG_SIZE, renderAgencyOgImage } from "@/src/lib/agency-og";
import { priceAmount } from "@/src/lib/site";
import { SOLUTIONS, getSolution } from "@/src/lib/solutions";

export const alt = "Tecgen Soft package overview";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return new Response("Not found", { status: 404 });

  return renderAgencyOgImage({
    eyebrow: `For ${solution.forWho.join(" · ")}`,
    title: solution.name,
    subtitle: `${solution.outcome} BDT ${priceAmount(solution.price).toLocaleString("en-US")} / month.`,
  });
}
