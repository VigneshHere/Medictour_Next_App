import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';

export default function Home() {
  return (
    <>
      {/* SEO Meta tags would be in layout.tsx */}
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        {/* Other sections will go here */}
      </main>
    </>
  );
}