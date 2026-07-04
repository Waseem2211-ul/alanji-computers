import React, { useState } from 'react';
import { BookOpen, Calendar, Clock, ArrowUpRight, X, User } from 'lucide-react';
import { BLOG_POSTS } from '../data/initialData';

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<any | null>(null);

  return (
    <section id="blog" className="relative bg-brand-bg py-24 font-sans border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase block mb-2 font-mono">Knowledge Hub</span>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
            Buying Guides & Security Resources
          </h2>
          <p className="mt-2 text-xs text-gray-500 leading-relaxed max-w-xl mx-auto">
            Stay educated with expert advice on hardware selection, IT optimizations, and keeping your home or business surveillance systems secure.
          </p>
          <div className="h-1 w-12 bg-cyan-500 mx-auto mt-4" />
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="blog-posts-grid">
          {BLOG_POSTS.map((post) => (
            <article 
              key={post.id}
              className="group flex flex-col justify-between rounded-none border border-gray-800 bg-brand-panel overflow-hidden hover:border-cyan-500/15 transition-all duration-300"
            >
              <div>
                {/* Visual Image */}
                <div className="relative aspect-video overflow-hidden bg-brand-box">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Pill Tag */}
                  <span className="absolute bottom-3 left-3 bg-brand-sub border border-gray-800 text-cyan-400 text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-none font-mono">
                    {post.category}
                  </span>
                </div>

                {/* Content details */}
                <div className="p-5 space-y-3 font-sans">
                  <div className="flex items-center gap-3 text-[10px] text-gray-500 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-gray-500" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-xs font-bold uppercase text-white leading-snug group-hover:text-cyan-400 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Read button */}
              <div className="px-5 pb-5 pt-2 border-t border-gray-800 flex justify-between items-center font-sans">
                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Access Resource</span>
                <button
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-cyan-400 uppercase hover:text-cyan-300 cursor-pointer"
                  onClick={() => setSelectedPost(post)}
                >
                  Read Full Post
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

            </article>
          ))}
        </div>

      </div>

      {/* Beautiful Custom Modal for full blog view */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 font-sans">
          <div className="bg-brand-panel border border-gray-800 rounded-none max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative flex flex-col">
            
            {/* Modal Header Cover */}
            <div className="relative aspect-video w-full bg-brand-box">
              <img 
                src={selectedPost.image} 
                alt={selectedPost.title} 
                className="w-full h-full object-cover filter brightness-50"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 bg-black/80 text-gray-400 hover:text-white p-2 rounded-none border border-gray-800 cursor-pointer"
                title="Close Modal"
              >
                <X className="h-4 w-4" />
              </button>
              
              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <span className="bg-brand-sub border border-gray-800 text-cyan-400 text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-none font-mono">
                  {selectedPost.category}
                </span>
                <h3 className="text-sm md:text-md font-bold uppercase text-white leading-tight">
                  {selectedPost.title}
                </h3>
              </div>
            </div>

            {/* Modal Content body */}
            <div className="p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-4 text-[10px] text-gray-500 font-mono border-b border-gray-800 pb-3">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                  {selectedPost.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {selectedPost.readTime}
                </span>
                <span className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" />
                  By Alanji Tech Team
                </span>
              </div>

              <div className="space-y-3.5 text-xs text-gray-300 leading-relaxed">
                <p className="font-semibold text-white italic">
                  {selectedPost.excerpt}
                </p>
                <p>
                  Deploying hardware systems across workspace architectures or domestic zones requires a detailed assessment of core requirements. When specifying accessories, always ensure you select materials optimized for heavy, continuous read/write operation (especially in NVR contexts) or with premium keystroke lifespans in bulk peripherals.
                </p>
                <p>
                  Our team at <strong>Alanji Computers and Services</strong> is dedicated to delivering highly structured installations. We source fully authentic global hardware bundles with local India service warranties. Feel free to contact our technical solutions wing for complete on-site survey and deployment consultations.
                </p>
              </div>

              <div className="pt-6 border-t border-gray-800 flex justify-end">
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="bg-brand-sub hover:bg-brand-box text-cyan-400 font-bold text-xs uppercase tracking-wider py-2 px-6 border border-gray-800 cursor-pointer rounded-none"
                >
                  Close Article
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
