/**
 * Central media manifest for [RESTAURANT NAME].
 * Uses BASE_URL so assets work on both root domains and subpath hosts like GitHub Pages.
 */
const BASE = import.meta.env.BASE_URL || './';
const mediaUrl = (path) => `${BASE}${path.replace(/^\/+/, '')}`;

export const MEDIA = {
  videos: {
    heroDesktop: {
      mp4: mediaUrl('media/videos/shot1_hero_desktop.mp4'),
      webm: mediaUrl('media/videos/shot1_hero_desktop.webm'),
      poster: mediaUrl('media/videos/shot1_hero_desktop_poster.webp'),
    },
    heroMobile: {
      mp4: mediaUrl('media/videos/shot1_hero_mobile.mp4'),
      webm: mediaUrl('media/videos/shot1_hero_mobile.webm'),
      poster: mediaUrl('media/videos/shot1_hero_mobile_poster.webp'),
    },
    kitchen: {
      mp4: mediaUrl('media/videos/shot2_kitchen.mp4'),
      webm: mediaUrl('media/videos/shot2_kitchen.webm'),
      poster: mediaUrl('media/videos/shot2_kitchen_poster.webp'),
    },
    ambience: {
      mp4: mediaUrl('media/videos/shot3_ambience.mp4'),
      webm: mediaUrl('media/videos/shot3_ambience.webm'),
      poster: mediaUrl('media/videos/shot3_ambience_poster.webp'),
    },
  },
  dishes: {
    saffron: mediaUrl('media/dishes/saffron.webp'),
    tandoor: mediaUrl('media/dishes/tandoor.webp'),
    herb: mediaUrl('media/dishes/herb.webp'),
    chili: mediaUrl('media/dishes/chili.webp'),
    truffle: mediaUrl('media/dishes/truffle.webp'),
    rose: mediaUrl('media/dishes/rose.webp'),
  },
  ingredients: {
    mint: mediaUrl('media/ingredients/mint.webp'),
    chili: mediaUrl('media/ingredients/chili.webp'),
    lime: mediaUrl('media/ingredients/lime.webp'),
    saffron: mediaUrl('media/ingredients/saffron.webp'),
    cardamom: mediaUrl('media/ingredients/cardamom.webp'),
    tomato: mediaUrl('media/ingredients/tomato.webp'),
    pistachio: mediaUrl('media/ingredients/pistachio.webp'),
    rose: mediaUrl('media/ingredients/rose.webp'),
    cinnamon: mediaUrl('media/ingredients/cinnamon.webp'),
  },
  gallery: [
    {
      id: 'hearth',
      src: mediaUrl('media/gallery/hearth.webp'),
      title: 'The Live Hearth',
      caption: 'Hand-hammered copper tandoor & open ember grill.',
    },
    {
      id: 'dining',
      src: mediaUrl('media/gallery/dining.webp'),
      title: 'The Dining Room',
      caption: 'Terracotta plaster, walnut tables, warm brass lanterns.',
    },
    {
      id: 'cocktail',
      src: mediaUrl('media/gallery/cocktail.webp'),
      title: 'Spice Apothecary Bar',
      caption: 'Saffron-infused elixirs and smoked cardamom spirits.',
    },
    {
      id: 'feast',
      src: mediaUrl('media/gallery/feast.webp'),
      title: 'Evening Tasting Spread',
      caption: 'Wood-fired sharing plates served by candlelight.',
    },
  ],
};
