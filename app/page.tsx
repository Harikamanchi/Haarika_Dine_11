import StaticPage from "./StaticPage";
import { indexHtml } from "./content";

export default function Page() {
  return <StaticPage html={indexHtml} bodyClass="" />;
}
