import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Models from '@/components/sections/Models';
import Battery from '@/components/sections/Battery';
import Workshop from '@/components/sections/Workshop';
import Details from '@/components/sections/Details';
import Routes from '@/components/sections/Routes';
import Plans from '@/components/sections/Plans';
import Service from '@/components/sections/Service';
import Faq from '@/components/sections/Faq';
import Reviews from '@/components/sections/Reviews';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Models />
        <Battery />
        <Workshop />
        <Details />
        <Routes />
        <Plans />
        <Service />
        <Faq />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
