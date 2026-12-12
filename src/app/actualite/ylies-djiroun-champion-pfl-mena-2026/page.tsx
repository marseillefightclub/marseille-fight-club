import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Award, Shield, User } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ylies Djiroun champion du PFL MENA 2026 : victoire contre Mohammad Fahmi | Marseille Fight Club",
  description:
    "Le 11 décembre 2026 à Al Khobar, Ylies Djiroun soumet Mohammad Fahmi au 2e round (guillotine) au PFL MENA 12 et remporte le titre poids légers et 100 000 $.",
  keywords:
    "Ylies Djiroun, Ylies Djiroun PFL MENA 12, Ylies Djiroun Mohammad Fahmi, Ylies Djiroun champion PFL MENA 2026, PFL MENA 12 résultats, Marseille Fight Club, Jean-Michel Foissard, MMA Marseille",
  alternates: {
    canonical: "https://marseillefightclub.com/actualite/ylies-djiroun-champion-pfl-mena-2026",
  },
  openGraph: {
    title: "PFL MENA 12 : Ylies Djiroun soumet Mohammad Fahmi et remporte le tournoi des poids légers",
    description:
      "Victoire par soumission (étranglement guillotine, R2 à 2:28) d'Ylies Djiroun face à Mohammad Fahmi au PFL MENA 12 à Al Khobar. Compte rendu complet par le Marseille Fight Club.",
    url: "https://marseillefightclub.com/actualite/ylies-djiroun-champion-pfl-mena-2026",
    type: "article",
    publishedTime: "2026-12-12T10:30:00+01:00",
    modifiedTime: "2026-12-12T10:30:00+01:00",
    authors: ["Marseille Fight Club"],
    images: [
      {
        url: "https://marseillefightclub.com/images/press/djirounFinalWinner.jpg",
        width: 1080,
        height: 1350,
        alt: "Ylies Djiroun pose avec la ceinture de champion des poids légers du PFL MENA 12 et le drapeau algérien après sa victoire contre Mohammad Fahmi le 11 décembre 2026 à Al Khobar.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ylies Djiroun champion PFL MENA 2026 | Marseille Fight Club",
    description:
      "Ylies Djiroun soumet Mohammad Fahmi au 2e round (guillotine) au PFL MENA 12 à Al Khobar et décroche la ceinture des poids légers.",
    images: ["https://marseillefightclub.com/images/press/djirounFinalWinner.jpg"],
  },
};

export default function YliesDjirounChampionPflMena2026Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline:
      "PFL MENA 12 : Ylies Djiroun soumet Mohammad Fahmi et remporte le tournoi des poids légers",
    description:
      "Le 11 décembre 2026 à Al Khobar, Ylies Djiroun soumet Mohammad Fahmi au 2e round (guillotine) au PFL MENA 12 et remporte le titre poids légers et 100 000 $.",
    inLanguage: "fr-FR",
    datePublished: "2026-12-12T10:30:00+01:00",
    dateModified: "2026-12-12T10:30:00+01:00",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://marseillefightclub.com/actualite/ylies-djiroun-champion-pfl-mena-2026",
    },
    image: ["https://marseillefightclub.com/images/press/djirounFinalWinner.jpg"],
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
        name: "Ylies Djiroun",
        alternateName: "Broly",
      },
      {
        "@type": "Person",
        name: "Mohammad Fahmi",
        alternateName: "Soulkeeper",
      },
      {
        "@type": "SportsOrganization",
        name: "Marseille Fight Club",
        url: "https://marseillefightclub.com",
      },
      {
        "@type": "SportsEvent",
        name: "PFL MENA 12",
        startDate: "2026-12-11",
        location: {
          "@type": "Place",
          name: "Dhahran Expo",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Al Khobar",
            addressCountry: "SA",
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
              src="/images/press/djirounFinalWinner.jpg"
              alt="Ylies Djiroun pose avec la ceinture de champion des poids légers du PFL MENA 12 et le drapeau algérien après sa victoire contre Mohammad Fahmi le 11 décembre 2026 à Al Khobar."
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
                PFL MENA 12
              </span>
              <span className="px-3 py-1 bg-black/70 text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded border border-white/20 shadow-lg">
                Champion Poids Légers
              </span>
              <span className="px-3 py-1 bg-black/70 text-gray-300 text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded border border-white/20 shadow-lg">
                Lightweight (−70,3 kg)
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-oswald font-bold text-white uppercase tracking-tight leading-tight mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,1)] [text-shadow:_0_4px_28px_rgb(0_0_0_/_95%)]">
              PFL MENA 12 : Ylies Djiroun soumet Mohammad Fahmi et remporte le tournoi des poids légers
            </h1>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-gray-300 font-inter text-xs sm:text-sm uppercase tracking-widest drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">
              <span className="text-white font-medium">12 décembre 2026</span>
              <span className="w-4 h-px bg-white/40"></span>
              <span>Par la rédaction Marseille Fight Club</span>
            </div>
          </header>
        </div>

        {/* Article Content */}
        <article className="prose prose-invert prose-lg max-w-none font-inter text-gray-300 leading-relaxed">
          <div className="border-l-4 border-mfc-red pl-6 mb-12 space-y-4">
            <p className="lead text-xl text-white font-medium m-0">
              Le 11 décembre 2026, au Dhahran Expo d&apos;Al Khobar, en Arabie saoudite, Ylies « Broly » Djiroun a remporté la finale du tournoi des poids légers du PFL MENA 2026. Le Marseillais a soumis l&apos;Irakien Mohammad Fahmi avec une guillotine au deuxième round.
            </p>
            <p className="text-lg text-gray-200 font-normal m-0">
              À 34 ans, le combattant formé au{" "}
              <Link href="/club" className="text-mfc-red hover:underline">
                Marseille Fight Club
              </Link>{" "}
              décroche ainsi la ceinture régionale et les 100 000 dollars promis au vainqueur. Pour arriver jusqu&apos;au titre, il a remporté ses trois combats du tournoi avant la fin du temps réglementaire.
            </p>
          </div>

          {/* Fiche repère */}
          <div className="not-prose my-12 bg-mfc-gray p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-mfc-red/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="flex items-center space-x-3 mb-6 border-b border-white/10 pb-4">
              <Shield className="text-mfc-red" size={28} />
              <h2 className="text-2xl font-oswald uppercase font-bold text-white tracking-wide">
                Fiche repère : Ylies « Broly » Djiroun
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Âge</p>
                <p className="text-white font-bold text-base flex items-center">
                  <User size={16} className="text-mfc-red mr-2" /> 34 ans
                </p>
              </div>
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Catégorie</p>
                <p className="text-white font-bold text-base">Poids légers, −70,3 kg (155 lbs)</p>
              </div>
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Bilan professionnel</p>
                <p className="text-white font-bold text-base">27 victoires, 9 défaites</p>
              </div>
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Victoires par soumission</p>
                <p className="text-white font-bold text-base">13</p>
              </div>
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Victoires par KO/TKO</p>
                <p className="text-white font-bold text-base">5</p>
              </div>
              <div>
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Club formateur</p>
                <p className="text-white font-bold text-base">Marseille Fight Club (MFC)</p>
              </div>
              <div className="sm:col-span-2 md:col-span-3 pt-2 border-t border-white/10">
                <p className="text-gray-400 uppercase text-xs tracking-widest font-oswald mb-1">Titre en 2026</p>
                <p className="text-mfc-red font-bold text-base flex items-center">
                  <Award size={16} className="text-mfc-red mr-1.5" /> Champion du tournoi PFL MENA des poids légers
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            Une saison 2026 qui se termine en beauté
          </h2>
          <p>
            Le vendredi 11 décembre 2026, lors du PFL MENA 12, organisé au Dhahran Expo, le combattant marseillais a terminé une saison parfaite dans le tournoi des poids légers. Il a gagné ses trois combats sans laisser les juges décider du résultat.
          </p>
          <p>
            En finale, il retrouvait Mohammad « Soulkeeper » Fahmi, un combattant irakien installé à Dubaï. Fahmi avait déjà atteint la finale du tournoi en 2025, dans la même enceinte en Arabie saoudite.
          </p>
          <p>
            Pour Djiroun, l&apos;enjeu était important : après plus de quinze ans de carrière professionnelle, il pouvait enfin ajouter un titre majeur à son palmarès. Depuis mai, il avait montré qu&apos;il était capable de terminer ses combats rapidement, sans avoir besoin d&apos;attendre la décision des juges.
          </p>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            Trois combats, trois victoires avant la limite
          </h2>
          <p>
            Pour comprendre la performance de Ylies Djiroun, il faut revenir sur les trois étapes qui l&apos;ont mené au titre. Le tournoi réunissait huit combattants des poids légers, avec une place en finale à gagner à chaque étape.
          </p>

          <h3 className="text-2xl font-oswald font-bold text-white uppercase mt-10 mb-4 tracking-wide">
            Quart de finale : il fait tomber le champion en titre
          </h3>
          <p>
            Le 24 mai 2026, à la Coca-Cola Arena de Dubaï, Djiroun faisait son entrée dans le tournoi lors du PFL MENA 9, baptisé <em>Pride of Arabia</em>.
          </p>
          <p>
            Son adversaire était Salah Eddine Hamli, le champion du PFL MENA 2025. Hamli était encore invaincu et avait soumis Mohammad Fahmi en finale de l&apos;édition précédente.
          </p>
          <p>
            Le tirage était donc difficile pour le Marseillais. Mais Djiroun n&apos;a pas laissé son adversaire prendre le dessus. Il s&apos;est imposé par TKO dès le premier round, grâce à ses frappes, et a décroché sa place en demi-finale.
          </p>

          <h3 className="text-2xl font-oswald font-bold text-white uppercase mt-10 mb-4 tracking-wide">
            Demi-finale : un changement d&apos;adversaire de dernière minute
          </h3>
          <p>
            Le 2 octobre 2026, à Riyad, le PFL MENA 11 accueillait les demi-finales.
          </p>
          <p>
            Djiroun devait initialement affronter l&apos;Égyptien Basel Ahmed Shalaan. Mais ce dernier n&apos;a pas respecté la limite de poids lors de la pesée, organisée la veille du combat.
          </p>
          <p>
            L&apos;organisation a alors fait appel à Assem Ghanem, un jeune combattant égyptien qui affichait un bilan de sept victoires pour aucune défaite. Il avait dû renoncer à son quart de finale contre Fahmi à cause d&apos;une blessure.
          </p>
          <p>
            Malgré ce changement de dernière minute, Djiroun est resté concentré. Il a de nouveau gagné par TKO au premier round, cette fois après 3 minutes et 6 secondes de combat.
          </p>

          <h3 className="text-2xl font-oswald font-bold text-white uppercase mt-10 mb-4 tracking-wide">
            De son côté, Fahmi gagne sa place en finale
          </h3>
          <p>
            Mohammad Fahmi a suivi un parcours différent.
          </p>
          <p>
            Après le forfait médical d&apos;Assem Ghanem avant le quart de finale à Dubaï, l&apos;Irakien s&apos;est directement retrouvé qualifié pour les demi-finales.
          </p>
          <p>
            À Riyad, il a ensuite affronté Ahmed El Sisy, qui avait éliminé Harda Karim en quart de finale. Fahmi a remporté le combat par décision unanime des juges, avec des scores de 29-28, 29-28 et 30-27.
          </p>
          <p>
            Il retrouvait donc Djiroun en finale, avec l&apos;objectif de remporter enfin le tournoi après son échec en 2025.
          </p>

          <h3 className="text-2xl font-oswald font-bold text-white uppercase mt-10 mb-4 tracking-wide">
            Le parcours de Djiroun jusqu&apos;au titre
          </h3>

          {/* Tableau récapitulatif du parcours */}
          <div className="not-prose my-8 overflow-x-auto rounded-xl border border-white/10 bg-black/40 shadow-2xl">
            <table className="w-full min-w-[600px] text-left text-sm text-gray-300">
              <thead className="bg-mfc-gray text-white font-oswald uppercase text-xs tracking-wider border-b border-white/10">
                <tr>
                  <th scope="col" className="px-4 sm:px-5 py-3.5 sm:py-4">Étape</th>
                  <th scope="col" className="px-4 sm:px-5 py-3.5 sm:py-4">Adversaire</th>
                  <th scope="col" className="px-4 sm:px-5 py-3.5 sm:py-4">Événement et date</th>
                  <th scope="col" className="px-4 sm:px-5 py-3.5 sm:py-4">Résultat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-light">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4 font-medium text-white">Quart de finale</td>
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4">Salah Eddine Hamli</td>
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4">PFL MENA 9, Dubaï, 24 mai 2026</td>
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4">TKO, round 1, 4 min 20 s</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4 font-medium text-white">Demi-finale</td>
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4">Assem Ghanem</td>
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4">PFL MENA 11, Riyad, 2 octobre 2026</td>
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4">TKO, round 1, 3 min 06 s</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors bg-mfc-red/10">
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4 font-bold text-white flex items-center">
                    <Award size={16} className="text-mfc-red mr-2 shrink-0" /> Finale
                  </td>
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4 font-medium text-white">Mohammad Fahmi</td>
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4">PFL MENA 12, Al Khobar, 11 décembre 2026</td>
                  <td className="px-4 sm:px-5 py-3.5 sm:py-4 font-medium text-white">
                    Soumission par guillotine, round 2, 2 min 28 s
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            La finale : Djiroun piège Fahmi avec sa spécialité
          </h2>
          <p>
            Cette finale opposait deux combattants expérimentés, mais aux parcours différents.
          </p>
          <p>
            D&apos;un côté, Ylies Djiroun, un vétéran qui compte 36 combats professionnels et qui sait aussi bien frapper que soumettre ses adversaires. De l&apos;autre, Mohammad Fahmi, un spécialiste du grappling, avec sept victoires pour une défaite, bien décidé à ne pas perdre une deuxième finale consécutive.
          </p>

          <h3 className="text-2xl font-oswald font-bold text-white uppercase mt-10 mb-4 tracking-wide">
            Un premier round sans prise de risque excessive
          </h3>
          <p>
            Pendant les cinq premières minutes, les deux combattants sont principalement restés debout.
          </p>
          <p>
            Ils ont observé leurs déplacements, testé leurs distances et cherché à comprendre le jeu de l&apos;autre. Fahmi a essayé d&apos;imposer son rythme dans les échanges de coups, mais aucun des deux hommes n&apos;a réussi à prendre un avantage décisif.
          </p>
          <p>
            La véritable action est arrivée au deuxième round.
          </p>

          <h3 className="text-2xl font-oswald font-bold text-white uppercase mt-10 mb-4 tracking-wide">
            La guillotine qui change tout
          </h3>
          <p>
            Alors que le combat restait disputé, Mohammad Fahmi a décidé d&apos;amener Djiroun au sol. L&apos;Irakien cherchait à utiliser ses qualités de grappler pour prendre le dessus.
          </p>
          <p>
            Mais cette décision lui a aussi donné une ouverture.
          </p>
          <p>
            Pendant la transition au sol, Djiroun a saisi la tête de son adversaire et a verrouillé une guillotine, un étranglement qui consiste à bloquer le cou avec les bras.
          </p>
          <p>
            Le Marseillais ne s&apos;est pas contenté de défendre sa position sur le dos. Il a renversé Fahmi pour mieux contrôler la prise et augmenter la pression.
          </p>
          <p>
            Fahmi n&apos;a pas réussi à se dégager. Il a finalement tapé pour signaler son abandon, et l&apos;arbitre Sam Amidi a immédiatement arrêté le combat.
          </p>

          <div className="not-prose text-xl text-white font-bold text-center bg-mfc-red/10 border border-mfc-red/30 py-5 my-10 rounded-xl shadow-lg px-4">
            <span className="block text-xs uppercase tracking-widest text-mfc-red mb-1 font-oswald">
              Résultat officiel
            </span>
            Ylies Djiroun bat Mohammad Fahmi par soumission, guillotine, au deuxième round, à 2 min 28 s.
          </div>

          <p>
            Cette victoire a une saveur particulière. Après deux succès obtenus grâce à ses frappes, Djiroun a terminé la finale au sol, avec une technique qu&apos;il maîtrise parfaitement. Il a ainsi montré qu&apos;il pouvait gagner de plusieurs façons, même face à un adversaire réputé pour ses qualités au grappling.
          </p>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            Ylies « Broly » Djiroun : quinze ans de combats au plus haut niveau
          </h2>
          <p>
            Né le 17 mai 1992 et originaire des quartiers nord de Marseille, Ylies Djiroun n&apos;a pas construit sa carrière en quelques mois.
          </p>
          <p>
            Il a commencé les arts martiaux très jeune, avec le karaté, le taekwondo, la boxe française et le kickboxing, avant de découvrir le MMA à l&apos;adolescence.
          </p>
          <p>
            Son premier combat professionnel remonte au 29 octobre 2011. À seulement 19 ans, il avait battu Onise Gergedava par décision lors d&apos;un événement HFC.
          </p>
          <p>
            Depuis, il a accumulé les combats et les expériences sur plusieurs circuits internationaux. Son bilan atteint désormais 27 victoires pour 9 défaites.
          </p>
          <p>
            Parmi ses victoires, on compte cinq succès par KO ou TKO, neuf par décision et treize par soumission. Près d&apos;une victoire sur deux a donc été obtenue grâce à une technique de soumission. Il n&apos;a par ailleurs jamais perdu par soumission au cours de ses 36 combats professionnels.
          </p>

          <h3 className="text-2xl font-oswald font-bold text-white uppercase mt-10 mb-4 tracking-wide">
            Des États-Unis au Moyen-Orient, en passant par la France
          </h3>
          <p>
            <strong>La PFL américaine en 2019</strong>
          </p>
          <p>
            Ylies Djiroun a été l&apos;un des premiers combattants français à rejoindre la saison régulière de la PFL aux États-Unis. Il y a affronté des adversaires de haut niveau, dont Islam Mamedov et Loik Radzhabov. Il s&apos;est incliné de peu face aux deux hommes, chaque fois par décision partagée.
          </p>
          <p>
            <strong>La Brave Combat Federation</strong>
          </p>
          <p>
            Il a également marqué les esprits à la Brave CF, une organisation internationale de MMA. Il y a notamment battu Rakhman Makhazhiev par guillotine au troisième round en mars 2021, Olzhas Eskaraev par décision unanime en juin 2023 et Ananias Mulumba par soumission technique au premier round en mai 2024.
          </p>
          <p>
            <strong>Le retour sur le circuit français</strong>
          </p>
          <p>
            En France, il a remporté des combats contre Jason Ponet, lors du King of Fighters 3 en janvier 2024, puis contre Geraldo de Freitas Jr. à l&apos;ARES 27 en novembre 2024.
          </p>
          <p>
            Après sa défaite contre Josh O&apos;Connor à l&apos;ARES 31 en juin 2025, il a réagi le 9 janvier 2026 à l&apos;ARES 37 en soumettant Antonio Roberto par guillotine dès le premier round.
          </p>
          <p>
            Cette victoire a lancé une année 2026 exceptionnelle, conclue par quatre succès consécutifs avant la fin du temps réglementaire : à l&apos;ARES 37, puis lors des trois étapes du tournoi PFL MENA.
          </p>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            Que représente vraiment le titre PFL MENA ?
          </h2>
          <p>
            La Professional Fighters League développe sa présence à l&apos;international avec des compétitions régionales, dont le PFL MENA, destiné aux combattants du Moyen-Orient, d&apos;Afrique du Nord et de leurs diasporas.
          </p>
          <p>
            Le principe du tournoi est simple : huit combattants s&apos;affrontent dans un tableau à élimination directe. Pour devenir champion, il faut gagner trois combats successifs au cours de la même saison.
          </p>
          <p>
            Ce format impose donc de répondre présent à chaque étape. Une seule défaite suffit à mettre fin aux espoirs de titre.
          </p>
          <p>
            En remportant le tournoi des poids légers en 2026, Ylies Djiroun décroche la ceinture régionale et une prime de 100 000 dollars. Ce succès représente une reconnaissance importante après quinze années de carrière professionnelle.
          </p>
          <p>
            Il peut aussi lui ouvrir de nouvelles possibilités pour la suite, en renforçant sa position auprès des responsables de la ligue.
          </p>
          <p>
            Il faut toutefois rester précis : remporter le PFL MENA ne garantit pas automatiquement une place dans le tournoi mondial de la PFL ni un combat pour une autre ceinture. Pour cela, il faudra attendre une annonce officielle de l&apos;organisation.
          </p>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            « C&apos;est comme un Papa pour moi ! »
          </h2>
          <p>
            Derrière la réussite de Ylies « Broly » Djiroun se trouve un homme qui l&apos;accompagne depuis ses débuts :{" "}
            <Link href="/coachs" className="text-mfc-red hover:underline">
              Jean-Michel Foissard
            </Link>
            , fondateur du{" "}
            <Link href="/club" className="text-mfc-red hover:underline">
              Marseille Fight Club (MFC)
            </Link>
            , dans le 10e arrondissement de Marseille.
          </p>
          <p>
            Surnommé affectueusement « Papy », son coach a joué un rôle essentiel dans son parcours. Au fil des années, leur relation est devenue bien plus qu&apos;une simple relation entre un entraîneur et son combattant. Elle s&apos;est construite sur la confiance, la fidélité et un lien presque filial.
          </p>
          <p>
            Après sa victoire en finale du PFL MENA 12, Ylies Djiroun a rendu hommage à celui qui a toujours cru en lui :
          </p>
          <blockquote className="not-prose my-8 border-l-4 border-mfc-red bg-mfc-gray/60 pl-6 pr-5 py-5 rounded-r-xl text-xl text-white italic font-medium leading-relaxed shadow-lg">
            « La ceinture, je la gagne avec lui. Si il avait pas cru en moi, je ne serai pas là ce soir. »
          </blockquote>
          <p>
            Des mots simples, mais forts, qui témoignent de la place particulière qu&apos;occupe Jean-Michel Foissard dans la vie du champion marseillais.
          </p>

          <h2 className="text-3xl font-oswald font-bold text-white uppercase mt-16 mb-8 tracking-wider">
            Et maintenant, quelle suite pour le champion ?
          </h2>
          <p>
            À 34 ans, Ylies Djiroun termine 2026 dans une position idéale.
          </p>
          <p>
            Son bilan de 27 victoires pour 9 défaites et ses quatre succès consécutifs avant la limite lui donnent de solides arguments pour la suite de sa carrière.
          </p>
          <p>
            Il a battu Salah Eddine Hamli, ancien champion du tournoi, puis Assem Ghanem, avant de soumettre Mohammad Fahmi en finale. Trois adversaires, trois victoires, et aucune décision laissée aux juges.
          </p>
          <p>
            Pour le moment, la PFL n&apos;a annoncé ni calendrier pour la saison 2027 ni prochain adversaire pour son nouveau champion des poids légers.
          </p>
          <p>
            Plusieurs possibilités peuvent se présenter : défendre sa ceinture au PFL MENA, rejoindre une compétition internationale de la PFL ou accepter un nouveau combat important sur un autre circuit.
          </p>
          <p>
            Rien n&apos;est encore officiel. Mais Djiroun a fait ce qu&apos;il fallait dans la cage pour attirer l&apos;attention : il a remporté le tournoi et prouvé qu&apos;il restait capable de finir ses combats face à des adversaires de qualité.
          </p>

          {/* Conclusion */}
          <div className="not-prose my-12 border-t border-b border-white/10 py-8 text-center sm:text-left">
            <h2 className="text-2xl font-oswald uppercase text-white font-bold mb-4">
              Félicitations, champion !
            </h2>
            <div className="space-y-4 text-gray-300 font-inter text-base leading-relaxed">
              <p>
                Avec cette ceinture remportée en Arabie saoudite, Ylies « Broly » Djiroun ajoute l&apos;un des plus beaux succès de sa carrière à son palmarès.
              </p>
              <p>
                Pour le Marseille Fight Club, c&apos;est aussi une grande fierté de voir l&apos;un de ses combattants historiques atteindre ce niveau.
              </p>
              <p>
                Après quinze années de combats professionnels, le Marseillais peut enfin savourer son titre. Et cette victoire rappelle une chose : dans le MMA, le talent compte, mais le travail, la discipline et la persévérance peuvent faire toute la différence.
              </p>
              <p className="text-white font-bold">
                Ylies Djiroun est champion du PFL MENA 2026. Marseille peut être fier de son combattant.
              </p>
            </div>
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
