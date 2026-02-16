
import { Product, Category } from './types';

export const products: Product[] = [
  {
    id: 1,
    name: "Ethiopia Yirgacheffe",
    price: 65,
    category: Category.CoffeeBeans,
    description: "O cafea vibrantă cu note florale de iasomie și bergamotă, corp mediu și aciditate fină.",
    origin: "Etiopia",
    intensity: 3,
    weight: "250g",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Colombia Supremo",
    price: 58,
    category: Category.CoffeeBeans,
    description: "Clasica columbiană cu arome bogate de caramel, nuci și o tentă subtilă de fructe roșii.",
    origin: "Columbia",
    intensity: 4,
    weight: "500g",
    image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Sumatra Mandheling",
    price: 72,
    category: Category.CoffeeBeans,
    description: "O cafea exotică, densă, cu note pământii și accente de ciocolată neagră și condimente.",
    origin: "Indonezia",
    intensity: 5,
    weight: "250g",
    image: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "Espresso House Blend",
    price: 45,
    category: Category.GroundCoffee,
    description: "Amestec echilibrat, prăjit mediu, ideal pentru un espresso cremos și plin de energie.",
    origin: "Brazilia & Vietnam",
    intensity: 4,
    weight: "250g",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    name: "Decaf Swiss Water",
    price: 52,
    category: Category.GroundCoffee,
    description: "Savoarea completă a cafelei, fără cafeină. Procesată natural pentru a păstra notele de malț.",
    origin: "Mexic",
    intensity: 2,
    weight: "250g",
    image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    name: "French Roast Organic",
    price: 60,
    category: Category.GroundCoffee,
    description: "O prăjire intensă ce scoate la iveală arome afumate și o textură catifelată.",
    origin: "Peru",
    intensity: 5,
    weight: "250g",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 7,
    name: "Sencha Zen Premium",
    price: 38,
    category: Category.GreenTea,
    description: "Ceai verde japonez de cea mai înaltă calitate, cu note proaspete, vegetale și o tentă de umami.",
    origin: "Japonia",
    intensity: 2,
    weight: "100g",
    image: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 8,
    name: "Matcha Ceremonial Grade",
    price: 95,
    category: Category.GreenTea,
    description: "Pudră fină de ceai verde crescut la umbră, perfectă pentru ceremonia tradițională a ceaiului.",
    origin: "Japonia",
    intensity: 4,
    weight: "30g",
    image: "https://images.unsplash.com/photo-1582793988951-9aed55099991?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 9,
    name: "Jasmine Dragon Pearls",
    price: 55,
    category: Category.GreenTea,
    description: "Perle rulate manual, infuzate delicat cu petale proaspete de iasomie. O aromă divină.",
    origin: "China",
    intensity: 1,
    weight: "100g",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 10,
    name: "Earl Grey Imperial",
    price: 34,
    category: Category.BlackTea,
    description: "Ceai negru robust, parfumat cu ulei natural de bergamotă și petale de albăstrea.",
    origin: "Sri Lanka",
    intensity: 3,
    weight: "100g",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 11,
    name: "English Breakfast Elite",
    price: 32,
    category: Category.BlackTea,
    description: "Un amestec clasic, revigorant, ideal pentru diminețile pline, excelent cu un strop de lapte.",
    origin: "India & Kenya",
    intensity: 5,
    weight: "125g",
    image: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 12,
    name: "Darjeeling First Flush",
    price: 78,
    category: Category.BlackTea,
    description: "Numit și 'Șampania ceaiurilor', acest prim cules oferă note florale și de nucă extrem de rafinate.",
    origin: "India",
    intensity: 2,
    weight: "50g",
    image: "https://images.unsplash.com/photo-1544787210-2211d64b329b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 13,
    name: "Chamomile Dream",
    price: 28,
    category: Category.HerbalTea,
    description: "Flori întregi de mușețel culese manual, pentru o seară liniștită și un somn odihnitor.",
    origin: "Egipt",
    intensity: 1,
    weight: "50g",
    image: "https://images.unsplash.com/photo-1573152136009-41e9759714eb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 14,
    name: "Peppermint Refresh",
    price: 26,
    category: Category.HerbalTea,
    description: "Mentă pură, intens răcoritoare, digestivă și fără cafeină. Gust curat și vibrant.",
    origin: "Maroc",
    intensity: 2,
    weight: "50g",
    image: "https://images.unsplash.com/photo-1615485245453-61908404899c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 15,
    name: "Rooibos Vanilla Sunset",
    price: 36,
    category: Category.HerbalTea,
    description: "Ceai roșu african bogat în antioxidanți, cu o aromă caldă de vanilie de Madagascar.",
    origin: "Africa de Sud",
    intensity: 3,
    weight: "100g",
    image: "https://images.unsplash.com/photo-1563911892437-1feda0179e1b?auto=format&fit=crop&q=80&w=800"
  }
];
