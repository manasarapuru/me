// All site content lives here. Edit freely — components read from these objects.

export const profile = {
  name: 'Manasa Rapuru',
  fullName: 'Manasa Rapuru', // shown on the curved text around the hero avatar
  initials: 'MR',
  title: 'Design & product engineer',
  role: 'Designer | Engineer | Bioinformatician', // under the name in the About popup
  email: 'manu.rapuru@gmail.com',
  // Hero statement: the first entry is the headline; each of the rest is a smaller line beneath it.
  // The headline also plays word by word in the intro. Phrases in **double asterisks** are highlighted.
  statement: [
    '**Technology** × **Human Cognition**',
  ],
  // The line directly under the hero's headline, saying what the work is.
  // Phrases in **double asterisks** are highlighted.
  lede: 'I design and develop software that turns complex data and workflows into tools that fit how people think and work. In the context of **disease research data**, **natural history museum collections** and **R&D product catalogs**, I’ve owned or contributed to tools that focus on making information easier to find, explore and act on.',
  // The row of pills under the hero's supporting line.
  heroTags: ['Product Ownership', 'UX Design', 'Full-Stack Engineering', 'Data Visualization', 'Information Architecture', 'Accessibility'],
  // The About popup's timeline, oldest first. Most entries are chapters of work: things that ran at
  // the same time share a chapter and are listed together on its card. `current` marks the chapter
  // still under way; `summary` is an optional line under the chapter's name.
  // Within a chapter's `roles`, an entry with a `mark` is one of the smaller things that happened
  // along the way (a degree, a certificate, a membership). It shows as a small dot between the
  // roles, at the point it happened and opens to show its details.
  timeline: [
    {
      period: '2016 – 2020',
      label: 'Analyzing biological data',
      summary: 'Investigating scientific questions and learning how to apply biology.',
      color: '#BE185D',
      roles: [
        { mark: 'Education', name: 'B.S. Microbiology, Chemistry Minor', org: 'San Jose State University', dates: 'Aug 2016 – Dec 2020' },
        {
          role: 'Undergraduate Bioinformatics Research Student',
          org: 'San Jose State University',
          detail: 'Phylogenetics & Protein Modelling',
          dates: 'Jan 2019 – Dec 2020',
        },
        {
          role: 'Bioinformatics Intern',
          org: 'Sandia National Laboratories',
          detail: 'Bioinformatics Research / Phage Therapy',
          dates: 'Jun 2020 – Aug 2020',
        },
      ],
    },
    {
      period: '2021 – 2023',
      label: 'Building pipelines',
      summary: 'Command-line pipelines that carry out an analysis. Applying biology while learning development and how to connect workflows.',
      color: '#6D28D9',
      roles: [
        {
          role: 'Bioinformatics Specialist',
          org: 'Massachusetts General Hospital',
          detail: 'Huntington’s Transcriptomics/Genomics',
          dates: 'Mar 2021 – Aug 2023',
        },
        { mark: 'Education', name: 'M.S. Bioinformatics', org: 'Boston University', dates: 'Sept 2021 – May 2023' },
      ],
    },
    {
      period: '2023 – Present',
      label: 'Building tools for people',
      summary: 'Owning the design and development of tools with interfaces, flows and audiences to consider. Everything before, plus thinking from the user’s perspective.',
      color: '#1D4ED8',
      current: true,
      roles: [
        {
          role: 'In-Lab Alzheimer’s Research Data Explorer',
          org: 'Boston University',
          detail: 'Designed and built the front end of a platform for exploring research data.',
          dates: 'Feb 2023 – May 2023',
        },
        { mark: 'Certificate', name: 'IBM Full Stack Software Developer Specialization', org: 'Coursera', dates: 'Apr 2024' },
        {
          role: 'Bioinformatics Scientist',
          org: 'Thermo Fisher Scientific',
          detail: 'qPCR/dPCR TaqMan Assays',
          dates: 'Apr 2024 – Nov 2025',
        },
        { mark: 'Certificate', name: 'IBM AI Developer', org: 'Coursera', dates: 'Jan 2026' },
        { mark: 'Certificate', name: 'Cancer Biology Specialization', org: 'Coursera', dates: 'Jul 2026' },
        { mark: 'Certificate', name: 'Artificial Intelligence in Pharma and Biotech', org: 'MIT Sloan School of Management', dates: 'Aug 2026' },
        { mark: 'Membership', name: 'User Experience Working Group', org: 'US Research Software Engineering Association', dates: 'Aug 2026 – Present' },
        {
          role: 'UX Critic & Interface Designer Volunteer',
          org: 'California Academy of Sciences',
          detail: 'Scientific Computing Department',
          dates: 'Aug 2026 – Present',
        },
        { mark: 'Certificate', name: 'AWS Cloud Practitioner', org: 'Amazon Web Services', dates: 'Expected Dec 2026' },
      ],
    },
  ],
  // The About popup's introduction, above the timeline: one entry per paragraph.
  bio: [
    'My experience developing scientific software spans academia, industry and museum environments, each with its own goals, workflows and audiences. Through these experiences, I’ve developed an understanding of how a tool’s purpose, the environment it’s built for and the people it serves influence how software is approached and developed.',
    'This perspective shapes how I think about translating scientific and technical capabilities into tools that are practical, accessible and fit for their intended use. I’m interested in bringing biology, software and design together to create more meaningful ways for people to interact with science.',
  ],
  facts: [
    { label: 'Focus', value: 'Bioinformatics tools, AI-assisted workflows, scientist-facing UX' },
    { label: 'Experience', value: 'Molecular diagnostics, neurodegenerative disease, microbiology' },
    { label: 'Builds with', value: 'Python, React, Snakemake, AWS, LLM agents' },  ],
};

// Shown on the contact page, in the About popup and in the footer. Entries without a `url` are hidden.
export const socials = [
  { id: 'linkedin', label: 'LinkedIn', handle: 'Manasa Rapuru', url: 'https://www.linkedin.com/in/manasa-rapuru-b10914126' },
  { id: 'spotify', label: 'Spotify', handle: '', url: '' }, // hidden until the podcast is released: fill in its `url`
];

// The Design philosophy section between the hero and the work. `pull` is set apart from the paragraphs, as the point they build to.
export const philosophy = {
  title: 'Bridging the gap between technological capability and human understanding',
  intro: 'Powerful software tools are often out of reach for the people who need them, either because there’s no interface to access them through or because the interface doesn’t reflect how they think and work.',
  pull: 'The result is a gap between what technology can do and what people can actually do with it.',
  body: [
    'The longer this gap persists, the longer people wait to access answers that technology can already provide. Bridging it takes more than code; it takes communication. Software needs to reflect how people think, work and make decisions while remaining feasible, scalable and maintainable behind the scenes. It must preserve the depth people rely on without overwhelming them with more than they need.',
    'I work on both sides of this gap: understanding the technology well enough to develop what’s possible and understanding the people well enough to shape how they interact with it. With a background spanning biology, computer science, AI and human-computer interaction, I bring these perspectives together to find the right balance between technical capability and human understanding.',
  ],
};

// The Design principles, after the philosophy: each with what it means and the considerations behind it.
export const principles = [
  {
    id: 'access',
    title: 'Expand access',
    text: 'Make information, resources and technological capabilities accessible beyond the audiences traditionally equipped to work with them.',
    considerations: ['Discoverability', 'Availability', 'Self-service', 'Accessibility', 'Audience needs'],
  },
  {
    id: 'understanding',
    title: 'Organize for understanding',
    text: 'Structure information in ways that help people recognize relationships, make sense of complexity and find what matters to them.',
    considerations: ['Information architecture', 'Hierarchy', 'Context', 'Relationships', 'Findability'],
  },
  {
    id: 'mental-models',
    title: 'Design around mental models',
    text: 'Align interactions and representations with how people conceptualize information, understand systems and approach their work.',
    considerations: ['Mental models', 'Cognitive load', 'Interaction patterns', 'Navigation', 'Feedback'],
  },
  {
    id: 'depth',
    title: 'Preserve depth',
    text: 'Make information easier to work with without removing the nuance, context, or technical depth that makes it valuable.',
    considerations: ['Accuracy', 'Transparency', 'Detail', 'Flexibility', 'Progressive disclosure'],
  },
  {
    id: 'lasts',
    title: 'Build for what lasts',
    text: 'Design solutions that are feasible to build, scale with growing needs and stay maintainable long after launch.',
    considerations: ['Technical constraints', 'Scalability', 'Modularity', 'Maintainability', 'Trade-offs'],
  },
];

// How every project runs, under the Projects heading.
export const methodLine =
  'Each project starts with understanding people and what gets in their way, then moves through design, testing and refinement.';

// The design methodology in full (not shown now; `methodLine` stands in for it). `detail` has the full wording of
// each stage. The first stage's full title is “Understand the resource and its audience”.
export const methodology = [
  {
    id: 'understand',
    title: 'Understand',
    text: 'The resource, its audience and what gets in the way.',
    detail: 'Understand the information, underlying technology, existing workflows, intended audiences and barriers to access or use.',
  },
  {
    id: 'disconnect',
    title: 'Identify the disconnect',
    text: 'Where it falls short of how people need to use it.',
    detail: 'Determine where the resource, its organization, or its interface falls short of how the intended audience needs to access and understand it.',
  },
  {
    id: 'structure',
    title: 'Structure and design',
    text: 'Tools and information that bridge the gap.',
    detail: 'Develop or restructure tools, information architecture and interactions to bridge those gaps while preserving technical functionality and context.',
  },
  {
    id: 'evaluate',
    title: 'Evaluate and refine',
    text: 'Feedback, observation and iteration.',
    detail: 'Gather feedback, observe how people interact with the solution, identify friction and iterate on the experience.',
  },
];

// The story carousel between the hero and the explorer (no longer shown; replaced by the Design philosophy section): gap → barrier → my contribution → beyond software.
// `pose` sets what the guide avatar holds: question | scale | bulb | orbit | wave, or `typing` for her at her laptop.
// `caption` is what the guide "says" while that slide is showing.
// Slides marked `hidden: true` are kept here but left off the site.
const allStory = [
  {
    id: 'problem',
    label: 'Gap',
    pose: 'question',
    caption: 'Here’s a gap I keep seeing.',
    title: 'Lost in translation.',
    body: [
      'Powerful software tools are often out of reach for the people who need them, either because there’s no interface to use them through, or because the interface doesn’t match how they think and work. The result is a gap between what technology can do and what people can actually do with it.',
    ],
  },
  {
    id: 'challenge',
    label: 'Closing the gap',
    pose: 'scale',
    caption: 'Closing it isn’t simple.',
    title: 'Good communication takes balance.',
    body: [
      'The longer this gap persists, the longer people wait to access answers that technology can already provide. Closing it takes more than code; it takes communication. Software needs to reflect how people think, work and make decisions, while remaining feasible, scalable and maintainable behind the scenes. It must preserve the depth people rely on without overwhelming them with more than they need.',
    ],
  },
  {
    id: 'approach',
    label: 'My work',
    pose: 'typing',
    caption: 'So here’s how I work.',
    title: 'Bridging the technology and the people who use it.',
    body: [
      'I work on both sides of the gap, understanding the system well enough to build it and the people well enough to shape it around them. With a background spanning biology, computer science, AI and human-computer interaction, I weigh their principles against each other to find the right balance for each problem.',
    ],
    // the button down to the work
    cta: 'Explore my work',
  },
  {
    id: 'beyond',
    hidden: true, // off for now
    label: 'Beyond software',
    pose: 'wave',
    caption: 'And it doesn’t stop at software.',
    title: 'The same lens, other mediums.',
    body: [
      'The gap between a subject and its audience isn’t unique to software. I apply the same thinking wherever science needs to reach people.',
    ],
  },
];

export const story = allStory.filter((slide) => !slide.hidden);

// The design challenges the projects address, in the order the Projects section numbers them.
// The credentials in the band between the hero and the projects.
export const credentials = [
  'M.S. Bioinformatics',
  'UX Design Professional Certificate',
  'Full Stack Software Developer Specialization',
  'AI in Pharma & Biotech Certification',
  'AWS Cloud Practitioner Certification (expected)',
];

// Each project names one of these in its `theme`, or several as an array.
// `question` is what the challenge's card in the Projects section asks.
export const themes = [
  { id: 'access', label: 'Access', question: 'Can people get to the information and capabilities they need?', line: 'Putting specialist capability directly in the hands of the people who need it.', color: '#0E7490' },
  { id: 'understanding', label: 'Understanding', question: 'Can people make sense of complex information and communicate what matters?', line: 'Bringing data together with its context to make it more applicable.', color: '#1D4ED8' },
  { id: 'navigation', label: 'Navigation', question: 'Can people find their way through interfaces and workflows?', line: 'Designing cleaner paths that align with people’s mental models.', color: '#B45309' },
]

// "Short on time? Start here": projects to point a hurried visitor to and what each one shows.
// Set `showStartHere` to true to put the strip back under the Projects cards.
export const showStartHere = false;
export const featuredProjects = [
  { id: 'ucsc', why: 'for UX research, interface design and a tested working prototype.' },
  { id: 'data-access', why: 'for end-to-end product ownership and measurable impact.' },
];

// Projects to show right after the featured one, in this order; the rest follow by design challenge.
export const showFirst = ['ucsc', 'alzheimers', 'academy-volunteer'];

// How far a piece of work got; each project names one in its `status`, or leaves it out where it doesn't apply.
export const statuses = [
  { id: 'delivered', label: 'Delivered', color: '#15803D' },
  { id: 'testing', label: 'In testing', color: '#B45309' },
  { id: 'concept', label: 'Proof of concept', color: '#6D28D9' },
  { id: 'soon', label: 'Coming soon', color: '#64748B' },
];

// How the Skills filter is laid out: the main skills lead each group. A skill used on a project
// but not listed here is shown under "Other".
export const skillGroups = [
  { label: 'Code', skills: ['Python', 'React.js', 'HTML', 'CSS', 'JavaScript', 'SQL', 'FastAPI', 'Streamlit', 'Plotly.js', 'Linux'] },
  { label: 'AI', skills: ['LLMs', 'Claude', 'RAG'] },
  {
    label: 'Design & HCI',
    skills: [
      'Figma', 'Heuristic evaluation', 'UX critique', 'User flow design', 'Flow diagram', 'Interaction testing',
      'User feedback', 'Interviews', 'Survey design', 'Bug reporting',
    ],
  },
  { label: 'Science', skills: ['Bioinformatics', 'Neurodegenerative disease research'] },
  { label: 'Communication', skills: ['Storytelling', 'Podcast production', 'Product management', 'Social media', 'Procreate', 'Procreate Dreams'] },
];

// The Skills section on the main page, between the approach and the work. The skills are told as the
// four steps of the work, each grouped by what that step draws on. Taken from the resume and the
// case studies. `pose` and `caption` set what the avatar holds and says: magnifier | links | code | checklist.
export const skillSteps = [
  {
    title: 'Understand',
    pose: 'magnifier',
    caption: 'Listen and learn.',
    text: 'Listen and learn how clients want their information translated into a tool, to arrive at the best design.',
    groups: [
      {
        label: 'Subject Matter Expertise',
        items: ['Genomics', 'Transcriptomics', 'Bulk RNA-seq', 'Single-cell RNA-seq', 'NGS', 'CRISPR', 'qPCR/dPCR assay design'],
      },
      {
        label: 'Product Design / UX',
        items: ['Stakeholder interviews', 'Requirements gathering', 'Stakeholder collaboration', 'Personas', 'Workflow observation'],
      },
    ],
  },
  {
    title: 'Plan',
    pose: 'links',
    caption: 'Choose the right resource for each function.',
    text: 'Working out which data, tools and workflows fit each part of the problem.',
    groups: [
      {
        label: 'Bioinformatics tools',
        items: [
          'DESeq2', 'Scanpy', 'Seurat', 'STAR', 'GATK', 'SAMtools', 'BEDTools', 'BLAST', 'FastQC', 'Trimmomatic', 'IGV',
          'Ensembl', 'NCBI', 'dbSNP', 'COSMIC',
        ],
      },
      { label: 'Design', items: ['Figma', 'User flows', 'User-centered design', 'Workflow design', 'Prototyping'] },
    ],
  },
  {
    title: 'Build',
    pose: 'code',
    caption: 'Build in accordance with their mental models.',
    text: 'Build around the client’s mental models, presenting the depth through the most intuitive user flows and interactions.',
    groups: [
      { label: 'Coding', items: ['Python', 'R', 'Perl', 'SQL', 'JavaScript', 'Java', 'HTML', 'CSS', 'Git'] },
      { label: 'Workflow managers', items: ['Snakemake', 'Bash'] },
      { label: 'Infrastructure & HPC', items: ['Linux', 'SLURM', 'Docker', 'AWS', 'CI/CD'] },
      { label: 'Data', items: ['pandas', 'NumPy', 'SciPy', 'Matplotlib', 'ggplot2'] },
      { label: 'Frameworks', items: ['React', 'REST APIs', 'FastAPI', 'Flask', 'Streamlit'] },
      { label: 'AI', items: ['LLM applications', 'RAG', 'AI agents', 'Prompt engineering', 'Claude Code'] },
    ],
  },
  {
    title: 'Evaluate',
    pose: 'checklist',
    caption: 'Did it actually align?',
    text: 'Thinking it aligns isn’t the same as testing it. Test with clients, then iterate.',
    groups: [
      {
        label: 'Product Design / UX',
        items: ['Usability testing', 'Heuristic evaluation', 'Survey design', 'User feedback', 'Concept testing'],
      },
    ],
  },
];

// The broad skill areas, shown in the About popup; each opens a popup of its own.
export const skills = [
  {
    id: 'domain',
    label: 'Domain',
    name: 'Domain science',
    color: '#0E7490',
    summary:
      'Hands-on lab experience in molecular diagnostics, neurodegeneration and microbiology. I can read the protocol, talk to the bench scientist and know which number actually matters.',
    tools: ['Assay development', 'CRISPR screens', 'qPCR & NGS', 'Plate-based assays'],
  },
  {
    id: 'bioinfo',
    label: 'Bioinfo',
    name: 'Bioinformatics',
    color: '#BE185D',
    summary:
      'Reproducible pipelines and analyses for sequencing data, from raw reads to a ranked list a biologist can act on.',
    tools: ['Snakemake', 'samtools', 'IGV', 'MAGeCK', 'Biopython'],
  },
  {
    id: 'data',
    label: 'Data',
    name: 'Data & analysis',
    color: '#1D4ED8',
    summary:
      'Clean data models, sound statistics and QC metrics that hold up when a result is questioned.',
    tools: ['pandas', 'SQL', 'Statistics', 'QC metrics'],
  },
  {
    id: 'computing',
    label: 'Computing',
    name: 'Scientific computing',
    color: '#475569',
    summary:
      'Running heavy workloads reliably on shared clusters and in containers, without the scientist needing to know how.',
    tools: ['Linux', 'SLURM', 'Docker', 'Bash'],
  },
  {
    id: 'cloud',
    label: 'Cloud',
    name: 'Cloud infrastructure',
    color: '#B45309',
    summary:
      'Serverless and batch infrastructure on AWS that scales with the lab and stays cheap when it is idle.',
    tools: ['AWS S3', 'AWS Batch', 'Lambda', 'Infrastructure as code'],
  },
  {
    id: 'software',
    label: 'Software',
    name: 'Software engineering',
    color: '#15803D',
    summary:
      'Production-quality Python services and React front ends, with the tests and reviews that keep them that way.',
    tools: ['Python', 'React', 'TypeScript', 'REST APIs', 'Testing'],
  },
  {
    id: 'ai',
    label: 'AI & ML',
    name: 'AI & machine learning',
    color: '#6D28D9',
    summary:
      'LLM agents and ML models applied where they genuinely save a scientist time, with evaluation so you know when to trust them.',
    tools: ['LLM agents', 'Retrieval (RAG)', 'Evaluation', 'scikit-learn'],
  },
  {
    id: 'product',
    label: 'Product',
    name: 'Product & UX',
    color: '#0F172A',
    summary:
      'User research with scientists, fast prototypes and interfaces that turn a complex workflow into an obvious one.',
    tools: ['User interviews', 'Prototyping', 'Figma', 'Information architecture'],
  },
];

// `year` is optional: when the work was done, shown on the card and in the popup.
// `place` is optional: where it was done, shown as a tag on the card and in the popup.
// `skills` lists the tools and methods used, by name; they show as tags in the popup and as filter options.
// `stat` is optional: a before/after figure shown at the top of the project popup.
// `meta` is optional: a short line of context shown under the tagline in the project popup.
// `details` is optional: the blocks shown in the project popup, in order.
// A block is either `{ group }` (starts a new tab; blocks before the first group go under "Overview") or a section
// with an optional `heading` plus any of:
//   `text` (a string or an array of paragraphs; wrap a phrase in **double asterisks** to bold it),
//   `list` (numbered), `bullets`, `chips`, `table` (label/value rows; a row may have `items` instead of `value`), `after` (closing paragraph or paragraphs),
//   `quotes` (shown after `after`), `closing` (paragraphs after the quotes), `socials` (ids of social links),
//   `chat` (an animated chat: people, timed messages and a caption),
//   `files` (a looping scene of a researcher puzzling over separate data files),
//   `explorer` (a walkthrough of the finished tool: a query built up, then its chart and table),
//   `dense` (a looping scene of a crowded interface and the questions it raises),
//   `embed` (a live site shown in a frame: url, title and caption),
//   `poster` (a looping scene of an attendee puzzling over a dense scientific poster),
//   `companion` (a looping scene of the poster's QR code opening the companion on a phone),
//   `jargon` (a looping scene of a concept being explained to a general audience in technical terms),
//   `videos` (a carousel of videos from src/media: file, title and optionally text),
//   `stages` (numbered steps; each has a `title`, the same content fields as a section and optionally
//   `practices`, of which only the disciplines are shown and `personas`).
// `callout: true` sets a section apart.
// Entries marked `hidden: true` are kept here but left off the site.
// The original request workflow for the data-access case study, as a timeline across the two teams.
// Shown twice: as a bare outline under "Understand the existing system", then filled in with the
// detail and bottlenecks the interviews surfaced under "Understand stakeholders".
const requestWorkflow = {
  deadline: 'The manufacturing team’s deadline: 2 days',
  lanes: {
    mfg: { label: 'Manufacturing', color: '#1D4ED8' },
    bio: { label: 'Bioinformatics', color: '#6D28D9' },
  },
  steps: [
    { lane: 'mfg', title: 'Given a task', time: 'Due in 2 days' },
    { lane: 'mfg', title: 'Asks bioinformatics for the data', time: 'Handoff', bottleneck: { title: 'Waiting on another team', text: 'Each request joined the queue behind the bioinformatics team’s own work, so the clock was running before any work began.' } },
    {
      lane: 'bio',
      title: 'Compiles the information for each entry',
      // what that involves, shown in order inside the card
      work: ['Looks up several databases', 'Runs different analyses', 'Combines the results'],
      perEntry: '30 min – 1 hour per entry, repeated for each one',
      bottleneck: { title: 'Manual work that scales', text: 'Every entry meant looking up several databases and running analyses by hand, so a larger request took proportionally longer.' },
      wide: true,
    },
    { lane: 'bio', title: 'Sends the results back', time: 'Handoff', bottleneck: { title: 'Changes restart the cycle', text: 'If the request changed or was misread, it went back through the whole loop, with another wait on each side.' } },
    { lane: 'mfg', title: 'Delivers the task', time: 'With whatever time is left' },
  ],
  // a duration bracketed under a run of steps (`from` and `to` count steps from 0)
  spans: [{ from: 2, to: 3, label: '1–2 days, depending on the number of entries and the bioinformatics team’s bandwidth' }],
  caption: 'The original request workflow: most of the 2-day window went to waiting on another team.',
};

const allProjects = [
  {
    id: 'data-access',
    featured: true, // pinned: a full-width card at the top of the Projects grid
    principles: ['access', 'lasts'], // the design principles it shows best, tagged on its Projects card
    ownership: 'owned', // shown on its Projects card: owned | contributed
    short: 'Self-service tool', // its name on the Projects cards
    place: 'Thermo Fisher Scientific',
    domain: 'Bioinformatics',
    year: '2025',
    status: 'delivered',
    theme: 'access',
    kind: 'Project',
    title: 'No More Back-and-Forth',
    subtitle: 'Replacing a multi-team workflow with a self-service tool to improve efficiency and access', // under the title, on its card and in its case study
    coverDemo: 'tool', // plays this case study's `tool` demo on its Projects card
    tagline: 'Put a specialist-only workflow directly in users’ hands through a self-serve tool.',
    // what sets this case study apart, shown in its header: the angle and what it shows
    angle: { focus: 'Removing a dependency between two teams', shows: 'End-to-end ownership, product thinking and measurable impact' },
    skills: ['Bioinformatics', 'SQL', 'Linux', 'Python', 'Streamlit', 'FastAPI', 'Flow diagram', 'Interviews'],
    stat: { from: 'Up to 2 days', to: 'Under 1 minute', label: 'Turnaround for a data request' },
    // the case study's quick-glance summary, shown in place of the before → after figures; **bold** is emphasized
    summary: 'A self-serve tool that lets a manufacturing team run a bioinformatician-only workflow on their own. The tool allows the manufacturing team to access the information they need in **under a minute** per request, rather than waiting **up to 2 days** for a bioinformatician to deliver it. The result was reduced dependency, along with calculated time and cost savings for both teams.',
    details: [
      {
        heading: 'Challenge',
        text: [
          'When teams lack direct access to the data they need, they must rely on specialists to retrieve it. This extra step can create delays in downstream work. In this case, internal teams depended on bioinformatics specialists to access the data they needed, with even straightforward requests taking up to two days to fulfill.',
        ],
        // plays out in the popup as an animated chat
        chat: {
          caption: 'A typical data request could take up to two days, depending on the supporting team’s workload.',
          people: {
            alex: { name: 'Alex M.', role: 'Internal manufacturing team', color: '#1D4ED8' },
            sam: { name: 'Sam R.', role: 'Bioinformatics', color: '#6D28D9' },
          },
          messages: [
            { who: 'alex', time: '11:14 AM', text: 'Hi Sam! Could you send me the information for this request, please?', file: 'data_request.xlsx', elapsed: '0 min' },
            { who: 'sam', time: '2:42 PM', gap: '3 h 28 min later', text: 'I don’t have that on hand, so I’ll need to run the bioinformatics pipeline to get it. I’ll send it over as soon as I have it.', elapsed: '3 h 28 min' },
            { who: 'sam', time: '10:12 AM', gap: 'Next morning', text: 'Hi Alex, here is the information you requested.', file: 'data_results.xlsx', elapsed: '22 h 58 min' },
            { who: 'alex', time: '11:01 AM', gap: '49 min later', text: 'Hey Sam, I have a few more to add to this request. Sorry for the trouble!', file: 'data_request_updated.xlsx', elapsed: '23 h 47 min' },
            { who: 'sam', time: '3:17 PM', gap: '4 h 16 min later', text: 'Here’s the corrected file.', file: 'data_results_updated.xlsx', elapsed: '28 h 3 min' },
          ],
        },
      },
      {
        heading: 'Role & approach',
        text: 'I owned the project end to end as its sole product owner, designer and developer: from stakeholder interviews and requirements through design, development, rollout and ongoing maintenance. Design, development and testing ran together rather than one after the other, with the frontend and backend built in parallel, so each prototype was tested against what was technically possible and each technical constraint shaped the next design. After rollout, the tool continued to be maintained and improved.',
        // a one-line diagram: every stage under one person, with design, development and testing drawn as a cycle
        flow: {
          owner: 'One person throughout: product owner · designer · developer',
          steps: [
            'Interviews & requirements',
            { loop: ['Design', 'Development', 'Testing'] },
            'Rollout',
            { name: 'Maintenance & improvement', ongoing: true },
          ],
        },
      },
      {
        heading: 'Product',
        text: [
          'I developed a self-service application that made bioinformatics analysis more accessible to the people who needed its outputs. Rather than requiring internal teams to depend on bioinformatics specialists, I translated the underlying workflow into an interface that allowed them to access analytical outputs independently.',
          'Testing with potential users and the bioinformatics team shaped how it handles failure: if one identifier fails, the tool says why and keeps running the rest.',
        ],
        // plays out in the popup: a bulk request by file, then a small one typed in
        tool: {
          url: 'datatool.internal',
          caption: 'A representation of the product’s core features: a file for bulk requests, or entries typed in directly.',
        },
      },
      {
        heading: 'Stakeholder feedback',
        text: 'Feedback was gathered across the groups involved in or affected by the project.',
        table: [
          { label: 'Internal manufacturing team', value: 'Increased efficiency, useful, tailored to their needs and easy to learn' },
          { label: 'Bioinformatics', value: 'Streamlined their work and addressed a necessary workflow' },
          { label: 'Subject matter experts', value: 'Useful and incorporated their considerations, keeping the work compliant with their standards' },
          { label: 'PM, R&D & stakeholders', value: 'Met business requirements, added operational value and had potential beyond the original scope' },
        ],
        after: 'The broader stakeholder feedback also surfaced potential use for other internal workflows, suggesting the tool could serve functions broader than the one it was built for.',
        // the before and after, on time and on who has to be involved
        compare: {
          before: 'Before',
          after: 'With the tool',
          rows: [
            { label: 'Turnaround', before: 'Up to 2 days', after: 'Under 1 minute' },
            { label: 'Time per identifier', before: '30 minutes', after: 'Under 10 seconds' },
            { label: 'Teams', before: 'Manufacturing team + bioinformatics team', after: 'Manufacturing team only' },
            { label: 'Handoffs', before: 'At least two', after: 'None' },
          ],
        },
      },
      { group: 'Requirement Gathering' },
      {
        stages: [
          {
            title: 'Understand the existing system',
            text: 'Before any interviews, the original request workflow was charted end to end: which team did what, in what order and within what deadline. This outline served as a point of reference and a map to add observations to during interviews with the bioinformatics and manufacturing teams.',
            // the request workflow as first charted: the steps and deadlines only
            workflow: { ...requestWorkflow, outline: true, caption: 'The request workflow as first charted, before the interviews.' },
            practices: [
              { name: 'Current-state workflow / flowchart', discipline: 'UX / Engineering', helps: 'Where information, decisions and handoffs occur' },
              { name: 'Data-flow diagram', discipline: 'Engineering / Bioinformatics', helps: 'How data moves technically through the system' },
              { name: 'Workflow observation / contextual inquiry', discipline: 'UX / Science', helps: 'How the work actually happens versus how people describe it' },
              { name: 'Scientific workflow analysis', discipline: 'Bioinformatics / Science', helps: 'What transformations, assumptions and validation steps are required' },
            ],
          },
          {
            title: 'Understand stakeholders',
            text: 'Interviews with people on both sides of the request mapped who owned, used and supported the workflow. Two personas captured how differently each team experienced the same handoff.',
            practices: [
              { name: 'Stakeholder interviews / conversations', discipline: 'UX / Product', helps: 'Who is affected, what they need, what constraints exist' },
              { name: 'Personas / user profiles', discipline: 'UX', helps: 'Different needs, goals, expertise and mental models' },
              { name: 'Stakeholder mapping', discipline: 'Product / UX', helps: 'Who owns, uses, supports, or is affected by the workflow' },
            ],
            personasNote: 'Their goals and pain points with the request workflow before the tool.',
            // shown after the personas: the same workflow, filled in from the interviews
            mappedNote: 'The interviews then filled in the outline: what each step actually involved, how long it took and where it held the work up.',
            mappedWorkflow: requestWorkflow,
            personas: [
              {
                name: 'Alex M.',
                role: 'The Requester',
                team: 'Internal manufacturing team',
                color: '#1D4ED8',
                look: { skin: '#f8dcc8', hair: '#b5542a', style: 'bun', earrings: true }, // drawn portrait on the persona card
                goals: [
                  'Get data in time to keep production moving',
                  'Work without depending on another team',
                  'Trust that the data is accurate and current',
                ],
                pains: [
                  'Waits up to 2 days for each request',
                  'Re-explains the context every time',
                  'Gets the wrong data when a request is misread',
                ],
              },
              {
                name: 'Sam R.',
                role: 'The Responder',
                team: 'Bioinformatics team',
                color: '#6D28D9',
                look: { skin: '#4a2c1a', hair: '#1a1410', style: 'short' },
                goals: [
                  'Protect time for high-value scientific work',
                  'Cut repetitive manual data pulls',
                  'Deliver results without ambiguity',
                ],
                pains: [
                  'Loses time from higher-priority work',
                  'Reworks requests when requirements are unclear',
                ],
              },
            ],
          },
          {
            title: 'Defining the solution',
            text: [
              'The bottlenecks shared one root cause: every request involved two teams, because the team that needed the information didn’t have the access to get it themselves.',
              'So the thought became: what if they did? Not access to everything, only to the parts they were allowed to use, with the rest of the workflow kept under the hood and abstracted away from them. That became the proposal for a self-service tool.',
            ],
            // each bottleneck, numbered and titled as in the diagram above and how the tool answers it
            fixes: [
              { title: 'Waiting on another team', fix: 'No more queue: the manufacturing team runs a request when they need it.' },
              { title: 'Manual work that scales', fix: 'The database lookups and analyses run automatically, removing hours of hand work for every entry.' },
              { title: 'Changes restart the cycle', fix: 'A changed request is simply run again in under a minute, with no trip back to another team.' },
            ],
            after: 'The trade-off was that the bioinformatics team would need to help maintain the tool. That was a fair exchange, because maintenance scales in a way requests never did: a fix made once carries through to every request after it, where before the same work was repeated each time. Keeping the tool running also takes far less time than running the requests themselves.',
            practices: [
              { name: 'Problem framing', discipline: 'Product / UX', helps: 'What problem are you actually solving?' },
              { name: 'Jobs-to-be-done / user goals', discipline: 'Product / UX', helps: 'What is the user ultimately trying to accomplish?' },
              { name: 'Requirements gathering', discipline: 'Product / Engineering', helps: 'What must the system actually do?' },
              { name: 'Prioritization', discipline: 'Product', helps: 'What belongs in the first version versus later?' },
            ],
          },
        ],
      },
      { group: 'Goals' },
      {
        stages: [
          {
            title: 'Design Question',
            question: 'How might we give a team direct access to the information they need, exposing only what they’re allowed to use and keeping the rest of the workflow under the hood?',
          },
          {
            title: 'Design goals',
            list: [
              'Let a non-bioinformatics team get the data on their own',
              'Reduce handoffs between teams',
              'Use terms users already understand',
              'Make the tool easy to learn and help easy to reach',
            ],
          },
          {
            title: 'Technical goals',
            // TODO confirm: drafted from the case study's own reasoning; adjust to what the build actually aimed for
            list: [
              'Keep the pipeline behind the interface and its results accurate',
              'Build in modular pieces, so changes stay contained and maintenance stays light',
              'Test use cases and edge cases before rollout',
              'Fit the organization’s technical constraints',
            ],
          },
        ],
      },
      { group: 'Front End' },
      {
        stages: [
          {
            title: 'User flow & wireframes',
            text: 'With the tool, a request starts and ends with the manufacturing team, with no other team in between. Round one set out the simplest path: type, submit and download. Round two kept that path and added three things.',
            // the sketches for each round; the key's numbers match the ones drawn on them
            wireframes: [
              {
                label: 'Round 1',
                userFlow: 'round1',
                image: 'IMG_0532.jpg',
                alt: 'Hand-drawn wireframe of two screens. The input page has the tool name, a help button, a box to type inputs and a Submit button. An arrow leads to the output page, with a Done message and a Download Results button.',
                key: [
                  { num: 1, title: 'Type inputs', text: 'Enter one or more identifiers in a single request.' },
                  { num: 2, title: 'Submit', text: 'Runs the whole workflow with one click.' },
                  { num: 3, title: 'Tutorial', text: 'The help button opens a short tutorial on using the tool.' },
                  { num: 4, title: 'Done', text: 'Confirms the request is complete.' },
                  { num: 5, title: 'Download results', text: 'Saves the results for the full request.' },
                ],
              },
              {
                label: 'Round 2',
                from: 'The first round was tested with both potential users and the bioinformatics team to get both perspectives. It showed three gaps. Bulk requests were slow to type in, nothing told users their request was running and there was no path for identifiers that failed.',
                userFlow: 'round2',
                image: 'IMG_0533.jpg',
                alt: 'Hand-drawn wireframe of three screens. The input page now has an Upload File button as an alternative to typing. A new Processing screen with an hourglass follows, then the Done screen with Download Results.',
                key: [
                  { num: 6, title: 'Upload a file', text: 'A second way to add inputs, for bulk requests.' },
                  { num: 7, title: 'Processing screen', text: 'Shows the request is running.' },
                ],
              },
            ],
          },
          {
            title: 'Final mockup',
            text: 'A mockup of the final design, with notes on the decisions behind it and what came from testing.',
            // the tool held still, with numbered notes on why each element is there.
            // `screen` sets what the tool shows; a note's own `screen` changes it while that note is open.
            // `target` is one of: tabs, tab-text, limits, input, submit, failed, download, help, contact.
            tool: {
              url: 'datatool.internal',
              screen: { mode: 'file', status: 'ready' },
              annotations: [
                {
                  target: 'tabs',
                  source: 'From testing and feedback · Round 2',
                  title: 'Two ways in',
                  text: 'Some requests cover many entries and some only a few. A spreadsheet handles bulk requests and typing handles quick ones, so a small request never needs a file.',
                },
                {
                  target: 'limits',
                  source: 'Design decision',
                  title: 'Rules shown up front',
                  text: 'The accepted format and size are visible before anything is added, so an unusable file is caught before it is submitted, not after.',
                },
                {
                  target: 'input',
                  source: 'Design decision',
                  title: 'Checked before it runs',
                  text: 'A file is checked as soon as it is added and Submit stays unavailable until it passes. This answers a requester pain point: getting the wrong data back when a request is misread.',
                },
                {
                  // TODO confirm: written from the example given; replace with what testing actually found
                  target: 'submit',
                  screen: { status: 'processing', complete: 1 },
                  source: 'From testing and feedback · Round 2',
                  title: 'A visible processing state',
                  text: 'Added after testers said they couldn’t tell whether their request had gone through. The count shows how far along it is.',
                },
                {
                  target: 'failed',
                  open: true, // the note open to start
                  screen: { mode: 'text', status: 'processing', typed: 5, complete: 2, failed: 'A-10583' },
                  source: 'From testing and feedback · Round 2',
                  title: 'Failures named as they happen',
                  text: 'An identifier that fails, whether typed or uploaded, is named in red above the button with the reason it failed. Users can still download the results that succeeded and try the failed one again.',
                },
                {
                  target: 'help',
                  source: 'Design decision',
                  title: 'Tutorials within reach',
                  text: 'A help button on every screen opens a short tutorial, so new users can learn the tool on their own instead of asking someone.',
                },
                {
                  target: 'contact',
                  source: 'Design decision',
                  title: 'A direct line for problems',
                  text: 'When something doesn’t look right, users can click here to contact the team or report a bug, instead of working around it or falling back on the old request process.',
                },
              ],
            },
            practices: [
              { name: 'User flow', discipline: 'UX', helps: 'What path should the user take?' },
              { name: 'Information architecture', discipline: 'UX', helps: 'How should functionality be organized?' },
              { name: 'Wireframes / prototypes', discipline: 'UX / Design', helps: 'Can the idea be understood before implementation?' },
              { name: 'Progressive disclosure', discipline: 'UI/UX', helps: 'What complexity can be hidden until it is needed?' },
              { name: 'Plain-language / domain-language design', discipline: 'UX / Science', helps: 'How do you expose technical functionality in familiar terms?' },
            ],
          },
        ],
      },
      { group: 'Backend' },
      {
        stages: [
          {
            title: 'Backend flow',
            text: 'Behind the interface, the backend takes each request, runs the matching workflow and returns the results as a download. Level 1 shows that core path. Level 2 looks deeper at the same path, where each identifier is checked before it runs and failures are handled one at a time, so a failed identifier is reported with the reason while the rest of the request keeps going.',
            // the same backend flow at two levels of depth (drawn in UserFlow.jsx)
            wireframes: [
              { label: 'Level 1', userFlow: 'backend1' },
              { label: 'Level 2', userFlow: 'backend2', legend: 'Detail shown at this level' },
            ],
          },
          {
            title: 'Build',
            text: 'The workflow was built in modular pieces, with the technical complexity kept behind the interface and its results validated for correctness.',
            practices: [
              { name: 'Modular development', discipline: 'Engineering', helps: 'How can the workflow be implemented reliably?' },
              { name: 'API/function abstraction', discipline: 'Engineering', helps: 'What technical complexity should sit behind the interface?' },
              { name: 'Validation / testing', discipline: 'Science / Engineering', helps: 'Does the implementation produce the correct result?' },
            ],
          },
        ],
      },
      { group: 'Rollout' },
      {
        stages: [
          {
            title: 'Launch',
            // TODO confirm: how the tool was introduced to the team
            text: 'The tool was released to the manufacturing team with its tutorials built in and a direct line for reporting problems, so the team could start using it on their own from day one.',
          },
          {
            title: 'Measure',
            text: 'A before-and-after comparison of the workflow measured whether the team adopted the tool and how much time it saved. Running each identifier went from 30 minutes to under 10 seconds and turnaround for a request went from up to 2 days to under a minute.',
            practices: [
              { name: 'Outcome measurement', discipline: 'Product / Science', helps: 'Did the intervention actually improve the workflow?' },
              { name: 'Adoption / usage', discipline: 'Product', helps: 'Did people actually use it?' },
              { name: 'Comparative before/after analysis', discipline: 'Product / Science', helps: 'What changed because of the intervention?' },
            ],
          },
          {
            title: 'Maintain and improve',
            text: 'After rollout, the tool kept being maintained and improved with the bioinformatics team. Because it was built in modular pieces, a fix made once carries through to every request after it, so keeping it running takes far less time than the requests it replaced.',
          },
        ],
      },
    ],
  },
  {
    id: 'rag-metadata',
    principles: ['access', 'understanding'], // the design principles it shows best, tagged on its Projects card
    ownership: 'owned', // shown on its Projects card: owned | contributed
    coverDemo: 'chat', // its card shows the case study's chat, held after the first answer until Preview is pressed
    short: 'RAG chatbot', // its name on the Projects cards
    place: 'Thermo Fisher Scientific',
    year: '2025',
    status: 'testing',
    theme: 'understanding',
    kind: 'Project',
    title: 'Providing Context Through Conversation',
    subtitle: 'Helping users make sense of raw datasets for their use cases', // under the title, on its card and in its case study
    tagline: 'Bringing context to raw datasets through conversation, so they can be understood and put to use',
    // what sets this case study apart, shown in its header: the angle and what it shows
    angle: { focus: 'Connecting relational data through conversation', shows: 'AI and LLM product design, retrieval (RAG) and conversational UX' },
    summary: 'A RAG-based chatbot that brings context to raw datasets, letting users explore and connect information across datasets in their own words instead of piecing together metadata and documentation by hand. In testing, it made datasets **easier to understand and use**.',
    skills: ['RAG', 'LLMs', 'Python', 'SQL', 'FastAPI', 'React.js', 'User feedback', 'Flow diagram'],
    details: [
      {
        heading: 'Challenge',
        text: [
          'When data is siloed across separate datasets, understanding the bigger picture means connecting it by hand: a slow, inefficient process that can’t keep pace with what technology can do to connect it automatically.',
          'In this project, there was no single place to explore the data, so users had to piece it together from raw files and documentation, making it hard to see how datasets related or to draw insights from them.',
        ],
        // shown in the popup as a looping scene; the windows are left untitled (the names only tell them apart here)
        files: {
          showNames: false,
          files: [
            { name: 'dataset_01.csv', jargon: 'what is this?' },
            { name: 'expression_matrix.tsv', jargon: 'a gene?' },
            { name: 'sample_sheet.xlsx' },
            { name: 'cohort_B_results.csv', jargon: 'a disease?' },
            { name: 'assay_readout.csv' },
            { name: 'variants_table.tsv', jargon: 'which study?' },
            { name: 'metadata_v2.txt', jargon: 'what units?' },
            { name: 'dataset_07.csv' },
            { name: 'study_export.xlsx', jargon: 'cited where?' },
            { name: 'results_final.csv' },
          ],
          question: [
            'What does this information signify?',
            'Is it related to a gene?',
            'A disease?',
            'How has it been studied in the literature?',
          ],
          caption: 'Datasets without their context: nothing to say what each one represents, what it relates to, or how it has been studied.',
        },
      },
      {
        heading: 'Role & approach',
        text: 'I owned the project end to end as its sole product owner, designer and developer. It started as research into what users would need to make sense of raw datasets, then into which backend resources and databases could supply it and how their data would need to be parsed and pieced together. That research shaped the architecture. Building, prototyping and testing then ran together, with the frontend and backend built in parallel, so each round of testing refined the next.',
        // a one-line diagram: every stage under one person, with design, development and testing drawn as a cycle
        flow: {
          owner: 'One person throughout: product owner · designer · developer',
          steps: [
            'Exploring user needs',
            'Evaluating backend resources',
            { loop: ['Build', 'Prototype', 'Test & refine'] },
          ],
        },
      },
      {
        heading: 'Product',
        text: 'I developed a full-stack application that takes advantage of conversational querying structure to navigate and investigate data. An LLM generates each answer from context retrieved from the underlying sources. The system also generates metadata and helps users connect related information across datasets, with interactions tailored to their specific use cases.',
        // plays out in the popup as a simulated conversation with the chatbot; answers are placeholders
        chat: {
          header: 'bot',
          caption: 'Questions in the user’s own words, answered from the data and its sources.',
          note: 'This is a simulation of the interaction at a high level, not the tool itself. The answers are placeholders.',
          people: {
            user: { name: 'Researcher', role: 'Exploring a dataset', color: '#1D4ED8' },
            bot: { name: 'Dataset assistant', role: 'Answers from the data and its sources', color: '#0d7a66' },
          },
          messages: [
            { who: 'user', text: 'What does this information signify?' },
            {
              who: 'bot',
              text: 'Here is a plain-language description, generated from the dataset and its documentation.',
              card: ['Description', 'What each column means', 'How it was collected'],
              sources: ['Dataset', 'Documentation'],
            },
            { who: 'user', text: 'Is it related to a gene? A disease?' },
            {
              who: 'bot',
              text: 'Yes. Both are named in the linked records.',
              card: ['Gene', 'Disease'],
              sources: ['Dataset', 'Linked records'],
            },
            { who: 'user', text: 'How has it been studied in the literature?' },
            {
              who: 'bot',
              text: 'These are the most relevant published studies, with where each one connects to this dataset.',
              card: ['Study 1', 'Study 2', 'Study 3'],
              sources: ['Literature'],
            },
          ],
        },
      },
      {
        heading: 'Stakeholder feedback',
        text: 'The tool was presented to an audience from across the organization, which showed what different teams could make of the same data.',
        table: [
          { label: 'Product teams', value: 'Value in streamlining work toward innovation' },
          { label: 'R&D', value: 'Value in streamlining research' },
          { label: 'Across teams', value: 'Seen as a tool for forming connections across data' },
        ],
        // the before and after, in the steps it takes to answer a question
        compare: {
          before: 'Before',
          after: 'With the tool',
          rows: [
            { label: 'Finding information', before: 'Search several databases and public tools', after: 'Ask one question' },
            { label: 'Putting it together', before: 'By hand', after: 'Done by the tool' },
            { label: 'Sources', before: 'Tracked by the user', after: 'Shown with every answer' },
          ],
        },
      },
      { group: 'Requirement Gathering' },
      {
        stages: [
          {
            title: 'Understand the existing system',
            text: [
              'I examined the datasets, existing documentation, terminology and metadata to understand what context existed and where the gaps were.',
              'The data behind this project was relational. Its value lies in the connections between datasets and connections are best understood by having them explained.',
            ],
            // the research a user had to do by hand, before the tool
            infoFlow: {
              caption: 'To learn why a dataset entry mattered, a user had to research the answer themselves, across sources that weren’t connected.',
              loop: 'Back and forth between sources',
              stages: [
                { nodes: [{ name: 'A question about a dataset entry' }] },
                { nodes: [{ name: 'Different databases', source: true }, { name: 'Public search tools', source: true }] },
                { nodes: [{ name: 'Pieced together by hand to form a conclusion' }] },
              ],
            },
          },
          {
            title: 'Understand stakeholders',
            text: 'Talking with users and subject matter experts, I focused on the questions they were trying to answer. Were they looking for specific answers, or exploring without a set question? Their questions were largely open-ended, which set the scope: a tool for finding connections rather than looking up specific answers.',
            // a highlighted note under the stage
            aside: {
              label: 'In contrast',
              text: 'In the Alzheimer’s project, researchers came with specific questions, so the design centred on getting them to answers quickly through visualization. Here, the questions were exploratory, so the design centred on helping them find connections.',
            },
            personasNote: 'Hypothetical personas, based on how researchers were expected to approach the data.',
            personas: [
              {
                name: 'Jordan K.',
                role: 'The Explorer',
                team: 'Scientist / researcher',
                color: '#1D4ED8',
                look: { skin: '#e9b98c', hair: '#9ca3af', style: 'buzz', glasses: true }, // drawn portrait on the persona card
                goals: [
                  'Understand why a dataset entry is significant',
                  'See how it connects to related research',
                  'Get answers without mastering every database',
                ],
                pains: [
                  'Has to research each answer from scratch',
                  'Doesn’t always know which source to check next',
                  'Loses track of where each piece came from',
                ],
              },
              {
                name: 'Morgan L.',
                role: 'The Searcher',
                team: 'Scientist / researcher',
                color: '#6D28D9',
                look: { skin: '#8a5233', hair: '#1a1410', style: 'long' },
                goals: [
                  'Find which piece of data is relevant to their use case',
                  'Back up that relevance with evidence from sources',
                  'Search without knowing in advance where the information lives',
                ],
                pains: [
                  'Doesn’t know where the information exists, so can’t search a database directly',
                  'Needs sources as evidence of relevance, not just a match',
                  'Loses time searching in the wrong places',
                ],
              },
            ],
          },
          {
            title: 'Defining the solution',
            text: 'Because users’ questions were open-ended and they often didn’t know where the information lived, the tool takes on the searching for them. Users ask in their own words; an LLM interprets the question, the tool searches databases and public search tools through a standardized protocol that processes and verifies what it finds and the answer comes back with its supporting sources.',
            // the same research, now done by the tool
            infoFlow: {
              caption: 'Instead of researching each answer, users ask and the tool follows the same vetted protocol every time.',
              stages: [
                { label: 'Takes the user’s question as input', nodes: [{ name: 'Ask the tool' }] },
                {
                  arrow: 'Understand the question (LLM)',
                  label: 'A standardized protocol for processing and verifying the answer',
                  highlight: true,
                  nodes: [{ name: 'Different databases', source: true }, { name: 'Public search tools', source: true }],
                },
                { arrow: 'Generate the answer (LLM)', nodes: [{ name: 'Output the answer with supporting sources' }] },
              ],
            },
          },
        ],
      },
      { group: 'Goals' },
      {
        stages: [
          {
            title: 'Design Question',
            question: 'How might we structure the way information flows from backend resources to a user’s open-ended question, so a complex backend still surfaces clear, traceable connections?',
          },
          {
            title: 'Design goals',
            list: [
              'Make datasets easier to understand without inspecting raw data or documentation',
              'Let users ask questions in language relevant to their use case',
              'Connect every answer back to its underlying data and sources',
              'Keep the information reliable and traceable',
            ],
          },
          {
            title: 'Technical goals',
            // TODO confirm: drafted from the case study's own reasoning; adjust to what the build actually aimed for
            list: [
              'Ground every answer in retrieved sources, not the LLM’s own knowledge',
              'Check each answer against its sources before it is shown',
              'Process every source into one shared structure so information can be linked',
              'Keep the pipeline modular so new data sources can be added',
            ],
          },
        ],
      },
      { group: 'Front End' },
      {
        stages: [
          {
            title: 'User flow',
            // the path a user takes, drawn in UserFlow.jsx
            wireframes: [{ label: 'User flow', userFlow: 'rag1' }],
          },
          {
            title: 'Design the answer',
            text: [
              'Because users’ questions were open-ended, they often didn’t know where to start, so the tool offers example questions to begin from.',
              'Answers are structured rather than written as paragraphs. Each one uses labelled sections, such as a description, what each column means and how the data was collected, so it is quick to scan and consistent from one answer to the next.',
              'Every answer shows the sources it drew on, so users can see where the information came from and trace it back. When the sources don’t cover a question, the tool says so rather than guessing.',
            ],
          },
        ],
      },
      { group: 'Backend' },
      {
        stages: [
          {
            title: 'Backend flow',
            text: 'Most of the work sat behind the chat. Level 1 shows the core path. Level 2 looks deeper at the same path: what each question is for, which sources it calls, how their data is parsed and linked, whether the sources cover the question and the check against them before an answer is shown.',
            // the same backend flow at two levels of depth (drawn in UserFlow.jsx)
            wireframes: [
              { label: 'Level 1', userFlow: 'ragb1' },
              { label: 'Level 2', userFlow: 'ragb2', legend: 'Detail shown at this level' },
            ],
          },
          {
            title: 'Map the information architecture',
            text: 'Before building, I mapped how information would move through the system: which public APIs to call for each purpose, at what point in a request they are called and how their responses flow on to an answer.',
          },
          {
            title: 'Parse and process',
            text: 'Each data source returned data in its own structure. I designed a processing layer that parses those responses into one consistent form, so information from different sources can be linked to dataset records and retrieved together.',
          },
          {
            title: 'Retrieve',
            text: 'I designed the RAG workflow to retrieve the relevant processed context for each question, rather than relying on the LLM to answer from its own knowledge. Before an answer is shown, it is checked against the retrieved sources to catch hallucinations.',
          },
        ],
      },
      { group: 'Rollout' },
      {
        stages: [
          {
            title: 'Validate',
            text: 'I evaluated whether responses were useful, contextually appropriate and grounded in the underlying information.',
          },
          {
            title: 'Iterate',
            text: 'I refined the metadata, retrieval strategy, prompts and conversational experience based on user and subject-matter feedback.',
          },
        ],
      },
      {
        heading: 'Result',
        text: 'The chatbot improved data comprehension and usability by bringing contextual information into the user’s interaction with the dataset. It reduced the need for users to manually piece together metadata and documentation and created a more accessible path from raw data to understanding and downstream use.',
      },
    ],
  },
  {
    id: 'alzheimers',
    principles: ['understanding', 'mental-models'], // the design principles it shows best, tagged on its Projects card
    ownership: 'contributed', // shown on its Projects card: owned | contributed
    coverDemo: 'explorer', // plays this case study's `explorer` walkthrough on its Projects card
    short: 'Alzheimer’s visualization', // its name on the Projects cards
    place: 'Boston University',
    year: '2023',
    status: 'delivered',
    theme: 'understanding',
    kind: 'Project',
    title: 'Organizing Research for Insight',
    subtitle: 'Structuring an Alzheimer’s lab’s data so its connections are easy to understand', // under the title, on its card and in its case study
    tagline: 'Organizing complex disease data around the questions researchers actually ask',
    // what sets this case study apart, shown in its header: the angle and what it shows
    angle: { focus: 'Making quantitative research results explorable', shows: 'Front-end development, data visualization, information architecture and teamwork' },
    summary: 'A front end that organizes complex RNA-seq results around the questions researchers actually ask, so lab members without programming backgrounds could explore **gene expression, differential expression and pathway analyses** in one interface instead of fragmented files.',
    skills: ['Neurodegenerative disease research', 'HTML', 'CSS', 'JavaScript', 'Plotly.js', 'Python'],
    details: [
      {
        heading: 'Challenge',
        text: [
          'The lab was investigating gene expression in relation to Alzheimer’s disease. They had collected multi-dimensional datasets for their research, but had difficulty translating the data into actionable insights.',
          'Those insights stayed out of reach because the data was stored in fragments across separate files, with no interactive system for exploring it. The lab’s researchers needed a way to efficiently access, navigate and interpret complex experimental datasets and the existing storage lacked structure, interactivity and contextual clarity.',
        ],
        // shown in the popup as a looping scene; the file names and terms are illustrative
        files: {
          files: [
            { name: 'APOE4_vs_APOE3_DEG.tsv', jargon: 'log2FC? padj?' },
            { name: 'hippocampus_cpm.csv', jargon: 'CPM?' },
            { name: 'AD_vs_control_DEG.tsv' },
            { name: 'gsea_APOE4_pathways.csv', jargon: 'NES? FDR?' },
            { name: 'cortex_cpm.csv' },
            { name: 'leading_edge_genes.xlsx', jargon: 'which genes?' },
            { name: 'sample_metadata.txt', jargon: 'which donor?' },
            { name: 'gsea_AD_pathways.csv' },
            { name: 'APOE4_AD_interaction.tsv', jargon: 'which contrast?' },
            { name: 'cerebellum_cpm.csv' },
          ],
          question: 'How do I make sense of all this?',
          caption: 'Many separate result files, split by analysis, genotype and brain region, with nothing to say how they fit together.',
        },
      },
      {
        heading: 'Role & approach',
        text: [
          '**Front-end Developer · Scientific UX**',
          'My job was to architect the user flow. Researchers wanted to see information about a gene in the context of the analysis run on it, narrowed by features such as source, location and genotype. But not every analysis used the same features and which options existed depended on the data other team members were integrating into the backend.',
          'I designed and then developed the flows that guide users through those choices, with the professor leading the lab reviewing my designs throughout.',
        ],
        // a one-line diagram: my part within the wider team, with design, building and feedback drawn as a cycle
        flow: {
          owner: 'My part within the team: user flow design · front-end development',
          steps: [
            'Mapping analyses to their features',
            { loop: ['Design', 'Develop', 'Professor’s feedback'] },
          ],
        },
      },
      {
        heading: 'Product',
        text: [
          'A visualization platform for exploring human postmortem brain RNA-seq data related to APOE4 and Alzheimer’s disease. It brought gene expression, differential expression and pathway-level analyses together into a single exploratory environment.',
          'Because each analysis required different inputs and produced different outputs, I implemented **dynamic dropdowns and controls** that changed according to the selected analysis or inquiry. Users could reach the right data without having to understand how the underlying analysis had been generated.',
          'The interaction model followed: **Research question → Analysis → Relevant controls → Visualization → Exploration**',
        ],
        // plays out in the popup as a walkthrough of the finished tool; the values are illustrative
        explorer: {
          title: 'Gene Expression Explorer',
          gene: 'HOMER3',
          analyses: [
            { name: 'Differential expression', description: 'Where is my gene differentially expressed?' },
            { name: 'Gene expression', description: 'What is this gene’s level of expression?' },
            { name: 'Pathway enrichment', description: 'Which pathways are associated with these changes?' },
          ],
          dataset: 'APOE genotype',
          option: 'E4/E4 vs E3/E3',
          chart: {
            title: 'Expression by condition',
            legend: ['E4/E4', 'E3/E3'],
            bars: [42, 76, 56, 92, 36, 66, 84, 50, 72, 62],
          },
          table: {
            title: 'Differential expression table',
            columns: ['Gene', 'E4/E4', 'E3/E3', 'Fold'],
            rows: [
              ['HOMER3', '2.31', '1.04', '+2.2×'],
              ['APOE', '4.87', '1.92', '+2.5×'],
              ['TREM2', '1.56', '1.48', '+1.1×'],
              ['CLU', '3.12', '1.71', '+1.8×'],
              ['BIN1', '0.89', '1.03', '−0.9×'],
            ],
          },
          caption: 'One place to ask the question: choose a gene and an analysis and the chart and table come back together.',
          note: 'This is a simulation of the interaction at a high level, not the tool itself. The labels and values are illustrative.',
        },
      },
      {
        heading: 'Stakeholder feedback',
        text: 'The interface was demonstrated to the team and intended users throughout and refined based on their feedback.',
        table: [
          { label: 'Lab members (intended users)', value: 'Could explore the RNA-seq results on their own, through one interface, without programming' },
          { label: 'Professor (lab lead)', value: 'The completed platform met their expectations, showing the lab’s data as intended' },
        ],
      },
      { group: 'Requirement Gathering' },
      {
        stages: [
          {
            title: 'Understand the existing system',
            text: 'The data lived in separate files, organized by how it was produced rather than how researchers would use it. Answering one question meant opening and comparing files by hand.',
            // how a researcher answered a question before the platform
            infoFlow: {
              caption: 'Before: one question, many files and no way to see the data visually.',
              loop: 'Back and forth between files',
              stages: [
                { nodes: [{ name: 'A question about a gene' }] },
                {
                  nodes: [
                    { name: 'Expression files', source: true },
                    { name: 'Comparison files', source: true },
                    { name: 'Pathway files', source: true },
                  ],
                },
                { nodes: [{ name: 'Compared by hand, as numbers' }] },
              ],
            },
          },
          {
            title: 'Understand stakeholders',
            text: 'The need was less about code and more about a platform: one place where the lab could see its scattered data visually and explore it on their own.',
            personasNote: 'Personas based on the lab’s researchers and its lead.',
            personas: [
              {
                name: 'Riley P.',
                role: 'The Researcher',
                team: 'Lab member',
                color: '#1D4ED8',
                look: { skin: '#f1c7a3', hair: '#3b2a1e', style: 'long' }, // drawn portrait on the persona card
                goals: [
                  'See a gene’s data in one place',
                  'Compare it across groups visually',
                  'Explore without asking for help',
                ],
                pains: [
                  'Data scattered across many files',
                  'Numbers are hard to compare by eye',
                  'Unsure which file answers which question',
                ],
              },
              {
                name: 'Professor',
                role: 'The Lab Lead',
                team: 'Leads the lab',
                color: '#6D28D9',
                look: { skin: '#7a4a2c', hair: '#6b7280', style: 'short', glasses: true },
                goals: [
                  'Give the lab one platform for its data',
                  'Show the data accurately and as intended',
                  'Support the lab’s research questions',
                ],
                pains: [
                  'Results locked in files few could navigate',
                  'No shared way for the lab to explore data',
                ],
              },
            ],
          },
          {
            title: 'Defining the solution',
            text: [
              'Researchers came to compare things and comparing many values at once is what visuals do best, so the solution became one platform built around interactive charts.',
              'I mapped each question a researcher might ask to the choices needed to answer it. Every question started with a gene, but each needed a different number of choices after it and those questions, not the files, became the structure of the experience.',
            ],
            // the same question, answered on the platform
            infoFlow: {
              caption: 'After: the files consolidated behind one platform and answers shown as charts.',
              stages: [
                { label: 'Input', nodes: [{ name: 'A gene and a question' }] },
                {
                  label: 'One platform',
                  highlight: true,
                  nodes: [{ name: 'All the lab’s files, consolidated' }],
                },
                { label: 'Output', nodes: [{ name: 'Interactive charts & tables' }] },
              ],
            },
          },
        ],
      },
      { group: 'Goals' },
      {
        stages: [
          {
            title: 'Design Question',
            question: 'How might we organize complex analyses around the questions researchers actually want to answer?',
          },
          {
            title: 'Design goals',
            list: [
              'Make analysis results usable without programming',
              'Bring every analysis type into one place',
              'Show only the controls each inquiry needs',
              'Lead each question to the right data and plot',
            ],
          },
        ],
      },
      { group: 'Front End' },
      {
        stages: [
          {
            title: 'One path per question',
            text: 'Once a user picks a question and a gene, the page asks for only the choices that apply, with options drawn from the data that actually exists. Some paths are short and some go deeper and each set of selections generates its own plots.',
            infoFlow: {
              rows: [
                {
                  label: 'Level of expression',
                  stages: [{ nodes: [{ name: 'Gene' }] }, { nodes: [{ name: 'Data set' }] }, { nodes: [{ name: 'Results' }] }],
                },
                {
                  label: 'Expressed differently',
                  stages: [{ nodes: [{ name: 'Gene' }] }, { nodes: [{ name: 'Data set' }] }, { nodes: [{ name: 'Comparison' }] }, { nodes: [{ name: 'Results' }] }],
                },
                {
                  label: 'Pathways',
                  stages: [
                    { nodes: [{ name: 'Gene' }] },
                    { nodes: [{ name: 'Data set' }] },
                    { nodes: [{ name: 'Comparison' }] },
                    { nodes: [{ name: 'Brain region' }] },
                    { nodes: [{ name: 'Reference source' }] },
                    { nodes: [{ name: 'Results' }] },
                  ],
                },
              ],
            },
          },
          {
            title: 'User flow & wireframes',
            text: 'Round one split the choices across pages. Round two brought them onto one.',
            // the sketches for each round; the key's numbers match the ones drawn on them
            wireframes: [
              {
                label: 'Round 1',
                userFlow: 'alz1',
                image: 'IMG_0534.jpg',
                alt: 'Hand-drawn wireframe of three screens. The landing page has a card for each of three analyses with a Select button and a help button. The next page lists the chosen analysis’s features with option buttons for each. The last page shows the chosen features above a chart and a table.',
                key: [
                  { num: 1, title: 'Analyses', text: 'One card for each.' },
                  { num: 2, title: 'Select', text: 'Opens that analysis on the next page.' },
                  { num: 3, title: 'Help', text: 'A help button on the landing page.' },
                  { num: 4, title: 'Chosen analysis', text: 'Named at the top of its page.' },
                  { num: 5, title: 'Features', text: 'The ones that analysis needs.' },
                  { num: 6, title: 'Options', text: 'The choices for each feature.' },
                  { num: 7, title: 'Features list', text: 'What was chosen, shown with the results.' },
                  { num: 8, title: 'Chart', text: 'The results as a visual.' },
                  { num: 9, title: 'Table', text: 'The data behind it.' },
                ],
              },
              {
                label: 'Round 2',
                from: 'Moving to a single page reduced complexity in both navigation and development. It also let users change a choice or switch analyses without starting over.',
                userFlow: 'alz2',
                image: 'IMG_0535.jpg',
                alt: 'Hand-drawn wireframe of one page in two states. First, a row of feature dropdowns above three cards explaining what each analysis is. Then the chosen features stay in a row at the top, with a chart and a table below.',
                key: [
                  { num: 1, title: 'Features in one row', text: 'Every choice is made on the same page.' },
                  { num: 2, title: 'Dropdowns', text: 'Options depend on what was already selected.' },
                  { num: 3, title: 'What each analysis is', text: 'Short explanations, right below the choices.' },
                ],
              },
            ],
          },
          {
            title: 'Multi-page vs. single page',
            text: 'Each approach puts the technical complexity in a different place. The single page meant fewer pages to connect but needed logic to keep each dropdown in step with the choices before it.',
            compare: {
              before: 'Multi-page',
              after: 'Single page',
              rows: [
                { label: 'Selections', before: 'Passed from page to page', after: 'Kept together on one page' },
                { label: 'Options', before: 'A page of features for each analysis', after: 'Dropdowns filtered by earlier choices' },
                { label: 'Changing a choice', before: 'Go back and redo the steps after it', after: 'Edit it in place' },
                { label: 'Results', before: 'Load on a separate page', after: 'Load dynamically on the same page' },
                { label: 'Main cost', before: 'More pages to build and connect', after: 'More logic linking the controls' },
              ],
            },
          },
          {
            title: 'Key design features',
            controls: {
              fields: [
                { name: 'Gene name', value: 'HOM', autocomplete: ['HOMER3', 'HOMER1', 'HOMER2'], marker: 1 },
                { name: 'Inquiry type', value: 'Pathways' },
                { name: 'Data set', value: 'Data set 1', marker: 2 },
                { name: 'Comparison', value: 'Genotype' },
                { name: 'Brain region', value: 'Region 1', extra: true, marker: 3 },
              ],
              button: 'Search',
              key: [
                { title: 'Gene autocomplete', text: 'so users only search for genes in the data.' },
                { title: 'A dropdown for each choice', text: 'offering only the options that exist for that gene and question.' },
                { title: 'Extra choices only when needed', text: 'appearing in line before Search, only for questions that use them.' },
              ],
              caption: 'Control with flexibility: a mock of the final controls. The values are illustrative.',
            },
          },
          {
            title: 'Visualization',
            text: 'Each question led to the plot that answered it best:',
            chips: ['Box plots', 'Line graphs', 'Heat maps', 'Gene expression views', 'Pathway-level visualizations'],
            after: 'Each plot is the **result of a question**, not the starting point.',
          },
          {
            title: 'Front-end implementation',
            text: 'I built the working interface, coordinating with the team members behind the data:',
            bullets: [
              'A view for each question, with controls that adapt',
              'Every choice connected to the right data',
              'Visualizations integrated into the page',
              'Updates as the data evolved',
            ],
          },
        ],
      },
      { group: 'Rollout' },
      {
        stages: [
          {
            title: 'Iteration and feedback',
            text: 'I demonstrated the interface and iterated based on feedback from the team and intended users. This helped refine:',
            bullets: [
              'How analyses were grouped',
              'Which controls appeared for each inquiry',
              'How terminology was presented',
              'How users moved between different analytical perspectives',
              'How much information was displayed at each stage',
            ],
            after: 'The front end evolved alongside the analysis, rather than being treated as a final layer added after the scientific work was complete.',
          },
        ],
      },
      {
        heading: 'Result',
        text: [
          'My contribution turned multiple types of analysis into a **coherent front-end exploration experience**.',
          'Lab members without programming backgrounds could interact with the available RNA-seq analyses through a unified interface rather than working directly with fragmented analysis outputs.',
          'The project demonstrated my ability to work at the intersection of **scientific understanding, information architecture, interaction design, visualization and front-end development**.',
        ],
      },
      {
        heading: 'What it revealed',
        text: [
          'Working on the front end showed me that scientific visualization is not simply about choosing the right chart. The interface has to account for **what the analysis means, what question it answers and how a researcher expects to interact with that information.**',
          'In this project, different analyses represented different ways of examining the same biological system. My role was to connect those analytical differences to the user’s experience.',
          'It reinforced an important principle in my work: **The structure of the interface should reflect the way people use the information, not simply the way the data happens to be stored.**',
        ],
      },
    ],
  },
  {
    id: 'ucsc',
    hidden: true, // off for now
    principles: ['depth', 'understanding'], // the design principles it shows best, tagged on its Projects card
    ownership: 'owned', // shown on its Projects card: owned | contributed
    cover: 'docs/ucsc.png', // its card's image: a still of the redesign
    short: 'Genome Browser', // its name on the Projects cards
    place: 'Independent',
    year: '2026',
    status: 'concept',
    theme: 'navigation',
    kind: 'Project',
    title: 'Keeping the Depth, Losing the Clutter',
    subtitle: 'Reimagining the UCSC Genome Browser', // under the title, on its card and in its case study
    tagline: 'A self-initiated redesign exploring density and hierarchy in scientific tooling',
    // what sets this case study apart, shown in its header: the angle and what it shows
    angle: { focus: 'Restructuring an existing expert tool without losing its depth', shows: 'UX research, heuristic evaluation, redesign and concept testing' },
    summary: 'A self-initiated redesign of the UCSC Genome Browser that structures its density rather than removing it. In a small concept test, **all 3 users** rated it more efficient than the original, with an average of **4.7 / 5** for interface clarity.',
    skills: ['Claude', 'Figma', 'React.js', 'Heuristic evaluation', 'Survey design'],
    meta: 'Bioinformatics Tooling · Design exploration, tested concept · Live front-end prototype, no backend',
    details: [
      {
        heading: 'Challenge',
        text: [
          'The UCSC Genome Browser is a highly powerful tool that often presents a steep learning curve. While it contains extensive functionality, it can be difficult to navigate without prior expertise, effectively adding cognitive load on top of the research itself.',
          'This raised a question for me: **is this friction an inherent limitation of the system, or a solvable design problem?**',
          'The current interface can be overwhelming, causing cognitive overload, inefficient navigation and missed insights due to poor hierarchy and a lack of context-aware guidance.',
        ],
        // shown in the popup as a looping scene of a crowded interface
        dense: {
          questions: [
            'Which of these are switched on?',
            'What does this track show?',
            'Did that change anything?',
            'Where do I even start?',
          ],
          caption: 'Row upon row of near-identical controls, with no hierarchy, no clear active state and no guidance.',
        },
      },
      {
        heading: 'Role & approach',
        text: 'I owned the project end to end as its sole product owner, designer and developer: from stakeholder interviews and requirements through design, development, rollout and ongoing maintenance. Design, development and testing ran together rather than one after the other, with the frontend and backend built in parallel, so each prototype was tested against what was technically possible and each technical constraint shaped the next design. After rollout, the tool continued to be maintained and improved.',
        // a one-line diagram: every stage under one person, with design, development and testing drawn as a cycle
        flow: {
          owner: 'One person throughout: product owner · designer · developer',
          steps: [
            'Interviews & requirements',
            { loop: ['Design', 'Development', 'Testing'] },
            'Rollout',
            { name: 'Maintenance & improvement', ongoing: true },
          ],
        },
      },
      {
        heading: 'Product',
        text: 'A self-initiated redesign of the UCSC Genome Browser that explores how a tool used daily by researchers could be made less cognitively demanding while preserving the depth users rely on.',
      },
      {
        heading: 'Intervention',
        text: [
          'I redesigned the interface around the idea that **complexity does not necessarily need to be removed; it needs to be structured.**',
          'The opportunity was to improve navigation, reduce cognitive load and enhance comprehension by introducing context-aware interactions, better hierarchy and guided workflows.',
        ],
        chips: [
          'Progressive disclosure',
          'Expand/collapse panels',
          'Optional AI-assisted search',
          'Auto-refresh with visible state',
          'Section descriptions',
        ],
        after: [
          'Rather than removing the depth that makes the Genome Browser valuable, I focused on making the existing functionality easier to navigate and understand.',
          'I then built the redesign as a React prototype, so that the interaction model could be experienced rather than evaluated only as static mockups.',
        ],
        // the live prototype, shown in a frame inside the popup
        embed: {
          url: 'https://genomebrowserdesign.netlify.app/',
          title: 'UCSC Genome Browser Reimagined, live prototype',
          caption: 'The live prototype. Interact with it here, or open it full size.',
        },
      },
      {
        heading: 'What it revealed',
        text: [
          'This exploration revealed that the core problem in the UCSC Browser is not missing features. It is **density without hierarchy.**',
          'Small structural changes (progressive disclosure, visible active state, contextual labels) had an outsized effect on how navigable the interface felt.',
          'It also reinforced something I had begun noticing in scientific software more broadly: **A tool can contain everything a researcher needs and still create friction if the interface does not help users understand where they are, what they can do and what is relevant at that moment.**',
        ],
      },
      { group: 'Requirement Gathering' },
      {
        stages: [
          {
            title: 'Understand the existing system',
            text: 'I evaluated the existing interface against usability heuristics and rated each finding by severity.',
            table: [
              { label: 'Feedback · High', value: 'Selected tracks do not refresh upon selection, leaving users unsure whether their action registered.' },
              { label: 'Recognition · High', value: 'Hundreds of tool names are displayed simultaneously, with no way to understand which to use without prior knowledge.' },
              { label: 'Minimalism · High', value: 'Too many competing calls to action are visible at once, with no visual hierarchy between primary and secondary actions.' },
              { label: 'Visibility · Medium', value: 'There is no clear indication of which tracks are currently active; open and closed states are not visually distinguishable.' },
              { label: 'User control · Medium', value: 'The toggle system is inconsistent and hard to parse; users cannot easily reverse or compare track selections.' },
              { label: 'Help & context · Medium', value: 'Sections have no labels or explanations; users with less domain knowledge have no anchor point for navigation.' },
            ],
          },
        ],
      },
      { group: 'Design / Development' },
      {
        stages: [
          {
            title: 'Design Question',
            question: 'How can the interface help users explore genomic data efficiently while keeping flexibility and depth intact?',
          },
          {
            title: 'Design goals',
            list: [
              'Reduce unnecessary cognitive load',
              'Improve navigation and information hierarchy',
              'Make the current state of the interface more apparent',
              'Provide context without overwhelming the user',
              'Help less experienced users understand the interface',
              'Preserve functionality and depth for experienced researchers',
              'Explore whether small structural changes could meaningfully improve usability',
            ],
          },
          {
            title: 'Design decisions',
            text: 'This was a redesign of an existing expert tool, constrained by user familiarity and existing mental models.',
            table: [
              {
                label: 'Design strategy',
                items: [
                  'Familiarity over novelty: muscle memory matters for expert tools',
                  'Density is the core UX problem, not missing features',
                  'Every change earns its place by addressing a specific heuristic finding',
                ],
              },
              {
                label: 'Interaction patterns',
                items: [
                  'Progressive disclosure: reduce visible complexity without removing depth',
                  'Optional AI acceleration: power users keep manual control, new users get guided help',
                ],
              },
              {
                label: 'Components',
                items: [
                  'Expand/collapse panels for progressive disclosure',
                  'AI-assisted search as an optional overlay',
                  'Auto-refresh toggle with visible state indicators',
                ],
              },
              {
                label: 'Foundations',
                items: [
                  'Original color identity preserved: expert users navigate by color recognition',
                  'Track-based layout retained as the primary mental model',
                ],
              },
            ],
            after: 'The outcome is a redesign that feels immediately familiar to expert users while being meaningfully easier to navigate for newcomers.',
          },
          {
            title: 'Vibe coding',
            text: 'I built the redesign in React.js, using the browser directly as the prototyping environment. Vibe coding let the interface decisions stay grounded in real interaction behavior rather than static mockups, making it faster to validate layout density, toggle responsiveness and the AI search integration.',
          },
        ],
      },
      { group: 'Rollout' },
      {
        stages: [
          {
            title: 'Concept testing',
            text: 'I shared the live prototype with 3 users at varying familiarity levels, from active users to those familiar but not regular and asked them to explore freely before completing a short survey. The goal was directional signal, not statistical proof.',
          },
          {
            title: 'Feedback',
            text: 'All 3 users rated the redesign more efficient than the original. The auto-refresh on track selection and the section descriptions were called out specifically as the most impactful changes.',
            table: [
              { label: 'Interface clarity', value: '**4.7 / 5**' },
              { label: 'Task confidence', value: '**4.3 / 5**' },
              { label: 'Layout guidance', value: '**4.7 / 5**' },
              { label: 'Preferred over the original', value: '**100%**' },
            ],
            after: 'Prototype review: 3 users, a 5-point scale, collected with Google Forms.',
            quotes: [
              'Less crowded — I didn’t have to refresh the page to show tracks.',
              'Updated interface and responsive.',
              'Descriptions for each section help novices and serve as a refresher for familiar users. It updates automatically when you adjust a track.',
            ],
          },
        ],
      },
      {
        heading: 'Result',
        text: [
          '**Reduced cognitive load during use of annotation tracks.**',
          'All 3 users rated the redesign more efficient than the original. The 3-user review was directional, not conclusive, but consistent enough to validate the approach as worth pursuing further.',
          'The exploration ultimately shifted my understanding of the problem: **The goal was not to make a complex scientific tool simple. It was to make its complexity easier to navigate.**',
        ],
      },
      {
        heading: 'What changed',
        bullets: [
          'Dense interface → clearer hierarchy',
          'Static information → contextual guidance',
          'Hidden state → visible state',
          'Feature density → progressive disclosure',
          'Self-identified problem → independently tested intervention',
        ],
      },
    ],
  },
  {
    id: 'posters',
    principles: ['access', 'depth'], // the design principles it shows best, tagged on its Projects card
    ownership: 'owned', // shown on its Projects card: owned | contributed
    hidden: true, // off for now, while it's reworked
    short: 'Poster companion', // its name on the Projects cards
    place: 'Independent',
    year: '2026',
    status: 'concept',
    theme: 'understanding',
    kind: 'Project',
    title: 'AI-Powered Short-Form Companion for Scientific Posters',
    tagline: 'Making dense research easier to take in at a glance',
    // what sets this case study apart, shown in its header: the angle and what it shows
    angle: { focus: 'A two-sided product for presenters and attendees', shows: 'Product concepting, AI-generated content and designing for two user groups' },
    summary: 'A two-sided product concept: researchers generate and review an AI-written, plain-language companion for their poster, designed to take **under five minutes** and attendees scan a QR code to grasp the research **in seconds**. Built as a working prototype, not yet tested with users.',
    skills: ['React.js', 'LLMs', 'User flow design'],
    meta: 'Research Communication · Design exploration, untested concept',
    details: [
      {
        heading: 'Challenge',
        text: [
          'Scientific posters are designed for depth, but conference sessions are navigated at speed. Attendees move between dozens of posters, conversations and unfamiliar topics, often without enough time or context to determine what is relevant to them.',
          'At the same time, presenters have limited ways to communicate the core of their work without repeatedly explaining the same information throughout a session.',
          'The challenge was therefore two-sided: **how could a companion make research faster to understand without creating another burden for the researcher who has to create it?**',
        ],
        // shown in the popup as a looping scene at a poster session
        poster: {
          questions: ['What is this actually about?', 'What does this figure show?', 'Is this relevant to me?'],
          caption: 'Minutes at a single poster and still unsure what it says or whether it matters to them.',
        },
      },
      {
        heading: 'Role & approach',
        text: 'I owned the project end to end as its sole product owner, designer and developer: from stakeholder interviews and requirements through design, development, rollout and ongoing maintenance. Design, development and testing ran together rather than one after the other, with the frontend and backend built in parallel, so each prototype was tested against what was technically possible and each technical constraint shaped the next design. After rollout, the tool continued to be maintained and improved.',
        // a one-line diagram: every stage under one person, with design, development and testing drawn as a cycle
        flow: {
          owner: 'One person throughout: product owner · designer · developer',
          steps: [
            'Interviews & requirements',
            { loop: ['Design', 'Development', 'Testing'] },
            'Rollout',
            { name: 'Maintenance & improvement', ongoing: true },
          ],
        },
      },
      {
        heading: 'Product',
        text: 'A two-sided product concept that uses AI to create short, plain-language digital companions for scientific posters. Researchers generate and review the companion before a conference, while attendees access it through a QR code to quickly understand the research and decide whether to engage more deeply.',
      },
      {
        heading: 'Intervention',
        text: [
          'I explored a digital companion that sits alongside the existing poster rather than changing the poster itself.',
          'Researchers submit existing research content and review an AI-generated companion before publishing it. Attendees scan a QR code on the poster to access a mobile experience containing a plain-language summary, key findings, defined terms, figures and links to the underlying research.',
          'The product was designed around a key constraint: **the author experience needed to be low-effort enough to encourage adoption, while the attendee experience needed to provide enough value to justify the additional interaction.**',
        ],
        // shown in the popup as a looping scene of the companion being opened from the poster
        companion: {
          verdict: ['Now I get it.', 'This is relevant to me.'],
          caption: 'One scan and a short plain-language companion sits alongside the poster: a summary, key findings, defined terms, a figure and a link to the research.',
          note: 'This is a simulation of the interaction at a high level, not the tool itself. The content is shown as placeholders.',
        },
      },
      {
        heading: 'What it revealed',
        text: [
          'The core product challenge was not simply how to summarize scientific research with AI. It was how to design a communication layer that works across **two different contexts of use**.',
          'For researchers, the value depends on minimizing preparation effort and maintaining control over how their work is represented. For attendees, the value depends on reducing the effort required to understand enough of the research to decide whether to engage further.',
          'This shifted the design focus from **“How can AI summarize a poster?”** to **“What information does each side need and how should the system connect them?”**',
        ],
      },
      { group: 'Requirement Gathering' },
      {
        stages: [
          {
            title: 'Defining the solution',
            text: 'Before committing to a digital format, I explored three ways a companion artifact could fit into the existing poster experience:',
            table: [
              { label: 'Take-home plain-language handout', value: 'A printed summary of the poster that attendees could take with them.' },
              { label: 'Laminated viewing aid', value: 'A reusable card placed beside the poster containing key terminology and guidance.' },
              { label: 'AI-generated digital artifact', value: 'A poster-specific companion accessed through a QR code.' },
            ],
            after: [
              'The digital artifact was selected because it could remain connected to the original research, extend beyond the physical session and scale without printing or physical management.',
              'The tradeoff was presenter effort. This became an explicit product constraint: **setup should take less than five minutes and require no technical or design expertise.**',
            ],
          },
        ],
      },
      { group: 'Design / Development' },
      {
        stages: [
          {
            title: 'Design Question',
            question: 'How might we create a low-effort way for researchers to communicate their work beyond the poster, while giving attendees a faster way to understand and navigate research?',
          },
          {
            title: 'Design goals',
            table: [
              {
                label: 'For researchers',
                items: [
                  'Minimize preparation effort',
                  'Preserve control over the generated content',
                  'Extend communication beyond repeated explanations during the session',
                ],
              },
              {
                label: 'For attendees',
                items: [
                  'Access information within seconds',
                  'Establish an entry point into unfamiliar research',
                  'Quickly assess whether a poster is relevant',
                  'Revisit the research after the session',
                ],
              },
              {
                label: 'For the product',
                items: [
                  'Preserve the depth and structure of the original research',
                  'Add a layer of accessibility without replacing the poster',
                  'Make the experience scalable without requiring design expertise',
                ],
              },
            ],
          },
          {
            title: 'Two-sided product flow',
            table: [
              { label: 'Author', value: 'Research content → Submit → AI structures content → Review → Publish → QR code added to poster' },
              { label: 'Attendee', value: 'Spot poster → Scan QR code → Read summary → Explore terms / figures → Assess relevance → Engage or revisit' },
            ],
          },
          {
            title: 'Author interface',
            text: [
              'A lightweight web experience for pre-conference setup.',
              'Researchers provide their existing research content, including the title, abstract, methods and key findings. AI structures this information into the companion, which the researcher can review and adjust before publishing.',
            ],
          },
          {
            title: 'Attendee artifact',
            text: ['A mobile-first experience accessed directly from the poster.', 'The artifact presents:'],
            bullets: [
              'Plain-language summary',
              'Key findings',
              'Inline terminology definitions',
              'Supporting figures',
              'Link to the full research',
            ],
            after: 'The interaction was intentionally linear, allowing attendees to move through the core story without navigating a complex interface.',
          },
          {
            title: 'Prototype',
            text: [
              'I prototyped the author interface, attendee artifact and AI summarization workflow in React to explore whether the proposed experience could work as a connected product rather than as an isolated AI feature.',
              'The prototype focused on testing the **interaction model and product concept**, rather than treating the AI output as a validated measure of comprehension.',
            ],
          },
          {
            title: 'Design decisions',
            table: [
              { label: 'Zero-friction entry', value: 'QR code → content in seconds, without an app download.' },
              { label: 'Scientific rigor + plain language', value: 'Simplify the entry point without removing the underlying research.' },
              { label: 'Structured storytelling', value: 'Organize information around the way an attendee might progressively understand unfamiliar research.' },
              { label: 'Progressive detail', value: 'Keep the initial experience concise while allowing deeper exploration of terms and figures.' },
              { label: 'Human review', value: 'Keep the researcher in control of the AI-generated representation of their work.' },
            ],
          },
        ],
      },
      { group: 'Rollout' },
      {
        heading: 'Result',
        text: [
          '**Working prototype · Untested concept**',
          'The prototype demonstrates a two-sided product model connecting researcher input, AI-generated content and attendee access through a QR-linked mobile experience.',
          'No formal user testing has been conducted yet. The most important assumptions to validate are whether the companion actually improves **comprehension speed**, whether it helps attendees make better decisions about which research to engage with and whether the author setup is sufficiently low-effort to encourage adoption.',
          'The next step would be testing both sides of the product with researchers and conference attendees to determine whether the proposed communication layer solves a meaningful problem or simply adds another layer to the poster experience.',
        ],
      },
    ],
  },
  // Work outside software. `socials` lists the ids (from `socials` above) where each one lives.
  // TODO: the titles are placeholders. Replace them with the podcast's and the art account's names.
  {
    id: 'podcast',
    principles: ['access'], // the design principles it shows best, tagged on its Projects card
    ownership: 'co-owned', // shown on its Projects card: owned | contributed | co-owned
    comingSoon: true, // listed, greyed out and not yet openable
    short: 'Podcast', // its name on the card's image placeholder
    place: 'Independent',
    year: '2026',
    status: 'soon',
    theme: 'understanding',
    kind: 'Hobby',
    title: 'Podcast',
    // the line under its title on the Projects card
    angle: { focus: 'Technology can change what’s possible, but how we design it shapes what’s possible for people.' },
    tagline: 'Combining practices from psychology, public health and biotech',
    skills: ['Podcast production', 'Product management'],
    details: [
      {
        heading: 'About',
        text: 'Conversations on how we can combine practices from psychology, public health and biotech to make communication more accessible in our fields.',
      },
      { heading: 'Where to listen', socials: ['spotify'] },
    ],
  },
  {
    id: 'art',
    place: 'Independent',
    hidden: true, // off for now
    year: '2026',
    theme: 'understanding',
    kind: 'Hobby',
    title: 'Animated Biology Illustrations',
    tagline: 'Animations illustrating biological concepts',
    skills: ['Storytelling', 'Procreate', 'Procreate Dreams', 'Social media'],
    details: [
      { heading: 'About', text: 'Animations illustrating biological concepts.' },
      {
        heading: 'Challenge',
        text: [
          'Biology is usually explained in its own vocabulary. An explanation can be entirely accurate and still leave a general audience unable to picture what is actually happening.',
          'These animations swap the vocabulary for something familiar: gene editing as a pencil erasing part of a gene, or PCR as a copy machine.',
        ],
        // shown in the popup as a looping scene of a concept being explained to a general audience
        jargon: {
          pages: [
            {
              title: 'CRISPR-Cas9',
              terms: ['RNA-guided endonuclease', 'protospacer adjacent motif', 'double-strand break', 'non-homologous end joining'],
              question: 'But what does it actually do?',
            },
            {
              title: 'Polymerase chain reaction',
              terms: ['thermostable polymerase', 'denaturation', 'primer annealing', 'exponential amplification'],
              question: 'Can someone just show me?',
            },
          ],
          caption: 'Accurate and impossible to picture: for a general audience, the terms pile up faster than the idea comes through.',
        },
      },
      {
        heading: 'Intervention',
        text: 'Each animation takes one concept and replaces its vocabulary with a single familiar picture.',
        // the files live in src/media
        videos: [
          { file: 'CRISPR.mp4', title: 'CRISPR', text: 'Gene editing as a pencil erasing part of a gene.' },
          { file: 'PCR.mp4', title: 'PCR', text: 'Copying DNA as a copy machine.' },
          { file: 'IsItThere.mp4', title: 'Is it there?' },
        ],
      },
      { heading: 'Where to see it', socials: ['tiktok'] },
    ],
  },
  {
    id: 'academy-volunteer',
    principles: ['mental-models'], // the design principles it shows best, tagged on its Projects card
    ownership: 'contributed', // shown on its Projects card: owned | contributed
    coverDemo: 'files', // plays this case study's challenge animation (`files`) on its Projects card
    short: 'User flow design', // its name on the Projects cards
    place: 'California Academy of Sciences',
    year: '2026',
    status: 'testing',
    theme: 'navigation',
    kind: 'Volunteer',
    title: 'Connecting Records to Real Tasks',
    subtitle: 'Designing flows around how people think for natural history collections', // under the title, on its card and in its case study
    tagline: 'California Academy of Sciences · Scientific Computing Department',
    // what sets this case study apart, shown in its header: the angle and what it shows
    angle: { focus: 'Designing user flows for data already in a system', shows: 'User flow design, interaction testing and UX critique' },
    skills: ['UX critique', 'User flow design', 'Flow diagram', 'Interaction testing', 'Bug reporting'],
    details: [
      {
        heading: 'Role',
        text: 'Volunteer UX critic and interface designer with the Scientific Computing Department at the California Academy of Sciences, reviewing an existing interface and designing how people move through it.',
      },
      {
        heading: 'Challenge',
        text: [
          'I joined a project where the data had already been integrated into the system. What had not been worked out was how people would move through it: the user flows still needed defining and designing.',
          'So the work runs from the data outward. Starting from what is already stored, I work out how each piece should map to a step a user takes and design the flow around that.',
        ],
        // shown in the popup as a looping scene; the windows are left untitled (the names only tell them apart here)
        files: {
          showNames: false,
          files: [
            { name: 'specimens', jargon: 'maps to?' },
            { name: 'taxa', jargon: 'links to?' },
            { name: 'localities' },
            { name: 'collectors', jargon: 'shown where?' },
            { name: 'images' },
            { name: 'collecting_events', jargon: 'which step?' },
            { name: 'collections', jargon: 'starts here?' },
            { name: 'references' },
            { name: 'determinations', jargon: 'who needs it?' },
            { name: 'media' },
          ],
          question: [
            'How do we map this to that?',
            'Which record leads to which screen?',
            'Where does a user start?',
            'What should they be able to do next?',
          ],
          caption: 'The data was already in the system. What was missing was the path a user takes through it.',
        },
      },
      {
        heading: 'What I do',
        bullets: [
          'Critiquing the interface: evaluating it through interaction testing and reporting the bugs and usability problems found',
          'Designing the user flows: defining how the data already in the system maps to the steps a user takes',
        ],
      },
    ],
  },
];

export const projects = allProjects.filter((p) => !p.hidden);

export const skillById = Object.fromEntries(skills.map((s) => [s.id, s]));
export const themeById = Object.fromEntries(themes.map((t) => [t.id, t]));
export const statusById = Object.fromEntries(statuses.map((st) => [st.id, st]));

// A project's themes as a list and how to label them in one line.
export const themesOf = (project) => [].concat(project.theme);
export const themeTag = (project) => {
  const own = themesOf(project).map((id) => themeById[id]);
  if (own.length === themes.length) return { label: 'All themes', color: 'var(--navy)' };
  return { label: own.map((t) => t.label).join(' · '), color: own[0].color };
};
