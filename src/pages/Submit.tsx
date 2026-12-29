import { PageHero } from "../components/Shared";
import { Tbc } from "../lib/format";
import { useLocalForm } from "../lib/useLocalForm";

export const Submit = () => {
  const { onSubmit, err, result } = useLocalForm();
  return (
    <>
      <PageHero seed={96} byte="laptop2">
        <span className="chip sky">Hackathon teams</span>
        <h1 style={{ marginTop: 18 }}>Submit your project</h1>
        <p className="lead">One submission per team, before the deadline. <Tbc>deadline TBC</Tbc></p>
      </PageHero>
      <section className="band alt">
        <div className="wrap" style={{ maxWidth: 920 }}>
          <form className="sticker" id="sub-form" noValidate onSubmit={onSubmit}>
            <div className="form-warn"><strong>Preview.</strong><span>This form isn't connected yet, so nothing you enter is saved or sent.</span></div>
            <div className="form-grid">
              <label>Which hackathon<select name="hackathon" required defaultValue=""><option value="">Choose one</option><option value="school">Pre-U &amp; School Hackathon</option><option value="uni">Undergrad Hackathon</option></select>{err("hackathon")}</label>
              <label>Team name<input name="team_name" required autoComplete="off" />{err("team_name")}</label>
              <label>Contact email<input name="email" type="email" required autoComplete="email" />{err("email")}</label>
              <label>Track <small>(school hackathon only)</small><select name="track" defaultValue=""><option value="">Not applicable</option><option>Track 1 (name TBC)</option><option>Track 2 (name TBC)</option></select></label>
              <label className="full">Project title<input name="project_title" required autoComplete="off" />{err("project_title")}</label>
              <label className="full">GitHub repository<input name="github_repo" type="url" required placeholder="https://github.com/your-team/your-project" pattern="https://github\.com/.+" />{err("github_repo")}</label>
              <label className="full">Demo video link <small>(optional)</small><input name="demo_video" type="url" placeholder="https://" />{err("demo_video")}</label>
              <label className="full">What does it do?<textarea name="description" required></textarea>{err("description")}</label>
              <label className="full">What did you build it with? <small>(optional)</small><input name="tech_stack" autoComplete="off" /></label>
            </div>
            <div className="row" style={{ marginTop: 26 }}><button className="btn" type="submit">Submit project</button></div>
            {result}
          </form>
        </div>
      </section>
    </>
  );
};
