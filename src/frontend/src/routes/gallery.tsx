import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { createRoute } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useState } from "react";
import { Route as rootRoute } from "./__root";

type Category = "All" | "Events" | "Campus" | "Students" | "Activities";

const images: {
  src: string;
  title: string;
  category: Exclude<Category, "All">;
}[] = [
  {
    src: "/assets/generated/whole_building.JPG",
    title: "School Building",
    category: "Campus",
  },
  {
    src: "/assets/generated/primary.jpeg",
    title: "Primary Wing",
    category: "Campus",
  },  
  {
    src: "/assets/generated/main.JPG",
    title: "Main Entrance",
    category: "Campus",
  },
  {
    src: "/assets/generated/ground.JPG",
    title: "Campus Grounds",
    category: "Campus",
  },
  {
    src: "/assets/generated/gandhi.JPG",
    title: "Gandhi Statue",
    category: "Events",
  },
  {
    src: "/assets/generated/digitalclassroom.JPG",
    title: "Digital Classroom",
    category: "Students",
  },
  {
    src: "/assets/generated/library.JPG",
    title: "Central Library",
    category: "Students",
  },
  {
    src: "/assets/generated/computerlab.JPG",
    title: "Computer Lab",
    category: "Activities",
  },
  {
    src: "/assets/generated/auditorium.JPG",
    title: "Auditorium",
    category: "Events",
  },
  {
    src: "/assets/generated/auditorium2.JPG",
    title: "Auditorium Hall",
    category: "Events",
  },
  {
    src: "/assets/generated/coridor.JPG",
    title: "School Corridor",
    category: "Campus",
  },
  {
    src: "/assets/generated/uvWaterPurifier.JPG",
    title: "UV Water Purifier",
    category: "Activities",
  },
];

const categories: Category[] = [
  "All",
  "Events",
  "Campus",
  "Students",
  "Activities",
];

function GalleryPage() {
  const [active, setActive] = useState<Category>("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered =
    active === "All" ? images : images.filter((img) => img.category === active);

  return (
    <>
      <section
        className="bg-navy pt-36 pb-20 relative overflow-hidden"
        data-ocid="gallery.hero_section"
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 50%, #D4AF37 0%, transparent 60%)",
          }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="text-gold text-xs font-body tracking-widest uppercase">
            Visual Stories
          </span>
          <h1 className="font-display font-bold text-white text-4xl md:text-5xl mt-3 mb-5">
            Photo Gallery
          </h1>
          <p className="text-white/70 text-lg font-body max-w-xl mx-auto">
            Moments of learning, celebration, and growth captured from our
            campus.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background" data-ocid="gallery.grid_section">
        <div className="container mx-auto px-4">
          {/* Filter tabs */}
          <div
            className="flex flex-wrap gap-2 justify-center mb-10"
            role="tablist"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-smooth ${
                  active === cat
                    ? "bg-navy text-white shadow-elevated"
                    : "bg-muted text-muted-foreground hover:bg-navy/10 hover:text-navy"
                }`}
                data-ocid={`gallery.filter_${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((img, i) => (
              <ScrollReveal key={`${img.title}-${i}`} delay={i * 60}>
                <button
                  type="button"
                  className="group relative rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-smooth w-full text-left"
                  onClick={() => setLightbox(img.src)}
                  data-ocid={`gallery.item.${i + 1}`}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-all duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex items-end p-4">
                    <p className="text-white font-body font-medium text-sm">
                      {img.title}
                    </p>
                  </div>
                  <div className="absolute top-3 right-3 bg-gold/90 text-navy text-xs font-body font-semibold px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-smooth">
                    {img.category}
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <dialog
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 w-full h-full max-w-full max-h-full border-0"
          onClick={() => setLightbox(null)}
          onKeyDown={(e) => e.key === "Escape" && setLightbox(null)}
          aria-label="Image preview"
          open
          data-ocid="gallery.lightbox"
        >
          <button
            type="button"
            className="absolute top-5 right-5 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-smooth"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
            data-ocid="gallery.lightbox_close_button"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightbox}
            alt="Gallery preview"
            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          />
        </dialog>
      )}
    </>
  );
}

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: "/gallery",
  component: GalleryPage,
});
