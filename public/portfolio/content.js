/* ════════════════════════════════════════════════════════════════════════
   CONTENT: the single source of truth for every word on the portfolio.
   Edit anything in this file, save, and refresh the page. No other file
   needs to change.

   Inline formatting you can use inside any text string:
     **bold**                    → bold
     [link text](https://…)      → link (opens in a new tab if it starts with http)
     [link text](#work)          → jump to a section on the page
     {=some words=}              → yellow comment highlight; the comment text
                                   goes in `comments` below, keyed by "some words"
     {-some words-}              → copy editor's suggested DELETE (strikethrough)
     {+some words+}              → copy editor's suggested INSERT
     {-old-}{+new+}              → right next to each other = a "Replace" suggestion
   Replies to a suggestion go in `suggestionReplies`, keyed by the deleted
   (or inserted) words.

   Image paths start at the site's /public folder (so /images/x.jpg = public/images/x.jpg).
   ════════════════════════════════════════════════════════════════════════ */

window.CONTENT = {

  /* ─── The doc itself ─── */
  doc: {
    browserTab: 'Kanav Gupta — Portfolio',
    untitled: 'Untitled document',           // what the title says before it gets "renamed"
    title: 'Kanav Gupta — Journalism Portfolio',
    email: '28kanavg@students.harker.org',
  },

  /* ─── The people in the doc ─── */
  people: {
    kanav: {
      name: 'Kanav Gupta',
      photo: '/images/profile.jpeg',
      avatarTooltip: 'Kanav Gupta (editing)',
    },
    editor: {
      name: 'William Jiang',
      role: 'Copy Editor',                   // shows under his name on suggestion cards
      initial: 'W',
      avatarTooltip: 'William Jiang · Copy Editor (suggesting)',
    },
    adviser: {                             // the person you DM in the opening Slack scene
      name: 'Ms. Huang',
      initial: 'H',
      color: '#1264A3',
    },
    viewer: {
      name: 'Anonymous Eagle',
      emoji: '🦅',
      avatarTooltip: 'Anonymous Eagle (you)',
    },
  },

  /* ─── Sections: menu bar label, sidebar tab label, sidebar icon ───
     (icons are Material Symbols names: https://fonts.google.com/icons) */
  sections: {
    home:    { menu: 'Home',    tab: 'Home',          icon: 'home' },
    about:   { menu: 'About',   tab: 'About',         icon: 'person' },
    work:    { menu: 'Work',    tab: 'Featured Work', icon: 'article' },
    media:   { menu: 'Photos',  tab: 'Photos',        icon: 'photo_camera' },
    layouts: { menu: 'Layouts', tab: 'Page Layouts',  icon: 'newspaper' },
    contact: { menu: 'Contact', tab: 'Contact',       icon: 'mail' },
  },

  /* ─── Page 1: Home ─── */
  home: {
    kicker: 'Leadership Transitions // March 2026',
    name: 'Kanav Gupta',
    // The subtitle types and deletes these one after another, forever.
    phrases: ['Journalist', 'Assistant STEM Editor', 'Writer', 'Shreyas Karnam........enthusiast.'],
    tagline: 'Assistant STEM Editor for **Harker Journalism**',
    links: [
      { text: 'View my work', href: '#work' },
      { text: 'About me', href: '#about' },
    ],
  },

  /* ─── Page 1 (continued): About ─── */
  about: {
    kicker: '[ About ]',
    quote: 'Hello! My name is Kanav.',
    photo: '/images/profile.jpeg',
    paragraphs: [
      "I am a student journalist and editor interested in how writing can make complex ideas feel clear and meaningful. My interest in journalism grew out of different parts of my life, starting with STEM and Sports, and searching for ways to share mine and other's stories and opinions with the world.",
      "Throughout the year, I have focused on the real journalistic process: asking good questions, finding good sources, and writing good stories. I've grown both as a writer and as a collaborator: whether that means going deeper into my articles or working with other writers, my {-glorious -}STEM section and the rest of the Journalism team.",
      'Moving forward, I hope to write more hard-hitting community-driven articles, expand my design skills, and continue to grow as a writer and editor.',
    ],
    calloutLabel: 'Extra Links',
    callout: [
      'Read more of my work in [Humans of Harker](https://harkeraquila.com/89085/onlineexclusive/humans-of-harker-shining-behind-the-spotlight/) and on [Harker Aquila](https://harkeraquila.com/staff_name/kanav-gupta/).',
      'Read my cover letter here: [Cover Letter](https://docs.google.com/document/d/1hYk6wLHc788QQSUNrTuWQyLeZ8plgCc0Qe3U7YYoW0c/edit?usp=sharing)',
    ],
  },

  /* ─── Page 2: Featured work ───
     `category` must be one of: News, Features, Opinion, STEM, Sports, A&E
     `note` (optional) = your margin comment on that story */
  work: {
    kicker: '[ Featured Work ]',
    heading: 'Featured articles',
    intro: "I wanted to branch out to start my career on staff, and that meant writing at least one article in each section. While I haven't had the opportunity to write a Feature article quite just yet, I was pretty excited by the opportunity to cover my first A&E event! Just a {-very -}small sample size here, check out the rest on Aquila, and more Cycle 7 articles coming through!",
    readChip: 'Read on harkeraquila.com',
    articles: [
      {
        title: 'Free speech is failing its promise',
        category: 'Opinion',
        date: 'October 10, 2025',
        url: 'https://harkeraquila.com/91634/opinion/free-speech-is-failing-its-promise/',
        image: '/images/free_speech.jpeg',
        note: 'First story on staff, and the start of my goal: at least one article in every section.',
      },
      {
        title: 'Streameast shutdown highlights costly reality of watching sports',
        category: 'Sports',
        date: 'October 23, 2025',
        url: 'https://harkeraquila.com/91766/sports/streameast-shutdown-highlights-costly-reality-of-watching-sports/',
        image: '/images/streameast.jpeg',
      },
      {
        title: 'Students celebrate a night of music at annual homecoming dance',
        category: 'News',
        date: 'October 25, 2025',
        url: 'https://harkeraquila.com/92039/news/students-celebrate-a-night-of-music-at-annual-homecoming-dance/',
        image: '/images/hoco.jpeg',
      },
      {
        title: '“Only a 93”',
        category: 'Opinion',
        date: 'November 21, 2025',
        url: 'https://harkeraquila.com/92901/opinion/only-a-93/',
        image: '/images/93.jpeg',
      },
      {
        title: 'The sweet perks of dark chocolate',
        category: 'STEM',
        date: 'December 3, 2025',
        url: 'https://harkeraquila.com/93231/science-and-technology/the-sweet-perks-of-dark-chocolate/',
        image: '/images/chocolate.jpeg',
        note: 'Representing my own section: STEM.',
      },
      {
        title: 'Seraph Brass uplifts female musicians in Concert Series',
        category: 'A&E',
        date: 'March 6, 2026',
        url: 'https://harkeraquila.com/95254/arts-entertainment-lifestyle/seraph-brass-uplifts-female-musicians-in-concert-series/',
        image: '/images/seraph.jpeg',
        note: 'My first A&E event!',
      },
    ],
  },

  /* ─── Page 3: Photos ─── */
  media: {
    kicker: '[ Media ]',
    heading: '{=Photos=}',
    intro: "4 words: Can't. Wait. For. Mirrorless. I'm proud of my progress with my handy DSLR by my side, and can't wait for the next chapter of my photo career!",
    photos: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => ({ src: `/images/photo${n}.jpg`, alt: `Photo ${n}` })),
  },

  /* ─── Page 4: Page layouts ─── */
  layouts: {
    kicker: '[ Page Layouts ]',
    heading: 'My current pages from Winged Post.',
    intro: 'My first issue as an assistant working on Winged Post was a new experience, as shown by Layout A, learning how to navigate {-inDesign-}{+InDesign+} and the intricacies of the layout process. However, I felt much more comfortable with the process by the time I was working on Layout B, and was more proud of the final product!',
    items: [
      { src: '/layout-a.jpeg', caption: 'Layout A' },
      { src: '/layout-b.jpeg', caption: '{=Layout B=}' },
    ],
  },

  /* ─── Page 5: Contact ─── */
  contact: {
    kicker: '[ Contact ]',
    footer: ['Kanav Gupta', '© 2026 · A Kanav Gupta Production', 'Journalism'],
  },

  /* ─── Margin comments (by you), keyed by the {=highlighted words=} ─── */
  comments: {
    'Photos':   { when: 'Photo desk',  text: 'All shot on my trusty DSLR. Mirrorless upgrade pending… 📷' },
    'Layout B': { when: 'Winged Post', text: 'The one I’m most proud of.' },
  },

  /* ─── Replies on William's suggestions, keyed by the suggested words ─── */
  suggestionReplies: {
    'glorious': { when: 'Just now', text: 'Absolutely not. It stays.' },
  },

  /* ─── Version history panel (clock icon) ───
     The articles above are listed automatically, newest first. */
  versionHistory: {
    blurb: 'Every named version is a story I published this year.',
    current: { name: 'Leadership Transitions', date: 'March 2026' },
  },

  /* ─── Opening scene: a Slack-style DM before the doc opens ───
     Set enabled: false to turn it off. It's skipped automatically for links
     straight to a section (like …#work), in Viewing mode, and for visitors who
     have "reduce motion" turned on. Add ?intro to the URL to force it. */
  intro: {
    enabled: true,
    workspace: 'Harker Journalism',
    workspaceInitials: 'HJ',
    channels: ['general', 'stem', 'winged-post', 'aquila'],
    recipient: 'adviser',                    // who you're DMing: a key from `people` above
    // Messages already in the DM. `from` is 'recipient' or 'kanav'.
    earlier: [
      { from: 'recipient', time: '9:38 AM', text: 'send me the draft when it’s ready 👀' },
    ],
    // The message you type and send. The doc link card appears under it.
    message: { time: '9:41 AM', text: 'here, done with the draft for my portfolio!' },
    linkSource: 'Google Docs',
    linkDescription: '5 pages · Shared with Harker Journalism',
    skipLabel: 'Skip intro',
    replayLabel: 'Replay intro',
  },

  /* ─── Small UI text ─── */
  ui: {
    modes: {
      editing: { label: 'Editing', hint: 'Watch Kanav type the portfolio out' },
      viewing: { label: 'Viewing', hint: 'Read everything right away, no typing' },
    },
    shareTooltip: 'Copy link to this portfolio',
    historyTooltip: 'Version history: my year on staff',
    menuExtras: {
      viewWork: 'View my work',
      aboutMe: 'About me',
      humans: 'Humans of Harker',
      aquila: 'Harker Aquila profile',
      cover: 'Cover Letter',
      photosFull: 'View photos full screen',
      layoutA: 'Open Layout A',
      layoutB: 'Open Layout B',
      email: 'Email Kanav',
      copyEmail: 'Copy email address',
      history: 'Version history',
    },
    snacks: {
      linkCopied: 'Link copied to clipboard',
      emailCopied: 'Email address copied',
      resolved: 'Comment resolved',
      accepted: 'Suggestion accepted',
      rejected: 'Suggestion rejected',
      commentsHidden: 'Comments and suggestions hidden',
      commentsShown: 'Comments and suggestions shown',
      decorative: 'That menu is just for looks',
    },
  },
};
