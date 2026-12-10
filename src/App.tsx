import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { alphaLogo, categoryTiles, editorialMacro, editorialSilver, editorialStillLife, heroImage, occasionBanner, pieces, seasonalBanner } from "./catalog";
import type { Piece } from "./catalog";

type SavedPiece = { slug: string; addedAt: number };
type EnquiryContextValue = {
  saved: SavedPiece[];
  add: (slug: string) => void;
  remove: (slug: string) => void;
};
const EnquiryContext = createContext<EnquiryContextValue | null>(null);
const INSTAGRAM = "https://www.instagram.com/alphajewelleryzim/";
const FACEBOOK = "https://www.facebook.com/jewellery.alpha/";

function EnquiryProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<SavedPiece[]>(() => {
    try {
      const stored = window.localStorage.getItem("alpha-jewellery-enquiry-list");
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      return Array.isArray(parsed) ? parsed.filter((item): item is SavedPiece =>
        item && typeof item.slug === "string" && typeof item.addedAt === "number"
      ) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try { window.localStorage.setItem("alpha-jewellery-enquiry-list", JSON.stringify(saved)); } catch { /* Storage can be unavailable in private browsing. */ }
  }, [saved]);

  const add = (slug: string) => setSaved((current) => current.some((item) => item.slug === slug)
    ? current
    : [...current, { slug, addedAt: Date.now() }]);
  const remove = (slug: string) => setSaved((current) => current.filter((item) => item.slug !== slug));

  return <EnquiryContext.Provider value={{ saved, add, remove }}>{children}</EnquiryContext.Provider>;
}

function useEnquiry() {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return value;
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{diagonal ? <><path d="M7 17 17 7M7 7h10v10" /></> : <><path d="M4 12h15M13 5l7 7-7 7" /></>}</svg>;
}

function SocialMark({ type }: { type: "instagram" | "facebook" }) {
  return type === "instagram"
    ? <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r=".8" fill="currentColor" stroke="none"/></svg>
    : <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M13.3 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.7v8h3.4Z"/></svg>;
}

function Header() {
  const { saved } = useEnquiry();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  return (
    <>
      <div className="topbar">
        <span>ALPHA JEWELLERY</span>
        <span className="topbar-message">Considered pieces. Lasting impressions.</span>
        <div className="topbar-social">
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Alpha Jewellery on Instagram"><SocialMark type="instagram" /></a>
          <a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Alpha Jewellery on Facebook"><SocialMark type="facebook" /></a>
        </div>
      </div>
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Alpha Jewellery home"><img src={alphaLogo} alt="Alpha Jewellery" /></Link>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <NavLink to="/shop" end>Shop all</NavLink>
          <NavLink to="/shop/earrings">Earrings</NavLink>
          <NavLink to="/shop/necklaces">Necklaces</NavLink>
          <NavLink to="/shop/rings">Rings</NavLink>
          <NavLink to="/shop/bracelets">Bracelets</NavLink>
          <NavLink to="/about">Our story</NavLink>
          <div className="mobile-social"><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a><a href={FACEBOOK} target="_blank" rel="noreferrer">Facebook</a></div>
        </nav>
        <div className="header-actions">
          <Link to="/enquiry-list" className="saved-link" aria-label={`Saved pieces, ${saved.length} items`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.5 8.8c0 5.2-8.5 10-8.5 10s-8.5-4.8-8.5-10A4.5 4.5 0 0 1 12 6.2a4.5 4.5 0 0 1 8.5 2.6Z"/></svg>
            <span>Enquiry list ({saved.length})</span>
          </Link>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <span /><span />
          </button>
        </div>
      </header>
    </>
  );
}

function ProductCard({ piece, index = 0 }: { piece: Piece; index?: number }) {
  return (
    <article className="product-card" style={{ animationDelay: `${Math.min(index, 8) * 45}ms` }}>
      <Link className="product-image" to={`/product/${piece.slug}`} aria-label={`View ${piece.name}`}>
        <img src={piece.image} alt={piece.name} loading={index < 4 ? "eager" : "lazy"} decoding="async" />
        {piece.new && <span className="product-tag">New edit</span>}
        <span className="product-discover">Discover piece <Arrow /></span>
      </Link>
      <div className="product-info">
        <div><p className="product-category">{piece.category}</p><h3><Link to={`/product/${piece.slug}`}>{piece.name}</Link></h3></div>
        <span className="product-price">Enquire</span>
      </div>
    </article>
  );
}

function HomePage() {
  const featured = pieces.filter((piece) => piece.featured).slice(0, 4);
  return (
    <main id="main-content">
      <section className="hero">
        <div className="hero-image"><img src={heroImage} alt="Alpha Jewellery editorial jewellery campaign" fetchPriority="high" /></div>
        <div className="hero-overlay" />
        <div className="hero-copy">
          <p className="eyebrow">THE ALPHA EDIT</p>
          <h1>The art<br />of the <em>detail.</em></h1>
          <p className="hero-description">Jewellery that brings a little more meaning to every moment.</p>
          <Link to="/shop" className="button button-gold">Explore the collection <Arrow /></Link>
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
          <div><p className="eyebrow">FIND YOUR SIGNATURE</p><h2>Explore the edit<span>.</span></h2></div>
          <Link to="/shop" className="text-link">View all pieces <Arrow /></Link>
        </div>
        <div className="category-grid">
          {categoryTiles.map((category, index) => (
            <Link to={`/shop/${category.slug}`} className={`category-tile category-tile-${index + 1}`} key={category.slug}>
              <img src={category.image} alt={`${category.name} jewellery collection`} loading="lazy" />
              <span className="category-shade" />
              <span className="category-copy"><small>{category.note}</small><strong>{category.name}</strong></span>
              <span className="category-arrow"><Arrow diagonal /></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="featured-section section-shell">
        <div className="section-heading">
          <div><p className="eyebrow">PIECES TO KNOW</p><h2>The signature edit<span>.</span></h2></div>
          <Link to="/shop" className="text-link">Shop the collection <Arrow /></Link>
        </div>
        <div className="product-grid">{featured.map((piece, index) => <ProductCard key={piece.slug} piece={piece} index={index} />)}</div>
      </section>
      <section className="editorial-feature">
        <div className="editorial-photo"><img src={editorialMacro} alt="Close-up jewellery editorial in gold and tourmaline tones" loading="lazy" /></div>
        <div className="editorial-copy">
          <p className="eyebrow">THE DETAILS MATTER</p>
          <h2>A little<br />more <em>personal.</em></h2>
          <p>Some pieces become part of your everyday. Others mark a moment you never want to forget. Find the one that feels like yours.</p>
          <Link to="/contact" className="button button-black">Enquire about a piece <Arrow /></Link>
        </div>
      </section>
      <section className="campaign-band">
        <img src={seasonalBanner} alt="Seasonal Alpha Jewellery campaign" loading="lazy" />
        <div className="campaign-copy"><p className="eyebrow">A MOMENT WORTH KEEPING</p><h2>For all the<br /><em>moments.</em></h2><Link to="/shop/sets" className="button button-light">Explore jewellery sets <Arrow /></Link></div>
      </section>
      <section className="social-feature section-shell">
        <div className="social-feature-copy"><p className="eyebrow">FOLLOW THE ALPHA EDIT</p><h2>Stay close<br />to the <em>details.</em></h2><p>Follow Alpha Jewellery for new arrivals, styling inspiration and a closer look at the pieces we love.</p><div className="social-buttons"><a href={INSTAGRAM} target="_blank" rel="noreferrer" className="social-button"><SocialMark type="instagram" /> Instagram <Arrow diagonal /></a><a href={FACEBOOK} target="_blank" rel="noreferrer" className="social-button"><SocialMark type="facebook" /> Facebook <Arrow diagonal /></a></div></div>
        <div className="social-feature-image"><img src={editorialStillLife} alt="Jewellery arranged on natural stone and linen" loading="lazy" /></div>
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
        <div><p className="eyebrow">ALPHA JEWELLERY / SHOP</p><h1>{title}<span>.</span></h1><p>Find a piece that feels like you. Explore the edit across earrings, necklaces, rings and more.</p></div>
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
        <span>Availability and pricing on enquiry</span>
      </div>
      {shown.length ? <div className="product-grid shop-grid">{shown.map((piece, index) => <ProductCard piece={piece} index={index} key={piece.slug} />)}</div> : <div className="empty-state"><h2>More pieces are on the way.</h2><p>Explore the full collection while this edit is being updated.</p><Link to="/shop" className="text-link">View all jewellery <Arrow /></Link></div>}
      <p className="catalogue-note">The images in this preview are visual collection references. Please contact Alpha Jewellery to confirm current designs, materials, availability and pricing before placing an order.</p>
    </main>
  );
}

function ProductPage() {
  const { slug = "" } = useParams();
  const piece = pieces.find((item) => item.slug === slug);
  const { saved, add, remove } = useEnquiry();
  const [added, setAdded] = useState(false);
  const navigate = useNavigate();
  if (!piece) return <NotFoundPage />;
  const isSaved = saved.some((item) => item.slug === piece.slug);

  function toggleSaved() {
    if (isSaved) remove(piece.slug);
    else { add(piece.slug); setAdded(true); }
  }

  return (
    <main id="main-content" className="product-page section-shell">
      <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span><span>{piece.name}</span></div>
      <div className="product-detail">
        <div className="product-detail-image"><img src={piece.image} alt={piece.name} /></div>
        <div className="product-detail-copy">
          <p className="eyebrow">{piece.category.toUpperCase()} / THE ALPHA EDIT</p>
          <h1>{piece.name}<span>.</span></h1>
          <p className="detail-price">Price and availability on enquiry</p>
          <p className="detail-description">{piece.description}</p>
          <div className="detail-rule" />
          <p className="detail-label">A closer look</p>
          <p className="detail-body">Contact Alpha Jewellery to find out more about this style, confirm current availability and discuss the details before ordering.</p>
          <button type="button" className="button button-black full-button" onClick={toggleSaved}>{isSaved ? "Remove from enquiry list" : "Add to enquiry list"} <Arrow /></button>
          {added && <p className="inline-confirmation" role="status">Added to your enquiry list. <button type="button" onClick={() => navigate("/enquiry-list")}>View list</button></p>}
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="button button-outline full-button">Ask about this piece on Instagram <Arrow diagonal /></a>
          <p className="product-disclaimer">Product images are visual references for this website concept. Final product details, materials, pricing and availability should be confirmed directly with Alpha Jewellery.</p>
        </div>
      </div>
    </main>
  );
}

function EnquiryListPage() {
  const { saved, remove } = useEnquiry();
  const selected = saved.map((entry) => pieces.find((piece) => piece.slug === entry.slug)).filter((piece): piece is Piece => Boolean(piece));
  const message = `Hello Alpha Jewellery, I'd like to enquire about these pieces: ${selected.map((piece) => piece.name).join(", ")}.`;
  return (
    <main id="main-content" className="enquiry-page section-shell">
      <div className="shop-hero"><div><p className="eyebrow">YOUR SHORTLIST</p><h1>Enquiry list<span>.</span></h1><p>Keep the pieces you are interested in together, then contact the team to check availability and pricing.</p></div><span className="shop-count">{selected.length} SAVED</span></div>
      {selected.length ? <>
        <div className="enquiry-list">{selected.map((piece) => <article className="enquiry-row" key={piece.slug}><Link to={`/product/${piece.slug}`} className="enquiry-thumb"><img src={piece.image} alt={piece.name} /></Link><div><p className="product-category">{piece.category}</p><h2><Link to={`/product/${piece.slug}`}>{piece.name}</Link></h2><p>Pricing and availability on enquiry</p></div><button className="remove-button" onClick={() => remove(piece.slug)}>Remove</button></article>)}</div>
        <div className="enquiry-actions"><p>Your shortlist is ready. Send it to Alpha Jewellery to discuss the pieces you're interested in.</p><a className="button button-gold" href={INSTAGRAM} target="_blank" rel="noreferrer">Continue on Instagram <Arrow diagonal /></a><a className="text-link" href={FACEBOOK} target="_blank" rel="noreferrer">Contact on Facebook <Arrow diagonal /></a><button className="copy-button" type="button" onClick={() => navigator.clipboard?.writeText(message)}>Copy enquiry message</button></div>
      </> : <div className="empty-state"><h2>Your shortlist is empty.</h2><p>Save pieces from the collection to keep them together.</p><Link to="/shop" className="button button-black">Explore the collection <Arrow /></Link></div>}
    </main>
  );
}

function AboutPage() {
  return (
    <main id="main-content" className="about-page">
      <section className="about-hero">
        <div className="about-copy"><p className="eyebrow">ABOUT ALPHA JEWELLERY</p><h1>Details that<br /><em>stay with you.</em></h1><p>Jewellery is more than the finishing touch. It can hold a memory, mark a milestone or simply make an ordinary day feel like yours.</p></div>
        <div className="about-image"><img src={editorialSilver} alt="Editorial portrait featuring sculptural jewellery" /></div>
      </section>
      <section className="about-statement section-shell"><span className="intro-mark">A</span><div><p className="eyebrow">THE ALPHA POINT OF VIEW</p><h2>Find meaning<br />in the <em>details.</em></h2></div><p>Explore the collection, save the pieces that catch your eye and connect with Alpha Jewellery for more information about designs, availability and pricing.</p></section>
      <section className="about-banner"><img src={occasionBanner} alt="Alpha Jewellery occasion edit" /><div><p className="eyebrow">A PIECE FOR EVERY STORY</p><h2>Make it<br /><em>personal.</em></h2><Link to="/contact" className="button button-gold">Connect with us <Arrow /></Link></div></section>
    </main>
  );
}

function ContactPage() {
  return (
    <main id="main-content" className="contact-page section-shell">
      <div className="shop-hero"><div><p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p><h1>Let's connect<span>.</span></h1><p>For product enquiries, availability, pricing and custom requests, connect with Alpha Jewellery through our social channels.</p></div></div>
      <div className="contact-layout">
        <div className="contact-editorial"><img src={editorialStillLife} alt="Jewellery styled on natural stone" /><p className="eyebrow">ALPHA JEWELLERY · HARARE, ZIMBABWE</p><h2>Something caught<br />your <em>eye?</em></h2></div>
        <div className="contact-options">
          <a className="contact-option" href={INSTAGRAM} target="_blank" rel="noreferrer"><span className="contact-option-icon"><SocialMark type="instagram" /></span><span><small>FOLLOW AND MESSAGE</small><strong>Instagram</strong><em>@alphajewelleryzim</em></span><Arrow diagonal /></a>
          <a className="contact-option" href={FACEBOOK} target="_blank" rel="noreferrer"><span className="contact-option-icon"><SocialMark type="facebook" /></span><span><small>CONNECT WITH US</small><strong>Facebook</strong><em>Alpha Jewellery</em></span><Arrow diagonal /></a>
          <div className="contact-note"><p className="eyebrow">IN STORE</p><p>Visit Alpha Jewellery in Harare. For branch details and current opening hours, please check the latest information on our social profiles.</p></div>
        </div>
      </div>
    </main>
  );
}

function NotFoundPage() {
  return <main className="not-found"><p className="eyebrow">ALPHA JEWELLERY</p><h1>That page isn't here<span>.</span></h1><Link to="/shop" className="button button-black">Return to the collection <Arrow /></Link></main>;
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Link to="/"><img src={alphaLogo} alt="Alpha Jewellery" /></Link><p>Considered pieces.<br />Lasting impressions.</p><div className="footer-social"><a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram"><SocialMark type="instagram" /></a><a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook"><SocialMark type="facebook" /></a></div></div>
        <div className="footer-links"><p>Explore</p><Link to="/shop">Shop all</Link><Link to="/shop/earrings">Earrings</Link><Link to="/shop/necklaces">Necklaces</Link><Link to="/shop/rings">Rings</Link><Link to="/shop/bracelets">Bracelets</Link></div>
        <div className="footer-links"><p>Discover</p><Link to="/new-arrivals">New edit</Link><Link to="/about">Our story</Link><Link to="/contact">Contact</Link><Link to="/enquiry-list">Enquiry list</Link></div>
        <div className="footer-note"><p className="eyebrow">THE ALPHA EDIT</p><h2>Find your<br /><em>everyday piece.</em></h2><Link to="/shop" className="footer-link">Explore jewellery <Arrow /></Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Alpha Jewellery</span><span>Harare, Zimbabwe</span><span>Follow <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a> and <a href={FACEBOOK} target="_blank" rel="noreferrer">Facebook</a></span></div>
    </footer>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <EnquiryProvider>
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:category" element={<ShopPage />} />
          <Route path="/new-arrivals" element={<ShopPage newOnly />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/enquiry-list" element={<EnquiryListPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </EnquiryProvider>
    </BrowserRouter>
  );
}
