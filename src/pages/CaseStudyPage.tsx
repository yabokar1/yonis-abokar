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
          Booking for an Ontario driving school. Students schedule G2 and G lessons against
          instructor hours. A LangChain agent ranks the open ones. The instructor shares GPS on
          the way to pickup.
        </p>
        <p>
          <a className="pill" href={proactiveSite} target="_blank" rel="noreferrer">
            Open proactivedriversinc.com
          </a>
        </p>
        <div className="prose">
          <h2>What shipped</h2>
          <ul>
            <li>React and TypeScript web app, Node and Express API, Prisma, PostgreSQL. Web on AWS Amplify. React Native and Expo for the instructor.</li>
            <li>Student, instructor, and admin roles. Invite links activate a student account. License type is G1, G2, or G.</li>
            <li>Open hours are availability rows for an instructor. Booking runs in a transaction: a conditional update marks the slot taken only while it is free, and an overlapping lesson is rejected.</li>
            <li>LangChain with gpt-4o-mini, temperature 0.2, ranks unbooked slots 30 days out from the student's lesson history and preferred days. The admin route streams a schedule for every active package.</li>
            <li>Expo Location watches the instructor and posts coordinates every 15 seconds or 40 metres. A student with a scheduled lesson reads the last position and the pickup address.</li>
            <li>SMTP mail sends student invites, instructor replies, and inquiry replies. The model ranks times. It does not write the email.</li>
          </ul>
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
