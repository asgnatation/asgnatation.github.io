/* =====================================================================
   CONTENU DU SITE — AS GOURNAY NATATION
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour mettre à jour le site :
   horaires, tarifs, actus, prochaine compétition, équipe, liens...
   Règles simples :
     - garder les guillemets "..." autour des textes
     - garder les virgules entre les éléments
     - les dates s'écrivent "AAAA-MM-JJ" (ex : "2026-11-11")
   ===================================================================== */

window.CLUB = {

  saison: "2026-2027",

  /* Bandeau d'information en haut du site (fermeture de piscine, etc.)
     Mettre actif: true pour l'afficher, false pour le cacher. */
  alerte: {
    actif: false,
    texte: "Piscine fermée le jeudi 12 novembre : pas d'entraînement ce soir-là."
  },

  contact: {
    email: "asgnatation76220@gmail.com",
    telephone: "06 15 54 59 99",
    adresse: "Piscine municipale, avenue des Aulnaies",
    ville: "76220 Gournay-en-Bray",
    instagram: "https://www.instagram.com/asg.natation/",
    facebook: "https://facebook.com/asgnatation",
    inscription: "https://docs.google.com/forms/d/e/1FAIpQLSe1ZkYMv3dCR8Eww5ALX32KMcwuMmgLUw5mFazryrNyenA-6g/viewform"
  },

  chiffres: [
    { valeur: 107, suffixe: "", label: "licenciés cette saison" },
    { valeur: 6, suffixe: "", label: "groupes, du loisir à la compète" },
    { valeur: 5, suffixe: "", label: "jours d'entraînement par semaine" },
    { valeur: 25, suffixe: " m", label: "le bassin sportif" },
    { valeur: 15, suffixe: " m", label: "le bassin d'apprentissage, pour l'animation et la pédagogie" },
    { valeur: 1, suffixe: "", label: "pentaglisse, pour les temps forts" }
  ],

  /* Groupes et horaires. jour : lun, mar, mer, jeu, ven, sam
     debut / fin au format "18h30". note : texte optionnel. */
  groupes: [
    {
      id: "jeunes", filiere: "loisirs", nom: "Jeunes", public: "Nés en 2015 et après", naissanceMin: 2015, naissanceMax: null,
      tarif: 185, seances: "2 séances au choix",
      description: "Apprendre à bien nager les 4 nages et prendre goût à l'eau, à son rythme.",
      creneaux: [
        { jour: "mar", debut: "17h", fin: "18h" },
        { jour: "mer", debut: "13h", fin: "14h" },
        { jour: "sam", debut: "10h", fin: "11h" }
      ]
    },
    {
      id: "ados", filiere: "loisirs", nom: "Ados", public: "Nés de 2009 à 2014", naissanceMin: 2009, naissanceMax: 2014,
      tarif: 185, seances: "2 séances",
      description: "Se perfectionner, garder la forme et nager entre potes, sans pression du chrono.",
      creneaux: [
        { jour: "mer", debut: "18h", fin: "19h" },
        { jour: "sam", debut: "11h", fin: "12h" }
      ]
    },
    {
      id: "adultes-loisirs", filiere: "loisirs", nom: "Adultes", public: "Nés en 2008 et avant", naissanceMin: null, naissanceMax: 2008,
      tarif: 205, seances: "2 à 3 séances",
      description: "Reprendre, progresser en technique ou simplement enchaîner les longueurs.",
      creneaux: [
        { jour: "mar", debut: "19h45", fin: "20h45" },
        { jour: "mer", debut: "13h", fin: "14h", note: "en libre" },
        { jour: "jeu", debut: "20h", fin: "21h" }
      ]
    },
    {
      id: "groupe-1", filiere: "competition", nom: "Groupe 1", public: "Nés en 2015 et après", naissanceMin: 2015, naissanceMax: null,
      tarif: 215, seances: "3 séances",
      description: "Les jeunes compétiteurs : départs, virages, et les premiers chronos qui tombent.",
      creneaux: [
        { jour: "lun", debut: "18h", fin: "19h15" },
        { jour: "mer", debut: "19h", fin: "20h" },
        { jour: "jeu", debut: "18h", fin: "19h15" }
      ]
    },
    {
      id: "groupe-2", filiere: "competition", nom: "Groupe 2", public: "Nés de 2003 à 2014", naissanceMin: 2003, naissanceMax: 2014,
      tarif: 225, seances: "3 séances",
      description: "Ados et jeunes adultes : volume, technique fine et objectifs départementaux, régionaux, voire plus haut.",
      creneaux: [
        { jour: "lun", debut: "18h30", fin: "20h" },
        { jour: "mer", debut: "19h", fin: "20h30" },
        { jour: "jeu", debut: "18h30", fin: "20h" }
      ]
    },
    {
      id: "adultes-competition", filiere: "competition", nom: "Adultes", public: "Nés en 2002 et avant", naissanceMin: null, naissanceMax: 2002,
      tarif: 225, seances: "3 à 4 séances",
      description: "Pour les adultes qui veulent un vrai plan d'entraînement, en bassin comme en eau libre.",
      creneaux: [
        { jour: "lun", debut: "19h", fin: "20h", note: "compétiteurs uniquement" },
        { jour: "mar", debut: "19h", fin: "20h30" },
        { jour: "mer", debut: "13h", fin: "14h", note: "en libre" },
        { jour: "jeu", debut: "19h15", fin: "20h45" }
      ]
    }
  ],

  /* ÉVÉNEMENTS ET COMPÉTITIONS À VENIR
     Le site affiche automatiquement le PROCHAIN événement (avec compte à rebours)
     et liste les suivants. Une fois la date passée, il disparaît tout seul.
     Pour en ajouter un : copier un bloc { ... }, le coller dans la liste et changer les infos.
       type     : "competition" ou "evenement"
       date     : "AAAA-MM-JJ"      heure : "HH:MM"
       dateFin  : "AAAA-MM-JJ" (facultatif, pour un événement sur plusieurs jours)
       lienLive : lien du live FFN (programme et résultats). Laisser "" tant que la FFN ne l'a pas publié. */
  evenements: [
    {
      type: "competition",
      nom: "Compétition jeunes au Havre",
      date: "2026-11-11",
      heure: "09:00",
      lieu: "Le Havre",
      public: "Réservée aux nageurs nés de 2015 à 2019",
      lienLive: "https://www.liveffn.com/cgi-bin/startlist.php?competition=95051&langue=fra&go=detail&action=structure&structure=1873"
    },
    {
      type: "competition",
      nom: "Meeting Maîtres à Creil",
      date: "2026-11-14",
      heure: "18:00",
      lieu: "Creil",
      public: "Réservé aux nageurs Masters",
      lienLive: "https://www.liveffn.com/cgi-bin/programme.php?competition=94836&langue=fra"
    },
    {
      type: "competition",
      nom: "Championnats de Seine-Maritime à Fécamp",
      date: "2026-11-21",
      dateFin: "2026-11-22",
      heure: "",
      lieu: "Fécamp",
      public: "Toutes catégories",
      lienLive: ""
    },
    {
      type: "competition",
      nom: "Championnats de Normandie à Granville",
      date: "2026-12-04",
      dateFin: "2026-12-05",
      heure: "",
      lieu: "Granville",
      public: "Toutes catégories",
      lienLive: ""
    },
    {
      type: "competition",
      nom: "Meeting Maîtres au Havre",
      date: "2026-12-13",
      heure: "",
      lieu: "Le Havre",
      public: "Réservé aux nageurs Masters",
      lienLive: ""
    }
  ],

  bonnet: {
    prix: 6
  },

  /* Actus et résultats. categorie : "bassin", "eau-libre" ou "vie-du-club" */
  actus: [
    {
      categorie: "vie-du-club",
      date: "2026-12-19",
      titre: "Une fin d’année festive",
      image: "2026/fete-fin-annee-1.webp",
      resume: "Jeux sportifs, pot des adultes et compétition interne pour les jeunes et ados loisirs : la saison 2026 s’est terminée en fête. Reprise lundi 4 janvier 2027 !",
      texte: [
        "Une fin d’année festive pour les groupes de l’ASG Natation. Des jeux sportifs toute la semaine, un pot organisé jeudi soir pour les adultes et enfin une compétition interne pour nos jeunes et ados loisirs samedi matin qui a permis aux parents de visualiser les progrès réalisés depuis septembre. Nous vous souhaitons à tous de passer de bonnes fêtes de fin d’année et vous donnons rdv l’année prochaine lundi 4 janvier 2027 !! 🥳🥳"
      ]
    },
    {
      categorie: "bassin",
      date: "2026-12-13",
      titre: "Meeting Maîtres au Havre",
      image: "2026/meeting-maitres-le-havre-2.webp",
      resume: "Dernière compétition 2026 en Seine-Maritime pour nos Maîtres : records personnels, belles séries et 3 nageurs qualifiés pour les Championnats de France N2.",
      texte: [
        "Retour sur la compétition des Maîtres du 13 décembre 2026 du Havre.",
        "Belle ambiance pour cette dernière compétition 2026 en Seine Maritime. 80 nageurs étaient présents.",
        "Accompagnés de Jennifer Dekkers en tant qu'officielle, Sylvain Masset, Walter Lozada & Francois Sévillano ont représenté l'ASG Natation.",
        "Francois était aligné sur 50P, 100NL & NL. Il s'est battu pour gagner ses séries. Record personnel pulvérisé de 2.5s sur 50 NL. Il confirme sa qualification aux championnats de France nationale 2 des Maîtres et bat son record personnel de 1.5s sur 100NL.",
        "Walter survole sa série au 400m nl avec un très bon temps de 6mn20 et une parfaite gestion du rythme. Il confirme aussi sa qualification sur le 50m nl aux N2.",
        "Sylvain, aligné sur 50B, 50P, 50NL, confirme sa qualif aux N2 sur 50B et 50P. Trop pressé d'en finir, il se fait disqualifier pour départ anticipé sur 50NL.",
        "L'équipe ressort motivée pour s'entrainer et performer sur les championnats de France N2 qui auront lieu le 13 & 14 février à Saint Quentin."
      ],
      temps_forts: [
        { valeur: "3", label: "nageurs qualifiés aux Championnats de France N2 des Maîtres" },
        { valeur: "-2\"5", label: "François, record personnel au 50 m NL" },
        { valeur: "6'20", label: "Walter, 400 m NL" }
      ]
    },
    {
      categorie: "bassin",
      date: "2026-12-06",
      titre: "Championnats régionaux à Granville",
      image: "2026/championnats-normandie-granville-1.webp",
      cadrage: "center 12%",
      resume: "Seul représentant de l'ASG aux Championnats régionaux de Granville, Médéric Cotineau repart avec un podium, une 5e place et plus de 1 000 points au 50 m dos.",
      texte: [
        "Un podium de 3è dans sa catégorie au 200m dos, une place de 5è au 100m dos et plus de 1000 points à la table de cotation au 50m dos avec un 29’’75, ce sont des Championnats Régionaux réussis pour Médéric Cotineau.",
        "Un grand bravo à lui qui a su, malgré une compétition en solo, représenter notre petit club au sein des plus grands."
      ],
      temps_forts: [
        { valeur: "3e", label: "Médéric, 200 m dos (catégorie)" },
        { valeur: "29\"75", label: "Médéric, 50 m dos (plus de 1 000 points)" },
        { valeur: "5e", label: "Médéric, 100 m dos" }
      ]
    },
    {
      categorie: "bassin",
      date: "2026-11-22",
      titre: "Championnats départementaux à Fécamp",
      image: "2026/championnats-76-fecamp-2.webp",
      resume: "Excellente nouvelle lors des championnats départementaux hiver à Fécamp ce week-end : Enola Chouquet s’est qualifiée aux Championnats de Normandie U13 (nageurs nés en 2013 et 2014) qui auront lieu à Pont Audemer dimanche 14 décembre.",
      texte: [
        "Frustrée de ne pas avoir pu participer à la compétition précédente en octobre à Nogent, Enola, née en 2014, vient de se qualifier sur 50m et 100m brasse en 48’’42 et 1’43’’63 ! Elle finit 6è du département sur ces deux courses dans la catégorie des 2013/2014/2015. Une belle récompense pour elle qui nage déjà depuis longtemps au club. Tout le bureau se joint au coach pour la féliciter.",
        "3 nageurs participaient à ces championnats 76 : Enola Chouquet, Jade Martin et Médéric Cotineau. Ce dernier est en pleine préparation pour les Championnats régionaux qui auront lieu dans 2 semaines mais il termine tout de même 6è toutes catégories sur 50 et 100m dos en 30’’08 et 1’05’’10.",
        "Pour Jade Martin (née en 2009) c’est carton plein ! Elle réalise un magnifique 31’’93 au 50m nl la plaçant à 1 seconde de la qualification aux championnats de Normandie. Elle réalise aussi un beau 38’’71 au 50m papillon.",
        "Il fallait être de niveau national pour monter sur le podium de ces championnats 76 alors même s’il n’y a pas eu de médaille, quelle fierté pour notre petit club de porter les couleurs de Gournay au niveau régional. Un grand merci à Mariane Pastore et Camille Métier nos officiels d’avoir été présentes et à Maxime Martin pour sa présence en tant que supporter."
      ],
      temps_forts: [
        { valeur: "2", label: "qualifications d’Enola aux Championnats de Normandie U13 (50 et 100 m brasse)" },
        { valeur: "31\"93", label: "Jade, 50 m NL" },
        { valeur: "6e", label: "Médéric, 50 et 100 m dos (toutes catégories)" }
      ],
      liens: [
        { label: "Résultats sur le live FFN", url: "https://www.liveffn.com/cgi-bin/resultats.php?competition=95052&langue=fra&go=detail&action=structure&structure&structure=1873" }
      ]
    },
    {
      categorie: "bassin",
      date: "2026-11-14",
      titre: "Meeting Maîtres de Creil",
      image: "2026/meeting-maitres-creil-4.webp",
      resume: "5 podiums pour nos Maîtres ! François Sévillano bat son record personnel en C6 sur 50 m NL en 39\"24 et termine 2e de sa catégorie.",
      texte: [
        "David Cotineau réalise des perf encourageantes mais pas encore à la hauteur de ses attentes. Il se qualifie tout de même aux Championnats de France N1 de 2027 sur 50 et 100m dos où il finit 3x 1er ainsi qu'au 100m br.",
        "Un grand merci à Margot Cateigne de les avoir accompagnés en tant qu'officielle juge de nages.",
        "Voici le retour en photos dans une très belle piscine à l'architecture peu banale, avec un club qui fêtait ses 100 ans d'existence."
      ],
      temps_forts: [
        { valeur: "3\u00a0×\u00a01er", label: "David, 50 m dos, 100 m dos et 100 m brasse (catégorie)" },
        { valeur: "33\"33", label: "David, 50 m dos" },
        { valeur: "2\u00a0×\u00a02e", label: "François, 50 m NL et 50 m papillon (catégorie)" }
      ],
      liens: [
        { label: "Résultats sur le live FFN", url: "https://www.liveffn.com/cgi-bin/resultats.php?competition=94836&langue=fra&go=detail&action=structure&structure=1873" }
      ]
    },
    {
      categorie: "bassin",
      date: "2026-11-11",
      titre: "L'ASG Natation en force !",
      image: "2026/competition-u11-le-havre-mer-11-nov-2026-11.webp",
      resume: "Première compétition pour nos plus jeunes ce mercredi au Havre. La relève est bien là avec ces 8 nageurs U11.",
      texte: [
        "Dure loi pour nos petits 2019 qui concouraient dans la catégorie des 2017/2018. Qu'importe, se sont dit Joseph Ternon, Rose Marinangeli et Margot André, nous allons monter sur le podium 🤩, comme en témoignent les photos ! Charlotte Delahaye finit au pied du podium au 50 m NL mais signe surtout la meilleure performance de la compétition des 2019 !",
        "Énorme ambiance et un collectif très soudé avec le soutien de Félix André et Julian Dekkers, déjà habitués aux compétitions. Ces deux derniers ont signé de beaux podiums, dont un triplé pour Félix. Gabriel Marinangeli termine sans complexe 1er au 25 m papillon et 3e au 25 m dos. Tom Bondu Bodin a eu un parcours mouvementé et aurait pu terminer 1er des 2015 sur son 25 m dos, mais le destin en a voulu autrement. Tous sont repartis avec le désir de revivre ces moments collectifs et nul doute que le résultat sera encore meilleur à leur prochaine compétition.",
        "Un grand merci aux officiels Jennifer Dekkers et Camille Métier ainsi qu'aux parents qui ont été de réels supporters, à l'image des photos."
      ],
      temps_forts: [
        { valeur: "8", label: "nageurs U11 pour leur première compétition" },
        { valeur: "Triplé", label: "pour Félix André" },
        { valeur: "1er", label: "Gabriel, 25 m papillon (catégorie)" }
      ],
      liens: [
        { label: "Résultats sur le live FFN", url: "https://www.liveffn.com/cgi-bin/resultats.php?competition=95051&langue=fra&go=detail&action=structure&structure&structure=1873" }
      ]
    },
    {
      categorie: "bassin",
      date: "2026-10-11",
      titre: "Nogent-sur-Oise : c'est parti !",
      image: "assets/img/nogent-equipe.webp",
      resume: "Première compétition de la saison, avec le nouveau maillot offert par le Crédit Agricole Normandie-Seine. 12 clubs au départ, dont un d'Île-de-France.",
      temps_forts: [
        { valeur: "52\"02", label: "Romane L., 2e au 50 m brasse (2016)" },
        { valeur: "5", label: "nageurs en finale" },
        { valeur: "12", label: "clubs présents" }
      ]
    },
    {
      categorie: "eau-libre",
      date: "2026-06-27",
      titre: "6 podiums au plan d'eau du Canada",
      image: "assets/img/trophees-eau-libre.webp",
      resume: "Trois engagés à la 2e manche d'eau libre organisée par le BAC (Beauvais), dans une eau à 25 degrés. Un podium au scratch et un dans sa catégorie pour chacun.",
      temps_forts: [
        { valeur: "1er", label: "Médéric, 1 500 m (catégorie)" },
        { valeur: "3e", label: "Gaby, 1 500 m (catégorie)" },
        { valeur: "1er", label: "David, 3 km (catégorie), 3e au scratch" }
      ]
    },
    {
      categorie: "vie-du-club",
      date: "2026-06-20",
      titre: "Fête du club et assemblée générale",
      image: "assets/img/fete-club-medailles.webp",
      resume: "Compétition interne, jeux, repas façon auberge espagnole et AG à la piscine de Gournay. Tous les nageurs et officiels sont repartis médaillés. Merci à la mairie pour le prêt des locaux (et du toboggan).",
      temps_forts: [
        { valeur: "100 %", label: "des nageurs médaillés" },
        { valeur: "1", label: "toboggan très apprécié" }
      ]
    }
  ],

  galerie: [
    { src: "assets/img/equipe-fresque.webp", alt: "Les nageurs de l'ASG devant la fresque du nageur" },
    { src: "assets/img/eau-libre-depart.webp", alt: "Départ d'une course en eau libre sur un plan d'eau" },
    { src: "assets/img/groupe-bonnets.webp", alt: "Les nageurs du club, bras levés, au bord du bassin" },
    { src: "assets/img/podium-eau-libre.webp", alt: "David sur la plus haute marche du podium en eau libre" },
    { src: "assets/img/bord-bassin.webp", alt: "Trois jeunes nageurs et leur coach au bord du bassin" },
    { src: "assets/img/fete-ballons.webp", alt: "Fête du club dans le bassin avec des ballons" },
    { src: "assets/img/nogent-equipe.webp", alt: "L'équipe à Nogent-sur-Oise avec le nouveau maillot" },
    { src: "assets/img/fete-club-medailles.webp", alt: "Les nageurs médaillés après la compétition interne" },
    { src: "assets/img/trophees-eau-libre.webp", alt: "Trophées après la compétition d'eau libre" }
  ],

  /* Équipe : photo = "assets/img/equipe/prenom.webp" quand elle sera prête (laisser "" en attendant) */
  equipe: {
    bureau: [
      { nom: "Véronique Cotineau", role: "Présidente", photo: "assets/img/equipe/veronique-c.webp" },
      { nom: "Kristell Faverot", role: "Secrétaire", photo: "assets/img/equipe/kristell.webp" },
      { nom: "Véronique Bisschop", role: "Trésorière", photo: "assets/img/equipe/veronique-b.webp" }
    ],
    entraineurs: [
      { nom: "David Cotineau", role: "Entraîneur principal", photo: "assets/img/equipe/david.webp" },
      { nom: "Médéric Cotineau", role: "Entraîneur", photo: "assets/img/equipe/mederic.webp" }
    ],
    officiels: [
      { nom: "Margot Cateigne", role: "Officielle", photo: "" },
      { nom: "Mariane Pastore", role: "Officielle", photo: "" },
      { nom: "Camille Métier", role: "Officielle", photo: "" },
      { nom: "Jennifer Dekkers", role: "Officielle", photo: "" }
    ],
    communication: [
      { nom: "Gaby Cotineau", role: "Community manager", photo: "assets/img/equipe/gaby.webp" },
      { nom: "Médéric Cotineau", role: "Community manager", photo: "assets/img/equipe/mederic.webp" }
    ]
  },

  aides: [
    { titre: "Réduction famille", texte: "−10 € pour le 2e adhérent, −15 € pour le 3e, −20 € pour le 4e (cumulable)." },
    { titre: "Pass Sport", texte: "50 € de réduction pour les jeunes éligibles (ne s'applique pas à la part licence)." },
    { titre: "Pass Jeunes 76", texte: "30 € de réduction pour les jeunes éligibles." },
    { titre: "Atouts Normandie", texte: "30 € pour les 15-25 ans inscrits sur la plateforme de la Région." }
  ],

  aSavoir: [
    "Vestiaires accessibles 10 minutes avant la séance, bassin 5 minutes avant.",
    "Les parents restent hors des plages du bassin.",
    "Pas d'entraînement pendant les vacances scolaires (des stages peuvent être proposés aux groupes compétition).",
    "Bonnet du club obligatoire en compétition."
  ],

  partenaires: [
    { nom: "Crédit Agricole Normandie-Seine", logo: "assets/logos/credit-agricole.png", role: "Fournisseur officiel des maillots" },
    { nom: "Ville de Gournay-en-Bray", logo: "assets/logos/ville-gournay.png" },
    { nom: "Communauté de communes des 4 Rivières en Bray", logo: "assets/logos/comcom-4-rivieres.png" },
    { nom: "Département de la Seine-Maritime", logo: "assets/logos/seine-maritime.png" },
    { nom: "Région Normandie", logo: "assets/logos/region-normandie.png" },
    { nom: "Atouts Normandie", logo: "assets/logos/atouts-normandie.png" },
    { nom: "Pass Sport", logo: "assets/logos/pass-sport.png" }
  ]
};
