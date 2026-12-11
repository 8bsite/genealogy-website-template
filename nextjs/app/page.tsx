import Tabs from '@/components/sections/Tabs';
import Opening from '@/components/sections/Opening';
import Archives from '@/components/sections/Archives';
import Method from '@/components/sections/Method';
import Folder from '@/components/sections/Folder';
import Case from '@/components/sections/Case';
import People from '@/components/sections/People';
import Letters from '@/components/sections/Letters';
import Room from '@/components/sections/Room';
import Questions from '@/components/sections/Questions';
import Fees from '@/components/sections/Fees';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Tabs />
      <main>
        <Opening />
        <Archives />
        <Method />
        <Folder />
        <Case />
        <People />
        <Letters />
        <Room />
        <Questions />
        <Fees />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
