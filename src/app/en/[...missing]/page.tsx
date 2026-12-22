import { notFound } from "next/navigation";

/** Two root layouts mean no shared 404, so unknown addresses are sent to this language's own. */
export default function Missing() {
  notFound();
}
