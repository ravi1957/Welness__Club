import ModerationTable from "@/components/admin/ModerationTable";

export const metadata = { title: "Listing approvals" };

export default function ListingsPage() {
  return (
    <div>
      <h1 className="mb-6 font-display text-5xl font-bold uppercase">Listing approvals</h1>
      <ModerationTable />
    </div>
  );
}
