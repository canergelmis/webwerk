// The projects: every text is [English, French, German]. tools/build-work.mjs turns this into pages.
// about / did: the two lines that open a project page (what the brand is, what we did). After them the page is pictures only.
// title: what we made, for the page's <title> (after the project's name).
// frame: what lives in the 4:5 poster. hero / media: what opens the project page. body: the page itself.
// h is the helper set from build-work.mjs: video, img, stage, say, t.
export const W = '/assets/worlds', A = '/assets/work';

// The three restaurant concepts (group 'concept') are parked: Can, 2026-12-17, "get rid of the restaurants for now".
// Their pages and images were removed from the site; restore them from commit 85d0c83 before showing them again.
const ALL = [
  { w: 'ida', dir: 'ida-nefes', slug: 'ida-nefes', name: 'Ida Nefes', group: 'work', color: '#dbe3d2', url: 'https://www.idanefes.com/',
    title: ['logo, website and packaging', 'logo, site web et emballages', 'Logo, Website und Verpackung'],
    cap: ['Logo, visual identity, website, print and packaging for a natural-foods brand.', 'Logo, identité visuelle, site web, imprimés et emballages pour une marque d’aliments naturels.', 'Logo, Erscheinungsbild, Website, Druck und Verpackung für eine Naturkostmarke.'],
    about: ['A natural-foods brand from Mount Ida, in Türkiye.', 'Une marque d’aliments naturels du mont Ida, en Turquie.', 'Eine Naturkostmarke vom Ida-Gebirge in der Türkei.'],
    did: ['We designed the logo and visual identity, the website, the gift box, the labels and a brochure.', 'Nous avons conçu le logo et l’identité visuelle, le site web, le coffret, les étiquettes et une brochure.', 'Wir haben das Logo und das Erscheinungsbild, die Website, die Geschenkbox, die Etiketten und eine Broschüre gestaltet.'],
    scope: ['Logo, visual identity, website, print and packaging', 'Logo, identité visuelle, site web, imprimés et emballages', 'Logo, Erscheinungsbild, Website, Druck und Verpackung'],
    made: ['The logo, the website, the gift-box lid, the jar labels and an A5 brochure.', 'Le logo, le site web, le couvercle du coffret, les étiquettes des pots et une brochure A5.', 'Das Logo, die Website, der Deckel der Geschenkbox, die Glasetiketten und eine A5-Broschüre.'],
    frame: h => h.video(`${W}/ida/poster`, 640, 800),
    stage: ['ida/f', 64, 'st-wide', 1360, 798],
    body: h => `
  <div class="col set logo">${h.img(`${A}/ida-nefes/logo-forest.webp`, 'The Ida Nefes logo: a mountain line with a drop of honey at its foot')}</div>
  <div class="col set scr">${h.shot(`${W}/ida/icons.webp`, `${W}/ida/icons-m.webp`, 'The product icons on the Ida Nefes website')}</div>
  <div class="col set three">${h.img(`${W}/ida/jar-bal.webp`, 'Ida Nefes honey jar')}${h.img(`${W}/ida/jar-kekik.webp`, 'Ida Nefes thyme jar')}${h.img(`${W}/ida/jar-safran.webp`, 'Ida Nefes saffron jar')}</div>
  <div class="col set">${h.img(`${A}/ida-nefes/render-hero.webp`, 'The Ida Nefes gift box')}</div>
  <div class="col set two">${h.img(`${A}/ida-nefes/bro-cover.webp`, 'The brochure cover')}${h.img(`${A}/ida-nefes/bro-back.webp`, 'The back of the brochure')}</div>` },

  { w: 'pasharo', dir: 'pasharo', slug: 'pasharo', name: 'Pasharo', group: 'work', color: '#15263c', url: 'https://www.pasharo.com/',
    title: ['website design', 'création du site web', 'Webdesign'],
    cap: ['Website for a corporate-finance advisory in London.', 'Le site d’un cabinet de conseil en finance d’entreprise à Londres.', 'Website für eine Corporate-Finance-Beratung in London.'],
    about: ['A corporate-finance advisory in London.', 'Un cabinet de conseil en finance d’entreprise à Londres.', 'Eine Corporate-Finance-Beratung in London.'],
    did: ['We designed and built the website.', 'Nous avons conçu et réalisé le site web.', 'Wir haben die Website gestaltet und gebaut.'],
    scope: ['Website', 'Site web', 'Website'],
    made: ['The website, from the opening film to the contact form.', 'Le site web, du film d’ouverture au formulaire de contact.', 'Die Website, vom Eröffnungsfilm bis zum Kontaktformular.'],
    frame: h => h.video(`${W}/pasharo/poster`, 640, 800),
    media: h => h.video(`${W}/pasharo/wide`, 1920, 1080),
    body: h => `
  <div class="col set scr">${h.shot(`${W}/pasharo/site-3.webp`, `${W}/pasharo/site-m.webp`, 'The Pasharo website, from the firm’s statement to its exit-readiness program')}</div>` },

  { w: 'ember', dir: 'emberreview', slug: 'the-ember-review', name: 'Ember', group: 'work', color: '#26215c', url: 'https://emberreview.org/',
    title: ['website and print design', 'sites web et version imprimée', 'Websites und Druckausgabe'],
    links: [['https://emberreview.org/', ['Visit The Ember Review', 'Voir The Ember Review', 'Zu The Ember Review']], ['https://emberscholars.com/', ['Visit Ember Scholars', 'Voir Ember Scholars', 'Zu Ember Scholars']]],
    cap: ['Websites and print design for a research journal and its mentorship program.', 'Sites web et version imprimée pour une revue de recherche et son programme de mentorat.', 'Websites und Druckausgabe für ein Forschungsjournal und sein Mentoring-Programm.'],
    about: ['The Ember Review is an open-access research journal. Ember Scholars is the mentorship program that publishes it.', 'The Ember Review est une revue de recherche en libre accès. Ember Scholars est le programme de mentorat qui la publie.', 'The Ember Review ist eine Open-Access-Fachzeitschrift. Ember Scholars ist das Mentoring-Programm, das sie herausgibt.'],
    did: ['We designed and built both websites, and designed the print version of the publication.', 'Nous avons conçu et réalisé les deux sites web, et conçu la version imprimée de la revue.', 'Wir haben beide Websites gestaltet und gebaut und die Druckausgabe der Publikation gestaltet.'],
    scope: ['Two websites and the cover art', 'Deux sites web et les couvertures', 'Zwei Websites und die Titelbilder'],
    made: ['Both websites, the article pages, archive and search, the submission form, and a cover for every article.', 'Les deux sites, les pages d’articles, les archives et la recherche, le formulaire de soumission, et une couverture pour chaque article.', 'Beide Websites, die Artikelseiten, Archiv und Suche, das Einreichungsformular und ein Titelbild für jeden Artikel.'],
    frame: () => `<span class="deck" data-cycle="2600">${['07', '02', '05', '10', '12', '00'].map((n, i) => `<img ${i ? 'data-src' : 'src'}="${W}/ember/c${n}.webp" alt="" width="840" height="560" decoding="async">`).join('')}</span>`,
    body: h => `
  <div class="belt" aria-hidden="true">${[[7, 2, 5, 10, 12, 0, 3], [1, 4, 6, 8, 9, 11, 13]].map(r => `<div>${r.map(n => `<img src="${W}/ember/c${String(n).padStart(2, '0')}.webp" alt="" width="840" height="560" decoding="async">`).join('')}</div>`).join('')}</div>
  <div class="col set scr">${h.shot(`${W}/ember/article.webp`, `${W}/ember/article-m.webp`, 'An article page in The Ember Review')}</div>
  <div class="col set print"><div class="bk3">${h.img(`${W}/ember/issue-cover.webp`, 'Issue 2 of The Ember Review, Autumn 2026, shown as a printed copy')}<i class="e1"></i><i class="e2"></i></div><div class="sp3" aria-hidden="true"><span>${h.img(`${W}/ember/issue-p1.webp`, '')}</span><span>${h.img(`${W}/ember/issue-p2.webp`, '')}</span></div></div>
  <div class="col set scr">${h.shot(`${W}/ember/scholars.webp`, `${W}/ember/scholars-m.webp`, 'The Ember Scholars home page')}</div>` },

  { w: 'thanhs', dir: 'thanhs', slug: 'thanhs', name: 'Thanh’s', group: 'concept', color: '#e6f0ef', url: '/demo/thanhs/',
    cap: ['Website concept for a Vietnamese lunch place in Luxembourg City.', 'Concept de site web pour un restaurant vietnamien à Luxembourg-ville.', 'Website-Konzept für ein vietnamesisches Mittagslokal in Luxemburg-Stadt.'],
    scope: ['Website concept', 'Concept de site web', 'Website-Konzept'],
    made: ['We designed this on our own initiative. Thanh’s did not commission it.', 'Nous l’avons conçu de notre propre initiative. Thanh’s ne nous l’a pas commandé.', 'Wir haben es aus eigenem Antrieb gestaltet. Thanh’s hat es nicht beauftragt.'],
    frame: h => h.video(`${W}/thanhs/poster`, 640, 800),
    stage: ['thanhs/a', 40, 'st-wide', 1280, 731],
    body: h => h.say('idea', ['Hạ Long Bay turns into a bowl of phở.', 'La baie d’Hạ Long devient un bol de phở.', 'Die Hạ-Long-Bucht wird zu einer Schale Phở.'],
      [['Thanh’s is a family place that serves Vietnamese lunch at two addresses in Luxembourg. Most restaurant sites open on a photo of a plate. This one opens on the country, and your scroll turns it into lunch.', 'Thanh’s est une maison familiale qui sert des déjeuners vietnamiens à deux adresses au Luxembourg. La plupart des sites de restaurant s’ouvrent sur la photo d’un plat. Celui-ci s’ouvre sur le pays, et votre défilement en fait un déjeuner.', 'Thanh’s ist ein Familienbetrieb mit vietnamesischem Mittagstisch an zwei Adressen in Luxemburg. Die meisten Restaurant-Websites beginnen mit einem Tellerfoto. Diese beginnt mit dem Land, und beim Scrollen wird daraus das Mittagessen.']]) +
      h.stage('thanhs/b', 40, 'st-wide', 1280, 731, `<div class="col"><h2 class="hd"${h.t('two', ['The rice terraces turn into bò bún.', 'Les rizières en terrasses deviennent un bò bún.', 'Die Reisterrassen werden zu Bò Bún.'])}</h2></div>`) },

  { w: 'iwo', dir: 'sushi-iwo', slug: 'sushi-iwo', name: 'iwo', group: 'concept', color: '#e9b0c4', url: '/demo/sushi-iwo/',
    cap: ['Website concept for a sushi and wok restaurant in Ettelbruck.', 'Concept de site web pour un restaurant de sushis et de wok à Ettelbruck.', 'Website-Konzept für ein Sushi- und Wok-Restaurant in Ettelbrück.'],
    scope: ['Website concept', 'Concept de site web', 'Website-Konzept'],
    made: ['We designed this on our own initiative. iwo did not commission it.', 'Nous l’avons conçu de notre propre initiative. iwo ne nous l’a pas commandé.', 'Wir haben es aus eigenem Antrieb gestaltet. iwo hat es nicht beauftragt.'],
    frame: h => h.video(`${W}/iwo/poster`, 640, 800),
    stage: ['iwo/f', 48, 'st-iwo', 960, 1194],
    body: h => h.say('idea', ['A whole menu in modeling clay.', 'Toute une carte en pâte à modeler.', 'Eine ganze Speisekarte aus Knete.'],
      [['iwo is a family restaurant, generous and never stiff, so the site is too. Each dish is a small digital clay model on a round wooden stage, and each has its own candy-colored ground.', 'iwo est un restaurant familial, généreux et jamais guindé ; le site aussi. Chaque plat est un petit modèle numérique en pâte à modeler, posé sur une scène ronde en bois, sur son propre fond couleur bonbon.', 'iwo ist ein Familienrestaurant, großzügig und nie steif, und so ist auch die Website. Jedes Gericht ist ein kleines digitales Knetmodell auf einer runden Holzbühne, jedes auf seinem eigenen bonbonfarbenen Grund.']]) + `
  <div class="col set clay">${['platter', 'wok', 'poke'].map(x => h.video(`${W}/iwo/${x}`, 720, 896)).join('')}</div>` },

  { w: 'ramen', dir: 'ramen-samurai', slug: 'ramen-samurai', name: 'Ramen Samurai', group: 'concept', color: '#1b2346', url: '/demo/ramen-samurai/',
    cap: ['Website concept for a ramen shop in Luxembourg City.', 'Concept de site web pour un restaurant de ramen à Luxembourg-ville.', 'Website-Konzept für ein Ramen-Lokal in Luxemburg-Stadt.'],
    scope: ['Website concept', 'Concept de site web', 'Website-Konzept'],
    made: ['We designed this on our own initiative. Ramen Samurai did not commission it.', 'Nous l’avons conçu de notre propre initiative. Ramen Samurai ne nous l’a pas commandé.', 'Wir haben es aus eigenem Antrieb gestaltet. Ramen Samurai hat es nicht beauftragt.'],
    frame: () => `<span class="rolls" data-cycle="3200">${['oni', 'carp', 'shrine', 'tonkotsu'].map((x, i) => `<img ${i ? 'data-src' : 'src'}="${W}/ramen/${x}-s.webp" alt="" width="640" height="1000" decoding="async">`).join('')}</span>`,
    body: h => `
  <div class="col cloth"><div>${h.img(`${W}/ramen/oni.webp`, 'An oni toasting with a beer, in the style of a festival banner')}</div><div>${h.img(`${W}/ramen/carp.webp`, 'A carp in the waves, in the style of a festival banner')}</div><div>${h.img(`${W}/ramen/shrine.webp`, 'A shrine festival, in the style of a banner')}</div></div>` +
      h.say('idea', ['The banners come off the wall and onto the page.', 'Les bannières quittent le mur pour la page.', 'Die Banner kommen von der Wand auf die Seite.'],
        [['Giant festival banners hang in the shop on Avenue Monterey: a one-eyed oni with a beer, a carp in the waves. We made our own digital versions and let them unroll as you scroll.', 'De grandes bannières de festival sont accrochées dans le restaurant de l’avenue Monterey : un oni borgne avec une bière, une carpe dans les vagues. Nous en avons créé nos propres versions numériques, qui se déroulent au fil du défilement.', 'Im Lokal an der Avenue Monterey hängen riesige Festivalbanner: ein einäugiger Oni mit Bier, ein Karpfen in den Wellen. Wir haben unsere eigenen digitalen Versionen gemacht und lassen sie beim Scrollen ausrollen.']]) + `
  <div class="col set two">${h.img(`${W}/ramen/tonkotsu.webp`, 'The menu mural for tonkotsu ramen')}${h.img(`${W}/ramen/cats.webp`, 'The ramen cats')}</div>` },

  { w: 'lounbreck', dir: 'lounbreck', slug: 'lounbreck', name: 'Lounbrëck', group: 'work', color: '#f4f6f9', url: 'https://www.lounbreck.com/',
    title: ['logo, website and software', 'logo, site web et logiciel', 'Logo, Website und Software'],
    cap: ['Payroll compliance software for cross-border staff.', 'Logiciel de conformité de paie pour les frontaliers.', 'Compliance-Software für die Lohnabrechnung von Grenzgängern.'],
    about: ['Payroll compliance software for Luxembourg employers with cross-border staff.', 'Un logiciel de conformité de paie pour les employeurs luxembourgeois qui emploient des frontaliers.', 'Compliance-Software für die Lohnabrechnung Luxemburger Arbeitgeber mit Grenzgängern.'],
    did: ['We designed the logo and visual identity, and built the website and the product.', 'Nous avons conçu le logo et l’identité visuelle, et réalisé le site web et le produit.', 'Wir haben das Logo und das Erscheinungsbild gestaltet und die Website und das Produkt gebaut.'],
    scope: ['Logo, visual identity, website and software', 'Logo, identité visuelle, site web et logiciel', 'Logo, Erscheinungsbild, Website und Software'],
    made: ['The website, in English, French and German, and the product: the compliance register and its alerts.', 'Le site web, en anglais, en français et en allemand, et le produit : le registre de conformité et ses alertes.', 'Die Website auf Englisch, Französisch und Deutsch und das Produkt: das Compliance-Register und seine Warnungen.'],
    frame: () => '<span class="days" aria-hidden="true"></span>',
    body: h => `
  <div class="col set day35" aria-hidden="true"></div>
  <div class="col set idn"><div class="lg" role="img" aria-label="Lounbrëck logo"><b>Lounbrëck<i>.</i></b></div><div class="side" aria-hidden="true"><div class="sw"><i style="background:#0e1726"></i><i style="background:#b03a30"></i><i style="background:#e0e5ed"></i><i style="background:#ffffff"></i></div><div class="ty"><b>Aa</b><span>Aa</span></div></div></div>
  <div class="col set scr">${h.shot(`${W}/lounbreck/landing-2.webp`, `${W}/lounbreck/landing-m.webp`, 'The Lounbrëck home page')}</div>
  <div class="col set scr">${h.shot(`${W}/lounbreck/product-2.webp`, `${W}/lounbreck/product-m.webp`, 'The Lounbrëck compliance register')}</div>` },

  { w: 'bwr', dir: 'bwr', slug: 'books-worth-reading', name: 'Books Worth Reading', group: 'work', color: '#f8f4ec', url: 'https://www.books-worth-reading.com/',
    title: ['logo and website design', 'logo et site web', 'Logo und Website'],
    cap: ['Logo, visual identity and website for books by TED speakers.', 'Logo, identité visuelle et site web pour des livres de conférenciers TED.', 'Logo, Erscheinungsbild und Website für Bücher von TED-Rednern.'],
    about: ['Books by TED speakers, each paired with the speaker’s talk.', 'Des livres de conférenciers TED, chacun associé à la conférence de son auteur.', 'Bücher von TED-Rednern, jedes mit dem Talk seines Autors.'],
    did: ['We designed the logo and visual identity, and built the website.', 'Nous avons conçu le logo et l’identité visuelle, et réalisé le site web.', 'Wir haben das Logo und das Erscheinungsbild gestaltet und die Website gebaut.'],
    scope: ['Website for a book catalog', 'Site web d’un catalogue de livres', 'Website für einen Buchkatalog'],
    made: ['The website, the catalog with its speaker, category and collection pages, and the reading lists.', 'Le site web, le catalogue avec ses pages intervenants, catégories et collections, et les listes de lecture.', 'Die Website, der Katalog mit Seiten für Sprecher, Kategorien und Sammlungen und die Leselisten.'],
    frame: () => '<span class="bk" aria-hidden="true"><u class="pg"></u><u class="cv"></u></span>',
    media: h => h.shot(`${W}/bwr/home.webp`, `${W}/bwr/home-m.webp`, 'The Books Worth Reading home page'),
    body: h => `
  <div class="col set idn"><div class="lg" role="img" aria-label="Books Worth Reading logo"><b>Books Worth <em>Reading</em></b></div><div class="side" aria-hidden="true"><div class="sw"><i style="background:#1a1a1a"></i><i style="background:#c43127"></i><i style="background:#f8f4ec"></i><i style="background:#ffffff"></i></div><div class="ty"><b>Aa</b><em>Aa</em></div></div></div>` },

  { w: 'luxlucis', dir: 'luxlucis', slug: 'lux-lucis-consulting', name: 'Lux Lucis Consulting', group: 'work', color: '#0a1628', url: 'https://www.luxlucisconsulting.com/',
    title: ['logo and website design', 'logo et site web', 'Logo und Website'],
    cap: ['Logo, visual identity and website for an advisory firm in Luxembourg.', 'Logo, identité visuelle et site web d’un cabinet de conseil à Luxembourg.', 'Logo, Erscheinungsbild und Website für eine Beratungsfirma in Luxemburg.'],
    about: ['An advisory firm in Luxembourg for European venture funds and family offices.', 'Un cabinet de conseil à Luxembourg, pour des fonds de capital-risque et des family offices européens.', 'Eine Beratungsfirma in Luxemburg für europäische Venture-Fonds und Family Offices.'],
    did: ['We designed the logo and visual identity, and built the website.', 'Nous avons conçu le logo et l’identité visuelle, et réalisé le site web.', 'Wir haben das Logo und das Erscheinungsbild gestaltet und die Website gebaut.'],
    scope: ['Website for an advisory firm', 'Site web d’un cabinet de conseil', 'Website für eine Beratungsfirma'],
    made: ['The website and the pages of the research series.', 'Le site web et les pages de la série de recherches.', 'Die Website und die Seiten der Research-Reihe.'],
    frame: () => `<img class="fill" src="${W}/luxlucis/dusk.webp" alt="" width="1040" height="1300" decoding="async"><i class="gl"></i>`,
    media: h => h.shot(`${A}/luxlucis/d0.webp`, `${W}/luxlucis/home-m.webp`, 'The Lux Lucis Consulting home page'),
    body: () => '' },
];
export const P = ALL.filter(p => p.group !== 'concept');

// French and German for the image descriptions above, keyed by the English text
export const ALTS = {
  'The Ida Nefes logo: a mountain line with a drop of honey at its foot': ['Le logo Ida Nefes : une ligne de montagne, une goutte de miel à son pied', 'Das Ida-Nefes-Logo: eine Berglinie mit einem Honigtropfen an ihrem Fuß'],
  'The product icons on the Ida Nefes website': ['Les icônes des produits sur le site Ida Nefes', 'Die Produkt-Icons auf der Ida-Nefes-Website'],
  'Ida Nefes honey jar': ['Pot de miel Ida Nefes', 'Ida-Nefes-Honigglas'],
  'Ida Nefes thyme jar': ['Pot de thym Ida Nefes', 'Ida-Nefes-Thymianglas'],
  'Ida Nefes saffron jar': ['Pot de safran Ida Nefes', 'Ida-Nefes-Safranglas'],
  'The Ida Nefes gift box': ['Le coffret Ida Nefes', 'Die Ida-Nefes-Geschenkbox'],
  'The brochure cover': ['La couverture de la brochure', 'Die Titelseite der Broschüre'],
  'The back of the brochure': ['Le dos de la brochure', 'Die Rückseite der Broschüre'],
  'The Pasharo website, from the firm’s statement to its exit-readiness program': ['Le site Pasharo, de la présentation du cabinet à son programme de préparation à la cession', 'Die Pasharo-Website, von der Vorstellung der Firma bis zu ihrem Exit-Readiness-Programm'],
  'An article page in The Ember Review': ['Une page d’article de The Ember Review', 'Eine Artikelseite von The Ember Review'],
  'Issue 2 of The Ember Review, Autumn 2026, shown as a printed copy': ['Le numéro 2 de The Ember Review, automne 2026, présenté comme un exemplaire imprimé', 'Ausgabe 2 von The Ember Review, Herbst 2026, als gedrucktes Exemplar dargestellt'],
  'The Ember Scholars home page': ['La page d’accueil d’Ember Scholars', 'Die Startseite von Ember Scholars'],
  'The Lounbrëck home page': ['La page d’accueil de Lounbrëck', 'Die Startseite von Lounbrëck'],
  'The Lounbrëck compliance register': ['Le registre de conformité Lounbrëck', 'Das Compliance-Register von Lounbrëck'],
  'The Books Worth Reading home page': ['La page d’accueil de Books Worth Reading', 'Die Startseite von Books Worth Reading'],
  'The Lux Lucis Consulting home page': ['La page d’accueil de Lux Lucis Consulting', 'Die Startseite von Lux Lucis Consulting'],
};
