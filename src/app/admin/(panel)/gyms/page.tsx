import CrudTable from "@/components/admin/CrudTable";

export const metadata = { title: "Gym locations" };

export default function GymsAdmin() {
  return (
    <CrudTable
      table="gyms"
      title="Gym locations"
      orderBy="name"
      slugFrom="name"
      newLabel="Add gym"
      defaults={{ status: "approved" }}
      fields={[
        { name: "name", label: "Gym name", type: "text", required: true, table: true },
        { name: "city", label: "City", type: "text", table: true },
        { name: "area", label: "Area", type: "text", table: true },
        { name: "status", label: "Status", type: "select", options: ["approved", "pending", "rejected"], table: true },
        { name: "state", label: "State", type: "text" },
        { name: "address", label: "Full address", type: "textarea", help: "Leave blank until verified. Nothing is shown if empty." },
        { name: "pincode", label: "PIN code", type: "text" },
        { name: "phone", label: "Contact number", type: "text", table: true, help: "Leave blank until verified." },
        { name: "description", label: "Description", type: "textarea" },
        { name: "facilities", label: "Facilities", type: "list" },
        { name: "photos", label: "Photos", type: "images" },
        { name: "maps_query", label: "Google Maps search text (optional)", type: "text", help: "Overrides the auto-built name + address search." },
      ]}
    />
  );
}
