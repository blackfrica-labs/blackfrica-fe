import React from 'react';
import { Sparkles, ShieldCheck, Globe, BookOpen } from 'lucide-react';

export const metadata = {
  title: 'About Us | BLACKfrica',
  description: 'Learn how BLACKfrica is building a digital knowledge infrastructure for Africa, by Africans, for Africans, with Africans.',
};

export default function AboutPage() {
  return (
    <div className="py-16 bg-bg-primary transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Main Mission Header */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-brand-gold-glow border border-brand-gold-border text-brand-gold text-xs font-mono font-bold uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Core Philosophy</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-text-primary leading-tight">
            Building Africa’s digital knowledge infrastructure <span className="text-brand-gold">by Africans, for Africans, with Africans.</span>
          </h1>

          <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-normal">
            For decades, African fashion, modelling, art and cultural knowledge have been borrowed, copied and appropriated without credit to the people who created them. BLACKfrica changes this by giving African creators a home where their work is documented, credited and shared on their own terms, and where anyone, anywhere can discover and learn from it.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-8 rounded-3xl bg-card-bg border border-card-border space-y-4 shadow-sm">
            <div className="p-4 rounded-2xl bg-brand-gold-glow text-brand-gold w-fit">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold uppercase text-text-primary">Credit & Authenticity</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Every model, stylist, artist and storyteller on BLACKfrica is properly credited for their work, so the people behind African culture are always recognised.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-card-bg border border-card-border space-y-4 shadow-sm">
            <div className="p-4 rounded-2xl bg-brand-gold-glow text-brand-gold w-fit">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold uppercase text-text-primary">Preserving Our Culture</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              We document African fashion, art, traditions and stories so they are kept for future generations and easy for anyone to access and learn from.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-card-bg border border-card-border space-y-4 shadow-sm">
            <div className="p-4 rounded-2xl bg-brand-gold-glow text-brand-gold w-fit">
              <Globe className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold uppercase text-text-primary">Global Reach</h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              We connect fans, partners, brands and culture lovers around the world directly with African creators, opening up new opportunities for their work.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
