'use client';

import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** One place that registers the GSAP plugins used by the 2D portfolio. */
gsap.registerPlugin(ScrollTrigger, Flip);
gsap.defaults({ ease: 'expo.out', duration: 1.1 });

export { gsap, Flip, ScrollTrigger };
