import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Features } from '@/components/features';
import { VideoGenerator } from '@/components/video-generator';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="bg-slate-950">
      <Header />
      <Hero />
      <Features />
      <section id="generator" className="py-20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <VideoGenerator />
      </section>
      <Footer />
    </main>
  );
}
