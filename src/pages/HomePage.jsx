import HeroScroll from '../components/Home/Hero';
import Section2 from '../components/Home/Section2';
import Section4 from '../components/Home/Section4';
import Section5 from '../components/Home/Section5';
import Section6 from '../components/Home/Section6';
import Section7 from '../components/Home/Section7';
import Section8 from '../components/Home/Section8';
import Section9 from '../components/Home/Section9';
import Section10 from '../components/Home/Section10';
import ParallaxSection from '../components/Home/ParallaxSection';
import Section11 from '../components/Home/Section11';
import Section12 from '../components/Home/Section12';
import Section3 from '../components/Home/Section3';

export default function HomePage() {
  return (
    <>
      <HeroScroll />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
      <ParallaxSection />
      <Section10 />
      <Section11 />
      {/* <Section12 /> */}
    </>
  );
}
