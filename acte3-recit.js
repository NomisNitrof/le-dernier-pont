/* Troisième acte : les six tronçons racontés, dans les deux habillages. Aucune règle de jeu ici.
   Un tronçon : titre, lieu, depart [qui, texte]. L'allié (allie) attend au feu, à la fin : son arrivée est dans acte3-scenes.js.
   Ses répliques (lecon, reussite, acquise, fin, echec) servent dans les tronçons où on le choisit. */
const A3_TXT = {
  noel: {unit: 'lutins', perdus: 'Pris par le vide', chef: 'Barnabé', voix: 'Dans les tuyaux, une voix crie : « PAS LE WAGON TROIS ! »', echec: 'Tous là, j’ai compté. On ne recule pas, il n’y a plus où.', ennemi: 'sapin', secs: [
    {titre: 'La rue de verglas', lieu: 'Vide et verglas', depart: ['Barnabé', 'Oh. Le plancher est chaud. Ce n’est pas le poêle, je l’ai vérifié deux fois. On s’en va.'],
      usure: ['Barnabé', 'La neige te fond dans les moufles. Ce n’est pas toi. C’est tout le reste.'],
      allie: 'Aubin', arme: 'Cognée', geste: 'Elle revient où tu te places',
      lecon: 'Elle part droit et revient où tu es. Han. Alors place-toi pour le retour, pas pour l’aller.',
      reussite: 'Deux fois le même arbre, en un seul geste. Copeau n’a jamais su faire ça.', acquise: 'Garde-la. Moi, je marche à côté.',
      fin: 'Trois cents cernes, et ça tombe en une fois. Han. Marche.', echec: 'Tu es tombé du bon côté. Le côté où il reste du sol.', tombe: 'Derrière, il n’y a plus de rue.'},
    {titre: 'Le lac qui cède', lieu: 'Glace mince', depart: ['Barnabé', 'Ne te retourne pas pour l’atelier. Moi je l’ai fait, et il n’y avait plus d’atelier.'],
      usure: ['Aubin', 'C’est mince, et c’est éclairé par-dessous. Han. Ne reste pas en place.'],
      allie: 'Pivoine', arme: 'Pigne', geste: 'Laisse-la d’un côté, passe de l’autre',
      lecon: 'Pose un plant, et va-t’en. Ils courent vers la lumière. Vous aussi, d’ailleurs, au début.',
      reussite: 'Ils sont tous venus ! Personne n’était jamais venu me voir en groupe.', acquise: 'Je viens avec vous. Il me reste beaucoup d’épines.',
      fin: 'Il y avait mes cousins, dessous. On voyait leurs lumières, le soir. Tu te souviens ?', echec: 'Vous êtes un peu éteints. Approchez, j’ai encore douze épines qui éclairent.', tombe: 'Le lac est tombé d’un bloc.'},
    {titre: 'Les torrents', lieu: 'Torrents et gués', depart: ['Barnabé', 'Oh. Le refuge d’Ombeline est vide. La soupe est encore chaude, elle. On ne s’assoit pas.'],
      usure: ['Pivoine', 'L’eau pousse. Moi je flotte. Et vous, vous flottez ?'],
      allie: 'Firmin', arme: 'Guirlande', geste: 'Aligne-toi sur le groupe avant qu’elle se tende',
      lecon: 'Tends-la en travers et reste derrière. Une guirlande, ça ne poursuit personne. Ça attend.',
      reussite: 'Pas un n’est passé. Et regarde, elle éclaire encore. On rallume.', acquise: 'J’ai des ampoules plein les poches. On rallume.',
      fin: 'Il regardait la vallée depuis toujours. Quand elle est tombée, il s’est retourné. J’aurais fait pareil.', echec: 'Éteint, toi ? Non. Tu clignotes. On rallume.', tombe: 'Les Cimes sont tombées avec leurs étoiles.', boss: 'Le Guetteur'},
    {titre: 'Le train hanté', lieu: 'Train muet et passagers', depart: ['Firmin', 'Toutes ces fenêtres vertes. Ce n’est pas moi qui les ai allumées, celles-là.'],
      usure: ['Barnabé', 'La Veilleuse est venue frapper, la première nuit. Je n’ai pas ouvert. J’ai envoyé éteindre.'],
      allie: 'Escarbille', arme: 'Vapeur', geste: 'Avance vers eux : elle part de tout près',
      lecon: 'Laisse-les venir tout près ! Plus près ! La vapeur, ça ne porte pas loin, mais ça porte FORT !',
      reussite: 'Dehors, tout le wagon ! Et sans billet !', acquise: 'Ils sont montés tout seuls, avec leurs valises ! Personne ne leur avait dit où on allait !',
      fin: 'Donne-moi les braises du poêle ! Tu entends ? Il siffle ! IL SIFFLE !', echec: 'Reste assis ! Le train ne recule pas, alors toi non plus !', tombe: 'Le viaduc est tombé, arche après arche.'},
    {titre: 'Le bout de la ligne', lieu: 'Wagons à sauter', depart: ['Escarbille', 'On passe par les toits ! Saute quand il n’y a plus de toit !'],
      usure: ['Pivoine', 'Il n’y a plus de vent. Il n’y a plus de neige non plus. Je n’aime pas quand je suis la seule à briller.'],
      allie: 'La Veilleuse', arme: 'Rallumage', geste: 'Vise l’ennemi cerclé d’or',
      lecon: 'Tu sais viser une flamme. C’est le plus long à apprendre. Maintenant, fais-le dans l’autre sens.',
      reussite: 'Il marche avec toi, celui-là. Tu vois, il n’était pas méchant. Il était dans le noir.', acquise: 'Un sapin, une nuit de sommeil. Pas le vôtre. Le sien.',
      fin: 'Il s’est retourné. J’ai tout allumé d’un coup. J’ai pensé que vous comprendriez, en voyant tant de lumières.', echec: 'Il me reste des allumettes. Pas beaucoup. Assez pour que tu recommences.', tombe: 'La voie elle-même est tombée.'},
    {titre: 'Le dernier passage', lieu: 'Tout à la fois', depart: ['La Veilleuse', 'Il respire, sous tes pieds. Marche doucement. Rallume tout ce que tu peux.'],
      usure: ['Barnabé', 'Tous là, j’ai compté. On y va.'], allie: 'La Veilleuse', arme: '', echec: 'Il a bougé dans son sommeil. On recommence, plus doucement.', fin: '', tombe: '', boss: 'Le Dormeur'},
  ], bascule: {gagne: ['Il se rendort', 'Les lumières tiennent'], leve: ['La Veilleuse', 'Je l’ai toujours vu couché. Je ne savais pas qu’il était si grand.'],
    souffles: [null, ['La Veilleuse', 'Il est debout.'], ['Pivoine', 'Ils vont où, les lutins ?'], ['Barnabé', 'Derrière moi. Tous.'], ['Barnabé', 'Oh. Un. Il m’en reste un, et c’est toi.']],
    noir: 'Un train siffle, tout près.', suite: 'Un train muet est un danger. Un train qui siffle est un ami.', chaleur: 'Ils étaient nombreux autour de toi. Il t’en est resté un peu de chaleur.'}},

  zombies: {unit: 'survivants', perdus: 'Pris par le vide', chef: 'Marchal', voix: 'Dans les haut-parleurs, une voix répète : « Évitez la voiture trois. »', echec: 'Tous debout. On ne recule pas, il n’y a plus de route. Reçu ?', ennemi: 'infecté', secs: [
    {titre: 'La route de verglas', lieu: 'Vide et verglas', depart: ['Marchal', 'Le sol chauffe sous le camp. On lève tout. Personne ne revient en arrière. Reçu ?'],
      usure: ['Marchal', 'Les munitions prennent l’eau. Ça tirera moins fort. Bref. On avance.'],
      allie: 'Rachid', arme: 'Lame', geste: 'Elle revient où tu te places',
      lecon: 'La lame part droit et revient où tu es. Place-toi pour le retour, pas pour l’aller.',
      reussite: 'À l’aller et au retour. À la scierie, on appelait ça une bonne journée.', acquise: 'Garde-la. Je marche à côté.',
      fin: 'La scierie était là depuis mon grand-père. Elle est tombée d’un coup. Avance.', echec: 'Tu es tombé du bon côté. Celui où il reste de la route.', tombe: 'Derrière, il n’y a plus de route.'},
    {titre: 'Le canal qui cède', lieu: 'Glace mince', depart: ['Marchal', 'Le canal ne tiendra pas la nuit. On traverse maintenant, sans s’arrêter dessus. Reçu ?'],
      usure: ['Rachid', 'Ça craque où c’est clair. Reste pas planté là.'],
      allie: 'Lou', arme: 'Balise', geste: 'Laisse-la d’un côté, passe de l’autre',
      lecon: 'Elle fait du bruit, alors ils y vont tous. Toi, tu vas de l’autre côté. C’est ma cachette.',
      reussite: 'Ils y sont tous allés ! D’habitude je compte jusqu’à cent avant de sortir.', acquise: 'Je peux venir ? Je ne fais pas de bruit. Sauf avec la balise.',
      fin: 'Ma tente était au bord. Elle n’y est plus, le bord non plus.', echec: 'Tu dors ? Il ne faut pas dormir ici. Viens.', tombe: 'Le canal est tombé d’un bloc.'},
    {titre: 'Les torrents', lieu: 'Torrents et gués', depart: ['Marchal', 'Pont coupé. On passe à gué, un gué à la fois. Personne ne fait le malin.'],
      usure: ['Lou', 'L’eau, elle tire sur le côté. J’ai perdu une botte comme ça.'],
      allie: 'Solène', arme: 'Câble', geste: 'Aligne-toi sur le groupe avant qu’il se tende',
      lecon: 'Tu le tends en travers et tu restes derrière. Le courant fait le reste.',
      reussite: 'Rien ne passe. Tant qu’il y a du jus, rien ne passe.', acquise: 'J’ai trois cents mètres de câble. On va s’en servir.',
      fin: 'Je les avais laissés là-haut. Cette fois, je suis restée jusqu’au bout.', echec: 'Debout. Je ne laisse plus personne accroché.', tombe: 'La montagne a suivi le téléphérique.', boss: 'L’amas de cabines'},
    {titre: 'La rame hantée', lieu: 'Rame muette et passagers', depart: ['Solène', 'La rame roule encore. Personne n’a remis le courant. Ce n’est pas moi.'],
      usure: ['Marchal', 'J’ai laissé passer quelqu’un, le premier soir. Je l’ai vu, et j’ai levé la barrière. Bref.'],
      allie: 'Yann', arme: 'Vapeur', geste: 'Avance vers eux : elle part de tout près',
      lecon: 'Laisse-les approcher du quai. Tout près. Après, je purge la vapeur.',
      reussite: 'Quai dégagé. Départ autorisé.', acquise: 'Je descends avec toi. La rame connaît la ligne.',
      fin: 'Écoute. Elle siffle. C’est la première fois depuis 6 h 40.', echec: 'Incident voyageur. On repart dans une minute.', tombe: 'Le viaduc est tombé, arche après arche.'},
    {titre: 'Le bout de la ligne', lieu: 'Wagons à sauter', depart: ['Yann', 'La voie est coupée. On finit par les toits. Attention à la marche.'],
      usure: ['Lou', 'En bas, il n’y a même plus de bruit.'],
      allie: 'Alma', arme: 'Sérum', geste: 'Vise l’ennemi cerclé d’or',
      lecon: 'Je suis guérie. Eux aussi peuvent l’être, un moment. Choisis bien lequel.',
      reussite: 'Regarde ses mains. Il se souvient à quoi elles servent.', acquise: 'Il me reste quelques doses. Je les garde pour ceux qui marchent.',
      fin: 'Ils brûlaient les fosses. Personne n’a vérifié si elles étaient éteintes.', echec: 'Pouls faible, mais pouls. Lève-toi.', tombe: 'La voie elle-même est tombée.'},
    {titre: 'Le dernier pont', lieu: 'Tout à la fois', depart: ['Marchal', 'Le camp est perdu. La liste, je l’ai. Tout le monde dessus passe. Reçu ?'],
      usure: ['Alma', 'Ils sont tous là-dessous. Une seule masse. Elle respire.'], allie: 'Alma', arme: '', echec: 'Elle a seulement bougé. Recommence, plus doucement.', fin: '', tombe: '', boss: 'La Fosse'},
  ], bascule: {gagne: ['La Fosse retombe', 'Le pont tient'], leve: ['Alma', 'Ce n’était pas elle. C’était seulement sa main.'],
    souffles: [null, ['Alma', 'Elle se lève.'], ['Lou', 'Ils vont où, les gens ?'], ['Marchal', 'Derrière moi. Tous.'], ['Marchal', 'Il reste une ligne. C’est la tienne. Reçu ?']],
    noir: 'La rame siffle, tout près.', suite: 'Une rame muette est un danger. Une rame qui siffle est une amie.', chaleur: 'Ils étaient nombreux autour de toi. Tu tiens encore debout grâce à eux.'}},
};

/* Portraits provisoires, dessinés à la main dans le même format que les guides (96 × 96). Ordre : allié 1 à 5. */
const A3_FACE = (() => {
  const fond = (c, o = .28) => '<rect width="96" height="96" fill="' + c + '"/><circle cx="74" cy="66" r="34" fill="#ffc24d" opacity="' + o + '"/>';
  const yeux = (y, r = 2.3, c = '#20160f') => '<circle cx="41.500" cy="' + y + '" r="' + r + '" fill="' + c + '"/><circle cx="54.500" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
  const oreilles = c => '<path d="M31 44 14 36l14 18zM65 44l17-8-14 18z" fill="' + c + '"/>';
  return {noel: [
    fond('#22303f') + '<path d="M14 98q3-22 24-27h20q21 5 24 27z" fill="#4a3a2c"/><path d="M30 42 13 33l14 20zM66 42l17-9-14 20z" fill="#d9a67e"/><path d="M34 36q0-10 14-10t14 10v18q-3 14-14 17q-11-3-14-17z" fill="#ecc09a"/><path d="M33 52q4 6 15 4q11 2 15-4q2 22-15 36q-17-14-15-36z" fill="#a9763f"/><path d="M52 56q8 0 11-4q2 20-13 34z" fill="#3a2a22"/><path d="M42 61q6 3 12 0" fill="none" stroke="#5a2f22" stroke-width="2" stroke-linecap="round"/><path d="M31 38q-2-26 16-28q14-1 18 28q-17-8-34 0z" fill="#33504a"/><path d="M47 10q16-6 26 8q-9-2-14 4z" fill="#26403b"/><path d="M30 34q18-8 36 0v6q-18-8-36 0z" fill="#8a5a34"/>' + yeux(46) + '<path d="M37 42l8 1M59 42l-8 1" stroke="#7a5230" stroke-width="2.400" stroke-linecap="round"/><path d="M48 46v7l-2 1" fill="none" stroke="#c58d66" stroke-width="2" stroke-linecap="round"/><path d="M80 96 70 50" stroke="#7a5230" stroke-width="5" stroke-linecap="round"/><path d="M62 52l18-6q8 6 6 16l-9-4-11 5z" fill="#cfdde2" stroke="#17242b" stroke-width="1.500"/>',
    // Pivoine : un petit sapin allumé, avec un visage
    '<rect width="96" height="96" fill="#1e2a38"/><circle cx="48" cy="54" r="46" fill="#ffc24d" opacity=".3"/><circle cx="48" cy="54" r="30" fill="#ffc24d" opacity=".25"/><path d="M42 82h12v12H42z" fill="#7a5230"/><path d="M48 14 66 40H58L74 62H64L82 86H14L32 62H22L38 40H30z" fill="#3f7d56" stroke="#17302a" stroke-width="2.500" stroke-linejoin="round"/><path d="M36 41q12 7 25 0M28 63q20 9 40 0" fill="none" stroke="#2c5a40" stroke-width="2.500"/><path d="M48 5l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffe28a" stroke="#a8782a" stroke-width="1.200"/><ellipse cx="40" cy="56" rx="4" ry="5" fill="#fffbe8"/><ellipse cx="56" cy="56" rx="4" ry="5" fill="#fffbe8"/>' + '<circle cx="41" cy="57" r="2.300" fill="#17302a"/><circle cx="57" cy="57" r="2.300" fill="#17302a"/><path d="M44 66q4 4 8 0" fill="none" stroke="#17302a" stroke-width="2" stroke-linecap="round"/><g fill="#ffc24d"><circle cx="35" cy="46" r="2.600"/><circle cx="62" cy="47" r="2.600"/><circle cx="26" cy="79" r="3"/><circle cx="44" cy="77" r="3"/><circle cx="68" cy="78" r="3"/></g>',
    // Firmin : petit, sec, ampoules plein les poches
    fond('#2b2f3c') + oreilles('#cf9d78') + '<path d="M18 98q4-22 22-26h16q18 4 22 26z" fill="#5b5f6e"/><path d="M35 38q0-11 13-11t13 11v20q-3 12-13 15q-10-3-13-15z" fill="#e3b48e"/><path d="M30 36q0-20 18-22q18 2 18 22q-18-6-36 0z" fill="#6b3f46"/><path d="M27 35q21-9 42 0v6q-21-8-42 0z" fill="#8f5a5f"/><path d="M36 42l9 2M60 42l-9 2" stroke="#8b8b8b" stroke-width="3" stroke-linecap="round"/>' + yeux(48, 2) + '<path d="M48 47q5 6 1 10h-4" fill="#d79f78"/><path d="M36 58q12-5 24 0q-3 5-12 3q-9 2-12-3z" fill="#a5a5a5"/><path d="M44 65h8" stroke="#6b3b2c" stroke-width="2" stroke-linecap="round"/><path d="M14 80q16 10 34 4t34-8" fill="none" stroke="#22303a" stroke-width="2.500"/><g fill="#ffc24d" stroke="#8a5a1c"><circle cx="22" cy="86" r="4"/><circle cx="38" cy="88" r="4"/><circle cx="57" cy="85" r="4"/><circle cx="74" cy="81" r="4"/></g>',
    // Escarbille : suie, lunettes sur le front, bouche grande ouverte
    fond('#2a2530') + oreilles('#a87c62') + '<path d="M14 98q3-21 24-26h20q21 5 24 26z" fill="#2f3b52"/><path d="M33 72l15 9 15-9" fill="none" stroke="#c4483d" stroke-width="6"/><path d="M27 60q-6-34 21-38q27 4 21 38l-6-14H33z" fill="#20181c"/><path d="M34 38q0-10 14-10t14 10v18q-3 13-14 16q-11-3-14-16z" fill="#c39478"/><path d="M34 52q5 1 7 6q-2 5-5 3zM58 40q5 0 4 6z" fill="#4a3a38" opacity=".7"/><path d="M29 34q19-9 38 0l-1 5q-18-8-36 0z" fill="#5a4230"/><circle cx="39" cy="31" r="7" fill="#9fb9b0" stroke="#6b4c2c" stroke-width="3"/><circle cx="57" cy="31" r="7" fill="#9fb9b0" stroke="#6b4c2c" stroke-width="3"/>' + yeux(46, 2.6) + '<path d="M36 41l8-1M60 41l-8-1" stroke="#20181c" stroke-width="2.200" stroke-linecap="round"/><path d="M40 57q8-3 16 0q-1 10-8 10t-8-10z" fill="#5a1f22"/><path d="M42 58q6-2 12 0v2H42z" fill="#fff"/>',
    // la Veilleuse : toute petite, très vieille, une allumette
    '<rect width="96" height="96" fill="#1d1a26"/><circle cx="72" cy="52" r="36" fill="#ffc24d" opacity=".34"/><path d="M12 98q2-30 26-36h20q24 6 26 36z" fill="#4b4560"/><path d="M24 62q-2-38 24-40q26 2 24 40q-4 12-10 14H34q-6-2-10-14z" fill="#5d5674"/><path d="M34 44q0-12 14-12t14 12v14q-3 13-14 16q-11-3-14-16z" fill="#e6c3a6"/><path d="M33 46q-1-16 15-16t15 16q-7-9-15-9t-15 9z" fill="#e9e6ea"/><path d="M38 51q3-2 6 0M52 51q3-2 6 0" fill="none" stroke="#3a2a28" stroke-width="2.200" stroke-linecap="round"/><path d="M36 57q3 2 6 1M54 58q3 1 6-1M42 40h12" fill="none" stroke="#c49b80" stroke-width="1.400" stroke-linecap="round"/><path d="M48 52v7l-2 1" fill="none" stroke="#c49b80" stroke-width="1.800"/><path d="M43 66q5 3 10 0" fill="none" stroke="#8a4f42" stroke-width="2" stroke-linecap="round"/><path d="M76 84 72 56" stroke="#c9a06a" stroke-width="3" stroke-linecap="round"/><path d="M72 36q8 10 4 17q-5 5-9 0q-2-7 5-17z" fill="#ffc24d"/><path d="M72 44q3 5 1 8q-3 2-4-1z" fill="#fff6d0"/>',
  ], zombies: [
    fond('#263238', .22) + '<path d="M12 98q3-24 26-29h20q23 5 26 29z" fill="#7a4b2a"/><path d="M40 60h16v12q-8 5-16 0z" fill="#9a6b4a"/><path d="M33 38q0-14 15-14t15 14v12q-3 15-15 18q-12-3-15-18z" fill="#bd8a62"/><path d="M33 48q5 7 15 5q10 2 15-5q1 16-15 22q-16-6-15-22z" fill="#2a2320"/><path d="M43 58q5 2 10 0" stroke="#8a4a3a" stroke-width="2" fill="none"/><path d="M30 36q0-20 18-20t18 20z" fill="#e0912f"/><path d="M27 34h42v5H27z" fill="#b56f1e"/>' + yeux(44, 2.2, '#1a1210') + '<circle cx="78" cy="70" r="15" fill="#b9c6cc" stroke="#17242b" stroke-width="3" stroke-dasharray="4 3"/><circle cx="78" cy="70" r="4" fill="#17242b"/>',
    // Lou : une enfant, capuche trop grande, balise au cou
    fond('#26343c') + '<path d="M18 98q4-20 22-24h16q18 4 22 24z" fill="#b8453c"/><path d="M22 60q-4-40 26-42q30 2 26 42q-4 14-12 18H34q-8-4-12-18z" fill="#c9554a"/><path d="M30 56q-2-26 18-27q20 1 18 27q-3 14-18 18q-15-4-18-18z" fill="#e0b08c"/><path d="M29 48q2-20 19-20t19 20q-6-10-14-11l-4 6-4-6q-10 1-16 11z" fill="#5a3a26"/>' + yeux(52, 3, '#22150f') + '<circle cx="42.500" cy="51" r=".9" fill="#fff"/><circle cx="55.500" cy="51" r=".9" fill="#fff"/><path d="M48 54v4" stroke="#bd8562" stroke-width="2" stroke-linecap="round"/><path d="M44 64q4 2 8 0" fill="none" stroke="#8a4a3a" stroke-width="2" stroke-linecap="round"/><path d="M38 78l10 8 10-8" fill="none" stroke="#1d2529" stroke-width="2.500"/><rect x="41" y="84" width="14" height="12" rx="3" fill="#ffc24d" stroke="#17242b" stroke-width="2"/>',
    // Solène : casque de monteuse, câble à l'épaule
    fond('#2a3038') + '<path d="M12 98q3-24 26-28h20q23 4 26 28z" fill="#37566b"/><path d="M22 74q8 14 4 24M70 73q-6 12-2 25" fill="none" stroke="#e0b13a" stroke-width="5"/><path d="M29 66q-3-30 19-32q22 2 19 32l-7 4H36z" fill="#6b3a24"/><path d="M34 40h28v14q-3 14-14 17q-11-3-14-17z" fill="#dba883"/><path d="M29 38q0-22 19-22t19 22z" fill="#e9ebe6"/><path d="M26 36h44v5H26z" fill="#b9c0bd"/><path d="M44 16h8v20h-8z" fill="#cfd4d0"/>' + yeux(48, 2.3) + '<path d="M37 43l8 1M59 43l-8 1" stroke="#54301f" stroke-width="2.200" stroke-linecap="round"/><path d="M48 49v6l-2 1" fill="none" stroke="#b98260" stroke-width="2"/><path d="M42 62h12" stroke="#8d4638" stroke-width="2.200" stroke-linecap="round"/><path d="M62 78q14-14 26-4t-2 20" fill="none" stroke="#17242b" stroke-width="6"/><path d="M62 78q14-14 26-4t-2 20" fill="none" stroke="#ffc24d" stroke-width="2.400" stroke-dasharray="5 5"/>',
    // Yann : casquette de conducteur, yeux cernés
    fond('#22302f') + '<path d="M12 98q3-24 26-28h20q23 4 26 28z" fill="#26384e"/><path d="M41 72l7 10 7-10" fill="#dfe4e2"/><path d="M46 80h4l2 18h-8z" fill="#8c2f2b"/><path d="M33 40h30v13q-3 15-15 18q-12-3-15-18z" fill="#d8b08f"/><path d="M34 60q14 8 28 0q-3 9-14 12q-11-3-14-12z" fill="#8d7867" opacity=".6"/><path d="M27 36q-1-18 21-19q22 1 21 19q-21-6-42 0z" fill="#2c4562"/><path d="M27 35q21-6 42 0v5q-21-6-42 0z" fill="#17242b"/><path d="M30 40q18-5 36 0l-3 4q-15-4-30 0z" fill="#101820"/><circle cx="48" cy="28" r="4" fill="#ffc24d"/><path d="M37 52q4 3 8 0M51 52q4 3 8 0" fill="none" stroke="#a07a66" stroke-width="2"/>' + yeux(48, 2.2) + '<path d="M48 50v7l-2 1" fill="none" stroke="#b58a6c" stroke-width="2"/><path d="M43 64h10" stroke="#7d4a3c" stroke-width="2" stroke-linecap="round"/>',
    // Alma : blouse d'hôpital, veine claire, seringue
    '<rect width="96" height="96" fill="#22252f"/><circle cx="70" cy="58" r="36" fill="#ffc24d" opacity=".26"/><path d="M12 98q3-24 26-28h20q23 4 26 28z" fill="#a9c4bd"/><path d="M38 71l10 12 10-12" fill="#d5b096"/><path d="M28 72q-6-46 20-48q26 2 20 48l-8-4-2-26H38l-2 26z" fill="#1c1a20"/><path d="M34 40q0-9 14-9t14 9v14q-3 14-14 17q-11-3-14-17z" fill="#cfa88e"/><path d="M33 43q2-13 15-13t15 13q-8-7-15-7t-15 7z" fill="#1c1a20"/>' + yeux(48, 2.3) + '<path d="M37 43h8M51 43h8" stroke="#1c1a20" stroke-width="1.800" stroke-linecap="round"/><path d="M60 52q-3 6-1 10l-4 6" fill="none" stroke="#7fae9a" stroke-width="1.600"/><path d="M48 49v6l-2 1" fill="none" stroke="#a98068" stroke-width="1.800"/><path d="M43 63q5 2 10 0" fill="none" stroke="#8d4a40" stroke-width="2" stroke-linecap="round"/><g transform="rotate(24 78 74)"><rect x="73" y="58" width="10" height="24" rx="2" fill="#e8f0ee" stroke="#17242b" stroke-width="1.500"/><rect x="75" y="67" width="6" height="13" fill="#ffc24d"/><path d="M78 58V46M74 86h8M78 82v5" stroke="#c9d3d2" stroke-width="2"/></g>',
  ]};
})();
