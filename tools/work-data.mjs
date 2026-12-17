// The projects: every text is [English, French, German]. tools/build-work.mjs turns this into pages.
// frame: what lives in the 4:5 poster. hero / media: what opens the project page. body: the page itself.
// h is the helper set from build-work.mjs: video, img, stage, say, t.
export const W = '/assets/worlds', A = '/assets/work';

// The three restaurant concepts (group 'concept') are parked: Can, 2026-12-17, "get rid of the restaurants for now".
// Their pages and images were removed from the site; restore them from commit 85d0c83 before showing them again.
const ALL = [
  { w: 'ida', dir: 'ida-nefes', slug: 'ida-nefes', name: 'Ida Nefes', group: 'work', color: '#dbe3d2', url: 'https://www.idanefes.com/',
    cap: ['Logo, website, print and packaging for a natural-foods brand.', 'Logo, site web, imprimés et emballages pour une marque d’aliments naturels.', 'Logo, Website, Druck und Verpackung für eine Naturkostmarke.'],
    scope: ['Logo, website, print and packaging', 'Logo, site web, imprimés et emballages', 'Logo, Website, Druck und Verpackung'],
    made: ['The logo, the website, the gift-box lid, the jar labels and an A5 brochure.', 'Le logo, le site web, le couvercle du coffret, les étiquettes des pots et une brochure A5.', 'Das Logo, die Website, der Deckel der Geschenkbox, die Glasetiketten und eine A5-Broschüre.'],
    frame: h => h.video(`${W}/ida/poster`, 640, 800),
    stage: ['ida/f', 64, 'st-wide', 1360, 798],
    body: h => h.say('idea', ['The mountain turns into a drop of honey, and the two become the logo.', 'La montagne devient une goutte de miel, et les deux forment le logo.', 'Der Berg wird zum Honigtropfen, und beide werden zum Logo.'],
      [['A natural-foods brand from Mount Ida, in Türkiye. We designed their logo and carried it through every piece we made.', 'Une marque d’aliments naturels du mont Ida, en Turquie. Nous avons conçu son logo et l’avons décliné sur chaque pièce que nous avons réalisée.', 'Eine Naturkostmarke vom Ida-Gebirge in der Türkei. Wir haben ihr Logo gestaltet und es durch jedes Stück geführt, das wir gemacht haben.']]) + `
  <div class="col set logo">${h.img(`${A}/ida-nefes/logo-forest.webp`, 'The Ida Nefes logo: a mountain line with a drop of honey at its foot')}</div>
  <div class="col set three">${h.img(`${W}/ida/jar-bal.webp`, 'Ida Nefes honey jar')}${h.img(`${W}/ida/jar-kekik.webp`, 'Ida Nefes thyme jar')}${h.img(`${W}/ida/jar-safran.webp`, 'Ida Nefes saffron jar')}</div>` +
      h.say('print', ['One mark, from a gift-box lid to a browser tab.', 'Un même signe, du couvercle d’un coffret à l’onglet d’un navigateur.', 'Ein Zeichen, vom Deckel der Geschenkbox bis zum Browser-Tab.'],
        [['The line of the mountain is thin enough to sit quietly on a label and clear enough to carry the lid on its own.', 'Le trait de la montagne est assez fin pour rester discret sur une étiquette, et assez net pour porter seul le couvercle.', 'Die Linie des Berges ist fein genug für ein Etikett und klar genug, um den Deckel allein zu tragen.']], true) + `
  <div class="col set">${h.img(`${A}/ida-nefes/render-hero.webp`, 'The Ida Nefes gift box')}</div>
  <div class="col set two">${h.img(`${A}/ida-nefes/bro-cover.webp`, 'The brochure cover')}${h.img(`${A}/ida-nefes/bro-back.webp`, 'The back of the brochure')}</div>` },

  { w: 'pasharo', dir: 'pasharo', slug: 'pasharo', name: 'Pasharo', group: 'work', color: '#15263c', url: 'https://www.pasharo.com/',
    cap: ['Website for a corporate-finance advisory in London.', 'Le site d’un conseil en finance d’entreprise à Londres.', 'Website für eine Corporate-Finance-Beratung in London.'],
    scope: ['Website', 'Site web', 'Website'],
    made: ['The website, from the opening film to the contact form.', 'Le site web, du film d’ouverture au formulaire de contact.', 'Die Website, vom Eröffnungsfilm bis zum Kontaktformular.'],
    frame: h => h.video(`${W}/pasharo/poster`, 640, 800),
    media: h => h.video(`${W}/pasharo/wide`, 1920, 1080),
    body: h => h.say('idea', ['An albatross over dark water, in place of handshakes and skylines.', 'Un albatros au-dessus d’une eau sombre, plutôt que des poignées de main et des gratte-ciel.', 'Ein Albatros über dunklem Wasser statt Händedruck und Skyline.'],
      [['A corporate-finance advisory in London, established in 2018. It advises founders, shareholders and management teams on transactions and strategic decisions.', 'Un conseil en finance d’entreprise à Londres, fondé en 2018. Il conseille fondateurs, actionnaires et équipes de direction sur leurs transactions et leurs décisions stratégiques.', 'Eine Corporate-Finance-Beratung in London, gegründet 2018. Sie berät Gründer, Gesellschafter und Geschäftsleitungen bei Transaktionen und strategischen Entscheidungen.'],
        ['The bird never lands and never hurries. Over it sits the firm’s own line: corporate finance advisory for decisive moments.', 'L’oiseau ne se pose jamais et ne se presse jamais. Au-dessus, la phrase du cabinet : le conseil en finance d’entreprise pour les moments décisifs.', 'Der Vogel landet nie und eilt nie. Darüber steht der Satz der Firma: Corporate-Finance-Beratung für entscheidende Momente.']]) + `
  <div class="col set scr">${h.img(`${W}/pasharo/firm.webp`, 'Pasharo: who the firm is, in cream type on navy')}</div>` +
      h.say('quiet', ['Below the film, the page goes quiet.', 'Sous le film, la page se fait calme.', 'Unter dem Film wird die Seite ruhig.'],
        [['Navy, cream and short columns. The exit-readiness program states its fee, timeline and deliverables, so a founder can judge the fit before the first call.', 'Bleu marine, crème et colonnes courtes. Le programme de préparation à la cession annonce ses honoraires, son calendrier et ses livrables : un fondateur peut juger avant le premier appel.', 'Navy, Creme und kurze Spalten. Das Exit-Readiness-Programm nennt Honorar, Zeitrahmen und Ergebnisse, damit Gründer vor dem ersten Gespräch wissen, ob es passt.']], true) + `
  <div class="col set scr">${h.img(`${W}/pasharo/who.webp`, 'Pasharo: who the firm works with, and its exit-readiness offer')}</div>` },

  { w: 'ember', dir: 'emberreview', slug: 'the-ember-review', name: 'Ember', group: 'work', color: '#26215c', url: 'https://emberreview.org/',
    cap: ['Websites and cover art for a research journal and its mentorship program.', 'Sites web et couvertures pour une revue de recherche et son programme de mentorat.', 'Websites und Titelbilder für ein Forschungsjournal und sein Mentoring-Programm.'],
    scope: ['Two websites and the cover art', 'Deux sites web et les couvertures', 'Zwei Websites und die Titelbilder'],
    made: ['Both websites, the article pages, archive and search, the submission form, and a cover for every article.', 'Les deux sites, les pages d’articles, les archives et la recherche, le formulaire de soumission, et une couverture pour chaque article.', 'Beide Websites, die Artikelseiten, Archiv und Suche, das Einreichungsformular und ein Titelbild für jeden Artikel.'],
    frame: () => `<span class="deck" data-cycle="2600">${['07', '02', '05', '10', '12', '00'].map((n, i) => `<img ${i ? 'data-src' : 'src'}="${W}/ember/c${n}.webp" alt="" width="840" height="560" decoding="async" style="--r:${[-2, 1.5, -1, 2, -1.5, 1][i]}deg">`).join('')}</span>`,
    body: h => `
  <div class="belt" aria-hidden="true">${[[7, 2, 5, 10, 12, 0, 3], [1, 4, 6, 8, 9, 11, 13]].map(r => `<div>${r.map(n => `<img src="${W}/ember/c${String(n).padStart(2, '0')}.webp" alt="" width="840" height="560" decoding="async">`).join('')}</div>`).join('')}</div>` +
      h.say('idea', ['Every article gets a cover of its own.', 'Chaque article a sa propre couverture.', 'Jeder Artikel bekommt sein eigenes Titelbild.'],
        [['The Ember Review is an open-access journal of original research by students and independent researchers. Ember Scholars, the mentorship program, publishes it.', 'The Ember Review est une revue en libre accès, consacrée à la recherche originale d’élèves et de chercheurs indépendants. Ember Scholars, le programme de mentorat, la publie.', 'The Ember Review ist ein frei zugängliches Journal für eigene Forschung von Schülern und unabhängigen Forschenden. Herausgegeben wird es vom Mentoring-Programm Ember Scholars.'],
          ['The covers share one hand: a thin navy line, coral, and a lot of white. A paper on inflation and a paper on stem cells look like the same journal.', 'Les couvertures partagent une même main : un trait marine fin, du corail et beaucoup de blanc. Un article sur l’inflation et un autre sur les cellules souches ont l’air de la même revue.', 'Alle Titelbilder haben dieselbe Handschrift: eine feine dunkelblaue Linie, Koralle und viel Weiß. Ein Artikel über Inflation und einer über Stammzellen sehen nach demselben Journal aus.']]) + `
  <div class="col set scr">${h.img(`${W}/ember/article.webp`, 'An article page in The Ember Review')}</div>` +
      h.say('read', ['Made to be read, cited and printed.', 'Fait pour être lu, cité et imprimé.', 'Gemacht zum Lesen, Zitieren und Drucken.'],
        [['Every article has a permanent address, a ready-made citation and a PDF set like a journal page. The Review is a registered serial publication, ISSN 3153-8010.', 'Chaque article a une adresse permanente, une citation prête à l’emploi et un PDF composé comme une page de revue. La revue est une publication en série enregistrée, ISSN 3153-8010.', 'Jeder Artikel hat eine feste Adresse, ein fertiges Zitat und ein PDF, gesetzt wie eine Journalseite. Das Journal ist eine registrierte fortlaufende Publikation, ISSN 3153-8010.']], true) + `
  <div class="col set two">${h.img(`${A}/emberreview/pdf-p0.webp`, 'First page of an article PDF')}${h.img(`${A}/emberreview/pdf-p1.webp`, 'Second page of an article PDF')}</div>` +
      h.say('sch', ['Its sister, Ember Scholars, speaks to students.', 'Sa sœur, Ember Scholars, s’adresse aux élèves.', 'Die Schwester, Ember Scholars, spricht zu den Schülern.'],
        [['Same purple, same serif, a warmer voice. The site tells the program in plain steps: a question, a mentor, and a piece of research that belongs to the student.', 'Même violet, même caractère, un ton plus chaleureux. Le site raconte le programme en étapes simples : une question, un mentor, et un travail de recherche qui appartient à l’élève.', 'Dasselbe Violett, dieselbe Schrift, ein wärmerer Ton. Die Website erzählt das Programm in einfachen Schritten: eine Frage, ein Mentor und eine Forschungsarbeit, die dem Schüler gehört.']]) + `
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

  { w: 'lounbreck', dir: 'lounbreck', slug: 'lounbreck', name: 'Lounbrëck', group: 'also', color: '#f4f6f9', url: 'https://www.lounbreck.com/',
    cap: ['Payroll compliance software for cross-border staff.', 'Logiciel de conformité de paie pour les frontaliers.', 'Compliance-Software für die Lohnabrechnung von Grenzgängern.'],
    scope: ['Website and software', 'Site web et logiciel', 'Website und Software'],
    made: ['The website, in English, French and German, and the product: the compliance register and its alerts.', 'Le site web, en anglais, en français et en allemand, et le produit : le registre de conformité et ses alertes.', 'Die Website auf Englisch, Französisch und Deutsch und das Produkt: das Compliance-Register und seine Warnungen.'],
    frame: () => '<span class="days" aria-hidden="true"></span>',
    body: h => `
  <div class="col set day35" aria-hidden="true"></div>` +
      h.say('idea', ['Thirty-four days are fine. The thirty-fifth is not.', 'Trente-quatre jours, tout va bien. Le trente-cinquième change tout.', 'Vierunddreißig Tage sind in Ordnung. Der fünfunddreißigste nicht.'],
        [['Software for Luxembourg employers with cross-border staff. It counts each frontalier’s days worked outside Luxembourg and warns before a threshold is crossed.', 'Un logiciel pour les employeurs luxembourgeois de frontaliers. Il compte les jours travaillés hors du Luxembourg par chaque frontalier et prévient avant qu’un seuil soit franchi.', 'Software für Luxemburger Arbeitgeber mit Grenzgängern. Sie zählt die Arbeitstage jedes Grenzgängers außerhalb Luxemburgs und warnt, bevor eine Schwelle überschritten wird.'],
          ['The whole product follows from that count, so the design does too: one bar per person, filling up.', 'Tout le produit découle de ce décompte, et le design aussi : une barre par personne, qui se remplit.', 'Das ganze Produkt folgt aus dieser Zählung, und das Design auch: ein Balken pro Person, der sich füllt.']]) + `
  <div class="col set scr">${h.img(`${W}/lounbreck/register.webp`, 'The Lounbrëck compliance register')}</div>
  <div class="col set scr">${h.img(`${W}/lounbreck/home.webp`, 'The Lounbrëck home page')}</div>` },

  { w: 'bwr', dir: 'bwr', slug: 'books-worth-reading', name: 'Books Worth Reading', group: 'also', color: '#f8f4ec', url: 'https://www.books-worth-reading.com/',
    cap: ['A catalog of books by TED speakers, each paired with the talk.', 'Un catalogue de livres d’intervenants TED, chacun associé à sa conférence.', 'Ein Katalog mit Büchern von TED-Sprechern, jedes mit dem passenden Talk.'],
    scope: ['Website for a book catalog', 'Site web d’un catalogue de livres', 'Website für einen Buchkatalog'],
    made: ['The website, the catalog with its speaker, category and collection pages, and the reading lists.', 'Le site web, le catalogue avec ses pages intervenants, catégories et collections, et les listes de lecture.', 'Die Website, der Katalog mit Seiten für Sprecher, Kategorien und Sammlungen und die Leselisten.'],
    frame: () => '<span class="bk" aria-hidden="true"><u class="pg"></u><u class="cv"></u></span>',
    media: h => h.img(`${W}/bwr/home.webp`, 'The Books Worth Reading home page'),
    body: h => h.say('idea', ['Open the book and the talk is inside.', 'On ouvre le livre, la conférence est dedans.', 'Man schlägt das Buch auf, und der Talk ist drin.'],
      [['A catalog of 1,278 books by 620 TED speakers, each paired with the speaker’s TED talk.', 'Un catalogue de 1 278 livres de 620 intervenants TED, chacun associé à la conférence TED de son auteur.', 'Ein Katalog mit 1.278 Büchern von 620 TED-Sprechern, jedes mit dem TED-Talk seines Autors.'],
        ['Browse by speaker, talk, category, collection or reading list. Each book sits next to the talk of the person who wrote it.', 'On parcourt par intervenant, conférence, catégorie, collection ou liste de lecture. Chaque livre est présenté à côté de la conférence de son auteur.', 'Man stöbert nach Sprecher, Talk, Kategorie, Sammlung oder Leseliste. Jedes Buch steht neben dem Talk der Person, die es geschrieben hat.']]) + `
  <div class="col set scr">${h.img(`${W}/bwr/book.webp`, 'A book page, with its paired TED talk')}</div>` },

  { w: 'luxlucis', dir: 'luxlucis', slug: 'lux-lucis-consulting', name: 'Lux Lucis Consulting', group: 'also', color: '#0a1628', url: 'https://www.luxlucisconsulting.com/',
    cap: ['Website for an advisory firm in Luxembourg.', 'Le site d’un cabinet de conseil à Luxembourg.', 'Website für eine Beratungsfirma in Luxemburg.'],
    scope: ['Website for an advisory firm', 'Site web d’un cabinet de conseil', 'Website für eine Beratungsfirma'],
    made: ['The website and the pages of the research series.', 'Le site web et les pages de la série de recherches.', 'Die Website und die Seiten der Research-Reihe.'],
    frame: () => `<img class="fill" src="${W}/luxlucis/dusk.webp" alt="" width="1040" height="1300" decoding="async"><i class="gl"></i>`,
    media: h => h.img(`${A}/luxlucis/d0.webp`, 'The Lux Lucis Consulting home page'),
    body: h => h.say('idea', ['Luxembourg at dusk, and one line of gold.', 'Luxembourg au crépuscule, et un trait d’or.', 'Luxemburg in der Dämmerung und eine goldene Linie.'],
      [['A Luxembourg advisory firm that works with European venture funds and family offices on the operational side of investing.', 'Un cabinet de conseil luxembourgeois qui accompagne des fonds de capital-risque et des family offices européens sur le volet opérationnel de l’investissement.', 'Eine Luxemburger Beratungsfirma, die europäische Venture-Fonds und Family Offices bei der operativen Seite des Investierens unterstützt.'],
        ['Each of its six services is paired with a piece from the firm’s own research series.', 'Chacun de ses six services est associé à un texte de la série de recherches du cabinet.', 'Jede ihrer sechs Leistungen ist mit einem Text aus der eigenen Research-Reihe der Firma verbunden.']]) + `
  <div class="col set mini"><span class="frame w-luxlucis"><img class="fill" src="${W}/luxlucis/dusk.webp" alt="Lux Lucis Consulting: the gold skyline over Luxembourg at dusk" width="1040" height="1300" loading="lazy" decoding="async"><i class="gl"></i></span></div>` },
];
export const P = ALL.filter(p => p.group !== 'concept');
