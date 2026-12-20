
export const cafeArtwork = '/assets/5852afebc2b1f1bb.png'

export const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Drinks', path: '/drinks' },
  { label: 'Small Hunger', path: '/small-hunger' },
  { label: 'Suggestions', path: '/suggestions' },
  { label: 'Photos', path: '/photos' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Contact Us', path: '/contact-us' },
] as const


export const drinkMenu = [
  {
    name: 'Beers Bottle',
    description: 'Discover a selection of bottled beers, from Belgian classics to fruity favourites.',
    items: [
      {
        name: 'Belgian blond',
        description: 'A golden Belgian-style beer with a balanced character and a pleasant, refreshing finish.',
        image: '/assets/drinks/belgian-blond.jpg',
      },
      {
        name: 'Trappist dubbel',
        description: 'A rich, darker beer style known for its malty character and deep flavour.',
        image: '/assets/drinks/trappist-dubbel.jpg',
      },
      {
        name: 'Fruit beer',
        description: 'A colourful and fruity beer choice with a refreshing character.',
        image: '/assets/drinks/fruit-beer.jpg',
      },
    ],
  },
  {
    name: 'Aperitifs / Digestives',
    description: 'A selection of drinks to enjoy before or after a meal.',
    items: [
      {
        name: 'Aperitif spritz',
        description: 'A vibrant aperitif served with ice, offering a refreshing and lively taste.',
        image: '/assets/drinks/aperitif-spritz.jpg',
      },
      {
        name: 'Port',
        description: 'A rich, fortified wine traditionally enjoyed slowly as an aperitif or after dinner.',
        image: '/assets/drinks/port.jpg',
      },
      {
        name: 'Whisky',
        description: 'A classic spirit with a distinctive character, made for sipping and savouring.',
        image: '/assets/drinks/whisky.jpg',
      },
    ],
  },
  {
    name: 'Draft Beers',
    description: 'Enjoy a freshly poured beer from the tap.',
    items: [
      {
        name: 'House pilsner',
        description: 'A classic pilsner-style beer with a crisp, refreshing character.',
        image: '/assets/drinks/house-pilsner.jpg',
      },
      {
        name: 'Belgian wheat beer',
        description: 'A refreshing Belgian-style wheat beer with a light and smooth character.',
        image: '/assets/drinks/belgian-wheat-beer.jpg',
      },
      {
        name: 'Seasonal draft',
        description: 'A rotating draft selection. Ask at the café to discover what is currently available.',
        image: '/assets/drinks/seasonal-draft.jpg',
      },
    ],
  },
  {
    name: 'Soft Drinks',
    description: 'Refreshing non-alcoholic choices for every occasion.',
    items: [
      {
        name: 'Sparkling water',
        description: 'Refreshing water with bubbles, served chilled.',
        image: '/assets/drinks/sparkling-water.jpg',
      },
      {
        name: 'Cola',
        description: 'A familiar, refreshing soft drink, best enjoyed cold.',
        image: '/assets/drinks/cola.jpg',
      },
      {
        name: 'Tonic',
        description: 'A crisp, sparkling drink with a distinctive bittersweet taste.',
        image: '/assets/drinks/tonic.jpg',
      },
    ],
  },
]


// Small Hunger images: /assets/SmallHunger/1.jpg - 23.jpg
const smallHungerImages = import.meta.glob(
  '../../assets/SmallHunger/*.jpg',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
) as Record<string, string>

const smallHungerImageByNumber: Record<number, string> =
  Object.fromEntries(
    Object.entries(smallHungerImages).map(([path, image]) => {
      const filename = path.split('/').pop() ?? ''
      const number = Number(filename.replace('.jpg', ''))

      return [number, image]
    }),
  )


export const smallHungerMenu = [
  {
    id: 'small-hunger-01',
    title: 'Creamy plated speciality',
    description: 'A carefully presented dish served with a creamy accompaniment and seasoning.',
    category: 'Specialities',
    image: smallHungerImageByNumber[1],
  },
  {
    id: 'small-hunger-02',
    title: 'Fresh mixed bowl',
    description: 'A colourful bowl with fresh vegetables and a selection of golden, roasted pieces.',
    category: 'Salads',
    image: smallHungerImageByNumber[2],
  },
  {
    id: 'small-hunger-03',
    title: 'Golden dish with herb sauce',
    description: 'A golden main dish served in a creamy sauce with fresh herbs.',
    category: 'Specialities',
    image: smallHungerImageByNumber[3],
  },
  {
    id: 'small-hunger-04',
    title: 'Glazed bites',
    description: 'A richly coloured selection of glazed bites, finished with fresh garnish.',
    category: 'Starters',
    image: smallHungerImageByNumber[4],
  },
  {
    id: 'small-hunger-05',
    title: 'Toasted sandwich',
    description: 'A toasted sandwich with a generous filling, served in golden triangular slices.',
    category: 'Sandwiches',
    image: smallHungerImageByNumber[5],
  },
  {
    id: 'small-hunger-06',
    title: 'Chocolate dessert',
    description: 'A rich chocolate dessert presented in a glass with a crunchy topping.',
    category: 'Desserts',
    image: smallHungerImageByNumber[6],
  },
  {
    id: 'small-hunger-07',
    title: 'Roasted chicken plate',
    description: 'Roasted chicken served with colourful vegetables.',
    category: 'Specialities',
    image: smallHungerImageByNumber[7],
  },
  {
    id: 'small-hunger-08',
    title: 'Creamy purée with braised topping',
    description: 'A creamy base topped with a slow-cooked-looking savoury preparation.',
    category: 'Specialities',
    image: smallHungerImageByNumber[8],
  },
  {
    id: 'small-hunger-09',
    title: 'Pasta with savoury topping',
    description: 'A generous pasta dish finished with a savoury topping and herbs.',
    category: 'Pasta',
    image: smallHungerImageByNumber[9],
  },
  {
    id: 'small-hunger-10',
    title: 'Creamy pasta',
    description: 'Pasta served in a smooth, creamy-looking sauce.',
    category: 'Pasta',
    image: smallHungerImageByNumber[10],
  },
  {
    id: 'small-hunger-11',
    title: 'Crispy bites with dip',
    description: 'Golden crispy bites served with a dark dipping sauce.',
    category: 'Starters',
    image: smallHungerImageByNumber[11],
  },
  {
    id: 'small-hunger-12',
    title: 'Crispy seafood bites',
    description: 'Golden seafood-style bites accompanied by a dipping sauce.',
    category: 'Seafood',
    image: smallHungerImageByNumber[12],
  },
  {
    id: 'small-hunger-13',
    title: 'Seafood bowl',
    description: 'A colourful bowl combining seafood, fresh vegetables and garnish.',
    category: 'Seafood',
    image: smallHungerImageByNumber[13],
  },
  {
    id: 'small-hunger-14',
    title: 'Sliced meat speciality',
    description: 'Thinly sliced meat served with a creamy-looking dressing and garnish.',
    category: 'Specialities',
    image: smallHungerImageByNumber[14],
  },
  {
    id: 'small-hunger-15',
    title: 'Freshly dressed salad',
    description: 'A generously served salad with fresh greens and a savoury topping.',
    category: 'Salads',
    image: smallHungerImageByNumber[15],
  },
  {
    id: 'small-hunger-16',
    title: 'Mediterranean-style salad',
    description: 'A fresh salad with colourful vegetables and a selection of toppings.',
    category: 'Salads',
    image: smallHungerImageByNumber[16],
  },
  {
    id: 'small-hunger-17',
    title: 'White cheese pizza',
    description: 'A golden pizza with a generous light-coloured topping.',
    category: 'Pizza',
    image: smallHungerImageByNumber[17],
  },
  {
    id: 'small-hunger-18',
    title: 'Mediterranean pizza',
    description: 'A pizza topped with colourful vegetables and olives.',
    category: 'Pizza',
    image: smallHungerImageByNumber[18],
  },
  {
    id: 'small-hunger-19',
    title: 'Classic tomato pizza',
    description: 'A traditional-looking pizza with tomato sauce and a generous topping.',
    category: 'Pizza',
    image: smallHungerImageByNumber[19],
  },
  {
    id: 'small-hunger-20',
    title: 'Savoury plate with purée',
    description: 'A savoury grilled-looking main served over a smooth purée.',
    category: 'Specialities',
    image: smallHungerImageByNumber[20],
  },
  {
    id: 'small-hunger-21',
    title: 'Sweet plated dessert',
    description: 'A delicate dessert served with a smooth sauce and sweet garnish.',
    category: 'Desserts',
    image: smallHungerImageByNumber[21],
  },
  {
    id: 'small-hunger-22',
    title: 'Baked speciality',
    description: 'A golden baked dish served in an individual oven-to-table dish.',
    category: 'Specialities',
    image: smallHungerImageByNumber[22],
  },
  {
    id: 'small-hunger-23',
    title: 'Creamy bowl',
    description: 'A warm-looking creamy dish finished with a crunchy topping.',
    category: 'Specialities',
    image: smallHungerImageByNumber[23],
  },
] as const


export const photos = [
  { name: 'At the bar', crop: [315, 448, 197, 68] },
  { name: 'A drink with lime', crop: [78, 353, 114, 148] },
  { name: 'An aperitif being poured', crop: [544, 111, 124, 171] },
  { name: 'A berry cocktail', crop: [870, 422, 85, 135] },
  { name: 'A purple cocktail', crop: [870, 568, 85, 135] },
] as const

export const prose = 'text-sm leading-relaxed text-[#ddd2c5]'

export const control =
  'min-h-11 rounded-sm border border-[#6c5c4d] px-3 py-2 text-sm text-[#f6e9d6] transition hover:border-[#ebca8d] hover:bg-[#3c2d23] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ebca8d]'
