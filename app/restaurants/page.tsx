import StaticPage from "../StaticPage";
import { restaurantsHtml } from "../content";

export default function Page() {
  return <StaticPage html={restaurantsHtml} bodyClass="inner-page" />;
}
