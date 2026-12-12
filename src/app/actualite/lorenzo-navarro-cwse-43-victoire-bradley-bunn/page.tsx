import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Award, Shield, User } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lorenzo Navarro bat Bradley Bunn au CWSE 43 | Marseille Fight Club",
  description:
    "Le 28 novembre 2026 à Colchester, Lorenzo Navarro bat Bradley Bunn par TKO au 1er round (2 min 07 s) au CWSE 43 et décroche la ceinture amateur des poids mouches.",
  keywords:
    "Lorenzo Navarro, Bradley Bunn, CWSE 43, Cage Warriors Academy South East 43, MMA amateur poids mouches, Marseille Fight Club, Jean-Michel Foissard, Colchester",
  alternates: {
    canonical: "https://marseillefightclub.com/actualite/lorenzo-navarro-cwse-43-victoire-bradley-bunn",
  },
  openGraph: {
    title: "CWSE 43 : Lorenzo Navarro bat Bradley Bunn au 1er round et s'impose à Colchester",
    description:
      "Victoire par KO/TKO (coups de poing) à 2 min 07 s du 1er round pour Lorenzo Navarro face à Bradley Bunn lors du Cage Warriors Academy South East 43 à Colchester.",
    url: "https://marseillefightclub.com/actualite/lorenzo-navarro-cwse-43-victoire-bradley-bunn",
    type: "article",
    publishedTime: "2026-11-29T10:00:00+01:00",
    modifiedTime: "2026-12-12T22:00:00+01:00",
    authors: ["Marseille Fight Club"],
    images: [
      {
        url: "https://marseillefightclub.com/images/press/lorenzo_2.jpg",
        width: 900,
        height: 1200,
        alt: "Lorenzo Navarro pose dans la cage avec sa ceinture Cage Warriors Academy aux côtés de Jean-Michel Foissard et de son équipe après sa victoire au CWSE 43 à Colchester.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lorenzo Navarro bat Bradley Bunn au CWSE 43 | Marseille Fight Club",
    description:
      "TKO au 1er round (2:07) pour Lorenzo Navarro contre Bradley Bunn le 28 novembre 2026 à Colchester lors du Cage Warriors Academy South East 43.",
    images: ["https://marseillefightclub.com/images/press/lorenzo_2.jpg"],
  },
};

export default function LorenzoNavarroCwse43Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "CWSE 43 : Lorenzo Navarro bat Bradley Bunn au premier round et confirme à Colchester",
    description:
      "Le 28 novembre 2026 à Colchester, Lorenzo Navarro bat Bradley Bunn par TKO au 1er round (2 min 07 s) au CWSE 43 et décroche la ceinture amateur des poids mouches.",
    inLanguage: "fr-FR",
    datePublished: "2026-11-29T10:00:00+01:00",
    dateModified: "2026-12-12T22:00:00+01:00",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://marseillefightclub.com/actualite/lorenzo-navarro-cwse-43-victoire-bradley-bunn",
    },
    image: ["https://marseillefightclub.com/images/press/lorenzo_2.jpg"],
    author: {
      "@type": "Organization",
      name: "Marseille Fight Club",
      url: "https://marseillefightclub.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Marseille Fight Club",
      url: "https://marseillefightclub.com",
      logo: {
        "@type": "ImageObject",
        url: "https://marseillefightclub.com/LogoGorill.jpg",
      },
    },
    about: [
      {
        "@type": "Person",
        name: "Lorenzo Navarro",
      },
      {
        "@type": "Person",
        name: "Bradley Bunn",
        alternateName: "The Bullet",
      },
      {
        "@type": "SportsOrganization",
        name: "Marseille Fight Club",
        url: "https://marseillefightclub.com",
      },
      {
        "@type": "SportsEvent",
        name: "Cage Warriors Academy South East 43",
        startDate: "2026-11-28",
        location: {
          "@type": "Place",
          name: "Charter Hall",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Colchester",
            addressCountry: "GB",
          },
        },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-mfc-dark pt-36 sm:pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Navigation */}
        <div className="mb-4 sm:mb-4">
          <Link
            href="/actualite"
            className="inline-flex items-center text-mfc-red hover:text-white transition-colors duration-300 font-oswald tracking-widest uppercase text-sm"
          >
            <ArrowLeft className="mr-2" size={18} />
            Retour aux articles
          </Link>
        </div>

        {/* Header Image with Title Straddling */}
        <div>
          <div className="relative w-full h-[520px] sm:h-[680px] md:h-[820px] rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl group">
            <Image
              src="/images/press/lorenzo_2.jpg"
              alt="Lorenzo Navarro pose dans la cage avec sa ceinture Cage Warriors Academy aux côtés de Jean-Michel Foissard et de son équipe après sa victoire au CWSE 43 à Colchester."
              fill
              sizes="(max-width: 768px) 100vw, 896px"
              style={{ objectFit: "contain" }}
              className="object-contain object-center transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>
          </div>

          <header className="relative -mt-28 sm:-mt-32 md:-mt-36 px-2 sm:px-6 z-20 mb-8 sm:mb-12">
            <div className="flex flex-wrap gap-2.5 mb-3 sm:mb-4">
              <span className="px-3 py-1 bg-mfc-red text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded shadow-lg">
                CWSE 43
              </span>
              <span className="px-3 py-1 bg-black/70 text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded border border-white/20 shadow-lg">
                Titre Amateur Poids Mouches
              </span>
              <span className="px-3 py-1 bg-black/70 text-gray-300 text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded border border-white/20 shadow-lg">
                Flyweight (−56,7 kg)
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-oswald font-bold text-white uppercase tracking-tight leading-tight mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,1)] [text-shadow:_0_4px_28px_rgb(0_0_0_/_95%)]">
              CWSE 43 : Lorenzo Navarro bat Bradley Bunn au premier round et confirme à Colchester
            </h1>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-gray-300 font-inter text-xs sm:text-sm uppercase tracking-widest drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">
              <span className="text-white font-medium">28 novembre 2026</span>
              <span className="w-4 h-px bg-white/40"></span>
              <span>Par la rédaction Marseille Fight Club</span>
            </div>
          </header>
        </div>

        {/* Article Content */}
        <article className="prose prose-invert prose-lg max-w-none font-inter text-gray-300 leading-relaxed">
          <p className="lead text-xl text-white font-medium mb-12 border-l-4 border-mfc-red pl-6">
            Le 28 novembre 2026, au Charter Hall de Colchester en Angleterre, Lorenzo Navarro a signé une nouvelle victoire expéditive lors du Cage Warriors Academy South East 43 (CWSE 43). Opposé au Britannique Bradley Bunn pour la ceinture amateur des poids mouches (−56,7 kg), le combattant du{" "}
            <Link href="/club" className="text-mfc-red hover:underline">
              Marseille Fight Club
            </Link>{" "}
            s&apos;est imposé par KO technique dès le premier round, à 2 minutes et 7 secondes, confirmant sa progression sur la scène amateur européenne.
          </p>

          {/* Fiche repère */}
          <div className="not-prose my-12 bg-mfc-gray p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-mfc-red/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="flex items-center space-x-3 mb-6 border-b border-white/10 pb-4">
              <Shield className="text-mfc-red" size={28} />
              <h2 className="text-2xl font-oswald uppercase font-bold text-white tracking-wide">
                Fiche repère du combat
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Combattant</p>
                <p className="text-white font-bold text-base flex items-center">
                  <User size={16} className="text-mfc-red mr-2" /> Lorenzo Navarro
                </p>
              </div>
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Adversaire</p>
                <p className="text-white font-bold text-base">Bradley « The Bullet » Bunn</p>
              </div>
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Catégorie &amp; Statut</p>
                <p className="text-white font-bold text-base">Poids mouches (−56,7 kg) · Amateur</p>
              </div>
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Événement &amp; Lieu</p>
                <p className="text-white font-bold text-base">CWSE 43 · Colchester (Angleterre)</p>
              </div>
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Date</p>
                <p className="text-white font-bold text-base">28 novembre 2026</p>
              </div>
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Résultat officiel</p>
                <p className="text-mfc-red font-bold text-base flex items-center">
                  <Award size={16} className="text-mfc-red mr-1.5" /> KO/TKO (R1, 2 min 07 s)
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            Lorenzo Navarro face à Bradley Bunn au CWSE 43
          </h2>
          <p>
            Le Cage Warriors Academy South East (CWSE) fait partie des circuits de développement officiels de l&apos;organisation britannique Cage Warriors, l&apos;une des références historiques du MMA en Europe. Organisé au Charter Hall de Colchester, ce gala réunit des combattants amateurs confirmés ainsi que des affiches professionnelles, dans un format pensé pour préparer la relève aux exigences du haut niveau.
          </p>
          <p>
            Sept mois après un premier passage remarqué dans cette même salle anglaise, Lorenzo Navarro retrouvait la cage du CWSE le 28 novembre 2026. L&apos;enjeu était clairement établi sur la carte officielle publiée par l&apos;organisation : le titre vacant amateur des poids mouches (<em>CWSE Flyweight Championship</em>), disputé dans la limite des 125 livres, soit 56,7 kg.
          </p>
          <p>
            Face au Français se présentait un adversaire évoluant à domicile : le Britannique Bradley « The Bullet » Bunn, licencié au club Silverbacks MMA. Habitué des circuits amateurs outre-Manche — avec des apparitions remarquées dans des promotions britanniques telles que Lion Fighting Championships, Fusion Fighting Championship ou Market Mayhem —, Bunn représentait un test sérieux sur le sol anglais.
          </p>
          <p>
            Il convient de situer avec précision la portée de ce rendez-vous. Le titre remporté à Colchester est une ceinture de MMA amateur, distincte d&apos;un titre professionnel. À ce stade de développement, s&apos;imposer à l&apos;étranger sur un plateau relevé et structuré comme celui du Cage Warriors Academy constitue néanmoins un marqueur sportif solide.
          </p>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            Le déroulement du combat
          </h2>
          <p>
            Les résultats officiels publiés par le Cage Warriors Academy confirment une issue rapide et nette en faveur du combattant marseillais. Lorenzo Navarro n&apos;a pas laissé le combat s&apos;installer dans la durée face à son adversaire britannique.
          </p>
          <p>
            Engagé dès le premier round, l&apos;affrontement s&apos;est conclu sur des frappes aux poings. Mis en difficulté par la précision et l&apos;impact du Français, Bradley Bunn n&apos;a pas pu poursuivre, conduisant l&apos;arbitre à interrompre la rencontre.
          </p>

          <div className="not-prose text-xl text-white font-bold text-center bg-mfc-red/10 border border-mfc-red/30 py-5 my-10 rounded-xl shadow-lg px-4">
            <span className="block text-xs uppercase tracking-widest text-mfc-red mb-1 font-oswald">
              Résultat officiel — CWSE 43 (Poids mouches amateur)
            </span>
            Lorenzo Navarro bat Bradley Bunn par KO/TKO (coups de poing) à 2 minutes et 7 secondes du 1er round.
          </div>

          <p>
            En MMA, un KO technique (TKO) intervient lorsque l&apos;arbitre arrête le combat parce qu&apos;un combattant n&apos;est plus en mesure de se défendre efficacement face aux frappes adverses. En bouclant son combat en un peu plus de deux minutes, Navarro confirme sa capacité à faire la différence debout, un domaine directement nourri par son bagage en sports pieds-poings.
          </p>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            La remise du titre et les images d&apos;après-combat
          </h2>
          <p>
            À l&apos;issue de la rencontre au Charter Hall, Lorenzo Navarro a posé dans la cage avec la ceinture dorée du Cage Warriors Academy sur l&apos;épaule, entouré de son encadrement, dont l&apos;entraîneur principal du Marseille Fight Club,{" "}
            <Link href="/coachs" className="text-mfc-red hover:underline">
              Jean-Michel Foissard
            </Link>
            .
          </p>
          <p>
            Cette image prise dans l&apos;enceinte britannique témoigne de la satisfaction mesurée du clan marseillais après un déplacement parfaitement négocié. Aucune vidéo publique de la remise protocolaire ni déclaration officielle complète d&apos;après-combat n&apos;ayant été diffusée en ligne à la suite du gala, les réactions détaillées du combattant et de son coin à chaud ne sont pas retranscrites ici.
          </p>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            Le parcours de Lorenzo Navarro et son lien avec Marseille
          </h2>
          <p>
            Originaire du secteur de Saint-Victoret et Vitrolles, dans les Bouches-du-Rhône, Lorenzo Navarro s&apos;est d&apos;abord fait remarquer en kick-boxing avant de s&apos;orienter vers les arts martiaux mixtes. Formé notamment auprès du Team Payan dans les disciplines pieds-poings, il s&apos;est bâti un palmarès solide, marqué par deux titres de champion d&apos;Europe WAKO ainsi qu&apos;une victoire en Coupe du Monde de kick-boxing. Son parcours lui a également valu d&apos;être mis à l&apos;honneur lors des Trophées du Sport de Vitrolles.
          </p>
          <p>
            Sa transition vers le MMA s&apos;est structurée au sein du{" "}
            <Link href="/club" className="text-mfc-red hover:underline">
              Marseille Fight Club
            </Link>
            , dans le 10e arrondissement de Marseille, sous la conduite de{" "}
            <Link href="/coachs" className="text-mfc-red hover:underline">
              Jean-Michel Foissard
            </Link>
            , fondateur du club. Interrogé par le média local Maritima sur ce passage du ring à la cage, le combattant résumait déjà son engagement en une formule directe : « La cage, c&apos;est ma maison principale ».
          </p>
          <p>
            Après des apparitions sur le circuit français, notamment au Duel Fighting, Lorenzo Navarro a franchi un cap en 2026 sur la scène britannique. Le 18 avril 2026, lors du{" "}
            <Link
              href="/actualite/lorenzo-navarro-cage-warriors-title"
              className="text-mfc-red hover:underline"
            >
              CWSE 41 à Colchester
            </Link>
            , il avait déjà remporté un combat de championnat amateur chez les poids mouches en stoppant Siyovush Davlatov dès la première reprise. Son succès face à Bradley Bunn sept mois plus tard s&apos;inscrit dans cette même continuité : deux déplacements en Angleterre en 2026, deux victoires par arrêt dès le premier round.
          </p>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            Quelle suite pour le combattant marseillais ?
          </h2>
          <p>
            À ce jour, ni le Cage Warriors Academy ni l&apos;entourage du combattant n&apos;ont annoncé de prochaine date officielle ou d&apos;adversaire pour Lorenzo Navarro. Si le prochain gala de l&apos;organisation, le CWSE 44, est programmé au printemps 2027 à Colchester, aucune présence du Français n&apos;y est confirmée à ce stade.
          </p>
          <p>
            Sur le plan sportif, cette deuxième victoire rapide en Angleterre offre toutefois une base précieuse pour la suite de son parcours amateur. Enchaîner des succès à l&apos;extérieur, face à des combattants aguerris et dans des combats à enjeu de ceinture, permet d&apos;accumuler de l&apos;expérience dans la gestion des déplacements, de la coupe de poids et de la pression d&apos;un gala étranger.
          </p>
          <p>
            Ce résultat prolonge aussi la dynamique collective observée au Marseille Fight Club durant l&apos;automne 2026, marquée chez les amateurs comme chez les professionnels par la médaille d&apos;argent mondiale de{" "}
            <Link
              href="/actualite/kenza-elkihel-vice-championne-du-monde-immaf-2026"
              className="text-mfc-red hover:underline"
            >
              Kenza Elkihel aux Championnats du Monde IMMAF
            </Link>{" "}
            et le sacre d&apos;
            <Link
              href="/actualite/ylies-djiroun-champion-pfl-mena-2026"
              className="text-mfc-red hover:underline"
            >
              Ylies Djiroun au PFL MENA 12
            </Link>
            .
          </p>

          {/* Conclusion */}
          <div className="not-prose my-12 border-t border-b border-white/10 py-8 text-center sm:text-left">
            <h2 className="text-2xl font-oswald uppercase text-white font-bold mb-4">
              Une étape solide sur la scène européenne amateur
            </h2>
            <p className="text-gray-300 font-inter text-base leading-relaxed">
              En dominant Bradley Bunn au premier round lors du CWSE 43 à Colchester, Lorenzo Navarro confirme que son premier succès d&apos;avril 2026 n&apos;avait rien d&apos;isolé. Fort de son bagage en kick-boxing et du cadre quotidien du Marseille Fight Club, le poids mouche marseillais avance étape par étape, avec la régularité et la sobriété des athlètes qui construisent durablement leur place en MMA.
            </p>
          </div>
        </article>

        <footer className="mt-16 pt-8 border-t border-white/10 flex justify-between items-center">
          <div className="text-gray-500 text-[10px] font-inter uppercase tracking-widest">
            © 2026 Marseille Fight Club — Rédaction Sportive Officielle
          </div>
        </footer>
      </div>
    </main>
  );
}
