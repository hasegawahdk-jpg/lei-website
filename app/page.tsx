import LPVariantB from '@/components/lp/lp-b';
import { getXColumns } from '@/lib/x-posts';

// X 投稿は1日ごとに取り直す
export const revalidate = 86400;

export default async function Home() {
  const xColumns = await getXColumns();
  return <LPVariantB xColumns={xColumns} />;
}
