import { Link } from "react-router-dom";
import { PageHero } from "../components/Shared";

export const NotFound = () => (
  <PageHero seed={3} byte="idea">
    <span className="chip sky">Page not found</span>
    <h1 style={{ marginTop: 18 }}>Lost in space</h1>
    <p className="lead">There's no page at this address. It may have moved while the site is still being built.</p>
    <div className="row"><Link className="btn" to="/">Back to the home page</Link></div>
  </PageHero>
);
