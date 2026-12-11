import StaticPage from "../StaticPage";
import { featuresHtml } from "../content";

export default function Page() {
  return <StaticPage html={featuresHtml} bodyClass="features-page" />;
}
