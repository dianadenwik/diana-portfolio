import Contact from '../components/Contact';
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ContactPage() {
  useDocumentTitle("Contact — Diana Chukhrai");
  return <Contact />;
}