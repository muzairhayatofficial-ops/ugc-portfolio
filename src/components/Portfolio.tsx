"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Sparkles, Film, ExternalLink } from "lucide-react";

// Dynamically import VideoModal so modal code is split from initial bundle
const VideoModal = dynamic(() => import("./VideoModal"), { ssr: false });

export interface Project {
  id: number;
  folder: string;
  title: string;
  category: string;
  platform: string;
  goal: string;
  description: string;
  badge?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    folder: "project1",
    title: "Project 1",
    category: "Gadgets & Accessories",
    platform: "TikTok / Reels / Meta",
    goal: "Hook + Product Demo + CTA",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    badge: "High ROAS",
  },
  {
    id: 2,
    folder: "project2",
    title: "Project 2",
    category: "Home & Kitchen",
    platform: "TikTok / Reels / Meta",
    goal: "Problem-Solution & Fast Demo",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    badge: "Best Seller",
  },
  {
    id: 3,
    folder: "project3",
    title: "Project 3",
    category: "Home & Living",
    platform: "TikTok / Reels / Meta",
    goal: "Before/After Transformation",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    badge: "Viral Format",
  },
  {
    id: 4,
    folder: "project4",
    title: "Project 4",
    category: "Beauty & Personal Care",
    platform: "TikTok / Reels / Meta",
    goal: "Radiant Skin & Review Hook",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    badge: "Top CTR",
  },
  {
    id: 5,
    folder: "project5",
    title: "Project 5",
    category: "Haircare & Wellness",
    platform: "TikTok / Reels / Meta",
    goal: "Native Testimonial & Results",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    badge: "E-Com Winner",
  },
  {
    id: 6,
    folder: "project6",
    title: "Project 6",
    category: "Fashion & Lifestyle",
    platform: "TikTok / Reels / Meta",
    goal: "Quick Style Hack & Shop Now",
    description: "AI UGC ad for e-com brand (TikTok/Reels/Meta)",
    badge: "High Engagement",
  },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold uppercase tracking-wider">
            <Film className="w-3.5 h-3.5 text-brand-600" />
            <span>Featured UGC Portfolio</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            High-Performance AI UGC Ad Creatives
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Explore recent AI-powered short-form video ads crafted for TikTok, Instagram Reels, and Meta campaigns.
          </p>
        </div>

        {/* Work Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-card rounded-3xl overflow-hidden flex flex-col group border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              {/* Card Image Container */}
              <div
                className="relative aspect-[4/5] bg-slate-900 overflow-hidden cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Optimized Next.js Image Component */}
                <Image
                  src={`/assets/${project.folder}/thumb.jpg`}
                  alt={`${project.title} - AI UGC Video Ad Thumbnail`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src.endsWith("thumb.jpg")) {
                      target.src = `/assets/${project.folder}/thumb.png`;
                    } else if (target.src.endsWith("thumb.png")) {
                      target.src = `/assets/${project.folder}/thumb.webp`;
                    }
                  }}
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent pointer-events-none" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur text-white text-xs font-semibold border border-slate-700/50">
                    {project.platform}
                  </span>
                  {project.badge && (
                    <span className="px-3 py-1 rounded-full bg-brand-600 text-white text-xs font-semibold shadow-md flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Center Play Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 rounded-full bg-brand-600/90 text-white flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-brand-500 transition-all duration-300 backdrop-blur-sm">
                    <Play className="w-7 h-7 fill-white translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                  <span className="text-brand-300 text-xs font-semibold tracking-wider uppercase block mb-1">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-white leading-snug">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Card Body & Pill Action Button */}
              <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                <p className="text-slate-600 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs text-brand-600 font-semibold hover:underline flex items-center gap-1"
                    aria-label={`Preview ${project.title}`}
                  >
                    <span>Preview Ad</span>
                  </button>

                  <a
                    href={`/assets/${project.folder}/video.mp4`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-full bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs shadow-md transition-all duration-200 flex items-center gap-1.5 hover:scale-105"
                    aria-label={`Watch ${project.title} video in new tab`}
                  >
                    <span>Watch</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamically Loaded Video Player Modal */}
        {selectedProject && (
          <VideoModal
            project={{
              id: selectedProject.id,
              folder: selectedProject.folder,
              title: selectedProject.title,
              category: selectedProject.category,
              platform: selectedProject.platform,
              goal: selectedProject.goal,
              description: selectedProject.description,
              videoUrl: `/assets/${selectedProject.folder}/video.mp4`,
              thumbnailUrl: `/assets/${selectedProject.folder}/thumb.jpg`,
              badge: selectedProject.badge || "",
            }}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
}
