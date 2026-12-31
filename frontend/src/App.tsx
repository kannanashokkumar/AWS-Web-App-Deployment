import { useMemo, useState } from 'react';
import {
  CATEGORIES,
  SAMPLE_PROPERTIES,
  VERIFICATION_PILLARS,
  type ListingTab,
} from './data/mockData';

const TABS: { id: ListingTab; label: string }[] = [
  { id: 'BUY', label: 'Buy' },
  { id: 'RENT', label: 'Rent' },
  { id: 'LAND', label: 'Land & Plots' },
  { id: 'COMMERCIAL', label: 'Commercial' },
];

export function App() {
  const [activeTab, setActiveTab] = useState<ListingTab>('BUY');
  const [locationQuery, setLocationQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const filteredProperties = useMemo(() => {
    return SAMPLE_PROPERTIES.filter((item) => {
      const matchesTab =
        activeTab === 'BUY'
          ? item.listingType === 'SALE'
          : activeTab === 'RENT'
            ? item.listingType === 'RENT'
            : activeTab === 'LAND'
              ? item.category === 'LAND'
              : item.category === 'COMMERCIAL';

      const matchesQuery =
        locationQuery.trim() === '' ||
        item.location.toLowerCase().includes(locationQuery.toLowerCase()) ||
        item.title.toLowerCase().includes(locationQuery.toLowerCase()) ||
        item.surveyNumber.toLowerCase().includes(locationQuery.toLowerCase());

      return matchesTab && matchesQuery;
    });
  }, [activeTab, locationQuery]);

  const toggleWishlist = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div>
      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand">
            <span className="brand-badge">TV</span>
            <span>TerraVerify</span>
          </a>

          <nav className="nav-links" aria-label="Main Navigation">
            <a href="#listings">Buy</a>
            <a href="#listings">Rent</a>
            <a href="#categories">Land &amp; Plots</a>
            <a href="#categories">Commercial</a>
            <a href="#verification">Verification</a>
          </nav>

          <div className="nav-actions">
            <button type="button" className="btn btn-outline">
              Sign In
            </button>
            <button type="button" className="btn btn-primary">
              + List Property
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container">
            <span className="hero-badge">Stage 1 Layout · AWS-Ready Architecture</span>
            <h1>Buy, Sell &amp; Rent Verified Properties with Confidence</h1>
            <p>
              Discover document-verified land plots, residential homes, commercial spaces, and
              managed rentals — complete with survey number records, transparent offers, and
              secure payments.
            </p>

            <div className="search-panel">
              <div className="search-tabs" role="tablist" aria-label="Property Listing Type">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <form
                className="search-form"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search city, locality, or survey number (e.g. Chennai, 142/3A)"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                />
                <select className="search-input" defaultValue="ALL" aria-label="Property Category">
                  <option value="ALL">All Categories</option>
                  <option value="LAND">Land &amp; Plots</option>
                  <option value="RESIDENTIAL">Residential</option>
                  <option value="COMMERCIAL">Commercial</option>
                </select>
                <select className="search-input" defaultValue="ANY" aria-label="Budget Range">
                  <option value="ANY">Any Budget</option>
                  <option value="LOW">Under ₹50 Lakh</option>
                  <option value="MID">₹50L – ₹1.5 Cr</option>
                  <option value="HIGH">Above ₹1.5 Cr</option>
                </select>
                <button type="submit" className="btn btn-primary">
                  Search
                </button>
              </form>
            </div>
          </div>
        </section>

        <section id="categories" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Explore by Category</h2>
                <p>Built for land transactions, residential living, commercial leasing &amp; rentals.</p>
              </div>
            </div>

            <div className="grid-4">
              {CATEGORIES.map((category) => (
                <article key={category.id} className="card category-card">
                  <h3>{category.title}</h3>
                  <p>{category.subtitle}</p>
                  <span className="category-count">{category.count}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="listings" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Featured Properties ({activeTab})</h2>
                <p>Preview listings demonstrating Stage 1 layout and Stage 7–8 discovery badges.</p>
              </div>
              <span className="property-meta">Wishlist saved: {savedIds.length}</span>
            </div>

            {filteredProperties.length === 0 ? (
              <div className="empty-state">
                No sample properties match your current tab/search. Try clearing the search box.
              </div>
            ) : (
              <div className="grid-4">
                {filteredProperties.map((property) => {
                  const isSaved = savedIds.includes(property.id);
                  return (
                    <article key={property.id} className="property-card">
                      <div className="property-media" style={{ background: property.accent }}>
                        <span className="pill">{property.category}</span>
                        <span
                          className={`status-pill ${
                            property.verified ? 'status-verified' : 'status-pending'
                          }`}
                        >
                          {property.verified ? 'Verified' : 'Pending Review'}
                        </span>
                      </div>

                      <div className="property-body">
                        <div className="property-price">{property.priceLabel}</div>
                        <h3 className="property-title">{property.title}</h3>
                        <p className="property-location">{property.location}</p>
                        <p className="property-meta">
                          {property.areaLabel} · {property.meta}
                        </p>

                        <div className="property-footer">
                          <span className="survey-code">{property.surveyNumber}</span>
                          <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => toggleWishlist(property.id)}
                          >
                            {isSaved ? 'Saved' : 'Save'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section id="verification" className="section trust-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Built-In Trust &amp; Verification</h2>
                <p>Core pillars backed by our Prisma database schema across Stages 2–12.</p>
              </div>
            </div>

            <div className="grid-4">
              {VERIFICATION_PILLARS.map((pillar) => (
                <article key={pillar.title} className="trust-card">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 TerraVerify — Real Estate &amp; Property Management Platform</span>
          <span>Stage 1 Complete · Ready for Stage 2 Authentication</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
