/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FeaturesSection } from './components/FeaturesSection';
import { DossierExtensions } from './components/DossierExtensions';

export default function App() {
  return (
    <main className="min-h-screen bg-black text-[#E1E0CC] selection:bg-primary selection:text-black">
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <DossierExtensions />
    </main>
  );
}
