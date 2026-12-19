import CrudTable from "@/components/admin/CrudTable";

export const metadata = { title: "FAQs" };

export default function FaqsAdmin() {
  return (
    <CrudTable
      table="faqs"
      title="FAQs"
      orderBy="sort"
      newLabel="Add FAQ"
      defaults={{ category: "Financial", sort: 10, published: true }}
      fields={[
        { name: "category", label: "Category", type: "select", options: ["Financial", "Operational", "Marketing"], table: true },
        { name: "question", label: "Question", type: "text", required: true, table: true },
        { name: "answer", label: "Answer", type: "textarea", required: true, table: true },
        { name: "sort", label: "Order", type: "number", table: true },
        { name: "published", label: "Published", type: "bool", table: true },
      ]}
    />
  );
}
