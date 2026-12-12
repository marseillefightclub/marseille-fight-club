"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

export default function PressPage() {
  const articles = [
    {
      id: "ylies-djiroun-champion-pfl-mena-2026",
      title: "PFL MENA 12 : Ylies Djiroun soumet Mohammad Fahmi et remporte le tournoi des poids légers",
      excerpt: "Le 11 décembre 2026 à Al Khobar, Ylies « Broly » Djiroun soumet Mohammad Fahmi par guillotine au 2e round et décroche la ceinture des poids légers du PFL MENA 2026.",
      category: "PFL MENA 12",
      date: "12 Décembre 2026",
      image: "/images/press/djirounFinalWinner.jpg"
    },
    {
      id: "lorenzo-navarro-cwse-43-victoire-bradley-bunn",
      title: "CWSE 43 : Lorenzo Navarro bat Bradley Bunn au premier round et confirme à Colchester",
      excerpt: "Le 28 novembre 2026 à Colchester, Lorenzo Navarro s'impose par KO/TKO au 1er round (2 min 07 s) face à Bradley Bunn et décroche la ceinture amateur des poids mouches du CWSE.",
      category: "CWSE 43",
      date: "28 Novembre 2026",
      image: "/images/press/lorenzo_2.jpg"
    },
    {
      id: "kenza-elkihel-vice-championne-du-monde-immaf-2026",
      title: "Kenza Elkihel Vice-Championne du Monde : L'Argent Mondial à Tbilissi pour le Marseille Fight Club",
      excerpt: "À Tbilissi, Kenza Elkihel décroche la médaille d'argent aux Championnats du Monde IMMAF 2026 (-52,2 kg) au terme d'une finale d'exception contre Assita Ouattara.",
      category: "IMMAF 2026",
      date: "8 Novembre 2026",
      image: "/images/press/kenza-elkihel-vice-championne-du-monde-immaf.jpg"
    },
    {
      id: "wilson-varela-victoire-marian-ziolkowski-ksw-122",
      title: "KSW 122 : Wilson Varela bat Marian Ziółkowski par soumission au premier round",
      excerpt: "À Rzeszów, Wilson Varela s'est imposé face à Marian Ziółkowski par soumission (clé de bras) au premier round du KSW 122, concluant leur duel avec autorité.",
      category: "KSW 122",
      date: "10 Octobre 2026",
      image: "/images/press/WilsonVarela.jpeg"
    },
    {
      id: "ylies-djiroun-victoire-assem-ghanem-pfl-mena-11",
      title: "De Marseille à la Finale : Ylies Djiroun Foudroie Assem Ghanem au PFL MENA 11",
      excerpt: "Après un changement d'adversaire de dernière minute, Ylies « Broly » Djiroun a signé une victoire expéditive par TKO contre l'invaincu Assem Ghanem à Riyad.",
      category: "PFL MENA 11",
      date: "2 Octobre 2026",
      image: "/images/press/ylies-pfl-mena-11-winner.jpg"
    },
    {
      id: "nika-kobakhidze-hexagone-mma-44",
      title: "Nika Kobakhidze conquiert l'Hexagone MMA : une ceinture qui prend la route de Marseille",
      excerpt: "Nika Kobakhidze remporte la ceinture des poids plumes à l'Hexagone MMA 44. Revivez la victoire épique par soumission du combattant marseillais.",
      category: "Hexagone MMA",
      date: "2 Juin 2026",
      image: "/images/press/nika-kobakhidze-belt.png"
    },
    {
      id: "wilson-varela-vs-davy-gallon-hexagone-mma-44",
      title: "Wilson \"The Prototype\" Varela en Demi-Finale de l'Hexagone MMA 44 à Bordeaux",
      excerpt: "Le 29 mai 2026, l'Arkéa Arena accueillera Wilson Varela face au vétéran Davy Gallon. Le champion marseillais arrive dans la forme de sa vie pour ce choc au sommet.",
      category: "Hexagone MMA",
      date: "25 Avril 2026",
      image: "/images/press/varela-belt.png"
    },
    {
      id: "lorenzo-navarro-cage-warriors-title",
      title: "Lorenzo Navarro s'empare de la ceinture Cage Warriors",
      excerpt: "Lorenzo Navarro remporte la ceinture des poids mouches à Cage Warriors Academy South East 41, une victoire décisive pour le Marseille Fight Club.",
      category: "Cage Warriors",
      date: "20 Avril 2026",
      image: "/images/press/navarro_cage_warriors_title2.png"
    },
    {
      id: "aymard-guih-vs-marian-ziolkowski-ksw-118",
      title: "Aymard Guih vs Marian Ziółkowski : Le Choc des Poids Légers au KSW 118",
      excerpt: "Le 16 mai 2026 à l'Arena Kalisz, Aymard Guih affronte l'ancien champion Marian Ziółkowski sur la main card du KSW 118. Analyse technique, enjeux et préparation MFC.",
      category: "KSW 118",
      date: "2 Mai 2026",
      image: "/images/press/aymard-guih-ksw118.png"
    },
    {
      id: "eva-dourthe-ksw-116",
      title: "Eva Dourthe : Masterclass en Terre Polonaise au KSW 116",
      excerpt: "Retour sur la performance magistrale d'Eva Dourthe face à Ewelina Woźniak. Une victoire par soumission qui marque un tournant pour 'La Soldat'.",
      category: "Événement",
      date: "15 Mars 2026",
      image: "/images/press/eva-dourthe-victory-real.jpg"
    },

  ];

  const heroArticle = articles[0];
  const gridArticles = articles.slice(1);
  const carouselArticles = [...articles].reverse();

  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      carouselRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-mfc-dark pt-32 pb-0 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Actualités & Résultats MMA | Marseille Fight Club",
            "description": "Toutes les actualités et résultats des combattants du Marseille Fight Club.",
            "url": "https://marseillefightclub.com/actualite",
            "mainEntity": {
              "@type": "ItemList",
              "itemListElement": articles.map((article, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "url": `https://marseillefightclub.com/actualite/${article.id}`,
                "name": article.title,
                "image": `https://marseillefightclub.com${article.image}`
              }))
            }
          })
        }}
      />
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <h1 className="text-5xl md:text-7xl font-oswald font-bold text-white uppercase tracking-tighter leading-none mb-4"> <span className="text-mfc-red">Press</span>
        </h1>
        <p className="text-gray-500 text-lg font-inter uppercase tracking-widest border-l-2 border-mfc-red pl-6">
          Actualités & Analyses du Marseille Fight Club
        </p>
      </div>

      {/* Hero Article */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-24 sm:mb-28">
        <Link href={`/actualite/${heroArticle.id}`} className="group block">
          <div className="relative w-full h-[500px] sm:h-[650px] md:h-[780px] lg:h-[850px] rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
            <Image
              src={heroArticle.image}
              alt={heroArticle.title}
              fill
              sizes="(max-width: 768px) 100vw, 1280px"
              className="object-contain object-center group-hover:scale-105 transition-transform duration-1000"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
          </div>
          <div className="relative -mt-20 sm:-mt-28 md:-mt-32 px-2 sm:px-6 z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <div className="lg:col-span-8">
                <span className="inline-block px-3 py-1 bg-mfc-red text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-3 rounded shadow-lg">
                  Featured Story
                </span>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-oswald font-bold text-white uppercase leading-tight group-hover:text-mfc-red transition-colors duration-300 drop-shadow-[0_4px_24px_rgba(0,0,0,1)] [text-shadow:_0_4px_28px_rgb(0_0_0_/_95%)]">
                  {heroArticle.title}
                </h2>
              </div>
              <div className="lg:col-span-4 lg:pb-2">
                <p className="text-gray-300 text-sm sm:text-base md:text-lg mb-4 leading-relaxed font-inter line-clamp-3 drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">
                  {heroArticle.excerpt}
                </p>
                <div className="flex items-center gap-3 text-white font-oswald uppercase tracking-widest text-sm group-hover:translate-x-3 transition-transform duration-300 drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">
                  Lire l'article <ArrowRight size={20} className="text-mfc-red" />
                </div>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* Article Grid / Carousel */}
      <section className="max-w-7xl mx-auto px-4 mb-32">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 px-4 gap-y-12 gap-x-8">
          <div className="flex items-center gap-8 grow">
            <div className="h-px grow bg-white/10"></div>
            <h2 className="text-2xl md:text-3xl font-oswald font-bold text-white uppercase tracking-widest shrink-0">Derniers Articles</h2>
            <div className="h-px grow bg-white/10"></div>
          </div>
          {/* Carousel arrows — desktop only */}
          <div className="hidden md:flex justify-end gap-4 items-center">
            <button
              onClick={() => scroll('left')}
              className="p-2 border border-white/20 text-white hover:bg-mfc-red hover:border-mfc-red transition-all duration-300 rounded-full group/btn"
              aria-label="Précédent"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 border border-white/20 text-white hover:bg-mfc-red hover:border-mfc-red transition-all duration-300 rounded-full group/btn"
              aria-label="Suivant"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Mobile: vertical stack */}
        <div className="flex flex-col gap-12 px-4 md:hidden">
          {gridArticles.map((article) => (
            <Link
              href={`/actualite/${article.id}`}
              key={article.id}
              className="group flex flex-col transition-all duration-500"
            >
              <div className="relative aspect-4/5 overflow-hidden mb-6 rounded-lg">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white text-black text-[10px] font-bold uppercase tracking-widest">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-mfc-red text-xs font-bold font-oswald uppercase tracking-tighter">— {article.date}</span>
                </div>
                <h3 className="text-2xl font-oswald font-bold text-white uppercase leading-tight group-hover:text-mfc-red transition-colors duration-300">
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* Desktop: horizontal carousel */}
        <div
          ref={carouselRef}
          className="hidden md:flex gap-x-12 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-12 px-4 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {gridArticles.map((article) => (
            <Link
              href={`/actualite/${article.id}`}
              key={article.id}
              className="shrink-0 md:w-[380px] lg:w-[400px] snap-start group flex flex-col transition-all duration-500"
            >
              <div className="relative aspect-4/5 overflow-hidden mb-8">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute top-6 left-6">
                  <span className="px-3 py-1 bg-white text-black text-[10px] font-bold uppercase tracking-widest">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-mfc-red text-xs font-bold font-oswald uppercase tracking-tighter">— {article.date}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-oswald font-bold text-white uppercase leading-tight group-hover:text-mfc-red transition-colors duration-300 line-clamp-3">
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer minimal spacing */}
      <div className="h-20 bg-mfc-dark"></div>
    </main>
  );
}

