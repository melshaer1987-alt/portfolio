/* ============================================================
   Content for Mohamed Mahmood's portfolio.
   Every image here is a page of his own portfolio PDF, rendered
   to webp: assets/work/pNN.webp (full) and pNN-sm.webp (cards).
   Source of truth: assets/Mohamed-Mahmoud-Portfolio-2026.pdf
   (25 pages, exported from his Canva design).
   ============================================================ */

const SITE = {
  name: "Mohamed Mahmood",
  role: "Social Media & Content Creator",
  email: "M.elshaer1987@gmail.com",
  whatsappDisplay: "01206515754",
  pdf: "assets/Mohamed-Mahmoud-Portfolio-2026.pdf",

  about: [
    "I am a social media and content creator from Egypt. I plan, write and design posts, carousels and short videos for brands in travel, home and consumer products.",
    "I work from the idea to the final file: a clear message, copy that fits the audience, and a design that stays consistent from the first post to the last.",
    "I am also completing a Social Media Management course, which shapes how I plan content."
  ],

  marquee: [
    "Content strategy",
    "Copywriting",
    "Carousels",
    "Visual design",
    "Short video",
    "Product visuals",
    "Ad designs",
    "Egyptian Arabic",
    "AIDA",
    "Reels"
  ],

  filters: [
    { id: "all", label: "All work" },
    { id: "client", label: "Client work" },
    { id: "own", label: "Own brand" },
    { id: "course", label: "Coursework" },
    { id: "designs", label: "Product designs" }
  ],

  projects: [
    {
      id: "capital",
      cat: "client",
      tag: "Client work",
      title: "Capital Travel & Tourism",
      sub: "Logo, social design and short video for a travel company in Egypt.",
      cover: "assets/work/p24-sm.webp",
      coverAlt: "Capital Travel and Tourism: the three live reels for Armenia, Hurghada and the Red Sea",
      slides: [
        { src: "assets/work/p22.webp",
          alt: "Capital Travel and Tourism: logo and icon, the Albania offer post, and the set list",
          cap: "The logo and icon, designed by me, and the offer post that ran on the Facebook page. The set also covers the Facebook cover, offer posts, and the reels and short video." },
        { src: "assets/work/p23.webp",
          alt: "Two reels for Capital: Turkey trip and Umrah offer",
          cap: "Two reels: the Turkey trip at 60 seconds with Istanbul footage and animated Arabic text, and the Umrah offer at 70 seconds with the booking number on the closing scene. 9:16." },
        { src: "assets/work/p24.webp",
          alt: "Three Capital reels now live: Armenia, Hurghada and the Red Sea",
          cap: "Three reels now live: Armenia at 60 seconds, Hurghada at 70, and a 30-second Red Sea reel with Spanish subtitles. Real footage, Arabic voiceover, the booking number on the closing scene." }
      ],
      links: [
        { label: "The Facebook page", url: "https://facebook.com/Capitaltravel.tourism" },
        { label: "Watch a reel", url: "https://www.facebook.com/reel/1160628712990299" }
      ]
    },
    {
      id: "contentak-1",
      cat: "own",
      tag: "Own brand · contentak",
      title: "أنواع المحتوى",
      sub: "Carousel 1: خمسة أنواع محتوى لازم تكون موجودة في خطة أي بيزنس. Eight slides, written and designed for my own brand.",
      cover: "assets/work/p03-sm.webp",
      coverAlt: "contentak carousel 1, slides 1 to 4: the cover and the first three content types",
      slides: [
        { src: "assets/work/p03.webp", alt: "contentak carousel 1, slides 1 to 4", cap: "Slides 1 to 4 of 8." },
        { src: "assets/work/p04.webp", alt: "contentak carousel 1, slides 5 to 8", cap: "Slides 5 to 8 of 8." }
      ],
      links: []
    },
    {
      id: "contentak-2",
      cat: "own",
      tag: "Own brand · contentak",
      title: "٥ أخطاء شائعة",
      sub: "Carousel 2, a bolder visual style: eight slides on five common mistakes in social media content.",
      cover: "assets/work/p05-sm.webp",
      coverAlt: "contentak carousel 2, slides 1 to 4: the cover and the first three mistakes",
      slides: [
        { src: "assets/work/p05.webp", alt: "contentak carousel 2, slides 1 to 4", cap: "Slides 1 to 4 of 8." },
        { src: "assets/work/p06.webp", alt: "contentak carousel 2, slides 5 to 8", cap: "Slides 5 to 8 of 8." }
      ],
      links: []
    },
    {
      id: "fresh",
      cat: "course",
      tag: "Coursework · Fresh",
      title: "Fresh",
      sub: "Fresh Turbo 1.5 HP split AC: two buyer personas, five content ideas, and the posts built on them.",
      cover: "assets/work/p09-sm.webp",
      coverAlt: "Fresh: an AIDA post for the Fresh Turbo 1.5 HP split AC, in four panels",
      slides: [
        { src: "assets/work/p07.webp", alt: "Fresh: two buyer personas and the content plan",
          cap: "Two buyer personas for the Fresh Turbo 1.5 HP split AC, and the content plan that follows from them." },
        { src: "assets/work/p08.webp", alt: "Fresh: five content ideas, post 01 to post 05",
          cap: "Five content ideas: educational, product, feature, engagement and trust." },
        { src: "assets/work/p09.webp", alt: "Fresh: an AIDA post in four panels",
          cap: "An AIDA post, written for one persona." },
        { src: "assets/work/p10.webp", alt: "Fresh: a second AIDA post in four panels",
          cap: "The second AIDA post: same product, a different angle." },
        { src: "assets/work/p11.webp", alt: "Fresh: writing strategies page",
          cap: "The writing strategies behind the posts: PAS, FAB, BAB and 4U." },
        { src: "assets/work/p12.webp", alt: "Fresh: AIDA copy and writing-strategy post designs",
          cap: "AIDA copy and the writing-strategy post designs, all on the same product." }
      ],
      links: []
    },
    {
      id: "zed",
      cat: "course",
      tag: "Coursework · Zed Kitchen",
      title: "Zed Kitchen",
      sub: "Three posts and two 31-second videos for a kitchen brand, with the strategy behind them.",
      cover: "assets/work/p13-sm.webp",
      coverAlt: "Zed Kitchen page: three social media posts and two video scripts",
      slides: [
        { src: "assets/work/p13.webp", alt: "Zed Kitchen: three social media posts and two video scripts",
          cap: "Three posts and two video scripts for one kitchen brand." },
        { src: "assets/work/p14.webp", alt: "Zed Kitchen: the two video scripts",
          cap: "The two video scripts: 31 seconds each, Arabic voiceover with burned-in subtitles." },
        { src: "assets/work/p15.webp", alt: "Zed Kitchen: three posts, three goals, and the live posts",
          cap: "Three posts, three goals: an educational carousel, an interactive poll, and a sales post built on the 25-year warranty." },
        { src: "assets/work/p17.webp", alt: "Zed Kitchen strategy: business and market",
          cap: "The strategy, page 1: business summary, competitor analysis, STP marketing and buyer persona." },
        { src: "assets/work/p18.webp", alt: "Zed Kitchen strategy: positioning and the 90-day plan",
          cap: "The strategy, page 2: SWOT, channels, a SMART objective and the action plan." }
      ],
      links: [
        { label: "Live post 1", url: "https://www.facebook.com/share/v/1E8iMd626n" },
        { label: "Live post 2", url: "https://www.facebook.com/share/v/1EgjudAZF5" }
      ]
    },
    {
      id: "shawarma",
      cat: "designs",
      tag: "Product designs",
      title: "Shawarma",
      sub: "Beef shawarma product visuals and ad designs. Ten designs.",
      cover: "assets/work/p19-sm.webp",
      coverAlt: "Ten beef shawarma product visuals and ad designs",
      slides: [
        { src: "assets/work/p19.webp", alt: "Shawarma: ten product visuals and ad designs",
          cap: "Ten designs: product visuals and ads for beef shawarma." }
      ],
      links: []
    },
    {
      id: "honey",
      cat: "designs",
      tag: "Product designs",
      title: "Honey",
      sub: "Natural honey product visuals and ad designs. Eleven designs.",
      cover: "assets/work/p20-sm.webp",
      coverAlt: "Eleven natural honey product visuals and ad designs",
      slides: [
        { src: "assets/work/p20.webp", alt: "Honey: eleven product visuals and ad designs",
          cap: "Eleven designs: product visuals and ads for natural honey." }
      ],
      links: []
    },
    {
      id: "copy",
      cat: "course",
      tag: "Coursework · Copy samples",
      title: "Fresh and Koki copy",
      sub: "Four frameworks on one product, and two video scripts for another.",
      cover: "assets/work/p16-sm.webp",
      coverAlt: "Copy samples page: PAS, FAB, BAB and 4U on Fresh Turbo, plus two Koki video scripts",
      slides: [
        { src: "assets/work/p16.webp", alt: "Fresh and Koki copy: four frameworks and two video scripts",
          cap: "PAS, FAB, BAB and 4U on Fresh Turbo 1.5 HP A/C, and two video scripts for Koki Chicken Panée: dinner at home, and hosting friends." }
      ],
      links: []
    }
  ],

  frameworks: [
    { code: "PAS", name: "Problem · Agitate · Solution",
      copy: "بتجهز شقتك؟ قرار التكييف الغلط هيكلفك فلوس.",
      note: "The problem first, then what it costs to get it wrong, then the way out." },
    { code: "FAB", name: "Feature · Advantage · Benefit",
      copy: "جهاز واحد يخلص تجهيز شقتك: تربو وبارد وساخن.",
      note: "The feature named, the advantage spelled out, the benefit in the buyer's own life." },
    { code: "BAB", name: "Before · After · Bridge",
      copy: "من حيرة الموديلات لغرفة جاهزة ومريحة.",
      note: "The before and the after, then the bridge between them." },
    { code: "4U", name: "Useful · Unique · Ultra specific · Urgent",
      copy: "جهّز شقتك بتكييف بارد وساخن بضمان 5 سنين.",
      note: "Useful, unique, ultra specific and urgent, in one line." }
  ],

  capabilities: [
    { n: "01", title: "Content strategy", text: "Audience, goals, buyer personas and AIDA-based plans." },
    { n: "02", title: "Copywriting", text: "Headlines, body copy and CTAs in Egyptian Arabic and English." },
    { n: "03", title: "Visual design", text: "Posts, carousels, covers and brand kits built in Canva." },
    { n: "04", title: "Short video", text: "Reels with a hook, a voiceover cut to the picture, and a clear CTA." }
  ],

  tools: [
    { mark: "Cv", name: "Canva", use: "Design and carousels", color: "#00C4CC", ink: "#04231F" },
    { mark: "GPT", name: "ChatGPT", use: "Ideas and first drafts", color: "#10A37F", ink: "#04231B" },
    { mark: "Cl", name: "Claude", use: "Copy and structure", color: "#D97757", ink: "#2A1108" },
    { mark: "GF", name: "Google Flow", use: "AI video", color: "#4C8DF6", ink: "#04122B" }
  ],

  steps: [
    { k: "Step 1", title: "Brief", text: "Who is the audience and what should they do next?" },
    { k: "Step 2", title: "Message", text: "One idea per piece, written with AIDA or a similar frame." },
    { k: "Step 3", title: "Design", text: "Keep colours, type and layout consistent in Canva." },
    { k: "Step 4", title: "Review", text: "Check facts, prices and spelling before anything goes out." }
  ]
};
