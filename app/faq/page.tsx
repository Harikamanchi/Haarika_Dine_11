import StaticPage from "../StaticPage";
import { faqHtml } from "../content";

export default function Page() {
  return <StaticPage html={faqHtml} bodyClass="inner-page" />;
}
