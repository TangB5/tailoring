import Hero from '@/components/Hero';
import Testimoniale from '@/components/testimoniale';
import About from '@/components/about';
import ContactUs from '@/components/contact';


export default function Home() {
  return (
    <div>
   <Hero/>
   <About/>
   <Testimoniale/>
   <ContactUs/>
    </div>
  );
}