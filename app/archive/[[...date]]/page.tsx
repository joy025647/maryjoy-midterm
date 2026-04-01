export default function ArchivePage({ params }: { params: { date?: string[] } }) {
  return <h1>Archive Date: {params.date?.join("-") || "All Time"}</h1>;
}