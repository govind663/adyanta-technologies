import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Image as ImageIcon,
  ZoomIn,
  X,
  ExternalLink,
  Tag,
  ArrowRight,
  Filter,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SeoHead } from '@/components/common/SeoHead';
import { BreadcrumbHero } from '@/components/common/BreadcrumbHero';
import { INITIAL_GALLERY_ITEMS } from '@/data/galleryData';
import { GalleryItem } from '@/types/adyanta';

const CATEGORIES = [
  'All',
  'Technology',
  'Software',
  'AI',
  'Cloud',
  'Web',
  'Mobile',
  'ERP/CRM',
  'Healthcare',
  'Government',
  'Manufacturing',
  'Events',
  'Office/Team',
];

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? INITIAL_GALLERY_ITEMS
      : INITIAL_GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SeoHead
        title="Media Gallery | ADYANTA Technologies"
        description="Explore the technical gallery, engineering infrastructure, civic deployment visuals, and team perspectives of ADYANTA Technologies Pvt. Ltd., Kamothe, Navi Mumbai."
        canonicalPath="/gallery"
      />

      {/* Breadcrumb Hero */}
      <BreadcrumbHero
        title="Media & Engineering Gallery"
        subtitle="Visualizing sovereign enterprise architecture, civic e-governance deployments, high-concurrency cloud environments, and headquarters collaboration."
        badge="Technology & Infrastructure Assets"
        breadcrumbs={[{ label: 'Media Gallery' }]}
        bgImage="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1920&auto=format&fit=crop"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-10">
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Filter className="w-4 h-4 text-amber-500 shrink-0 mr-1" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-amber-500 text-[#071A3D] font-bold shadow-md shadow-amber-500/20'
                  : 'bg-card hover:bg-muted text-muted-foreground hover:text-foreground border border-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative rounded-2xl overflow-hidden border border-border bg-card shadow-sm hover-lift cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={item.imageUrl}
                  alt={item.altText}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4 text-white">
                  <span className="text-xs font-semibold flex items-center gap-1 text-amber-300">
                    <ZoomIn className="w-4 h-4" />
                    <span>Click to Expand</span>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/80 text-[#071A3D] text-[10px] font-bold">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                      {item.category}
                    </span>
                    {item.featured && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold">
                        Featured Asset
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-base text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                </div>

                {item.tags && (
                  <div className="flex flex-wrap gap-1 pt-3 border-t border-border/50">
                    {item.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-muted text-[10px] text-muted-foreground"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="relative max-w-4xl w-full max-h-[90vh] bg-card border border-border rounded-2xl overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-muted/30">
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                    {selectedItem.category} Asset
                  </span>
                  <h3 className="font-display font-bold text-lg text-foreground truncate max-w-md sm:max-w-xl">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                  aria-label="Close Preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto p-6 space-y-4">
                <div className="relative rounded-xl overflow-hidden max-h-[500px] bg-black flex items-center justify-center">
                  <img
                    src={selectedItem.imageUrl}
                    alt={selectedItem.altText}
                    className="max-h-[500px] w-auto object-contain"
                  />
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-foreground leading-relaxed">
                    {selectedItem.caption}
                  </p>
                  <p className="text-xs text-muted-foreground italic">
                    SEO Alt Specification: "{selectedItem.altText}"
                  </p>
                </div>

                {selectedItem.tags && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border/60">
                    <span className="text-xs font-semibold text-muted-foreground mr-1">
                      Associated Disciplines:
                    </span>
                    {selectedItem.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-muted text-xs text-foreground/80 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-3 border-t border-border bg-muted/20 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  ADYANTA Technologies Pvt. Ltd. Official Repository
                </span>
                <Button
                  size="sm"
                  asChild
                  className="bg-amber-500 hover:bg-amber-600 text-[#071A3D] font-bold"
                >
                  <Link to="/contact">Discuss Architecture</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
