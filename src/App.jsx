import Header from './components/Header/Header.jsx';
import HeroSearch from './components/HeroSearch/HeroSearch.jsx';
import ExploreOptions from './components/ExploreOptions/ExploreOptions.jsx';
import SplitFeatureSection from './components/SplitFeatureSection/SplitFeatureSection.jsx';
import NewlyLaunched from './components/NewlyLaunched/NewlyLaunched.jsx';
import HandpickedProjects from './components/HandpickedProjects/HandpickedProjects.jsx';
import UpcomingProjects from './components/UpcomingProjects/UpcomingProjects.jsx';
import OwnerServices from './components/OwnerServices/OwnerServices.jsx';
import TopCities from './components/TopCities/TopCities.jsx';
import CommercialSpaces from './components/CommercialSpaces/CommercialSpaces.jsx';
import BenefitsSection from './components/BenefitsSection/BenefitsSection.jsx';
import Testimonials from './components/Testimonials/Testimonials.jsx';
import AppDownloadBanner from './components/AppDownloadBanner/AppDownloadBanner.jsx';
import QuickLinks from './components/QuickLinks/QuickLinks.jsx';
import Footer from './components/Footer/Footer.jsx';
import Modals from './components/Modals/Modals.jsx';
import Reveal from './components/ui/Reveal.jsx';
import { AppProvider } from './context/AppContext.jsx';
import { splitSections } from './data/mockData.js';

const getSection = (id) => splitSections.find((section) => section.id === id);

export default function App() {
  return (
    <AppProvider>
      <div className="app">
        <Header />

        <main>
          {/* Hero banner + floating search */}
          <HeroSearch />

          <Reveal>
            <ExploreOptions />
          </Reveal>

          {/* Articles + feature splits (Buy / Rent / Plots / Owner promo) */}
          <Reveal>
            <SplitFeatureSection section={getSection('buy-home')} />
          </Reveal>
          <Reveal>
            <SplitFeatureSection section={getSection('rent-home')} />
          </Reveal>
          <Reveal>
            <SplitFeatureSection section={getSection('plots-land')} />
          </Reveal>
          <Reveal>
            <SplitFeatureSection section={getSection('owner-promo')} />
          </Reveal>

          {/* Projects */}
          <Reveal>
            <NewlyLaunched />
          </Reveal>
          <Reveal>
            <HandpickedProjects />
          </Reveal>
          <Reveal>
            <UpcomingProjects />
          </Reveal>

          {/* Owner services */}
          <Reveal>
            <OwnerServices />
          </Reveal>

          {/* PG / Co-living split */}
          <Reveal>
            <SplitFeatureSection section={getSection('pg-coliving')} />
          </Reveal>

          {/* Cities + commercial */}
          <Reveal>
            <TopCities />
          </Reveal>
          <Reveal>
            <CommercialSpaces />
          </Reveal>

          {/* Trust, social proof, app, quick links */}
          <Reveal>
            <BenefitsSection />
          </Reveal>
          <Reveal>
            <Testimonials />
          </Reveal>
          <Reveal>
            <AppDownloadBanner />
          </Reveal>
          <Reveal>
            <QuickLinks />
          </Reveal>
        </main>

        {/* Footer is not wrapped in Reveal so its fixed scroll-to-top button stays viewport-anchored */}
        <Footer />

        <Modals />
      </div>
    </AppProvider>
  );
}
