import HomePage from "../components/HomePage";
import { pageMetadata } from "../components/Shell";

export const metadata = pageMetadata("en", "/");

export default function Page() {
  return <HomePage lang="en" />;
}
