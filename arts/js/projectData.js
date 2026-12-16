const R2 = 'https://pub-c13cdb673b934fa282c9bb3c6f22046e.r2.dev/';

const link = (text, url) => ({ text, url });
const section = (heading, text) => ({ heading, text });

export const projects = [
  {
    title: 'writings',
    subtitle:
      'A list of writing projects and essays. Select a title to open the individual page.',
    bratCover: true,
    bratColor: '#8ACE00',
    listScreen: true,
    links: [],
    manifestPath: 'projects/writings/manifest.txt',
    children: [
      {
        title: 'Between Flesh and Code: Free Translation from Biology to Computer Algorithm',
        subtitle: '',
        links: [],
        href: 'https://pub-c13cdb673b934fa282c9bb3c6f22046e.r2.dev/projects/writings/pdf/WunTingChan-TTT-2025-IU-pf-03629-91428-en.pdf',
        sections: [],
      },
      {
        title: 'Human Germline Gene Editing is Bioart: An open letter to Lulu and Nana (Simplified Chinese Translation)',
        subtitle: '',
        links: [],
        href: 'https://www.hackteria.org/projects/news/open-letter-to-lulu-and-nana/',
        sections: [],
      },
      {
        title: 'All the Lights are Upside Down',
        subtitle: '',
        links: [],
        href: 'https://docs.google.com/document/d/1L5L4W90L4UFgJUTLTM3wPb6udrtnw3iWfS8WNSpn8XM/edit?usp=sharing',
        sections: [],
      },
      {
        title: 'ICU everywhere',
        subtitle: '',
        links: [],
        media: [
          `${R2}projects/writings/images/03.png`,
          `${R2}projects/writings/images/04.png`,
        ],
        sideBySide: true,
        sections: [],
      },
      {
        title: 'parallel.',
        subtitle: '',
        links: [],
        media: [
          `${R2}projects/writings/images/00.png`,
        ],
        sections: [],
      },
    ],
  },
  {
    title: 'past shows',
    subtitle:
      'A small index of group exhibitions and show documentation. Select a show title to enter its individual project page.',
    bratCover: true,
    bratColor: '#8ACE00',
    listScreen: true,
    links: [],
    media: [
      `${R2}projects/island-air-vol-v/images/00.jpg`,
      `${R2}projects/island-air-vol-iv/images/00.jpg`,
      `${R2}projects/the-space-that-remains/images/00.jpg`,
    ],
    children: [
      {
        title: 'Island Air Vol V: Wilderness',
        subtitle:
          'A wilderness-themed group art exhibit featuring the works of 16 visual, sound, and performance artists from the Pacific Northwest area, organized to be concurrent with the 2019 Seattle Art Fair.',
        links: [],
        manifestPath: 'projects/island-air-vol-v/manifest.txt',
        captions: [],
        sections: [
          section(
            'Project Statement',
            'I collaborated with artist <a href="https://aubreybirdwell.com" target="_blank" rel="noopener">Aubrey Birdwell</a> to produce a billboard advertisement for "wilderness". We also produced part of the costume for performance artist Butylene O\'Kipple. Besides participating as an artist, I also designed the flyers and related promotion material and helped with installation at the show.'
          ),
          section(
            'Process',
            'My contribution to the show included the flyer design, the piece Weekender, process documentation, and a headpiece for performance artist Butylene O\'Kipple.'
          ),
        ],
      },
      {
        title: 'Island Air Vol IV',
        subtitle:
          'A group art exhibit featuring the works of 8 visual and sound artists from the Pacific Northwest area.',
        links: [],
        manifestPath: 'projects/island-air-vol-iv/manifest.txt',
        captions: [],
        sections: [
          section(
            'Project Statement',
            'I contributed 6 pieces at this show. There is a video art installation, several pieces of sculptures, and a painting. Besides participating as an artist, I also set up the stage area for the sound artists and the DJ.'
          ),
          section(
            'Included Works',
            'Manufactured Volatility — video on CRTs.\n\nSometimes my mind — trash / paint / wood.\n\nDeath and Sumatra (child #01) — photograph of sculpture printed on metal.\n\nDeath and Sumatra — plastic / wood / paint / metal wires.\n\nChaos and Disorder (showed as WIP at this show) — plastic / wood / paint / mirror / LED.\n\nLucretia — acrylic on canvas.'
          ),
        ],
      },
      {
        title: 'The Space that Remains',
        subtitle:
          'A group art exhibit featuring the works of 8 visual and sound artists from the Pacific Northwest area, organized as part of the 2019 West Seattle Artwalk.',
        links: [],
        manifestPath: 'projects/the-space-that-remains/manifest.txt',
        captions: [],
        sections: [
          section(
            'Project Statement',
            'I contributed a painting at this show.'
          ),
        ],
      },
    ],
  },
  {
    title: 'Evading Online Keyword Censorship',
    subtitle:
      'Sensitive information, such as banned books and protest organization communications, require secure channels to evade private or state surveillance. This project aims to provide public access to a secure steganographic system for additional privacy in communications and underground publishing.',
    screenImage: 'projects/keyword-censorship/images/00.png',
    screenOverlay: true,
    screenTitle: 'Pixel Ninja',
    screenSubtitle: 'Steganographic tool for evading keyword censorship via hidden text in images.',
    links: [
      link('Web Tool', 'https://main.d3v90zo52exf1d.amplifyapp.com/'),
      link('Research Doc', 'https://pub-c13cdb673b934fa282c9bb3c6f22046e.r2.dev/projects/pixel-ninja/pdf/PixelStacks__High_Capacity_Image_Steganography_for_Censorship_Circumvention_of_Long_Form_Content.pdf'),
      link('GitHub Repo', 'https://github.com/wunting-chan/Chaos_LSB'),
    ],
    manifestPath: 'projects/keyword-censorship/manifest.txt',
    captions: [],
    videos: [
      {
        url: 'https://www.youtube.com/embed/InVZqq3yDvM',
        caption: 'A demo video that shows the <a href="https://main.d3v90zo52exf1d.amplifyapp.com/" target="_blank" rel="noopener">web tool</a>\'s embedding and extraction flow.',
      },
      {
        url: 'https://www.youtube.com/embed/kWjyqt2UMc0',
        caption: 'A narrated presentation about the research topic submitted to the University of Washington Undergraduate Research Symposium.',
      },
    ],
    sections: [
      section(
        'Abstract',
        'Internet censorship is often enforced via automated keyword filtering with a keyword list, implemented on a platform or state level. Individual users who discuss sensitive issues online may find their social media posts are made invisible or removed and may even have their accounts shut down.\n\nIn this literature, we propound steganography as a publishing infrastructure against internet keyword censorship. We conducted an experiment to confirm our hypothesis that steganography is a viable way to transmit sensitive information over censored networks. The end product is a publicly available, online steganography tool equipped with an improved version of an existing steganographic algorithm that uses random pixel selection to minimize noise in the stego image. We evaluated the proposed method against its predecessors and found that our method gives a higher quality of stego images in terms of peak signal-to-noise ratio and other common metrics used to measure image steganographic systems.'
      ),
    ],
  },
  {
    title: 'humanjuices',
    subtitle:
      'This is a website created for the artist Giannina Gomez who is a New York City-based fashion designer, performer, and puppeteer specializing in ironically sustainable fashion made from textile waste.',
    links: [],
    manifestPath: 'projects/humanjuices/manifest.txt',
    screenImage: 'projects/humanjuices/images/00.png',
    screenOverlay: true,
    directUrl: 'https://humanjuices.com',
    captions: [],
    sections: [],
  },
  {
    title: 'eliza',
    subtitle:
      'eliza is a web-based art project that lures participants into a mesmerizing maze-like website.',
    links: [
      link('WIP Website', 'https://wunting-chan.github.io/cam-site/'),
      link('GitHub', 'https://github.com/wunting-chan'),
    ],
    manifestPath: 'projects/eliza/manifest.txt',
    screenImage: 'projects/eliza/images/00.png',
    screenOverlay: true,
    directUrl: 'https://wunting-chan.github.io/cam-site/',
    captions: [],
    sections: [
      section(
        '',
        'As visitors journey through its digital corridors, their mission unfolds: to rescue a mysterious entity that communicates with them. At the project\'s culmination, the entity unveils itself as a digital copy of the participant, turning the work into a reflection on self-intimacy, surveillance, and data privacy.\n\nThe vision I have is have an evolution of the chat entity. It is at first just a mirror-ing algorithm, modeled after the real ELIZA, the first chat bot ever existed created by researchers at MIT in the 60s. The entity then slowly evolves into a modern day LLM as visitors interacts with it in deeper and deeper ways. Eventually, I hope to support this site with heftier compute on the backend so that I can create a deepfaked persona of the current user so they can have a conversation with themselves.'
      ),
    ],
  },
  {
    title: 'Temporary Autonomous Zone Traditional Chinese Translation',
    subtitle:
      '5,000 copies of the translated text were made available for free in Hong Kong in 2020 with the help of 40+ volunteers.',
    screenImage: 'projects/taz/images/30.jpg',
    screenOverlay: true,
    screenTitle: 'TAZ EN-ZH Translation',
    screenSubtitle: '5,000 free copies distributed in Hong Kong with 40+ volunteers.',
    links: [
      link('Read TAZ in zh', `${R2}projects/taz/pdf/TAZ_zh.pdf`),
      link('Translation Process', 'https://docs.google.com/document/d/1F7h-lngSmDhhjcMpVPkd9AAi8zhH9ubmwZjliRNsQNU/edit?usp=sharing'),
    ],
    manifestPath: 'projects/taz/manifest.txt',
    captions: [],
    sections: [
      section(
        'Media Summary',
        'A collection of photographs taken by either my volunteers or myself documenting the project. Activities included a symposium-style reading at ACO Books, an interview with Free Think Press covering the Hong Kong protests, and distribution through book stations set up at The Chinese University of Hong Kong, The University of Hong Kong, coffee shops, music schools, bookstores, and many more locations across the city. Posters bringing awareness to the protest-literature Telegram channel were posted in coffee shops, elevators, and street corners, and shared widely across the internet on LIHKG, Telegram, and Instagram.'
      ),
      section(
        'Project Statement',
        'This art-as-civic action initiative has several wildly different pieces involved in its making. As an artist, I have always seen art as something that cannot be confined inside exhibits, galleries, and museums. To a lot of people who make art, art exists in the process of making. We make communities in the process of making art. For me, the most fulfilling moments when I make art is when I see people coming together and socialize in the backdrop of an art show. Art should be a platform where unlikely strangers meet and discuss topics meaningful to them.\n\nWhen I got wind of the massive protests against an extradition law being proposed in Hong Kong, I knew I needed to contribute in some way. Using the translation of the Temporary Autonomous Zone as the center piece, I wanted to create a platform that enables discussions and exploration of new political perspectives. At the end, I ended up with a project which lies in the intersection of art, translation, and civic action. It was a precious opportunity to experience the power of a community, and the tenacity mutual aid provides to a political movement.\n\nThis project owes its success to the 40+ enthusiastic volunteers who contributed time and energy to various tasks, including translation reviews, footnote reviews, translation iterations, distribution location scouts, digital messengering, transportation of cargos, and distribution of books. While this project never had a fixed project team, the fluidity of the team\'s dynamic and the wide set of talent were instrumental to the realization of what would have diminished into a fleeting thought without their contribution.'
      ),
      section(
        'Book Design & Illustrations',
        'A series of illustrations produced exclusively for the Traditional Chinese translation of the Temporary Autonomous Zone: Commodity Fetishism (found digital media collage), Music as an Organizational Principle (3D modeling and image processing), Fiume (digital media collage and image processing), The Magic of Disappearance (digital design), Islands in the Net (processed photograph), Anne Bonnie (processed historic illustration and graphic design).'
      ),
    ],
  },
  {
    title: 'Sculpture Work',
    subtitle:
      'Started with modeling a strange creature with polycephaly, a condition where an animal grew more than one head. This body of work was shown in various group exhibits in 2019 and 2022.',
    links: [],
    // 08 and 09 are PNGs on R2; the rest are JPGs.
    media: Array.from({ length: 11 }, (_, i) =>
      `${R2}projects/past-sculptures/images/${String(i).padStart(2, '0')}.${i === 8 || i === 9 ? 'png' : 'jpg'}`
    ),
    captions: [],
    sections: [],
  },
  // index 7 — reached via the "danny" figure on the left wall (not on any monitor)
  {
    title: 'InFlux',
    subtitle: '',
    links: [],
    videos: [
      {
        url: 'https://www.youtube.com/embed/tt6TRfiM3Jg',
        caption: '',
      },
    ],
    captions: [],
    sections: [
      section(
        '',
        'The project reflects on the contemporary moment\u2019s aggressively 2020s aesthetic: one in which icons and emojis stand in for emotional nuance, and digital exhaust trails behind every movement we make, both online and off. In InFlux the performer\u2019s body becomes a site of inquiry into the collapsing divide between subject and object, a body continuously processed, abstracted, and consumed by systems designed to extract value from every data point.\n\n' +
        'This work deviates from traditional digital performance by resisting seamless augmentation. Instead, it foregrounds the jagged, often glitchy process of real-time data manipulation. The audience witnesses Danny\u2019s corporeal form morph in tandem with its digital double, experiencing firsthand how neural networks can hallucinate new bodies from mere pixels. The emoji, typically a flattening shorthand of human expression, becomes here a fractured surrogate, an iconography that paradoxically reveals the loss of embodied presence.\n\n' +
        'The technological core of the piece utilizes an R-CNN architecture to isolate Danny\u2019s figure in each video frame, employing graph-based methods such as GrabCut for foreground extraction. From there, each block of pixels is programmatically matched to an emoji that most closely aligns in form and color, producing a mosaic in constant flux. The neural network is trained not for classification accuracy but to explore the fuzzy, stochastic boundaries of visual resemblance, embracing the brittle misclassifications and the system\u2019s own blind spots. This deliberate misuse of machine learning frameworks allows the work to destabilize typical discriminations of body, object, and meaning.\n\n' +
        'The final projection juxtaposes the performer\u2019s live body with its emoji-based translation, forcing the audience to negotiate between the immediacy of flesh and the cold, flattened abstraction of data. The system, while technically sophisticated, is intentionally fragile, intended to be a nod to the brittleness of the infrastructures that underpin our increasingly digitized interactions.'
      ),
    ],
  },
  // index 8 — the table monitor nearest the visitor's drop-in point (see
  // placeComputers in Classroom.js). Appended so existing project ids stay put.
  {
    title: 'Amor Real',
    subtitle:
      'A website and online exhibit made with Amor Real, a foundation in the Santa Fe district of Bogot\u00e1, during my 2026 Piso T\u00e9rmico art residency with Virreina.',
    screenImage: 'projects/amor-real/images/00.jpg',
    screenOverlay: true,
    screenTitle: 'Amor Real \u2014 Archivo de Cobijas',
    screenSubtitle: 'An online exhibit of the cobijas Diamantina Arco\u00edris has collected in Santa Fe, Bogot\u00e1.',
    links: [
      link('Amor Real website', 'https://amor-real.love/'),
    ],
    directUrl: 'https://amor-real.love/archivo',
    captions: [],
    sections: [
      section(
        '',
        'For my summer 2026 Piso T\u00e9rmico art residency with <a href="https://virreina.space/">Virreina</a> in Bogot\u00e1, I made a website for Amor Real, a foundation in the Santa Fe district. I interviewed the foundation\u2019s founder, <a href="https://princeclausfund.nl/awardees/diamantina-arcoiris">Diamantina Arco\u00edris</a>, and designed an online exhibit, the Archivo de Cobijas, to show the cobijas (blankets) she has collected over the years from the people the foundation has helped.\n\n' +
        'Diamantina used to run a homeless shelter at the foundation; today Amor Real offers showers and clothing to people living on the street. When people come in, they sometimes leave their cobijas behind. Diamantina cleans and restores them, and makes new garments from the collection. In our interview she spoke about the cultural importance of the cobijas, and how everybody had them in their homes growing up.\n\n' +
        'She has been photographing the collection for years. I asked her for the files, more than 700 images, and used them as 2D textures on the \u201cfabric\u201d meshes of the exhibit, so visitors can scroll down a corridor of hanging cobijas and click any one to see it up close.'
      ),
    ],
  },
];
