import { PageHero } from "../components/Shared";
import { CV, type Aud } from "../data/content";

const Block = ({ aud }: { aud: Aud }) => (
  <>{CV.faq[aud].map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</>
);

export const Faq = () => (
  <>
    <PageHero seed={63} byte="idea">
      <span className="chip sky">Questions and answers</span>
      <h1 style={{ marginTop: 18 }}>FAQ</h1>
      <p className="lead">Pick School / Pre-U or Undergrad at the top to see the questions for you.</p>
    </PageHero>
    <section className="band alt">
      <div className="wrap faq" style={{ maxWidth: 860 }}>
        <div data-for="school"><h2 style={{ fontSize: 30 }}>School / Pre-U</h2><Block aud="school" /></div>
        <div data-for="uni"><h2 style={{ fontSize: 30 }}>Undergrad</h2><Block aud="uni" /></div>
        <p className="note">Still stuck? Contact details are in the footer.</p>
      </div>
    </section>
  </>
);
