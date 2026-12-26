import { notFound } from "next/navigation";
import LifeTopicTemplate, { lifeTopics, lifeTopicByKey } from "@/modules/life/templates/topic";

type Params = { topic: string };

export function generateStaticParams() {
  return lifeTopics.map((topic) => ({ topic: topic.key }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { topic } = await params;
  const item = lifeTopicByKey(topic);

  return { title: item ? item.label : "生活" };
}

export default async function LifeTopicPage({ params }: { params: Promise<Params> }) {
  const { topic } = await params;
  const item = lifeTopicByKey(topic);

  if (!item) notFound();

  return <LifeTopicTemplate topic={item} />;
}
