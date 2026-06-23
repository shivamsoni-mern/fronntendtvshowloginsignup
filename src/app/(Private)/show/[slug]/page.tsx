import { notFound } from "next/navigation";
import { getShowDetails, getShowEpisodes } from "@/services/tvShowService";
import ShowDetails from "@/components/ShowDetail";

export default async function ShowDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const showId = Number(slug);

  const [show, episodes] = await Promise.all([
    getShowDetails(showId),
    getShowEpisodes(showId),
  ]);

  if (!show) {
    notFound();
  }

  return <ShowDetails show={show} episodes={episodes} />;
}