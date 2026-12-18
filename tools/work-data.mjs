// The projects: every text is [English, French, German]. tools/build-work.mjs turns this into pages.
// about / did: the two lines that open a project page (what the brand is, what we did). After them the page is pictures only.
// frame: what lives in the 4:5 poster. hero / media: what opens the project page. body: the page itself.
// h is the helper set from build-work.mjs: video, img, stage, say, t.
export const W = '/assets/worlds', A = '/assets/work';

// The three restaurant concepts (group 'concept') are parked: Can, 2026-12-17, "get rid of the restaurants for now".
// Their pages and images were removed from the site; restore them from commit 85d0c83 before showing them again.
const ALL = [
  { w: 'ida', dir: 'ida-nefes', slug: 'ida-nefes', name: 'Ida Nefes', group: 'work', color: '#dbe3d2', url: 'https://www.idanefes.com/',
    cap: ['Logo, website, print and packaging for a natural-foods brand.', 'Logo, site web, imprimés et emballages pour une marque d’aliments naturels.', 'Logo, Website, Druck und Verpackung für eine Naturkostmarke.'],
    about: ['A natural-foods brand from Mount Ida, in Türkiye.', 'Une marque d’aliments naturels du mont Ida, en Turquie.', 'Eine Naturkostmarke vom Ida-Gebirge in der Türkei.'],
    did: ['We designed the logo, the website, the gift box, the labels and a brochure.', 'Nous avons conçu le logo, le site web, le coffret, les étiquettes et une brochure.', 'Wir haben das Logo, die Website, die Geschenkbox, die Etiketten und eine Broschüre gestaltet.'],
    scope: ['Logo, website, print and packaging', 'Logo, site web, imprimés et emballages', 'Logo, Website, Druck und Verpackung'],
    made: ['The logo, the website, the gift-box lid, the jar labels and an A5 brochure.', 'Le logo, le site web, le couvercle du coffret, les étiquettes des pots et une brochure A5.', 'Das Logo, die Website, der Deckel der Geschenkbox, die Glasetiketten und eine A5-Broschüre.'],
    frame: h => h.video(`${W}/ida/poster`, 640, 800),
    stage: ['ida/f', 64, 'st-wide', 1360, 798],
    body: h => `
  <div class="col set logo">${h.img(`${A}/ida-nefes/logo-forest.webp`, 'The Ida Nefes logo: a mountain line with a drop of honey at its foot')}</div>
  <div class="col set three">${h.img(`${W}/ida/jar-bal.webp`, 'Ida Nefes honey jar')}${h.img(`${W}/ida/jar-kekik.webp`, 'Ida Nefes thyme jar')}${h.img(`${W}/ida/jar-safran.webp`, 'Ida Nefes saffron jar')}</div>
  <div class="col set">${h.img(`${A}/ida-nefes/render-hero.webp`, 'The Ida Nefes gift box')}</div>
  <div class="col set two">${h.img(`${A}/ida-nefes/bro-cover.webp`, 'The brochure cover')}${h.img(`${A}/ida-nefes/bro-back.webp`, 'The back of the brochure')}</div>` },

  { w: 'pasharo', dir: 'pasharo', slug: 'pasharo', name: 'Pasharo', group: 'work', color: '#15263c', url: 'https://www.pasharo.com/',
    cap: ['Website for a corporate-finance advisory in London.', 'Le site d’un conseil en finance d’entreprise à Londres.', 'Website für eine Corporate-Finance-Beratung in London.'],
    about: ['A corporate-finance advisory in London, established in 2018.', 'Un conseil en finance d’entreprise à Londres, fondé en 2018.', 'Eine Corporate-Finance-Beratung in London, gegründet 2018.'],
    did: ['We designed and built the website.', 'Nous avons conçu et réalisé le site web.', 'Wir haben die Website gestaltet und gebaut.'],
    scope: ['Website', 'Site web', 'Website'],
    made: ['The website, from the opening film to the contact form.', 'Le site web, du film d’ouverture au formulaire de contact.', 'Die Website, vom Eröffnungsfilm bis zum Kontaktformular.'],
    frame: h => h.video(`${W}/pasharo/poster`, 640, 800),
    media: h => h.video(`${W}/pasharo/wide`, 1920, 1080),
    body: h => `
  <div class="col set scr">${h.img(`${W}/pasharo/firm.webp`, 'Pasharo: who the firm is, in cream type on navy')}</div>
  <div class="col set scr">${h.img(`${W}/pasharo/who.webp`, 'Pasharo: who the firm works with, and its exit-readiness offer')}</div>` },

  { w: 'ember', dir: 'emberreview', slug: 'the-ember-review', name: 'Ember', group: 'work', color: '#26215c', url: 'https://emberreview.org/',
    cap: ['Websites and cover art for a research journal and its mentorship program.', 'Sites web et couvertures pour une revue de recherche et son programme de mentorat.', 'Websites und Titelbilder für ein Forschungsjournal und sein Mentoring-Programm.'],
    about: ['The Ember Review is an open-access research journal. Ember Scholars is the mentorship program that publishes it.', 'The Ember Review est une revue de recherche en libre accès. Ember Scholars est le programme de mentorat qui la publie.', 'The Ember Review ist ein frei zugängliches Forschungsjournal. Ember Scholars ist das Mentoring-Programm, das es herausgibt.'],
    did: ['We designed and built both websites, and made a cover for every article.', 'Nous avons conçu et réalisé les deux sites web, et créé une couverture pour chaque article.', 'Wir haben beide Websites gestaltet und gebaut und für jeden Artikel ein Titelbild gemacht.'],
    scope: ['Two websites and the cover art', 'Deux sites web et les couvertures', 'Zwei Websites und die Titelbilder'],
    made: ['Both websites, the article pages, archive and search, the submission form, and a cover for every article.', 'Les deux sites, les pages d’articles, les archives et la recherche, le formulaire de soumission, et une couverture pour chaque article.', 'Beide Websites, die Artikelseiten, Archiv und Suche, das Einreichungsformular und ein Titelbild für jeden Artikel.'],
    frame: () => `<span class="deck" data-cycle="2600">${['07', '02', '05', '10', '12', '00'].map((n, i) => `<img ${i ? 'data-src' : 'src'}="${W}/ember/c${n}.webp" alt="" width="840" height="560" decoding="async">`).join('')}</span>`,
    body: h => `
  <div class="belt" aria-hidden="true">${[[7, 2, 5, 10, 12, 0, 3], [1, 4, 6, 8, 9, 11, 13]].map(r => `<div>${r.map(n => `<img src="${W}/ember/c${String(n).padStart(2, '0')}.webp" alt="" width="840" height="560" decoding="async">`).join('')}</div>`).join('')}</div>
  <div class="col set scr">${h.img(`${W}/ember/article.webp`, 'An article page in The Ember Review')}</div>
  <div class="col set two">${h.img(`${A}/emberreview/pdf-p0.webp`, 'First page of an article PDF')}${h.img(`${A}/emberreview/pdf-p1.webp`, 'Second page of an article PDF')}</div>
  <div class="col set scr">${h.img(`${W}/ember/scholars.webp`, 'The Ember Scholars home page')}</div>` },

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
    cap: ['Payroll compliance software for cross-border staff.', 'Logiciel de conformité de paie pour les frontaliers.', 'Compliance-Software für die Lohnabrechnung von Grenzgängern.'],
    about: ['Payroll compliance software for Luxembourg employers with cross-border staff.', 'Un logiciel de conformité de paie pour les employeurs luxembourgeois de frontaliers.', 'Compliance-Software für die Lohnabrechnung Luxemburger Arbeitgeber mit Grenzgängern.'],
    did: ['We designed and built the website and the product.', 'Nous avons conçu et réalisé le site web et le produit.', 'Wir haben die Website und das Produkt gestaltet und gebaut.'],
    scope: ['Website and software', 'Site web et logiciel', 'Website und Software'],
    made: ['The website, in English, French and German, and the product: the compliance register and its alerts.', 'Le site web, en anglais, en français et en allemand, et le produit : le registre de conformité et ses alertes.', 'Die Website auf Englisch, Französisch und Deutsch und das Produkt: das Compliance-Register und seine Warnungen.'],
    frame: () => '<span class="days" aria-hidden="true"></span>',
    body: h => `
  <div class="col set day35" aria-hidden="true"></div>
  <div class="col set scr">${h.img(`${W}/lounbreck/register.webp`, 'The Lounbrëck compliance register')}</div>
  <div class="col set scr">${h.img(`${W}/lounbreck/home.webp`, 'The Lounbrëck home page')}</div>` },

  { w: 'bwr', dir: 'bwr', slug: 'books-worth-reading', name: 'Books Worth Reading', group: 'work', color: '#f8f4ec', url: 'https://www.books-worth-reading.com/',
    cap: ['A catalog of books by TED speakers, each paired with the talk.', 'Un catalogue de livres d’intervenants TED, chacun associé à sa conférence.', 'Ein Katalog mit Büchern von TED-Sprechern, jedes mit dem passenden Talk.'],
    about: ['A catalog of books by TED speakers, each paired with the speaker’s talk.', 'Un catalogue de livres d’intervenants TED, chacun associé à la conférence de son auteur.', 'Ein Katalog mit Büchern von TED-Sprechern, jedes mit dem Talk seines Autors.'],
    did: ['We designed and built the website and the catalog.', 'Nous avons conçu et réalisé le site web et le catalogue.', 'Wir haben die Website und den Katalog gestaltet und gebaut.'],
    scope: ['Website for a book catalog', 'Site web d’un catalogue de livres', 'Website für einen Buchkatalog'],
    made: ['The website, the catalog with its speaker, category and collection pages, and the reading lists.', 'Le site web, le catalogue avec ses pages intervenants, catégories et collections, et les listes de lecture.', 'Die Website, der Katalog mit Seiten für Sprecher, Kategorien und Sammlungen und die Leselisten.'],
    frame: () => '<span class="bk" aria-hidden="true"><u class="pg"></u><u class="cv"></u></span>',
    media: h => h.img(`${W}/bwr/home.webp`, 'The Books Worth Reading home page'),
    body: h => `
  <div class="col set scr">${h.img(`${W}/bwr/book.webp`, 'A book page, with its paired TED talk')}</div>` },

  { w: 'luxlucis', dir: 'luxlucis', slug: 'lux-lucis-consulting', name: 'Lux Lucis Consulting', group: 'work', color: '#0a1628', url: 'https://www.luxlucisconsulting.com/',
    cap: ['Website for an advisory firm in Luxembourg.', 'Le site d’un cabinet de conseil à Luxembourg.', 'Website für eine Beratungsfirma in Luxemburg.'],
    about: ['An advisory firm in Luxembourg for European venture funds and family offices.', 'Un cabinet de conseil à Luxembourg, pour des fonds de capital-risque et des family offices européens.', 'Eine Beratungsfirma in Luxemburg für europäische Venture-Fonds und Family Offices.'],
    did: ['We designed and built the website.', 'Nous avons conçu et réalisé le site web.', 'Wir haben die Website gestaltet und gebaut.'],
    scope: ['Website for an advisory firm', 'Site web d’un cabinet de conseil', 'Website für eine Beratungsfirma'],
    made: ['The website and the pages of the research series.', 'Le site web et les pages de la série de recherches.', 'Die Website und die Seiten der Research-Reihe.'],
    frame: () => `<img class="fill" src="${W}/luxlucis/dusk.webp" alt="" width="1040" height="1300" decoding="async"><i class="gl"></i>`,
    media: h => h.img(`${A}/luxlucis/d0.webp`, 'The Lux Lucis Consulting home page'),
    body: h => `
  <div class="col set mini"><span class="frame w-luxlucis"><img class="fill" src="${W}/luxlucis/dusk.webp" alt="Lux Lucis Consulting: the gold skyline over Luxembourg at dusk" width="1040" height="1300" loading="lazy" decoding="async"><i class="gl"></i></span></div>` },
];
export const P = ALL.filter(p => p.group !== 'concept');
