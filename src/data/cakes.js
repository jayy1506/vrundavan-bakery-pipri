export const CAKES = [
  {
    id: 'rasmalai',
    name: 'Rasmalai Cake',
    shortName: 'Rasmalai',
    defaultWeight: '500 g',
    visualSummary: 'Cream frosting, pistachio garnish and saffron',
    description:
      'A delightful fusion of classic Indian dessert flavours and celebration cake.',
    cardBg: 'bg-[#E9F0DF]',
    cardBorder: 'border-[#C5D3B0]',
    previewBg: 'from-[#F6F9F1] via-[#EDF3E4] to-[#E2ECD3]',
    accentText: 'text-forest',
    badgeBg: 'bg-forest/10 text-forest',
    plaqueBg: 'bg-[#FFFDF8] border-[#C9A66B] text-[#432B23]',
    buttonStyle: 'bg-forest text-ivory hover:bg-forest-soft',
  },
  {
    id: 'black-forest',
    name: 'Black Forest Cake',
    shortName: 'Black Forest',
    defaultWeight: '500 g',
    visualSummary: 'Chocolate shavings, cream layers and cherry decoration',
    description:
      'A timeless combination of chocolate, cream and cherry flavours.',
    cardBg: 'bg-[#FDF4EE]',
    cardBorder: 'border-[#E6C7C2]',
    previewBg: 'from-[#FFF9F5] via-[#FAEDE9] to-[#F3DFDA]',
    accentText: 'text-burgundy',
    badgeBg: 'bg-burgundy/10 text-burgundy',
    plaqueBg: 'bg-[#FFFDF8] border-[#6E2634]/40 text-[#432B23]',
    buttonStyle: 'bg-burgundy text-ivory hover:bg-[#5A1E2A]',
  },
  {
    id: 'chocolate-truffle',
    name: 'Chocolate Truffle Cake',
    shortName: 'Chocolate Truffle',
    defaultWeight: '500 g',
    visualSummary: 'Rich chocolate frosting and glossy chocolate decoration',
    description:
      'A rich chocolate experience for special celebrations.',
    cardBg: 'bg-[#F3E8DF]',
    cardBorder: 'border-[#D8BFA9]',
    previewBg: 'from-[#FAF4EE] via-[#F2E5D9] to-[#E8D5C4]',
    accentText: 'text-chocolate',
    badgeBg: 'bg-chocolate/10 text-chocolate',
    plaqueBg: 'bg-[#3B241C] border-[#C9A66B] text-[#FFF8ED]',
    buttonStyle: 'bg-chocolate text-ivory hover:bg-chocolate-rich',
  },
];

export const WEIGHT_OPTIONS = ['500 g', '1 kg', '2 kg', 'Custom weight'];

export const WEIGHT_SCALE_MAP = {
  '500 g': 0.94,
  '1 kg': 1.0,
  '2 kg': 1.08,
  'Custom weight': 1.03,
};
