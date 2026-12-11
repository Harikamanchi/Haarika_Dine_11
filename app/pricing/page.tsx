import StaticPage from "../StaticPage";
import { pricingHtml } from "../content";

export default function Page() {
  return <StaticPage html={pricingHtml} bodyClass="inner-page" />;
}
