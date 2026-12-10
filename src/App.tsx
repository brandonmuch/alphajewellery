import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import type { Variants } from "motion/react";
import { alphaLogo, categoryTiles, editorialMacro, editorialSilver, editorialStillLife, heroImage, occasionBanner, pieces, seasonalBanner } from "./catalog";
import type { Piece } from "./catalog";

type BagLine = { slug: string; quantity: number };
type BagContextValue = { items: BagLine[]; add: (slug: string) => void; change: (slug: string, quantity: number) => void; remove: (slug: string) => void };
const BagContext = createContext<BagContextValue | null>(null);
const INSTAGRAM = "https://www.instagram.com/alphajewelleryzim/";
const FACEBOOK = "https://www.facebook.com/jewellery.alpha/";
function BagProvider({ children }: { children: ReactNode }) {
 const [items,setItems]=useState<BagLine[]>(()=>{try{const v=localStorage.getItem("alpha-jewellery-shopping-bag");const p:unknown=v?JSON.parse(v):[];return Array.isArray(p)?p.filter((x):x is BagLine=>x&&typeof x.slug==="string"&&Number.isInteger(x.quantity)&&x.quantity>0):[]}catch{return[]}});
 useEffect(()=>{try{localStorage.setItem("alpha-jewellery-shopping-bag",JSON.stringify(items))}catch{}},[items]);
 const add=(slug:string)=>setItems(cur=>{const old=cur.find(x=>x.slug===slug);return old?cur.map(x=>x.slug===slug?{...x,quantity:x.quantity+1}:x):[...cur,{slug,quantity:1}]});
 const change=(slug:string,quantity:number)=>setItems(cur=>quantity<1?cur.filter(x=>x.slug!==slug):cur.map(x=>x.slug===slug?{...x,quantity}:x));
 const remove=(slug:string)=>setItems(cur=>cur.filter(x=>x.slug!==slug));
 return <BagContext.Provider value={{items,add,change,remove}}>{children}</BagContext.Provider>;
}
function useBag(){const v=useContext(BagContext);if(!v)throw new Error("useBag must be used inside BagProvider");return v;}
function SocialMark({ type }: { type: "instagram" | "facebook" }) {
  return type === "instagram"
    ? <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r=".8" fill="currentColor" stroke="none"/></svg>
    : <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M13.3 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.7v8h3.4Z"/></svg>;
}

function SearchMark({ close = false }: { close?: boolean }) {
  return close
    ? <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg>
    : <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="10.8" cy="10.8" r="6.7" /><path d="m16 16 4.2 4.2" /></svg>;
}

function Header() {
 const {items}=useBag(); const [menuOpen,setMenuOpen]=useState(false); const [searchOpen,setSearchOpen]=useState(false); const [search,setSearch]=useState(""); const location=useLocation();
 const count=items.reduce((s,x)=>s+x.quantity,0);
 const results=useMemo(()=>pieces.filter(p=>(p.name+" "+p.category+" "+p.description).toLowerCase().includes(search.trim().toLowerCase())).slice(0,6),[search]);
 useEffect(()=>{setMenuOpen(false);setSearchOpen(false);setSearch("")},[location.pathname]);
 return <>
  <div className="topbar"><span>ALPHA JEWELLERY</span><span className="topbar-message">Considered pieces. Lasting impressions.</span><div className="topbar-social"><a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"><SocialMark type="instagram"/></a><a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook"><SocialMark type="facebook"/></a></div></div>
  <header className="site-header"><Link to="/" className="brand" aria-label="Alpha Jewellery home"><img src={alphaLogo} alt="Alpha Jewellery"/></Link>
   <nav className={menuOpen?"main-nav is-open":"main-nav"} aria-label="Main navigation"><NavLink to="/shop" end>Shop</NavLink><NavLink to="/new-arrivals">New in</NavLink><NavLink to="/about">Our story</NavLink><NavLink to="/contact">Contact</NavLink><div className="mobile-social"><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a><a href={FACEBOOK} target="_blank" rel="noreferrer">Facebook</a></div></nav>
   <div className="header-actions"><button className="icon-button" type="button" aria-label="Search jewellery" onClick={()=>setSearchOpen(true)}><SearchMark/></button><Link to="/bag" className="bag-link" aria-label={`Shopping bag, ${count} items`}><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8.5h14l1 12H4l1-12Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg><span>{count}</span></Link><button className="menu-toggle" type="button" aria-label={menuOpen?"Close menu":"Open menu"} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}><span/><span/></button></div>
  </header>
  <AnimatePresence>{searchOpen&&<motion.div className="search-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)setSearchOpen(false)}}><motion.section className="search-panel" initial={{y:-16,opacity:0}} animate={{y:0,opacity:1}} exit={{y:-10,opacity:0}} role="dialog" aria-modal="true" aria-label="Search jewellery"><div className="search-heading"><span>Search the collection</span><button className="icon-button" type="button" onClick={()=>setSearchOpen(false)} aria-label="Close search"><SearchMark close/></button></div><input autoFocus value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search earrings, rings, necklaces..."/><div className="search-results" aria-live="polite">{search.trim()&&results.map(p=><Link key={p.slug} to={`/product/${p.slug}`}><span>{p.name}</span><span>{p.category}</span></Link>)}{search.trim()&&!results.length&&<p>No matching pieces. Try another search.</p>}{!search.trim()&&<p>Try earrings, gold, rings or necklaces.</p>}</div></motion.section></motion.div>}</AnimatePresence>
 </>;
}
function ProductCard({piece,index=0}:{piece:Piece;index?:number}) {
 return <motion.article className="product-card" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:.44,delay:Math.min(index%4,3)*.05,ease:"easeOut"}}>
  <Link className="product-image" to={`/product/${piece.slug}`} aria-label={`View ${piece.name}`}><img src={piece.image} alt={piece.name} loading={index<2?"eager":"lazy"} decoding="async" fetchPriority={index<2?"high":"low"}/>{piece.new&&<span className="product-tag">New edit</span>}<span className="product-discover">View piece</span></Link>
  <div className="product-info"><div><p className="product-category">{piece.category}</p><h3><Link to={`/product/${piece.slug}`}>{piece.name}</Link></h3></div><span className="product-price">From ${piece.price.toLocaleString("en-US")} USD</span></div>
 </motion.article>;
}
function HomePage() {
  const featured = pieces.filter((piece) => piece.featured).slice(0, 4);
  return (
    <main id="main-content">
      <section className="hero">
        <div className="hero-image"><img src={heroImage} alt="Alpha Jewellery editorial jewellery campaign" fetchPriority="high" /></div>
        <div className="hero-overlay" />
        <div className="hero-copy">
          <h1>The art<br />of the <em>detail.</em></h1>
          <p className="hero-description">Jewellery that brings a little more meaning to every moment.</p>
          <Link to="/shop" className="button button-gold">Explore the collection </Link>
        </div>
        <span className="hero-index">01 / THE COLLECTION</span>
      </section>
      <section className="intro-strip">
        <span className="intro-mark">A</span>
        <p>Beautifully considered. <strong>Made to be yours.</strong></p>
        <span className="intro-side">ALPHA JEWELLERY · HARARE</span>
      </section>
      <section className="categories-section section-shell">
        <div className="section-heading">
          <div><h2>Explore the edit<span>.</span></h2></div>
          <Link to="/shop" className="text-link">View all pieces </Link>
        </div>
        <div className="category-grid">
          {categoryTiles.map((category, index) => (
            <Link to={`/shop/${category.slug}`} className={`category-tile category-tile-${index + 1}`} key={category.slug}>
              <img src={category.image} alt={`${category.name} jewellery collection`} loading="lazy" decoding="async" fetchPriority="low" />
              <span className="category-shade" />
              <span className="category-copy"><small>{category.note}</small><strong>{category.name}</strong></span>

            </Link>
          ))}
        </div>
      </section>
      <section className="featured-section section-shell">
        <div className="section-heading">
          <div><h2>The signature edit<span>.</span></h2></div>
          <Link to="/shop" className="text-link">Shop the collection </Link>
        </div>
        <div className="product-grid">{featured.map((piece, index) => <ProductCard key={piece.slug} piece={piece} index={index} />)}</div>
      </section>
      <section className="editorial-feature">
        <div className="editorial-photo"><img src={editorialMacro} alt="Close-up jewellery editorial in gold and tourmaline tones" loading="lazy" decoding="async" fetchPriority="low" /></div>
        <div className="editorial-copy">
          <h2>A little<br />more <em>personal.</em></h2>
          <p>Some pieces become part of your everyday. Others mark a moment you never want to forget. Find the one that feels like yours.</p>
          <Link to="/contact" className="button button-black">Enquire about a piece </Link>
        </div>
      </section>
      <section className="campaign-band">
        <img src={seasonalBanner} alt="Seasonal Alpha Jewellery campaign" loading="lazy" decoding="async" fetchPriority="low" />
        <div className="campaign-copy"><h2>For all the<br /><em>moments.</em></h2><Link to="/shop/sets" className="button button-light">Explore jewellery sets </Link></div>
      </section>
      <section className="social-feature section-shell">
        <div className="social-feature-copy"><h2>Stay close<br />to the <em>details.</em></h2><p>Follow Alpha Jewellery for new arrivals, styling inspiration and a closer look at the pieces we love.</p><div className="social-buttons"><a href={INSTAGRAM} target="_blank" rel="noreferrer" className="social-button"><SocialMark type="instagram" /> Instagram </a><a href={FACEBOOK} target="_blank" rel="noreferrer" className="social-button"><SocialMark type="facebook" /> Facebook </a></div></div>
        <div className="social-feature-image"><img src={editorialStillLife} alt="Jewellery arranged on natural stone and linen" loading="lazy" decoding="async" fetchPriority="low" /></div>
      </section>
    </main>
  );
}

function ShopPage({ newOnly = false }: { newOnly?: boolean }) {
  const { category } = useParams();
  const categoryName = category ? category.charAt(0).toUpperCase() + category.slice(1) : "All jewellery";
  const shown = useMemo(() => pieces.filter((piece) => {
    const categoryMatch = !category || category === "all" || (category === "sets" ? piece.category === "Sets" : piece.category.toLowerCase() === category.toLowerCase());
    return categoryMatch && (!newOnly || piece.new);
  }), [category, newOnly]);
  const title = newOnly ? "Just arrived" : category ? categoryName : "The collection";
  return (
    <main id="main-content" className="shop-page section-shell">
      <div className="shop-hero">
        <div><h1>{title}<span>.</span></h1><p>Find a piece that feels like you. Explore the edit across earrings, necklaces, rings and more.</p></div>
        <span className="shop-count">{String(shown.length).padStart(2, "0")} PIECES</span>
      </div>
      <div className="shop-toolbar">
        <nav className="shop-filters" aria-label="Filter by category">
          <Link to="/shop" className={!category && !newOnly ? "active" : ""}>All</Link>
          <Link to="/shop/earrings" className={category === "earrings" ? "active" : ""}>Earrings</Link>
          <Link to="/shop/necklaces" className={category === "necklaces" ? "active" : ""}>Necklaces</Link>
          <Link to="/shop/rings" className={category === "rings" ? "active" : ""}>Rings</Link>
          <Link to="/shop/bracelets" className={category === "bracelets" ? "active" : ""}>Bracelets</Link>
          <Link to="/shop/sets" className={category === "sets" ? "active" : ""}>Sets & gifts</Link>
          <Link to="/new-arrivals" className={newOnly ? "active" : ""}>New edit</Link>
        </nav>
        <span>Demo prices shown in USD</span>
      </div>
      {shown.length ? <div className="product-grid shop-grid">{shown.map((piece, index) => <ProductCard piece={piece} index={index} key={piece.slug} />)}</div> : <div className="empty-state"><h2>More pieces are on the way.</h2><p>Explore the full collection while this edit is being updated.</p><Link to="/shop" className="text-link">View all jewellery </Link></div>}
      <p className="catalogue-note">Demo prices are illustrative USD amounts for this ecommerce preview, starting at $180. They are not confirmed retail prices. Please contact Alpha Jewellery to verify actual prices, materials and availability.</p>
    </main>
  );
}

function ProductPage() {
 const {slug=""}=useParams(); const piece=pieces.find(x=>x.slug===slug); const {add}=useBag(); const [added,setAdded]=useState(false); const navigate=useNavigate();
 if(!piece)return <NotFoundPage/>;
 return <main id="main-content" className="product-page section-shell"><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span><span>{piece.name}</span></div><div className="product-detail">
  <div className="product-detail-image"><img src={piece.image} alt={piece.name} loading="eager" decoding="async" fetchPriority="high"/></div>
  <div className="product-detail-copy"><h1>{piece.name}<span>.</span></h1><p className="detail-price">Demo price · ${piece.price.toLocaleString("en-US")} USD</p><p className="detail-description">{piece.description}</p><div className="detail-rule"/><p className="detail-label">Product details</p><p className="detail-body">Demo pricing is shown for catalogue presentation. Final pricing, product details and availability must be confirmed with Alpha Jewellery.</p><button type="button" className="button button-black full-button" onClick={()=>{add(piece.slug);setAdded(true)}}>Add to bag</button>{added&&<p className="inline-confirmation" role="status">Added to your bag. <button type="button" onClick={()=>navigate("/bag")}>View bag</button></p>}<a href={INSTAGRAM} target="_blank" rel="noreferrer" className="button button-outline full-button">Ask about this piece on Instagram</a><p className="product-disclaimer">Product images are visual references for this website concept. Final details, materials, pricing and availability should be confirmed directly with Alpha Jewellery.</p></div>
 </div></main>;
}
function BagPage() {
 const {items,change,remove}=useBag(); const lines=items.map(item=>({...item,piece:pieces.find(p=>p.slug===item.slug)})).filter((x):x is BagLine&{piece:Piece}=>Boolean(x.piece)); const count=lines.reduce((s,x)=>s+x.quantity,0);
 return <main id="main-content" className="bag-page section-shell"><div className="shop-hero"><div><h1>Your bag<span>.</span></h1><p>Review your selected pieces before continuing.</p></div><span className="shop-count">{count} ITEMS</span></div>
 {lines.length===0?<div className="empty-state"><h2>Your bag is waiting.</h2><p>Explore the collection and add a few favourites.</p><Link to="/shop" className="button button-black">Continue shopping</Link></div>:<div className="bag-layout"><div className="bag-lines">{lines.map(({piece,quantity})=><article className="bag-line" key={piece.slug}><Link to={`/product/${piece.slug}`} className="bag-line-image"><img src={piece.image} alt={piece.name} loading="lazy" decoding="async"/></Link><div className="bag-line-copy"><p className="product-category">{piece.category}</p><h2><Link to={`/product/${piece.slug}`}>{piece.name}</Link></h2><p>Demo price · ${piece.price.toLocaleString("en-US")} USD</p><button className="remove-line" type="button" onClick={()=>remove(piece.slug)}>Remove</button></div><div className="quantity-control"><button type="button" onClick={()=>change(piece.slug,quantity-1)} aria-label={`Decrease ${piece.name} quantity`}>−</button><span>{quantity}</span><button type="button" onClick={()=>change(piece.slug,quantity+1)} aria-label={`Increase ${piece.name} quantity`}>+</button></div></article>)}</div><aside className="bag-summary"><h2>Order summary</h2><div><span>Items</span><strong>{count}</strong></div><div><span>Subtotal</span><strong>${lines.reduce((sum,line)=>sum+line.piece.price*line.quantity,0).toLocaleString("en-US",{style:"currency",currency:"USD"})}</strong></div><p>Demo pricing only. Final pricing, stock and delivery options must be confirmed by Alpha Jewellery before payment.</p><Link className="button button-gold" to="/checkout">Continue to checkout</Link><Link className="continue-link" to="/shop">Continue shopping</Link></aside></div>}
 <p className="catalogue-note">Your bag is saved on this device. Prices are illustrative USD demo prices, not confirmed retail quotes. This preview does not collect payment or submit an order.</p></main>;
}
function CheckoutPage() {
 const {items}=useBag(); const count=items.reduce((s,x)=>s+x.quantity,0);
 return <main id="main-content" className="simple-page"><div className="simple-page-inner"><h1>Checkout<span>.</span></h1><p>{count? `You have ${count} item(s) in your bag. `:"Your bag is currently empty. "}The prices shown are illustrative demo prices only. Alpha Jewellery must confirm actual pricing, stock, delivery regions and payment options before an order can be accepted. This preview does not collect payment or submit an order.</p><Link to="/bag" className="button button-black">Return to your bag</Link><Link to="/contact" className="text-link">Contact Alpha Jewellery</Link></div></main>;
}

function AboutPage() {
  return (
    <main id="main-content" className="about-page">
      <section className="about-hero">
        <div className="about-copy"><h1>Details that<br /><em>stay with you.</em></h1><p>Jewellery is more than the finishing touch. It can hold a memory, mark a milestone or simply make an ordinary day feel like yours.</p></div>
        <div className="about-image"><img src={editorialSilver} alt="Editorial portrait featuring sculptural jewellery" /></div>
      </section>
      <section className="about-statement section-shell"><span className="intro-mark">A</span><div><h2>Find meaning<br />in the <em>details.</em></h2></div><p>Explore the collection, save the pieces that catch your eye and connect with Alpha Jewellery for more information about designs, availability and pricing.</p></section>
      <section className="about-banner"><img src={occasionBanner} alt="Alpha Jewellery occasion edit" /><div><h2>Make it<br /><em>personal.</em></h2><Link to="/contact" className="button button-gold">Connect with us </Link></div></section>
    </main>
  );
}

function ContactPage() {
  return (
    <main id="main-content" className="contact-page section-shell">
      <div className="shop-hero"><div><h1>Let's connect<span>.</span></h1><p>For product enquiries, availability and pricing, connect with Alpha Jewellery through our social channels.</p></div></div>
      <div className="contact-layout">
        <div className="contact-editorial"><img src={editorialStillLife} alt="Jewellery styled on natural stone" /><h2>Something caught<br />your <em>eye?</em></h2></div>
        <div className="contact-options">
          <a className="contact-option" href={INSTAGRAM} target="_blank" rel="noreferrer"><span className="contact-option-icon"><SocialMark type="instagram" /></span><span><small>FOLLOW AND MESSAGE</small><strong>Instagram</strong><em>@alphajewelleryzim</em></span></a>
          <a className="contact-option" href={FACEBOOK} target="_blank" rel="noreferrer"><span className="contact-option-icon"><SocialMark type="facebook" /></span><span><small>CONNECT WITH US</small><strong>Facebook</strong><em>Alpha Jewellery</em></span></a>
          <div className="contact-note"><p>Visit Alpha Jewellery in Borrowdale, Harare. For specific branch details and current opening hours, please check the latest information on our social profiles.</p></div>
        </div>
      </div>
    </main>
  );
}

function NotFoundPage() {
  return <main className="not-found"><h1>That page isn't here<span>.</span></h1><Link to="/shop" className="button button-black">Return to the collection </Link></main>;
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Link to="/"><img src={alphaLogo} alt="Alpha Jewellery" /></Link><p>Considered pieces.<br />Lasting impressions.</p><div className="footer-social"><a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"><SocialMark type="instagram" /></a><a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook"><SocialMark type="facebook" /></a></div></div>
        <div className="footer-links"><p>Explore</p><Link to="/shop">Shop all</Link><Link to="/shop/earrings">Earrings</Link><Link to="/shop/necklaces">Necklaces</Link><Link to="/shop/rings">Rings</Link><Link to="/shop/bracelets">Bracelets</Link></div>
        <div className="footer-links"><p>Discover</p><Link to="/new-arrivals">New edit</Link><Link to="/about">Our story</Link><Link to="/contact">Contact</Link><Link to="/bag">Shopping bag</Link></div>
        <div className="footer-note"><h2>Find your<br /><em>everyday piece.</em></h2><Link to="/shop" className="footer-link">Explore jewellery </Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Alpha Jewellery</span><span>Harare, Zimbabwe</span><span>Follow <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a> and <a href={FACEBOOK} target="_blank" rel="noreferrer">Facebook</a></span></div>
    </footer>
  );
}

const pageMotion: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.38, ease: "easeOut" } },
  exit: { opacity: 0, y: -7, transition: { duration: 0.16, ease: "easeOut" } },
};

function RoutedPages() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} initial="initial" animate="animate" exit="exit" variants={pageMotion}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:category" element={<ShopPage />} />
          <Route path="/new-arrivals" element={<ShopPage newOnly />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/bag" element={<BagPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <BagProvider>
          <ScrollToTop />
          <Header />
          <RoutedPages />
          <Footer />
        </BagProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
