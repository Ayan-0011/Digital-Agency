import ContactPanel from '../components/sections/ContactPanel.jsx';
import FaqList from '../components/sections/FaqList.jsx';
import { contactFaqs } from '../data/studio.js';

export default function Contact() {
  return <>
    <ContactPanel />

    <FaqList
      eyebrow="( Before You Write )"
      lines={['Common questions', <>before <em>you start.</em></>]}
      intro="The things people usually ask us before getting in touch."
      faqs={contactFaqs}
    />
  </>;
}
