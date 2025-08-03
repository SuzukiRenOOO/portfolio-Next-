'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const reviews = [
  {
    img: 'https://randomuser.me/api/portraits/men/10.jpg',
    name: 'James Miller',
    role: 'Software Engineer',
    stars: 5,
    quote: 'Nakamura Kaito delivered a seamless, scalable web app with flawless code quality and modern UI/UX. His expertise in React, Next.js, and API integration is outstanding. Highly recommended for any technical project.'
  },
  {
    img: 'https://randomuser.me/api/portraits/women/12.jpg',
    name: 'Sarah Johnson',
    role: 'Project Manager',
    stars: 5,
    quote: 'Exceptional communication and technical depth. Nakamura Kaito architected our cloud solution with best practices, optimized performance, and robust security. The project exceeded all expectations.'
  },
  {
    img: 'https://randomuser.me/api/portraits/men/22.jpg',
    name: 'Michael Lee',
    role: 'CTO, TechCorp',
    stars: 5,
    quote: 'A true full-stack expert! From advanced TypeScript patterns to CI/CD automation, Nakamura Kaito brought innovation and reliability to our platform. The collaboration was smooth and results-driven.'
  },
  {
    img: 'https://randomuser.me/api/portraits/women/32.jpg',
    name: 'Emily Davis',
    role: 'Lead Designer',
    stars: 5,
    quote: 'Nakamura Kaito has a rare blend of technical and creative skills. The UI/UX he delivered was pixel-perfect, and his attention to detail made our product stand out.'
  }
];

