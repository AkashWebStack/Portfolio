import { useEffect, useState } from 'react';
import data from 'data';
import StarBackdrop from 'components/background/StarBackdrop';
import ScrollReveal from 'components/common/ScrollReveal';
import { Footer, Navbar } from 'components/layout';
import ResumeModal from 'components/resume/ResumeModal';
import useTheme from 'hooks/useTheme';
import { Contact, Credentials, Experience, Hero, Skills } from 'sections';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    document.title = data.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', data.meta.description);
  }, []);

  return (
    <div className="page">
      <StarBackdrop />
      <Navbar />
      <main>
        <Hero
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <ScrollReveal>
          <Skills />
        </ScrollReveal>
        <ScrollReveal delayMs={40}>
          <Experience />
        </ScrollReveal>
        <ScrollReveal delayMs={40}>
          <Credentials onPreview={() => setPreviewOpen(true)} />
        </ScrollReveal>
        <ScrollReveal delayMs={40}>
          <Contact />
        </ScrollReveal>
      </main>
      <Footer />
      <ResumeModal isOpen={previewOpen} onClose={() => setPreviewOpen(false)} />
    </div>
  );
}
