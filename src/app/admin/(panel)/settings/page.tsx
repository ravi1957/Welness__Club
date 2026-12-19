import SettingsEditor from "@/components/admin/SettingsEditor";

export const metadata = { title: "Site content & figures" };

export default function SettingsPage() {
  return (
    <div>
      <h1 className="mb-6 font-display text-5xl font-bold uppercase">Site content &amp; figures</h1>
      <SettingsEditor />
    </div>
  );
}
