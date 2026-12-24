// NYC landmarks placed at each turn ("stop") of the desire path, top to bottom.
// Original line drawings in the site's palette. viewBox 0 0 120 160, ground line at y=156.
const INK = "#16161A", OR = "#E8582C", CREAM = "#FBF8F2", STONE = "#E2DACB", GREEN = "#8DBFAE", GOLD = "#E0A800";
const s = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;

export const LANDMARKS = [
  {
    name: "Washington Square Arch",
    svg: `<path d="M24 156V58h72v98H72v-42a12 12 0 0 0-24 0v42z" fill="${CREAM}" ${s}/>
      <path d="M20 58h80v-12H20zM28 46h64v-8H28z" fill="${STONE}" ${s}/>
      <path d="M30 70h60M30 82h10M80 82h10" ${s}/>
      <path d="M60 38V22" ${s}/><path d="M60 22h14l-4 5 4 5H60" fill="${OR}" ${s}/>`,
  },
  {
    name: "Empire State Building",
    svg: `<path d="M28 156v-46h8v-30h8V54h8V40h16v14h8v26h8v30h8v46z" fill="${CREAM}" ${s}/>
      <path d="M57 40V24h6v16M60 24V4" ${s}/><circle cx="60" cy="4" r="2" fill="${OR}"/>
      <path d="M48 62v84M56 62v84M64 62v84M72 62v84M40 116v30M80 116v30" stroke="${INK}" stroke-width="1.2" opacity=".55"/>`,
  },
  {
    name: "Chrysler Building",
    svg: `<path d="M34 156V98h10V64h32v34h10v58z" fill="${CREAM}" ${s}/>
      <path d="M44 64a16 16 0 0 1 32 0M47 56a13 13 0 0 1 26 0M50 48a10 10 0 0 1 20 0M53 41a7 7 0 0 1 14 0" fill="${STONE}" ${s}/>
      <path d="M57 36L60 4l3 32" fill="${CREAM}" ${s}/>
      <path d="M50 60l3-4 3 4M57 52l3-4 3 4M64 60l3-4 3 4" stroke="${OR}" stroke-width="1.6" fill="none"/>
      <path d="M52 72v76M60 72v76M68 72v76" stroke="${INK}" stroke-width="1.2" opacity=".55"/>`,
  },
  {
    name: "Statue of Liberty",
    svg: `<path d="M38 156l6-30h32l6 30z" fill="${STONE}" ${s}/>
      <path d="M48 126l3-50c2-10 16-10 18 0l3 50z" fill="${GREEN}" ${s}/>
      <circle cx="60" cy="58" r="7" fill="${GREEN}" ${s}/>
      <path d="M53 52l-5-5M57 50l-2-7M63 50l2-7M67 52l5-5" ${s}/>
      <path d="M67 74l10-40" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M67 74l10-40" stroke="${GREEN}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M77 32c-5-4-2-10 1-14 1 5 6 7 2 14z" fill="${OR}" ${s}/>
      <rect x="44" y="84" width="8" height="12" rx="1" fill="${GREEN}" ${s}/>`,
  },
  {
    name: "Flatiron Building",
    svg: `<path d="M40 156V44l20-6 20 6v112z" fill="${CREAM}" ${s}/>
      <path d="M60 38v118" ${s}/><path d="M38 44h44v-6l-22-6-22 6z" fill="${STONE}" ${s}/>
      <path d="M44 58h12M64 58h12M44 72h12M64 72h12M44 86h12M64 86h12M44 100h12M64 100h12M44 114h12M64 114h12M44 128h12M64 128h12" stroke="${INK}" stroke-width="1.4" opacity=".6"/>
      <path d="M40 142h40" stroke="${OR}" stroke-width="2"/>`,
  },
  {
    name: "Brooklyn Bridge",
    svg: `<path d="M4 120h112" ${s}/><path d="M4 128c8-4 14 4 22 0s14 4 22 0 14 4 22 0 14 4 22 0 14 4 22 0" stroke="${OR}" stroke-width="1.6" fill="none" opacity=".8"/>
      <path d="M42 156V46h36v110z" fill="${STONE}" ${s}/>
      <path d="M48 120V70a6 6 0 0 1 12 0v50M60 120V70a6 6 0 0 1 12 0v50" fill="${CREAM}" ${s}/>
      <path d="M42 52L4 112M78 52l38 60M42 60L14 116M78 60l28 56" stroke="${INK}" stroke-width="1.4"/>
      <path d="M40 46h40" ${s}/>`,
  },
  {
    name: "One World Trade Center",
    svg: `<path d="M40 156l8-118h24l8 118z" fill="${CREAM}" ${s}/>
      <path d="M48 38l12 118M72 38L60 156" stroke="${INK}" stroke-width="1.4" opacity=".6"/>
      <path d="M50 38h20v-6H50z" fill="${STONE}" ${s}/><path d="M60 32V4" ${s}/><circle cx="60" cy="4" r="2" fill="${OR}"/>`,
  },
  {
    name: "Grand Central Terminal",
    svg: `<path d="M8 156V86h104v70z" fill="${CREAM}" ${s}/>
      <path d="M4 86h112l-6-10H10z" fill="${STONE}" ${s}/>
      <path d="M22 146v-36a8 8 0 0 1 16 0v36M52 146v-36a8 8 0 0 1 16 0v36M82 146v-36a8 8 0 0 1 16 0v36" fill="${STONE}" ${s}/>
      <circle cx="60" cy="62" r="12" fill="${CREAM}" ${s}/><path d="M60 62v-7M60 62l5 3" stroke="${OR}" stroke-width="2" stroke-linecap="round"/>
      <path d="M42 76c4-10 10-14 18-14s14 4 18 14" ${s} fill="none"/>`,
  },
  {
    name: "Unisphere",
    svg: `<path d="M60 112l-14 44M60 112l14 44M60 112v44" ${s}/><path d="M36 156h48" ${s}/>
      <circle cx="60" cy="74" r="36" fill="${CREAM}" ${s}/>
      <ellipse cx="60" cy="74" rx="16" ry="36" fill="none" ${s}/><path d="M24 74h72M28 56h64M28 92h64" stroke="${INK}" stroke-width="1.4"/>
      <path d="M44 60c6-4 10 2 14 0s4 8 10 6M50 84c4 2 8-2 12 2" stroke="${OR}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M14 66c10-30 82-30 92 0" stroke="${INK}" stroke-width="1.4" fill="none"/>`,
  },
  {
    name: "Coney Island Wonder Wheel",
    svg: `<path d="M60 70L34 156M60 70l26 86" ${s}/><path d="M28 156h64" ${s}/>
      <circle cx="60" cy="70" r="46" fill="none" ${s}/><circle cx="60" cy="70" r="30" fill="none" stroke="${INK}" stroke-width="1.4"/>
      <path d="M60 24v92M14 70h92M27 37l66 66M93 37l-66 66" stroke="${INK}" stroke-width="1.2" opacity=".7"/>
      <g fill="${OR}" stroke="${INK}" stroke-width="1.6"><rect x="55" y="18" width="10" height="9" rx="2"/><rect x="101" y="65" width="10" height="9" rx="2"/><rect x="55" y="112" width="10" height="9" rx="2"/><rect x="9" y="65" width="10" height="9" rx="2"/><rect x="88" y="31" width="10" height="9" rx="2"/><rect x="22" y="99" width="10" height="9" rx="2"/></g>
      <circle cx="60" cy="70" r="5" fill="${GOLD}" ${s}/>`,
  },
];
