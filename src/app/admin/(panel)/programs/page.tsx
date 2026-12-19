import CrudTable from "@/components/admin/CrudTable";

export const metadata = { title: "Training programs" };

export default function ProgramsAdmin() {
  return (
    <CrudTable
      table="programs"
      title="Training programs"
      orderBy="sort"
      slugFrom="title"
      newLabel="Add program"
      defaults={{ sort: 10, published: true, level: "All levels" }}
      fields={[
        { name: "image", label: "Image", type: "image", table: true },
        { name: "title", label: "Title", type: "text", required: true, table: true },
        { name: "level", label: "Suitable level", type: "text", table: true },
        { name: "sort", label: "Order", type: "number", table: true },
        { name: "published", label: "Published", type: "bool", table: true },
        { name: "short", label: "Short description (cards)", type: "textarea" },
        { name: "description", label: "Full description", type: "textarea" },
        { name: "benefits", label: "Benefits", type: "list" },
      ]}
    />
  );
}
