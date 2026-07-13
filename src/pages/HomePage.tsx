import Header from '../components/Header';
import About from '../components/About';
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function HomePage() {
   useDocumentTitle("Home — Diana Chukhrai");
  return (
    <>
      <Header />
      <About />
    </>
  );
}