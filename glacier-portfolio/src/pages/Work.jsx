import React, { useState } from 'react';

export default function Work() {
  const projects = [
    {
      title: "Aether Design System",
      category: "UI/UX",
      description: "A scalable glassmorphism-based framework for high-fidelity spatial computing applications.",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0mzhJ_kD49ssbVzFJ7yXj6n3KcSwIUsWZj4LB0YbEI3gFqJAvBrIzg9Xs5zvGhHKsaUM6y25nOITlA1htV59PgAsannJqKvcZJ8DrAQ9b8bq_K400TXU03GFx_y841cFhoFbZdXqgeeGFSxyJA-R2kPK0YOrMmiOalMnaHfYtESBSLTAPNqIs1ddUvabIgUEhHWOvSSRwt9Vfa72x_KtfUHlCPusvda57_ym3Mpp3jhnjbsuhQKRNODgojJNwvdRto8FL0hRmq14",
      badgeColor: "bg-primary/20 text-primary border-primary/30"
    },
    {
      title: "Nebula E-Commerce",
      category: "Web Development",
      description: "High-performance React engine with custom WebGL shader backgrounds and real-time inventory.",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjqDJ5CRCOz4sONcLcS-Nky7prgohn7eomreEEWw7XC9u1m4BWWFID9Pv2BDVjo5M4K3wIZ_wjqtrz1sYCWubHzx0LgOrtZZEvWqsQWeeqDFuUgdzOABMFLLtylhqNxVpXdxhUTSYD9Q5Vf6F8cZha6-N2xELcmYPr1BV7TX6eG962c99U5zm1vvkBGtbSob_nY-cTt9R8cTZ-kPJu-hVWU-egHyIvx-tmRyxvf2wf8Kh4VZ8bscOoI9xKd5LIUCEWAB0-PSJ3C_0",
      badgeColor: "bg-tertiary/20 text-tertiary border-tertiary/30"
    },
    {
      title: "Lumina Wellness",
      category: "Mobile App",
      description: "Holistic health tracker focusing on circadian rhythm visualization using ethereal lighting cues.",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDt6uKCSsw-Fa8iXA8qnGrHJRAbv4WlEN-O_4n95RcG1BENnUMixGAsiFzIFabGxg8eIU8efMNvHAqOoCI3MFDhm1bDI0lIBMJs8Giej0SHtcVCkVnmo6Tqr-YNq03zD8qh7lFu7QI0Df-PQspMr9wyaY9OuF9UbzgQk3KDADl2zKU5Om4lg4Ta8fETU6bBNn7i2_eHZKFLxDlHrgyNTSBFFSQcCI5KDGcxw9ZQmCGooJD0_sudxPjSD2G-f_0zSWXJlRHFxFdQGvc",
      badgeColor: "bg-primary/20 text-primary border-primary/30"
    },
    {
      title: "Glacier Rebrand",
      category: "Visual Identity",
      description: "Complete visual overhaul for a boutique creative agency specializing in atmospheric digital art.",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqeTJACXcRmePKMHglHzEHE14Ed8HdySWGfIed053XGSFmARmU2UpDoDblXjHKV2JIV-5ZmDuwlzzULqfGqyT_UPJreup9ZaYH3XbBim8yAcPzmzWFDanJiJPWacepIjm21A0ZOsrX4ICTEoetdYI-iUd9nbSh-9TleORMaGEfDUAbRxpd7sTq01I99DOLmHySWcFb__6K4gXSSGaEhw8iq3e9mEAfd9ra_f3kG1uP1UBDCrovBFim28siVR1zsj5055ayPk0bJ3k",
      badgeColor: "bg-on-surface-variant/20 text-on-surface-variant border-on-surface-variant/30"
    }
  ];

  return (
    <main className="pt-24 pb-32 px-6 max-w-lg mx-auto relative z-10">
      {/* Header Section */}
      <section className="mb-8">
        <h2 className="text-3xl font-bold font-headline text-on-surface mb-2 tracking-tight">Work Gallery</h2>
        <p className="text-on-surface-variant font-body text-sm leading-relaxed">
          Exploring the intersection of atmospheric aesthetics and functional performance.
        </p>
      </section>

      {/* Project Grid */}
      <div className="grid grid-cols-1 gap-6">
        {projects.map((project, idx) => (
          <div key={idx} className="glass-card rounded-xl overflow-hidden group cursor-pointer">
            <div className="relative h-64 w-full">
              <img 
                src={project.imgUrl} 
                alt={project.title}
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <span className={`px-2 py-1 ${project.badgeColor} text-[10px] font-bold uppercase tracking-widest rounded border backdrop-blur-md`}>
                  {project.category}
                </span>
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-on-surface mb-1 font-headline">{project.title}</h3>
              <p className="text-on-surface-variant text-sm font-body line-clamp-2">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
