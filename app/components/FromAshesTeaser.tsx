import { FitTitle } from "./FitTitle";

const newsletterUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdzSFglaURsQXBVOI2JCaEqoTUpIO1ih5a0viYpbsggml5rzA/viewform?usp=publish-editor";

type Movement = {
  numeral: string;
  arc: string;
  mood: string;
  composer: string;
  work: string;
  players: number;
  entering?: boolean;
};

const movements: Movement[] = [
  {
    numeral: "I",
    arc: "Life",
    mood: "Struggle & surrender",
    composer: "Beethoven",
    work: "Coriolan Overture",
    players: 10,
  },
  {
    numeral: "II",
    arc: "Death",
    mood: "Stillness & loss",
    composer: "Miranda Scripps",
    work: "A new commission",
    players: 20,
    entering: true,
  },
  {
    numeral: "III",
    arc: "Resurrection",
    mood: "Renewal & triumph",
    composer: "Saint-Saëns",
    work: "Symphony No. 3, “Organ”",
    players: 40,
  },
];

const programNote = [
  "From Ashes is an exploration of the extraordinary contradictions of our humanity: the formidable strength of human conviction, the fragility that lies beneath it, and our capacity to find transcendence through one another.",
  "The program loosely follows an arc of life, death, and resurrection, though I'm interested less in their literal representations than in the emotional journey between them. We begin with the heroic struggle and eventual surrender of Beethoven's Coriolan Overture, move into the hollow stillness of a contemporary commission exploring loss and reflection, and culminate in the collective renewal and triumph of Saint-Saëns' Organ Symphony.",
  "My hope is to present the three pieces almost as one continuous work, with each flowing directly into the next as though they were movements of a larger symphony. I want the audience to remain immersed in this emotional journey, without quite being released from it until the final culmination.",
  "Another idea I'm particularly excited about is the gradual expansion of the orchestra itself. We begin with the smaller forces of Beethoven and build toward the full symphonic forces of Saint-Saëns. I'm interested in having the orchestra grow alongside the narrative, with individual voices gradually gathering into something collective. One possibility is to have musicians physically enter and join the ensemble throughout the commission, allowing the audience to see and hear this transformation in real time.",
  "At its heart, the program is a celebration of our shared humanity: that even in the face of our own fragility, we find the strength to rise through one another.",
];

export function FromAshesTeaser() {
  return (
    <section id="from-ashes" className="ashes-teaser" aria-labelledby="from-ashes-title">
      <div className="ashes-embers" aria-hidden="true" />
      <div className="container ashes-inner">
        <p className="ashes-kicker">
          <span>Concert IV</span>
          <span>Sunday, February 7, 2027</span>
        </p>

        <FitTitle id="from-ashes-title" className="ashes-title">
          From Ashes
        </FitTitle>

        <div className="ashes-lead">
          <p className="ashes-whisper">
            Life, death, and resurrection, performed as one unbroken work.
          </p>
          <div className="ashes-conductor">
            <p className="ashes-label">Guest Conductor</p>
            <p className="ashes-name">Nicole Lam</p>
          </div>
        </div>

        <ol className="ashes-arc">
          {movements.map((movement) => (
            <li key={movement.numeral} className="ashes-movement">
              <p className="ashes-numeral">
                {movement.numeral}
                <span>{movement.arc}</span>
              </p>
              <p className="ashes-mood">{movement.mood}</p>
              <p className="ashes-composer">{movement.composer}</p>
              <p className="ashes-work">{movement.work}</p>
              <div
                className={`ashes-players${movement.entering ? " is-entering" : ""}`}
                aria-hidden="true"
              >
                {Array.from({ length: movement.players }, (_, i) => (
                  <span key={i} style={{ ["--i" as string]: i }} />
                ))}
              </div>
            </li>
          ))}
        </ol>

        <blockquote className="ashes-quote">
          Even in the face of our own fragility, we find the strength to rise through one
          another.
        </blockquote>

        <details className="ashes-note">
          <summary>Read the program note</summary>
          {programNote.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </details>

        <div className="ashes-footer">
          <p>Venue and tickets to be revealed.</p>
          <a className="ashes-link" href={newsletterUrl} target="_blank" rel="noopener noreferrer">
            Be the first to know
          </a>
        </div>
      </div>
    </section>
  );
}
