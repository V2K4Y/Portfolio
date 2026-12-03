import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";
import { ProfileLink } from "./ProfileLink";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section reveal" id="contact" aria-labelledby="contact-title">
      <SectionHeading index="07" title="Contact" id="contact-title" />
      <div className="contact-email">
        <p className="label">Email</p>
        <a className="giant" href={`mailto:${profile.email}`}>
          vivekkumar024y
          <wbr />
          @gmail.com
        </a>
        <div className="copy-row">
          <button type="button" className="button" onClick={copyEmail}>
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
        </div>
      </div>
      <div className="channels">
        <div className="channel">
          <p className="label">Phone</p>
          <a className="text-link" href={profile.phoneHref}>
            {profile.phone}
          </a>
        </div>
        <div className="channel">
          <p className="label">LinkedIn</p>
          <ProfileLink href={profile.linkedin}>vivekkumar024</ProfileLink>
        </div>
        <div className="channel">
          <p className="label">GitHub</p>
          <ProfileLink href={profile.github}>V2K4Y</ProfileLink>
        </div>
      </div>
    </section>
  );
}
