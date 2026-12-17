import { profile } from "@/content/profile";
import { externalProps } from "./lines";
import Reveal from "./reveal";
import Terminus from "./terminus";

/** The end of the line: an invitation, the email and the resume, beside the terminus. */
export default function Contact() {
  const { heading, text, terminus } = profile.contact;

  return (
    <section className="wrap end" id="contact" aria-labelledby="contact-title">
      <div className="end-text">
        <h2 id="contact-title">{heading}</h2>
        <a className="mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <p>{text}</p>
        <div className="ctas">
          <a className="btn" href={profile.resumeUrl} download>
            Download resume
          </a>
          <ul className="links">
            {profile.socials
              .filter((social) => social.platform !== "email")
              .map((social) => (
                <li key={social.platform}>
                  <a href={social.href} {...externalProps(social.href)}>
                    {social.label}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
      <Reveal className="term">
        <Terminus lines={profile.lines} name={terminus.name} detail={terminus.detail} />
      </Reveal>
    </section>
  );
}
