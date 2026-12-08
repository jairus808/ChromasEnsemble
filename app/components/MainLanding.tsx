'use client';

import { useState } from "react";
import Link from "next/link";
import { SiteHeader } from "./SiteHeader";
import { InstagramReels } from "./InstagramReels";
import { PhotoCarousel } from "./PhotoCarousel";
import { FitTitle } from "./FitTitle";
import { FromAshesTeaser } from "./FromAshesTeaser";
import { enlightenmentCarouselPhotos } from "../data/concertPhotos";

const instagramReelUrls = [
  "https://www.instagram.com/reel/DfqXPB0NkAV/",
  "https://www.instagram.com/reel/DfftfwOvsci/",
];

type SeasonProgram = {
  title: string;
  slug: string;
  details: string;
  description: string;
  livestreamUrl?: string;
  ticketsUrl?: string;
};

const seasonPrograms: SeasonProgram[] = [
  {
    title: "In Search of Enlightenment",
    slug: "in-search-of-enlightenment",
    details: "Sunday, November 15, 2026 · 8:00 PM · Cary Hall, DiMenna Center for Classical Music",
    description:
      "Chromas opened its second season: Lucas Amory conducted Stravinsky's Suites for Small Orchestra, Haydn's Symphony No. 102, and Mozart's Sinfonia Concertante with Christina Nam, violin, and Andy Park, viola. All ticket proceeds supported the Stuyvesant Science Olympiad team.",
  },
  {
    title: "Joyful Reflections",
    slug: "joyful-reflections",
    details: "November 16 · Cary Hall, DiMenna Center for Classical Music",
    description:
      "Chromas Ensemble opens its first season with music that bridges past and present: Mozart’s Haffner Symphony alongside Stravinsky’s Pulcinella Suite and Prokofiev’s Classical Symphony.",
    livestreamUrl: "https://www.youtube.com/watch?v=Iz9o3q14yvI",
  },
  {
    title: "Chromas: Visualizing Temporal Expressivity",
    slug: "visualizing-temporal-expressivity",
    details: "Thursday, April 23rd, 2026 · AFAM House, Enormous Room, Yale University",
    description:
      "Chromas heads to Yale premiering visuals that interact with live-time temporal expressivity.",
  },
];

const zeffyDonateUrl = "https://www.zeffy.com/en-US/donation-form/donate-to-young-artists";

const waysToGive = [
  "One-time or recurring donations",
  "Sponsor a concert or multimedia collaboration",
  "Contact us for more!"
];

type ModalVariant = "patron" | "preview" | "listening" | null;

export function MainLanding() {
  const [activeModal, setActiveModal] = useState<ModalVariant>(null);

  const closeModal = () => setActiveModal(null);

  const getModalContent = () => {
    switch (activeModal) {
      case "patron":
        return {
          eyebrow: "Support Chromas Ensemble",
          title: "Become a Patron",
          body: (
            <p>
              Thank you for your interest in sustaining our synesthetic programming.
              To pledge support or discuss partnership opportunities, please reach out
              to <strong>chromasensemble@gmail.com</strong> and we&apos;ll connect with you
              personally.
            </p>
          ),
          primaryLabel: "Close",
        };
      case "preview":
        return {
          eyebrow: "Preview a Performance",
          title: "Coming soon",
          body:
            "We\u2019re preparing curated performance footage and audio highlights. Coming soon! Contact us for more questions at chromasensemble@gmail.com.",
          primaryLabel: "Got it",
        };
      case "listening":
        return {
          eyebrow: "Listening Room",
          title: "Coming soon",
          body:
            "Coming soon. Contact us for more questions at chromasensemble@gmail.com.",
          primaryLabel: "Sounds good",
        };
      default:
        return null;
    }
  };

  const modalContent = getModalContent();

  return (
    <>
      <SiteHeader />
      <main>

        {/* home section */}
        <section className="hero" id="home">
          <div className="hero-overlay" />
          <div className="container hero-content">
            <div className="hero-text">
              <div className="hero-title-group">
                <h1 className="text">The</h1>
                <h1 className="hero-title">Chromas Ensemble</h1>
              </div>
              <p className="hero-tagline">
                  We are a New York City-based ensemble exploring intersectional performances that engage the community with thoughtful performance mediums.
              </p>
            </div>
          </div>
        </section>

        <FromAshesTeaser />

        <section
          className="section recent-concert chalk-backdrop"
          aria-labelledby="recent-concert-title"
        >
          <div className="container">
            <header className="recent-concert-header">
              <FitTitle id="recent-concert-title">In Search of Enlightenment</FitTitle>
              <p className="recent-concert-meta">
                Sunday, Nov. 15th, 2026
                <br />
                Cary Hall, DiMenna Center for Classical Music
              </p>
            </header>
          </div>
          <div className="photo-carousel-full">
            <PhotoCarousel
              photos={enlightenmentCarouselPhotos}
              label="Photos from In Search of Enlightenment"
            />
          </div>
          <div className="container">
            <p className="recent-concert-link">
              <Link href="/season-events#in-search-of-enlightenment">learn more...</Link>
            </p>
          </div>
        </section>

        <section id="season" className="section season">
          <div className="container">
            <h2>Season &amp; Events</h2>
            <p className="lede">
              <b>Fall 2026-Spring 2027 Season:</b> Our second season opened with{" "}
              <b>In Search of Enlightenment</b> on Sunday, November 15 at Cary Hall,
              DiMenna Center for Classical Music, with all ticket proceeds going directly
              to the Stuyvesant Science Olympiad team.
              Thank you for making our inaugural season possible — sign up for our
              newsletter to stay tuned for many more exciting events!
            </p>
            <div className="season-grid">
              {seasonPrograms.map((program, index) => (
                <article
                  className={`season-card${
                    index === 0 ? " featured" : index === 1 ? " secondary" : " tertiary"
                  }`}
                  key={program.title}
                >
                  <Link href={`/season-events#${program.slug}`} className="season-card-link">
                    <h3>{program.title}</h3>
                    <p className="details">{program.details}</p>
                    <p>{program.description}</p>
                  </Link>
                  <div className="season-card-actions">
                    {program.ticketsUrl && (
                      <a
                        className="btn primary"
                        href={program.ticketsUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Get Tickets on Zeffy
                      </a>
                    )}
                    <Link
                      className={`btn ${program.ticketsUrl ? "secondary" : "primary"}`}
                      href={`/season-events#${program.slug}`}
                    >
                      View details
                    </Link>
                    {program.livestreamUrl && (
                      <a
                        className="btn secondary"
                        href={program.livestreamUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Livestream
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <div className="season-cta">
              <a className="btn primary" href="/season-events">
                View full season details
              </a>
            </div>
          </div>
        </section>

        <section className="section reels-showcase" aria-label="Chromas on Instagram">
          <div className="container">
            <div className="reels-showcase-header">
              <p className="latest-eyebrow">From our Instagram</p>
              <h2>Follow Us on our Socials For The Latest Info!</h2>
            </div>
            <InstagramReels reelUrls={instagramReelUrls} />
            <p className="reels-showcase-follow">
              <a
                href="https://www.instagram.com/chromasensemble"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow @chromasensemble on Instagram!
              </a>
            </p>
          </div>
        </section>

        <section id="about" className="section about">
          <div className="container split">
            <div>
              <h2>Led by students, driven by curiosity</h2>
              <p>
                Founded in September 2025, the Chromas Ensemble has been a student-led, volunteer-based orchestra dedicated to creating large-scale, collaborative performances that bring together musicians and artists across disciplines. Our mission is to provide a space for free-form, organic music-making where students and emerging artists can experiment, perform major works often beyond the reach of student groups, and share in the joy of music as a communal experience.
              </p>
              <p>
                With a vision to collaborate with artists, students, and multi-media projects, we aim to set ourselves apart
                through exploring the ways music can be experienced.
              </p>
              <p className="about-nonprofit">
                Chromas Ensemble is a registered 501(c)(3) nonprofit organization.
              </p>
              <div className="about-more">
                <Link className="btn secondary" href="/about-us">
                  Learn more about us
                </Link>
              </div>
            </div>
            {/* <div className="highlight-card">
              <h3>By the numbers</h3>
              <ul>
                {stats.map((item) => (
                  <li key={item.label}>
                    <span>{item.value}</span>
                    {item.label}
                  </li>
                ))}
              </ul>
            </div> */}
          </div>
        </section>

        <section id="support" className="section support-highlight">
          <div className="container">
            <div className="latest-header">
              <p className="latest-eyebrow">Support Chromas</p>
              <h2>Help us build our next season</h2>
              <p className="about-team-sub">
                Chromas Ensemble is a registered 501(c)(3) nonprofit run entirely by students and
                volunteers. Your gift covers venue costs, musician stipends, and the multimedia
                collaborations that make our programming distinct.
              </p>
            </div>

            <div className="support-donate support-highlight-banner">
              <div className="support-donate-inner">
                <div>
                  <h3>Make a gift in minutes</h3>
                  <p>
                    Donate securely through Zeffy — 100% of your gift goes directly to Chromas
                    Ensemble.
                  </p>
                </div>
                <a
                  className="btn primary support-donate-btn"
                  href={zeffyDonateUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Donate via Zeffy
                </a>
              </div>
            </div>

            <div className="split support-highlight-grid">
              <div className="highlight-card">
                <h3>Ways to give</h3>
                <ul className="support-ways-list">
                  {waysToGive.map((way) => (
                    <li key={way}>{way}</li>
                  ))}
                </ul>
              </div>
              <div className="highlight-card">
                <h3>Become a Patron</h3>
                <p>
                  Ready to uplift the ensemble at a deeper level? Reach out and we&apos;ll tailor a
                  giving opportunity that resonates with your goals.
                </p>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setActiveModal("patron")}
                >
                  Start the Conversation
                </button>
              </div>
            </div>

            <div className="support-cta">
              <Link className="btn secondary" href="/support">
                See the full support page
              </Link>
            </div>
          </div>
        </section>
{/*
        <section id="media" className="section media">
          <div className="container split">
            <div>
              <h2>Media</h2>
              <p>
                Dive into selections from our archives and upcoming collaborations. Each track is paired with visual art and filmmaker responses to the music.
              </p>
              <button
                type="button"
                className="btn secondary"
                onClick={() => setActiveModal("listening")}
              >
                Open the Listening Room
              </button>
            </div>
            <div className="media-card" role="presentation">
              <div className="media-wave" />
              <div className="media-info">
                <p className="label">Featured</p>
                <p className="track">Overtures Over Time: Mozart, Prokofiev, Stravinsky</p>
                <p className="composer">Kaleb Zhu, Pablo Molano · Chromas Ensemble</p>
              </div>
            </div>
          </div>
        </section> */}
{/* 
        <section id="join" className="section join">
          <div className="container split">
            <div>
              <h2>Join / Musicians</h2>
              <p>
                Subscribe for behind-the-scenes sessions, artist conversations, and early access to tickets across the season.
              </p>
              <div className="highlight-card">
                <h3>Stay in the loop</h3>
                <p>
                  For now, reach out directly and we&apos;ll keep you in the know about rehearsals, premieres, and collaborations.
                </p>
                <a className="btn primary" href="mailto:chromasensemble@gmail.com">
                  Contact us
                </a>
              </div>
            </div>
            <div className="highlight-card">
              <h3>For Musicians</h3>
              <p>
                We welcome performers, composers, and collaborators across disciplines. Share your background and availability, and we&apos;ll reach out about upcoming sessions.
              </p>
              <a className="btn ghost" href="mailto:chromasensemble@gmail.com?subject=Join%20Chromas%20Ensemble">
                Introduce Yourself
              </a>
            </div>
          </div>
        </section>

        <section id="support" className="section support">
          <div className="container split">
            <div>
              <h2>Support</h2>
              <p>
                Help us bring our visions for collaboration to communities across the region.
              </p>
              <p>
                
              </p>
            </div>
            <div className="support-card">
              <h3>Become a Patron</h3>
              <p>
                Ready to uplift the ensemble? Reach out and we&apos;ll tailor a giving opportunity that resonates with your goals.
              </p>
              <button
                type="button"
                className="btn ghost"
                onClick={() => setActiveModal("patron")}
              >
                Start the Conversation
              </button>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="container split">
            <div>
              <h2>Contact</h2>
              <p>
                We&apos;d love to hear from you. Reach out with inquiries about collaborations, performances, or media.
              </p>
              <a className="btn secondary" href="mailto:chromasensemble@gmail.com">
                Email chromasensemble@gmail.com
              </a>
            </div>
            <div>
              <h3>Connect with us</h3>
              <p>Follow along for rehearsal clips, premieres, and announcements.</p>
              <a
                className="btn ghost"
                href="https://www.instagram.com/chromasensemble?igsh=bnphczJkcXRuYXB2&utm_source=qr"
              >
                Instagram
              </a>
            </div>
          </div>
        </section> */}
      </main>

      <footer className="site-footer" id="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <p className="footer-eyebrow">Stay in touch</p>
            <p className="footer-copy">
              Subscribe for Chromas news, rehearsal invites, and other exciting collabs!
            </p>
            <a
              className="footer-link primary"
              href="https://docs.google.com/forms/d/e/1FAIpQLSdzSFglaURsQXBVOI2JCaEqoTUpIO1ih5a0viYpbsggml5rzA/viewform?usp=publish-editor"
              target="_blank"
              rel="noreferrer"
            >
              Join the newsletter
            </a>
          </div>
          <div className="footer-column">
            <p className="footer-eyebrow">Connect</p>
            <a
              className="footer-link"
              href="https://www.instagram.com/chromasensemble?igsh=bnphczJkcXRuYXB2&utm_source=qr"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a className="footer-link" href="mailto:chromasensemble@gmail.com">
              Email us
            </a>
          </div>
          <div className="footer-column">
            <Link className="footer-eyebrow footer-eyebrow-link" href="/support">
              Support
            </Link>
            <Link className="footer-link" href="/support">
              Become a donor
            </Link>
            <a className="footer-link" href="mailto:chromasensemble@gmail.com?subject=Donor%20Inquiry">
              Email our team
            </a>
          </div>
        </div>
        <div className="container footer-meta">
          <p>Chromas Ensemble is a 501(c)(3) nonprofit organization. Donations are tax-deductible to the extent permitted by law.</p>
          <p>&copy; {new Date().getFullYear()} Chromas Ensemble. Website by Jairus Rhoades.</p>
        </div>
      </footer>
      {modalContent && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={closeModal}
        >
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close dialog"
              onClick={closeModal}
            >
              ×
            </button>
            <p className="modal-eyebrow">{modalContent.eyebrow}</p>
            <h3 id="modal-title">{modalContent.title}</h3>
            {typeof modalContent.body === "string" ? (
              <p>{modalContent.body}</p>
            ) : (
              modalContent.body
            )}
            <button
              type="button"
              className="btn primary"
              onClick={closeModal}
            >
              {modalContent.primaryLabel}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
