import { content } from "../data";
import { LegalPage } from "../components/ui/LegalPage";

export default function Terms() {
  const c = content.profile.contact;
  return (
    <LegalPage path="/terms" title="Terms and Conditions" updated="10 December 2026">
      <p>By using this website you agree to these terms. If you do not agree, please do not use the website.</p>
      <h2 id="medical-information">Medical information</h2>
      <p>Content on this website, including the Dental Journal, is general educational information. It is not medical or dental advice, does not create a doctor–patient relationship, and is not a substitute for a personal examination by a qualified practitioner. Treatment outcomes vary between individuals and no result is guaranteed.</p>
      <h2 id="emergencies">Emergencies</h2>
      <p>Do not rely on email or messages for emergencies. If you have difficulty breathing or swallowing, heavy bleeding, severe facial swelling or a serious injury, go to the nearest emergency department.</p>
      <h2 id="contacting">Contacting the doctor</h2>
      <p>Calling, messaging or emailing does not by itself confirm an appointment. Please do not share another person's details without their permission.</p>
      <h2 id="intellectual-property">Intellectual property</h2>
      <p>Text, illustrations, photographs and design on this website belong to Dr. C. Marudhamani or are used with permission. You may share links and short quotations with attribution; other reproduction requires written permission.</p>
      <h2 id="external-links">External links</h2>
      <p>Links to other websites, including references in articles, are provided for information. We are not responsible for their content.</p>
      <h2 id="changes">Changes</h2>
      <p>These terms may be updated from time to time. The date above shows the latest revision. Questions: <a href={`mailto:${c.email}`}>{c.email}</a>.</p>
    </LegalPage>
  );
}
