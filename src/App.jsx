import React from 'react';
import Section1 from './components/Section1.jsx';
import Section2 from './components/Section2.jsx';
import Section3 from './components/Section3.jsx';
import Section4 from './components/Section4.jsx';
import Section5 from './components/Section5.jsx';
import Section6 from './components/Section6.jsx';
import Section7 from './components/Section7.jsx';
import Section8 from './components/Section8.jsx';
import Section9 from './components/Section9.jsx';
import Section10 from './components/Section10.jsx';
import Section11 from './components/Section11.jsx';
import Section12 from './components/Section12.jsx';
import Section13 from './components/Section13.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-primary selection:text-white">
      <main className="flex-1">
        {/* Section: Section1 */}
        <Section1 />
        {/* Section: Section2 */}
        <Section2 />
        {/* Section: Section3 */}
        <Section3 />
        {/* Section: Section4 */}
        <Section4 />
        {/* Section: Section5 */}
        <Section5 />
        {/* Section: Section6 */}
        <Section6 />
        {/* Section: Section7 */}
        <Section7 />
        {/* Section: Section8 */}
        <Section8 />
        {/* Section: Section9 */}
        <Section9 />
        {/* Section: Section10 */}
        <Section10 />
        {/* Section: Section11 */}
        <Section11 />
        {/* Section: Section12 */}
        <Section12 />
        {/* Section: Section13 */}
        <Section13 />
      </main>
    </div>
  );
}
