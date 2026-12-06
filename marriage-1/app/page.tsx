import Invitation from "@/components/Invitation";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function personalise(raw: string | string[] | undefined): string {
  if (raw === undefined) return "Guest";
  const value = Array.isArray(raw) ? raw[0] : raw;
  const clean = value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);
  return clean.length > 0 ? clean : "Guest";
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const guestName = personalise(params.guest ?? params.family ?? params.to);

  return <Invitation guestName={guestName} />;
}
