import ProjectsPage from "../../components/ProjectsPage";
import { pageMetadata } from "../../components/Shell";

export const metadata = pageMetadata("en", "/projects");

export default function Page() {
  return <ProjectsPage lang="en" />;
}
