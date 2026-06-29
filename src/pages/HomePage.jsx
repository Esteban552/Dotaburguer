import { useState, useMemo } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../data/products";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [sortBy, setSortBy] = useState("featured");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    let result = [...products];

    // Category filter
    if (activeCategory !== "Todas") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        break;
    }

    return result;
  }, [searchTerm, activeCategory, sortBy]);

  return (
    <>
      <Header showSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <main className="flex-1 w-full max-w-container-max mx-auto p-4 md:p-8 flex flex-col gap-6 md:gap-8">
        {/* Hero Banner */}
        <section className="w-full h-64 md:h-96 rounded-2xl overflow-hidden relative group">
          <div
            className="bg-cover bg-center w-full h-full absolute inset-0 transition-transform duration-700 group-hover:scale-105"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDs7P0zGWvjPgjX4AY97T-BnWYVVaVF9xuiolS5RbsJpWPtpXlH4oSb8yMpP7zpgsbvfkOAuGo0s2_8wu0j2DFks47h8j9YbJ5rPJfQZ-2ccwhPq6A0MGPB6cLWTc6t5huczrZOY0igaVy1Qrz0S029m79EZialXgFFYCCDOVAbjM4ysLU2sWGSEOWfdh2vrniphsSfHUzlJa5hm_ODD8Npx_i-qToaNsTMs89vg2lJ_pN20iUD3jhl2XtwtkciZjL5OIx6B8M0EifF')",
            }}
            role="img"
            aria-label="Delicious double cheeseburger close-up"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 md:p-8">
            <h1 className="text-headline-xl md:text-headline-2xl font-headline-xl md:font-headline-2xl text-white mb-2 shadow-sm">
              Taste the Victory.
            </h1>
            <p className="text-body-lg font-body-lg text-white/90 max-w-lg mb-4">
              Crafted for champions. Our new Double Aegis Burger is here for a limited time.
            </p>
            <button className="bg-primary text-on-primary px-6 py-3 rounded-2xl font-label-bold text-label-bold w-max hover:bg-primary-container transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-brand-cream">
              Order Now
            </button>
          </div>
        </section>

        {/* Category + Sort Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sticky top-16 z-40 bg-brand-cream/90 backdrop-blur-md py-4 -mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex overflow-x-auto pb-2 w-full md:w-auto hide-scrollbar gap-2 scroll-smooth">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-2xl font-label-bold text-label-bold whitespace-nowrap shadow-sm transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-on-primary"
                    : "bg-surface text-on-surface border border-border-subtle hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full md:w-48 appearance-none bg-surface border border-border-subtle text-on-surface py-2 pl-4 pr-10 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-body-base"
            >
              <option value="featured">Ordenar por: Destacados</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
              <option value="name-asc">Nombre: A-Z</option>
              <option value="name-desc">Nombre: Z-A</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">
              expand_more
            </span>
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant mb-4">
              search_off
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">
              No se encontraron productos
            </h2>
            <p className="font-body-base text-body-base text-on-surface-variant">
              Intenta con otros términos de búsqueda o categoría.
            </p>
          </div>
        ) : (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        )}

        {/* Recommendations */}
        <section className="mt-8">
          <h2 className="text-headline-xl font-headline-xl text-on-surface mb-6">
            Complete Your Build
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Large Feature */}
            <div className="md:col-span-2 bg-secondary-fixed rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 overflow-hidden relative shadow-sm group cursor-pointer hover:shadow-md transition-all">
              <div className="z-10 flex-1">
                <span className="bg-surface/50 backdrop-blur-sm text-on-surface text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block">
                  Combo Deal
                </span>
                <h3 className="text-headline-lg font-headline-lg text-on-secondary-fixed mb-2">
                  The Carry Combo
                </h3>
                <p className="text-body-base font-body-base text-on-secondary-fixed-variant mb-6">
                  Get a Classic Mid Burger, Radiant Fries, and a medium drink for one unbeatable price. Secure the win.
                </p>
                <button className="bg-primary text-on-primary px-6 py-2 rounded-2xl font-label-bold text-label-bold hover:bg-primary-container transition-colors shadow-sm">
                  Add for $14.99
                </button>
              </div>
              <div className="w-full md:w-1/2 aspect-[4/3] rounded-xl overflow-hidden relative z-10 shadow-sm border border-border-subtle/50">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4b9NY3KHGNyZFOmBez-UR21VVKTrrlTOnVjL8jUAchQg9nldDJYkdMy_zOOKEIx42vomwOSz5DD7jPxv7gXxhdOouplxhLpgJY0mgRTAYHTnLL184w5WRwsyBDlv1lXf5M0yNeVFrM_FFyF4SRQnERmwZuVxUa7zJAR_DSCwL4VF3UJTiTtgjDo53PltlZOJBk4YkEAH1ObEf2Llx6mjZxEzGsLLpEv38BzG26GlWPfiCvfl-rSy1aCHIzyyzEgM7VWiRxbZJOCNc"
                  alt="Combo meal with burger, fries, and drink."
                />
              </div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-secondary-container rounded-full opacity-50 blur-3xl" />
            </div>

            {/* Small Feature */}
            <div className="bg-surface rounded-2xl p-6 flex flex-col shadow-sm border border-border-subtle hover:shadow-md transition-all group cursor-pointer">
              <h3 className="text-headline-lg-mobile font-headline-lg-mobile text-on-surface mb-2">
                Need a Boost?
              </h3>
              <p className="text-body-base text-body-base text-on-surface-variant mb-4">
                Add a Mango Tango Smoothie for instant energy.
              </p>
              <div className="flex-1 w-full rounded-xl overflow-hidden mb-4 relative bg-surface-container-low aspect-video">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkUFBRzTz3fRiQizpuJQprxHPL1V5AxEAM9PpSe0ZEAQRVHZmGzMDTH1EuUXik3h_HUAjctHroKiChD591KNgMFjFRlnQbrFtTBcqbx6eBeTUK0qpDP-y0gxfBgBNprQpeQiRPO8QPCpeFWiFLwC75JuNpdwxulWyYDn-_509Vw0XW6EaDAuZ5xCSc7hMwOwuhwfqdb0cjJql0WHakF8oYvdcQiS3zata5hOloJCLHz7P83E_VOBFvu9oK25hG3gkqBmkBMs1BrLiW"
                  alt="Mango smoothie in a clear cup."
                />
              </div>
              <button className="w-full bg-surface-container-high text-on-surface hover:bg-surface-variant px-4 py-2 rounded-2xl font-label-bold text-label-bold transition-colors shadow-sm flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-sm">add_circle</span>
                Add $4.99
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
