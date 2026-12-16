import { Link, useParams } from "react-router-dom"
import { discordRepo, learnedPaper, proactiveSite, shortlistRepo } from "../content"

export default function CaseStudyPage() {
  const { slug } = useParams()

  if (slug === "discordai") {
    return (
      <div className="page narrow">
        <p className="back">
          <Link to="/">All projects</Link>
        </p>
        <p className="kicker">React 19 · voice</p>
        <h1>DiscordAI</h1>
        <p className="lede">
          A team desk with text channels and WebRTC voice. Socket.IO says who joined. The
          microphone goes from one browser to the other.
        </p>
        <p>
          <a className="pill" href={discordRepo} target="_blank" rel="noreferrer">
            Open the repository
          </a>
        </p>
        <div className="prose">
          <h2>What shipped</h2>
          <ul>
            <li>React 19 client, with Socket.IO for presence and call setup.</li>
            <li>WebRTC voice between the browsers in the room.</li>
            <li>Guide answers from the channel you have open.</li>
            <li>Late join writes what was decided in channels you have not read yet.</li>
            <li>A loss meter for delay and inbound audio that never arrived.</li>
            <li>Noise suppression on the microphone before the room hears it.</li>
          </ul>
        </div>
      </div>
    )
  }

  if (slug === "job-search-desk") {
    return (
      <div className="page narrow">
        <p className="back">
          <Link to="/">All projects</Link>
        </p>
        <p className="kicker">Job search</p>
        <h1>Job Search Desk</h1>
        <p className="lede">
          Upload a resume, read ranked job tabs, and draft a letter. The desk does not submit
          applications.
        </p>
        <p>
          <a className="pill" href={shortlistRepo} target="_blank" rel="noreferrer">
            Open the repository
          </a>
        </p>
        <div className="prose">
          <h2>What shipped</h2>
          <ul>
            <li>Resume upload is what the ranker reads.</li>
            <li>Jobs sit in ranked tabs.</li>
            <li>A draft letter stays on the desk for you to read.</li>
            <li>It does not log into a board, fill an application, or send the letter.</li>
          </ul>
        </div>
      </div>
    )
  }

  if (slug === "proactive-drivers") {
    return (
      <div className="page narrow">
        <p className="back">
          <Link to="/">All projects</Link>
        </p>
        <p className="kicker">Freelance · production</p>
        <h1>Proactive Drivers</h1>
        <p className="lede">
          Booking, student accounts, and an admin desk for an Ontario driving school. React,
          TypeScript, Node, PostgreSQL, and a React Native app. The source repository is private.
        </p>
        <p>
          <a className="pill" href={proactiveSite} target="_blank" rel="noreferrer">
            Open proactivedriversinc.com
          </a>
        </p>
        <div className="prose">
          <h2>What shipped</h2>
          <ul>
            <li>Public site, student dashboard, and admin schedule.</li>
            <li>Lesson booking that claims a slot only if it is still open.</li>
            <li>Invite-only accounts, with student, instructor, and admin roles.</li>
            <li>Web on AWS Amplify. Postgres is not exposed as a public API.</li>
          </ul>
          <h2>The bug worth talking about</h2>
          <p>
            Two students can both see a free hour. The write runs in a transaction. A conditional
            update marks the slot booked only when it is still free, and a second lesson in the
            same instructor window is rejected.
          </p>
        </div>
      </div>
    )
  }

  if (slug === "learnedwmp") {
    return (
      <div className="page narrow">
        <p className="back">
          <Link to="/">All projects</Link>
        </p>
        <p className="kicker">SIGMOD Companion 2025</p>
        <h1>LearnedWMP</h1>
        <p className="lede">
          Co-authored demo on estimating working memory for a database workload, instead of scoring
          one query at a time. With Shaikh Quader, Ghadeer Abuoda, Marin Litoiu, and Manos Papagelis.
        </p>
        <p>
          <a className="pill" href={learnedPaper} target="_blank" rel="noreferrer">
            Open the paper
          </a>
        </p>
        <div className="prose">
          <ul>
            <li>Feature pipelines from IBM Db2 TPC-C workloads.</li>
            <li>A dashboard comparing accuracy, inference time, and model size.</li>
            <li>91% prediction accuracy on unseen workloads.</li>
            <li>83% faster batch processing from a multi-threaded runner.</li>
          </ul>
        </div>
      </div>
    )
  }

  return (
    <div className="page narrow">
      <h1>That project is not on this site.</h1>
      <Link to="/">Back to projects</Link>
    </div>
  )
}
