/** Keeps each clause of a heading whole, so Chinese never breaks mid-word. */
export default function Clauses({ parts }: { parts: string[] }) {
  return parts.map((part) => (
    <span key={part} className="inline-block">
      {part}
    </span>
  ));
}
