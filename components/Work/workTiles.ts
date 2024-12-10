export type WorkTile = {
  title: string;
  description: string;
  image: {
    src: string;
    width: number;
    height: number;
  };
};

export const workTiles: WorkTile[] = [
  {
    description: `Here are things`,
    title: `I've worked on`,
    image: {
      src: '/static/images/file.png',
      width: 600,
      height: 770,
    },
  },
  {
    description: 'I built',
    title: 'SmartWardrobe',
    image: {
      src: '/static/images/smart-wardrobe.png',
      width: 600,
      height: 554,
    },
  },
  {
    description: `I built`,
    title: 'PriceWise',
    image: {
      src: '/static/images/price-wise.png',
      width: 600,
      height: 717,
    },
  },
  {
    description: `I built`,
    title: 'Supa Smoothies',
    image: {
      src: '/static/images/supa-smoothies.png',
      width: 600,
      height: 717,
    },
  },
];
