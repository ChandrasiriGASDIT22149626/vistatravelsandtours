import React from 'react';
import { Hero } from '../components/Hero';
import { Destinations } from '../components/Destinations';
import { About } from '../components/About';
import { CTA } from '../components/CTA';
import { Packages } from '../components/Packages';
import { Gallery } from '../components/Gallery';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';

export function HomePage() {
    return (
        <main>
            <Hero />
            <Destinations />
            <About />
            <CTA />
            <Packages />
            <Gallery />
            <Testimonials />
            <Contact />
        </main>
    );
}
