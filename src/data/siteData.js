/**
 * ============================================================================
 *  siteData.js — the only file you need to edit to personalise this website.
 * ============================================================================
 *
 *  Change the names, date, photos, letters, memories and wishes below.
 *  Layout, colours, stickers and animation timings are fixed in the components,
 *  so you do not need to touch them unless you want to redesign something.
 *
 *  Quick checklist when reusing this for someone else:
 *   1. Update `person` and `sender`.
 *   2. Replace the photo in `src/assets/orihime.jpg` (or change `person.photo`).
 *   3. Rewrite `littleLetter`, `bigLetter` and `loveNotes`.
 *   4. Edit `memories`, `timeline`, `reasons` and `wishes`.
 *   5. Optionally change `scrapbook.title` and `scrapbook.intro`.
 *
 *  Sticker / paper artwork lives in `public/stickers/`. If you replace those
 *  files, keep the same filenames and nothing else needs to change.
 * ============================================================================
 */

import portrait from '../assets/kushi.jpg';
import stamp from '../assets/love.png';
import heartLetter from '../assets/heart_letter.png';
import mewmew from '../assets/mewmew.gif';

/* ---------------------------------------------------------------------------
 * 1. The people
 * ------------------------------------------------------------------------ */

export const person = {
  name: 'Kushi',
  shortName: 'Kushi',
  age: null,
  birthday: '23 December',
  photo: portrait,
  photoAlt: 'A portrait of Kushi',
};

export const sender = {
  name: 'Aapka Bhai',
  signature: 'Aapka Bhai, Teacher Kishan',
};

/* ---------------------------------------------------------------------------
 * 2. The little letter (the small animated envelope on the home page)
 * ------------------------------------------------------------------------ */

export const littleLetter = {
  from: 'Aapka Bhai, Teacher Kishan',
  date: '23 · 12 · 2026',
  greeting: `Pyaari ${person.name},`,
  paragraphs: [
    'Happy Birthday! Aaj ka din sirf aapke naam—khushi, hasi aur sabse khoobsurat surprises ke saath.',
    'Aap ek amazing sister hain: har pal ko special banati hain aur apni smile se ghar ko aur bhi bright kar deti hain.',
    'Naya saal aapke liye naye dreams, beautiful moments aur bahut saari achievements lekar aaye.',
  ],
  closing: 'Bahut saara pyaar,',
  signature: 'Aapka Bhai, Teacher Kishan',
  stamp,
};

/* ---------------------------------------------------------------------------
 * 3. The big fold-out letter (opened with “Click Here …”)
 * ------------------------------------------------------------------------ */

export const bigLetter = {
  coverTo: `Dear ${person.name}`,
  coverTitle: 'Happy Birthday!',
  coverSubtitle: 'A special message for my lovely sister...',
  heading: 'Pyaari Kushi!',
  paragraphs: [
    `Happy Birthday, ${person.name}!`,
    'Aap sirf meri pyaari sister hi nahi, balki meri favourite supporter aur har chhoti-badi baat ki teammate bhi hain.',
    'Aaj ke din main bas itna chahta/chahti hoon ki aapke chehre par permanent wali smile rahe aur life ke har step par aapko success mile.',
    'Thank you for being you. May your new chapter bring confidence, adventures, good people and endless reasons to celebrate.',
  ],
  signature: sender.signature,
};

/* ---------------------------------------------------------------------------
 * 4. The floating notes page
 * ------------------------------------------------------------------------ */

export const loveNotes = [
  'Kushi, wishing you the happiest birthday ever!',
  'Aapki smile sabse pehle “good day” wali feeling de deti hai.',
  'Chahe moments chhote hon ya bade, aapke saath har memory special ban jaati hai.',
  'Aapki strength aur kindness sach mein inspiring hain.',
  'Aaj aapke liye cake, laughter, gifts aur bahut saari blessings.',
  'May every dream you are quietly working toward come true.',
  'Sisters make ordinary days feel like adventures.',
  'Thank you for all the jokes, support and fun we share.',
];

/* ---------------------------------------------------------------------------
 * 5. Home page labels
 * ------------------------------------------------------------------------ */

export const home = {
  greeting: `Dear ${person.name}`,
  date: person.birthday,
  letterButton: `Birthday Letter ${person.name}`,
  notesButton: `Wishes from ${sender.name}`,
  scrapbookLabel: 'Kushi’s Scrapbook',
};

/* ---------------------------------------------------------------------------
 * 6. Scrapbook: memories
 * ------------------------------------------------------------------------ */

export const memories = [
  {
    title: 'The first hello',
    date: 'Where it all began',
    caption: 'A simple hello that quietly turned into the best part of my days.',
    image: person.photo,
    imageAlt: person.photoAlt,
    imageFit: 'cover',
  },
  {
    title: 'Late-night talks',
    date: '2 a.m. club',
    caption: 'Conversations that never felt long enough, even when the sun came up.',
    image: mewmew,
    imageAlt: 'A tiny cat holding a heart',
    imageFit: 'contain',
  },
  {
    title: 'Sister moments',
    date: 'Favourite memories',
    caption: 'The laughs, inside jokes and adventures that make sisterhood special.',
    image: person.photo,
    imageAlt: 'A favourite portrait',
    imageFit: 'contain',
  },
  {
    title: 'Flowers for you',
    date: 'Just because',
    caption: 'A tiny bouquet for the girl who makes absolutely everything bloom.',
    image: './stickers/sticker-3.webp',
    imageAlt: 'Pressed flower bouquet sticker',
    imageFit: 'contain',
  },
  {
    title: 'The little things',
    date: 'Kept on purpose',
    caption: 'Songs, screenshots, inside jokes, and moments I kept because they were ours.',
    image: heartLetter,
    imageAlt: 'A fabric heart with a stitched arrow',
    imageFit: 'cover',
  },
  {
    title: 'Your main-character era',
    date: 'A beautiful new chapter',
    caption: 'Glasses on, peace sign up, absolutely unstoppable. The world is yours.',
    image: './stickers/cat-glasses.webp',
    imageAlt: 'A cat wearing glasses and a bow',
    imageFit: 'contain',
  },
];

/* ---------------------------------------------------------------------------
 * 7. Scrapbook: timeline
 * ------------------------------------------------------------------------ */

export const timeline = [
  {
    date: 'Day one',
    title: 'The first hello',
    text: 'One message. No idea that it would become the start of something I would want to remember forever.',
  },
  {
    date: 'Soon after',
    title: 'The first real laugh',
    text: 'The kind of laugh that makes you forget what you were worried about. I knew I wanted more of that sound.',
  },
  {
    date: 'Somewhere in between',
    title: 'The late-night calls',
    text: 'Sleepy voices, silly stories, and promises to talk tomorrow. Somehow, midnight became my favourite time zone.',
  },
  {
    date: 'A favourite chapter',
    title: 'The loudest laugh',
    text: 'The silly joke that became an inside joke and somehow made every ordinary day better.',
  },
  {
    date: person.birthday,
    title: 'Today — Kushi’s birthday',
    text: 'And here we are: celebrating you and all the joy you bring to our lives.',
    highlight: true,
  },
];

/* ---------------------------------------------------------------------------
 * 8. Scrapbook: reasons + wish jar
 * ------------------------------------------------------------------------ */

export const reasons = [
  {
    front: 'Your smile',
    back: 'It arrives before you even say a word — and somehow fixes the whole day.',
  },
  {
    front: 'Your laugh',
    back: 'Loud, ridiculous, contagious. My favourite sound in any room.',
  },
  {
    front: 'Your kindness',
    back: 'You notice the little things people need before they even ask.',
  },
  {
    front: 'Your strength',
    back: 'You keep going, keep growing, keep becoming — and you make it look beautiful.',
  },
  {
    front: 'Your presence',
    back: 'Everything feels calmer, softer, and a little more like home when you are around.',
  },
  {
    front: 'Your dreams',
    back: 'The way you light up when you talk about them is proof that the future is lucky to have you.',
  },
];

export const wishes = [
  'A year full of soft mornings, good coffee, and zero skipped desserts.',
  'The courage to chase the things that make your eyes light up.',
  'People who love you loudly, exactly as you are.',
  'A hundred tiny moments that make you feel ridiculously lucky.',
  'Every door you knock on opening into something better than you imagined.',
  'A life that feels as beautiful as the way you make other people feel.',
  'More laughter than your ribs can handle, and someone always there to catch you.',
  'A front-row seat to every dream you have been quietly working toward.',
];

/* ---------------------------------------------------------------------------
 * 9. Scrapbook: page copy
 * ------------------------------------------------------------------------ */

export const scrapbook = {
  title: 'Kushi’s Scrapbook',
  intro:
    'A handful of favourite memories, tiny milestones, wishes and stickers for Kushi — our amazing sister.',
  footer: 'Made with lots of love, a little bit of code, and far too many stickers.',
};
