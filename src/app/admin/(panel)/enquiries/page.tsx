import EnquiriesTable from "@/components/admin/EnquiriesTable";

export const metadata = { title: "Enquiries" };

const TITLES = { franchise: "Franchise enquiries", membership: "Membership enquiries", contact: "Contact enquiries" } as const;

export default function EnquiriesPage({ searchParams }: { searchParams: { type?: string } }) {
  const type = (["franchise", "membership", "contact"].includes(searchParams.type ?? "")
    ? searchParams.type
    : "franchise") as keyof typeof TITLES;
  return (
    <div>
      <h1 className="mb-6 font-display text-5xl font-bold uppercase">{TITLES[type]}</h1>
      <EnquiriesTable key={type} type={type} />
    </div>
  );
}
