import Link from "next/link";
import {
  CV_REQUEST_MAILTO,
  EMAIL,
  FOOTER_INTERNAL_LINKS,
  FOOTER_LINKS,
  SITE_NAME,
  SOCIAL,
} from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="gh-foot mrc-foot gh-outer">
      <div className="mrc-foot-inner gh-inner">
        <div className="mrc-foot-lede">
          <p className="mrc-foot-bio">
            Technical SEO, software development and search automation from
            Souris, PEI.
          </p>
          <p className="mrc-foot-consult">
            For consulting inquiries, visit{" "}
            <a href={SOCIAL.mrc}>mannyroy.com</a>.
          </p>
          <p className="mrc-foot-consult">
            Email:{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            {" · "}
            <a href={CV_REQUEST_MAILTO}>Request a tailored CV</a>
          </p>
        </div>
        <div className="mrc-foot-navs mrc-foot-navs--portfolio">
          <nav className="mrc-foot-col" aria-labelledby="foot-explore">
            <h2 id="foot-explore" className="mrc-foot-heading">
              Explore
            </h2>
            <ul className="mrc-foot-list">
              {FOOTER_INTERNAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} prefetch={false}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="mrc-foot-col" aria-labelledby="foot-connect">
            <h2 id="foot-connect" className="mrc-foot-heading">
              Connect
            </h2>
            <ul className="mrc-foot-list">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mrc-foot-bottom">
          <span className="mrc-foot-copy">
            {SITE_NAME} © {year}
          </span>
        </div>
      </div>
    </footer>
  );
}
