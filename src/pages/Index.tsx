import React from 'react';
import { Link } from 'react-router-dom';
import { EnterpriseServiceLines } from './AiDividendPage';
import HeroSection from '../components/HeroSection';
import CarePortfolioSection from '../components/CarePortfolioSection';
import ThreePillarsSection from '../components/ThreePillarsSection';
import TechnologyWorkflowSection from '../components/TechnologyWorkflowSection';
import WhoWeServeSection from '../components/WhoWeServeSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const Index: React.FC = () => {
  return (
    <>
      <HeroSection />
      <section className="bg-slate-950 px-6 py-16 text-white"><div className="mx-auto max-w-7xl"><p className="font-bold text-blue-200">Absolute Health Group™ · The Healthcare Optimization Company</p><h2 className="mt-4 text-4xl font-black">The Future of Healthcare Is Measurable Value.</h2><p className="mt-4 max-w-3xl text-lg text-slate-200">Our proposed AI Dividend™ strategy brings clinical expertise, workforce solutions, connected care and governed AI together to pursue better outcomes and sustainable healthcare economics.</p><p className="mt-4 font-bold">Optimize Care. Prove Outcomes. Create Value.</p><Link to="/ai-dividend" className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold">Explore the AI Dividend™</Link></div></section>
      <EnterpriseServiceLines />
      <CarePortfolioSection />
      <ThreePillarsSection />
      <TechnologyWorkflowSection />
      <WhoWeServeSection />
      <CTASection />
      <Footer />
    </>
  );
};

export default Index;
