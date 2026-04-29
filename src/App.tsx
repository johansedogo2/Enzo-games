import { useState, useMemo } from 'react';
import { Gamepad2, ShoppingCart, Search, MessageCircle, Zap, Star, Tag } from 'lucide-react';
import { SpeedInsights } from "@vercel/speed-insights/next"

const WHATSAPP_NUMBER = '22672918374';

type Category = 'Tous' | 'Consoles' | 'Manettes' | 'Audio' | 'Jeux';
type StockStatus = 'En stock' | 'Promo' | 'Rupture';

interface Product {
  id: number;
  name: string;
  category: Exclude<Category, 'Tous'>;
  price: number;
  originalPrice?: number;
  stock: StockStatus;
  image: string;
  description: string;
  badge?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'PlayStation 5',
    category: 'Consoles',
    price: 249900,
    originalPrice: 289900,
    stock: 'Promo',
    image: 'https://gmedia.playstation.com/is/image/SIEPDC/ps5-pro-dualsense-image-block-01-en-16aug24?$facebook$',
    description: 'Console next-gen avec SSD ultra-rapide et ray-tracing',
    badge: '-14%',
  },
  {
    id: 2,
    name: 'Xbox Series X',
    category: 'Consoles',
    price: 229900,
    originalPrice: 269900,
    stock: 'Promo',
    image: 'https://mgamesstore.com/wp-content/uploads/2022/03/71vPCX0bS-L._AC_SL1500.jpg',
    description: 'La console la plus puissante de Microsoft, 4K 120fps',
    badge: '-15%',
  },
  {
    id: 3,
    name: 'Manette DualSense',
    category: 'Manettes',
    price: 34900,
    stock: 'En stock',
    image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Manette PS5 avec retour haptique et gâchettes adaptatives',
  },
  {
    id: 4,
    name: 'Casque Pulse 3D',
    category: 'Audio',
    price: 44900,
    originalPrice: 52000,
    stock: 'Promo',
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Audio 3D immersif conçu pour la PS5',
    badge: '-14%',
  },
  {
    id: 5,
    name: "Spider-Man 2",
    category: 'Jeux',
    price: 19900,
    stock: 'En stock',
    image: 'https://m.media-amazon.com/images/I/81qBiCSoegL._AC_UF1000,1000_QL80_.jpg',
    description: "L'aventure ultime de Spider-Man en monde ouvert sur PS5",
  },
  {
    id: 6,
    name: 'Nintendo Switch OLED',
    category: 'Consoles',
    price: 159900,
    stock: 'En stock',
    image: 'https://images.pexels.com/photos/371924/pexels-photo-371924.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Console hybride avec écran OLED vibrant 7 pouces',
  },
  {
    id: 7,
    name: 'Manette Xbox Elite S2',
    category: 'Manettes',
    price: 59900,
    stock: 'Rupture',
    image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Manette pro avec palettes arrière et triggers ajustables',
  },
  {
    id: 8,
    name: 'Casque Gaming RGB',
    category: 'Audio',
    price: 24900,
    stock: 'En stock',
    image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Son surround 7.1, micro rétractable, compatible PC/consoles',
  },
  {
    id: 9,
    name: 'FIFA 25',
    category: 'Jeux',
    price: 17900,
    originalPrice: 22000,
    stock: 'Promo',
    image: 'https://store-images.s-microsoft.com/image/apps.19344.14082742796871732.7467348b-0622-4793-a9c9-1d21ce257c67.0d642987-9b9f-4a80-9ed9-0f67dffa7d23',
    description: 'Football ultime avec nouveaux modes et graphismes next-gen',
    badge: '-19%',
  },
];

const categories: Category[] = ['Tous', 'Consoles', 'Manettes', 'Audio', 'Jeux'];

function formatPrice(price: number) {
  return price.toLocaleString('fr-FR') + ' FCFA';
}

function buildWhatsAppUrl(product: Product) {
  const msg = encodeURIComponent(
    `Bonjour Enzo Gaming ! Je souhaite commander :\n\n🎮 *${product.name}*\n💰 Prix : ${formatPrice(product.price)}\n\nMerci de me confirmer la disponibilité.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

const stockConfig: Record<StockStatus, { label: string; classes: string }> = {
  'En stock': { label: 'En stock', classes: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' },
  'Promo': { label: 'PROMO', classes: 'bg-blue-500/20 text-blue-300 border border-blue-400/40' },
  'Rupture': { label: 'Rupture', classes: 'bg-red-500/20 text-red-400 border border-red-500/40' },
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('Tous');
  const [search, setSearch] = useState('');
  const [cartCount, setCartCount] = useState(0);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = activeCategory === 'Tous' || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  function handleOrder(product: Product) {
    if (product.stock === 'Rupture') return;
    setCartCount((c) => c + 1);
    window.open(buildWhatsAppUrl(product), '_blank');
  }

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans">
      {/* Header : Fixe */}
      <header className="fixed top-0 left-0 right-0 z-[100] bg-[#080c14]/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Gamepad2 size={20} className="text-white" />
            </div>
            <span className="font-black italic text-lg tracking-tight leading-none hidden sm:inline">
              <span className="text-white">ENZO</span>
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent"> GAMING</span>
            </span>
          </div>

          <div className="flex-1 relative mx-2">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500/60 transition-all"
            />
          </div>

          <button className="relative shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10">
            <ShoppingCart size={18} className="text-slate-300" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full text-[10px] font-bold flex items-center justify-center text-white shadow-lg shadow-blue-500/50">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Conteneur principal avec padding-top pour compenser le Header fixe */}
      <div className="pt-[64px]"> 
        {/* Section Hero */}
        <section className="relative overflow-hidden border-b border-white/5 bg-[#0e1421]">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-transparent to-[#080c14] z-10 pointer-events-none" />
          <img
            src="/enzo_games_electronique.jpg"
            alt="Enzo Games Electronique"
            className="w-full object-cover h-[250px] md:h-[450px] object-center"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-start justify-end p-6 md:p-12">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={16} className="text-yellow-400" />
              <span className="text-yellow-400 text-xs font-bold uppercase tracking-widest">Promos de la semaine</span>
            </div>
            <h1 className="text-2xl md:text-5xl font-black leading-tight mb-3 drop-shadow-lg">
              PS5 &amp; Xbox Series X<br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">jusqu&apos;à -15%</span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base mb-4 max-w-md drop-shadow">
              Offres limitées sur les meilleures consoles next-gen. Commandez directement sur WhatsApp.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour, je voudrais en savoir plus sur vos promos consoles PS5 et Xbox !')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/30 transition-all text-sm active:scale-95"
            >
              <MessageCircle size={16} />
              Voir les offres
            </a>
          </div>
        </section>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          {/* Filters */}
          <div className="flex gap-2 flex-wrap items-center mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 border-transparent text-white shadow-lg shadow-blue-500/30'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:border-blue-500/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="ml-auto text-xs text-slate-500">
              {filtered.length} produit{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-slate-500">
              <Gamepad2 size={48} className="mb-4 opacity-30" />
              <p className="text-lg font-semibold">Aucun produit trouvé</p>
              <p className="text-sm mt-1">Essayez un autre filtre ou terme de recherche.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} onOrder={handleOrder} />
              ))}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-white/5 mt-16 py-10 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <Gamepad2 size={14} className="text-white" />
            </div>
            <span className="font-black italic text-sm text-white">
              ENZO <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">GAMING</span>
            </span>
          </div>
          <p className="text-slate-500 text-xs">Au 1200 logements, à côté de l&apos;ISIG (Aube nouvelle)</p>
          <p className="text-slate-600 text-xs mt-1">+226 72 91 83 74 · +226 76 97 92 41</p>
          <p className="text-slate-700 text-xs mt-4">© 2026 Enzo Games Electronique. Tous droits réservés.</p>
        </footer>
      </div>
    </div>
  );
}

function ProductCard({ product, onOrder }: { product: Product; onOrder: (p: Product) => void }) {
  const stock = stockConfig[product.stock];
  const isUnavailable = product.stock === 'Rupture';

  return (
    <div
      className={`group relative flex flex-col bg-[#0e1421] border rounded-2xl overflow-hidden transition-all duration-300 ${
        isUnavailable
          ? 'border-white/5 opacity-60'
          : 'border-white/8 hover:border-blue-500/40 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10'
      }`}
    >
      <div className="relative overflow-hidden aspect-video bg-[#111827]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1421]/60 via-transparent to-transparent" />

        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold ${stock.classes}`}>
          {stock.label}
        </span>

        {product.badge && (
          <span className="absolute top-3 right-3 px-2 py-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[11px] font-bold flex items-center gap-1 shadow-lg">
            <Tag size={9} />
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-white text-base leading-tight">{product.name}</h3>
          <span className="shrink-0 text-[10px] text-slate-500 bg-white/5 border border-white/8 px-2 py-0.5 rounded-full">
            {product.category}
          </span>
        </div>
        <p className="text-slate-400 text-xs leading-relaxed mb-3 flex-1">{product.description}</p>

        <div className="mb-3">
          <span className="text-2xl font-black text-white">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <div>
              <span className="text-slate-500 text-xs line-through">{formatPrice(product.originalPrice)}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={11}
              className={i <= 4 ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600 fill-slate-600'}
            />
          ))}
          <span className="text-slate-500 text-xs ml-1">(4.0)</span>
        </div>

        <button
          onClick={() => onOrder(product)}
          disabled={isUnavailable}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm transition-all ${
            isUnavailable
              ? 'bg-white/5 text-slate-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white shadow-lg shadow-green-600/20 hover:shadow-green-500/30 active:scale-95'
          }`}
        >
          <MessageCircle size={15} />
          {isUnavailable ? 'Indisponible' : 'Commander sur WhatsApp'}
        </button>
      </div>
    </div>
  );
}