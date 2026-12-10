import { content } from "../data";
import { LegalPage } from "../components/ui/LegalPage";

export default function Privacy() {
  const c = content.profile.contact;
  return (
    <LegalPage path="/privacy" title="Privacy Policy" updated="10 December 2026">
      <p>This policy explains how the professional website of Dr. C. Marudhamani (“the website”) handles personal information. The website is a standalone professional portfolio; it is not an appointment-booking or billing system.</p>
      <h2 id="what-we-collect">What we collect</h2>
      <p>The website has no forms, accounts or sign-ups, and does not ask you for personal information. If you choose to call, send a WhatsApp message or email using the contact details shown, that communication is handled through those services and is used only to respond to you.</p>
      <p>Please do not send medical records or detailed health information by email or message.</p>
      <h2 id="cookies">Cookies and analytics</h2>
      <p>The website sets no cookies and uses no advertising or tracking scripts. Fonts and images are served from the website itself, without third-party trackers.</p>
      <h2 id="hosting">Hosting</h2>
      <p>Like any website, the hosting provider may keep short-lived technical logs (such as IP address and browser type) to deliver the site securely and protect it against abuse. These logs are not used to identify visitors.</p>
      <h2 id="links">Links to other websites</h2>
      <p>Links to the clinic website, maps, social media and article references open other services, which have their own privacy policies.</p>
      <h2 id="your-rights">Your rights</h2>
      <p>If you have contacted Dr. Marudhamani and wish to ask about, correct or delete information you shared, consistent with the Digital Personal Data Protection Act, 2023, write to <a href={`mailto:${c.email}`}>{c.email}</a>.</p>
      <h2 id="contact">Contact</h2>
      <p>Questions about this policy can be sent to <a href={`mailto:${c.email}`}>{c.email}</a> or by phone on {c.phoneDisplay}.</p>
    </LegalPage>
  );
}
