
import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LegalSection } from './components/LegalSection';
import { Contact } from './components/Contact';

const App: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      window.history.pushState(null, '', `#${targetId}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* About / Intro Section */}
        <Hero />

        {/* Imprint Section (mapped to Wrapper Style 2) */}
        <article id="imprint" className="wrapper style2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <header className="mb-16">
              <h2 className="text-4xl font-extrabold text-deep-navy mb-4">Legal Notice</h2>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto">Transparency and legal information regarding our business operations.</p>
            </header>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 transition-transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-building text-2xl text-brand-blue"></i>
                </div>
                <h3 className="text-xl font-bold mb-4">Identification</h3>
                <p className="text-gray-500 leading-relaxed">
                  O. Abrk<br />Nearvenstr. 10b<br />45893 Lulcsabach, Germany
                </p>
              </div>

              <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 transition-transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-envelope text-2xl text-brand-blue"></i>
                </div>
                <h3 className="text-xl font-bold mb-4">Contact</h3>
                <p className="text-gray-500 leading-relaxed">
                  Email: infoh@cyreos.com<br />
                  Response time: &lt; 24h
                </p>
              </div>

              <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 transition-transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-balance-scale text-2xl text-brand-blue"></i>
                </div>
                <h3 className="text-xl font-bold mb-4">Dispute Resolution</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  The European Commission provides a platform for online dispute resolution (OS): <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-brand-blue hover:underline">ec.europa.eu</a>
                </p>
              </div>
            </div>

            <footer>
              <p className="text-gray-400 mb-8">Want to see how we protect your data?</p>
              <a 
                href="#private-policy" 
                onClick={(e) => handleScroll(e, 'private-policy')}
                className="scrolly-btn cursor-pointer"
              >
                Privacy Policy
              </a>
            </footer>
          </div>
        </article>

        {/* Private Policy Section (mapped to Wrapper Style 3) */}
        <article id="private-policy" className="wrapper style3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-deep-navy mb-4">Privacy Policy</h2>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto">Your privacy is our priority. We handle your data with extreme care.</p>
            </header>
            
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-white p-8 rounded-2xl border border-gray-200">
                <h3 className="font-bold text-lg mb-4 flex items-center">
                   <i className="fas fa-shield-alt text-brand-blue mr-3"></i> 1. Overview
                </h3>
                <p className="text-gray-500 text-sm">We treat your personal data confidentially and in accordance with the statutory data protection regulations. This applies to both this website and our mobile applications.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl border border-gray-200">
                <h3 className="font-bold text-lg mb-4 flex items-center">
                   <i className="fas fa-server text-brand-blue mr-3"></i> 2. Hosting
                </h3>
                <p className="text-gray-500 text-sm">Hosted by GitHub Pages (USA). GitHub automatically collects server log files. Storage duration approx. 30 days. Legal Basis: Art. 6 Para. 1 lit. f GDPR.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl border border-gray-200">
                <h3 className="font-bold text-lg mb-4 flex items-center">
                   <i className="fas fa-ad text-brand-blue mr-3"></i> 3. Mobile Ads
                </h3>
                <p className="text-gray-500 text-sm">In our mobile apps, we use Google AdMob. Personalized advertising only occurs after your express consent via the Google UMP SDK banner.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl border border-gray-200">
                <h3 className="font-bold text-lg mb-4 flex items-center">
                   <i className="fas fa-user-check text-brand-blue mr-3"></i> 4. Your Rights
                </h3>
                <p className="text-gray-500 text-sm">You have the right to information, correction, deletion, and objection. Contact us at infoh@cyreos.com to exercise these rights.</p>
              </div>
            </div>

            <footer className="text-center">
              <p className="text-gray-400 mb-8">Ready to start a project with us?</p>
              <a 
                href="#contact" 
                onClick={(e) => handleScroll(e, 'contact')}
                className="scrolly-btn cursor-pointer"
              >
                Get in touch
              </a>
            </footer>
          </div>
        </article>

        {/* Contact Section (mapped to Wrapper Style 4) */}
        <Contact />
      </main>
    </div>
  );
};

export default App;
