import CrudTable from "@/components/admin/CrudTable";

export const metadata = { title: "Testimonials" };

export default function TestimonialsAdmin() {
  return (
    <CrudTable
      table="testimonials"
      title="Testimonials"
      orderBy="created_at"
      ascending={false}
      newLabel="Add testimonial"
      defaults={{ published: true }}
      fields={[
        { name: "name", label: "Name", type: "text", required: true, table: true },
        { name: "role", label: "Role / location", type: "text", table: true },
        { name: "quote", label: "Testimonial", type: "textarea", required: true, table: true, help: "Only add real testimonials you have permission to publish." },
        { name: "published", label: "Published", type: "bool", table: true },
      ]}
    />
  );
}
