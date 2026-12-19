import MediaManager from "@/components/admin/MediaManager";

export const metadata = { title: "Images" };

export default function MediaPage() {
  return (
    <div>
      <h1 className="mb-6 font-display text-5xl font-bold uppercase">Images</h1>
      <MediaManager />
    </div>
  );
}
