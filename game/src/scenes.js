// Scene registry: name, painter, time limit and the seven differences.
// x/y/r are the click target of each difference in 640x480 scene space;
// the same target works on either panel.

import { paintHarbor, paintGarden } from './scenes-a.js';
import { paintBakery, paintFestival } from './scenes-b.js';
import { paintReef, paintSnowy } from './scenes-c.js';
import { paintMarket, paintRocket } from './scenes-d.js';

export const SCENE_W = 640;
export const SCENE_H = 480;

export const SCENES = [
  {
    id: 'harbor',
    name: 'Sunny Harbor',
    tagline: 'Boats, a lighthouse and one very smug sun',
    seconds: 180,
    paint: paintHarbor,
    diffs: [
      { id: 'sun', x: 556, y: 72, r: 54, label: 'The sun changed colour' },
      { id: 'cloud', x: 330, y: 48, r: 58, label: 'A cloud drifted away' },
      { id: 'gull', x: 428, y: 84, r: 36, label: 'One gull flew off' },
      { id: 'lighthouse', x: 96, y: 252, r: 64, label: 'The lighthouse was repainted' },
      { id: 'sail', x: 356, y: 318, r: 58, label: 'The big sail turned pink' },
      { id: 'flag', x: 532, y: 306, r: 42, label: 'The little flag is gone' },
      { id: 'buoy', x: 176, y: 416, r: 42, label: 'The buoy changed colour' },
    ],
  },
  {
    id: 'garden',
    name: 'Bloom Garden',
    tagline: 'Tulips, bees and a very busy watering can',
    seconds: 180,
    paint: paintGarden,
    diffs: [
      { id: 'picket', x: 425, y: 292, r: 50, label: 'A fence picket is missing' },
      { id: 'apples', x: 140, y: 262, r: 60, label: 'Two apples were picked' },
      { id: 'sunflower', x: 548, y: 312, r: 64, label: 'The sunflower blushed' },
      { id: 'tulip', x: 284, y: 400, r: 38, label: 'One tulip turned blue' },
      { id: 'can', x: 330, y: 354, r: 60, label: 'The watering can changed colour' },
      { id: 'butterfly', x: 430, y: 150, r: 42, label: 'A butterfly fluttered away' },
      { id: 'bee', x: 402, y: 262, r: 36, label: 'One bee went home' },
    ],
  },
  {
    id: 'bakery',
    name: 'The Little Bakery',
    tagline: 'Cherries, cupcakes and a cat on duty',
    seconds: 200,
    paint: paintBakery,
    diffs: [
      { id: 'awning', x: 320, y: 152, r: 62, label: 'The awning was repainted' },
      { id: 'sign', x: 320, y: 92, r: 66, label: 'The sign says something else' },
      { id: 'cherries', x: 166, y: 324, r: 44, label: 'Two cherries were eaten' },
      { id: 'cupcake', x: 262, y: 344, r: 46, label: 'The frosting changed flavour' },
      { id: 'croissant', x: 402, y: 360, r: 38, label: 'A croissant vanished' },
      { id: 'jar', x: 567, y: 350, r: 44, label: 'The candies changed colour' },
      { id: 'collar', x: 462, y: 442, r: 36, label: 'The cat got a new collar' },
    ],
  },
  {
    id: 'festival',
    name: 'Festival Night',
    tagline: 'A ferris wheel, bunting and popcorn',
    seconds: 200,
    paint: paintFestival,
    diffs: [
      { id: 'moon', x: 72, y: 66, r: 46, label: 'The moon filled in' },
      { id: 'cabin', x: 266, y: 330, r: 42, label: 'One cabin lost its colour' },
      { id: 'wheelstar', x: 196, y: 216, r: 38, label: 'The wheel star is gone' },
      { id: 'tent', x: 500, y: 320, r: 68, label: 'The tent was repainted' },
      { id: 'bunting', x: 296, y: 154, r: 42, label: 'One bunting flag faded' },
      { id: 'ballooncount', x: 112, y: 330, r: 44, label: 'A balloon floated away' },
      { id: 'popcorn', x: 586, y: 386, r: 54, label: 'The popcorn cart changed stripes' },
    ],
  },
  {
    id: 'reef',
    name: 'Coral Reef',
    tagline: 'A turtle, a treasure chest and bubbles',
    seconds: 220,
    paint: paintReef,
    diffs: [
      { id: 'seaweed', x: 80, y: 300, r: 54, label: 'The seaweed was trimmed' },
      { id: 'coral', x: 206, y: 420, r: 54, label: 'A coral branch is missing' },
      { id: 'turtle', x: 368, y: 204, r: 42, label: 'The turtle lost a spot' },
      { id: 'fish', x: 226, y: 82, r: 46, label: 'One fish changed colour' },
      { id: 'bubbles', x: 472, y: 84, r: 50, label: 'Two bubbles popped' },
      { id: 'chest', x: 320, y: 392, r: 64, label: 'The treasure chest opened' },
      { id: 'starfish', x: 452, y: 440, r: 42, label: 'The starfish turned blue' },
    ],
  },
  {
    id: 'snowy',
    name: 'Snowy Village',
    tagline: 'A cottage, a pine and a proud snowman',
    seconds: 220,
    paint: paintSnowy,
    diffs: [
      { id: 'moon', x: 566, y: 64, r: 46, label: 'The moon filled in' },
      { id: 'roof', x: 154, y: 232, r: 68, label: 'The roof was repainted' },
      { id: 'smoke', x: 238, y: 150, r: 54, label: 'The chimney smoke thinned' },
      { id: 'window', x: 211, y: 315, r: 42, label: 'One window went dark' },
      { id: 'treestar', x: 372, y: 196, r: 42, label: 'The tree star is gone' },
      { id: 'scarf', x: 562, y: 308, r: 50, label: 'The snowman swapped scarves' },
      { id: 'sled', x: 148, y: 444, r: 58, label: 'The sled changed colour' },
    ],
  },
  {
    id: 'market',
    name: 'Autumn Market',
    tagline: 'Apple crates, pumpkins and a market cat',
    seconds: 220,
    paint: paintMarket,
    diffs: [
      { id: 'sign', x: 160, y: 170, r: 52, label: 'The sign says something else' },
      { id: 'awning', x: 160, y: 216, r: 58, label: 'The awning was repainted' },
      { id: 'apples', x: 120, y: 278, r: 46, label: 'The apples turned golden' },
      { id: 'bunting', x: 320, y: 150, r: 42, label: 'One bunting flag faded' },
      { id: 'lamp', x: 320, y: 229, r: 40, label: 'The lamp went out' },
      { id: 'pumpkins', x: 528, y: 294, r: 44, label: 'A pumpkin was sold' },
      { id: 'balloon', x: 599, y: 172, r: 42, label: 'A balloon floated away' },
    ],
  },
  {
    id: 'rocket',
    name: 'Rocket Picnic',
    tagline: 'A birthday cake, an astronaut and one small alien',
    seconds: 240,
    paint: paintRocket,
    diffs: [
      { id: 'planet', x: 112, y: 104, r: 60, label: 'The planet changed colour' },
      { id: 'bigstar', x: 338, y: 58, r: 36, label: 'The big star winked out' },
      { id: 'comet', x: 540, y: 70, r: 52, label: 'The comet streaked away' },
      { id: 'rocket', x: 196, y: 300, r: 62, label: 'The rocket was repainted' },
      { id: 'flag', x: 488, y: 266, r: 44, label: 'The flag changed colour' },
      { id: 'cake', x: 542, y: 340, r: 48, label: 'A candle was blown out' },
      { id: 'crater', x: 556, y: 444, r: 48, label: 'A crater filled in' },
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);