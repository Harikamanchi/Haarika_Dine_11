import StaticPage from "../StaticPage";
import { contactHtml } from "../content";

export default function Page() {
  return <StaticPage html={contactHtml} bodyClass="inner-page" />;
}
