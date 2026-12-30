import { Layout } from "./components/Layout";
import { AudienceProvider } from "./lib/audience";
import { SeriesProvider } from "./lib/series";

// One page, laid out like the team's wireframe: every section is reached from the nav.
export const App = () => (
  <AudienceProvider>
    <SeriesProvider>
      <Layout />
    </SeriesProvider>
  </AudienceProvider>
);
