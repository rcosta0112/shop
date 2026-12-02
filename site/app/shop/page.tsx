import { redirect } from "next/navigation";

type ShopPageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { type } = await searchParams;
  redirect(type ? `/?type=${type}` : "/");
}
