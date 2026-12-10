// Cards on the home page. layout: 'portrait' | 'landscape' | 'auto' (auto keeps each image's own shape).
export const homeSections = [
  {
    title: 'APC Friends', text: 'My life as a BSIT student at Asia Pacific College.', layout: 'portrait',
    images: [
      { src: './img/apc-friends-1.jpg', alt: 'Photo with my APC friends' },
      { src: './img/apc-friends-2.jpg', alt: 'Another photo with my APC friends' },
    ],
  },
  {
    title: 'APC Strings', text: 'My journey as a member of the APC Strings.', layout: 'landscape',
    images: [
      { src: './img/apc-strings-1.jpg', alt: 'APC Strings guitar photo' },
      { src: './img/apc-strings-2.jpg', alt: 'Another APC Strings guitar photo' },
    ],
  },
  {
    title: 'Family', text: 'Time spent with the people who support me.', layout: 'auto',
    images: [
      { src: './img/family-1.jpg', alt: 'Photo with my family' },
      { src: './img/family-2.jpg', alt: 'Another photo with my family' },
      { src: './img/My-Partner.jpg', alt: 'Photo with my partner' },
    ],
  },
];
