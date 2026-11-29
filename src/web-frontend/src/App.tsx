import { useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  CircleCheck,
  ExternalLink,
  Menu,
  Search,
  Share2,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { creators } from "./data";
import type { Creator } from "./types";
import { useI18n } from "./i18n";

function Header() {
  const { locale, setLocale, t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function search(event: React.FormEvent) {
    event.preventDefault();
    navigate(`/explore${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
    setSearchOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="CreatorPedia">
          <span className="brand-mark">C</span>
          <span>CreatorPedia</span>
        </Link>
        <nav className="desktop-nav" aria-label={t("nav.main")}>
          <NavLink to="/explore">{t("nav.explore")}</NavLink>
          <a href="/#categories">{t("nav.categories")}</a>
          <a href="/#about">{t("nav.about")}</a>
        </nav>
        <div className="header-actions">
          {searchOpen ? (
            <form className="header-search" onSubmit={search}>
              <Search size={16} />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("search.placeholder")}
                aria-label={t("search.creators")}
              />
              <button type="button" onClick={() => setSearchOpen(false)} aria-label={t("search.close")}>
                <X size={16} />
              </button>
            </form>
          ) : (
            <button className="icon-button" onClick={() => setSearchOpen(true)} aria-label={t("search.open")}>
              <Search size={19} />
            </button>
          )}
          <button
            className="language-button"
            type="button"
            title={t("search.toggleLanguage")}
            aria-label={t("search.toggleLanguage")}
            onClick={() => setLocale(locale === "zh-TW" ? "en" : "zh-TW")}
          >
            {locale === "zh-TW" ? "繁" : "EN"}
          </button>
          <Link className="submit-button" to="/explore">{t("nav.submitEdit")}</Link>
          <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={t("nav.mobile")}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="mobile-nav" aria-label={t("nav.mobile")}>
          <NavLink to="/explore" onClick={() => setMenuOpen(false)}>{t("nav.explore")}</NavLink>
          <a href="/#categories" onClick={() => setMenuOpen(false)}>{t("nav.categories")}</a>
          <a href="/#about" onClick={() => setMenuOpen(false)}>{t("nav.about")}</a>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <Link className="brand footer-brand" to="/">
            <span className="brand-mark">C</span>
            <span>CreatorPedia</span>
          </Link>
          <p>{t("footer.tagline")}</p>
        </div>
        <div className="footer-links">
          <a href="#about">{t("footer.about")}</a>
          <a href="#guidelines">{t("footer.guidelines")}</a>
          <a href="#privacy">{t("footer.privacy")}</a>
          <a href="#contact">{t("footer.contact")}</a>
        </div>
        <p className="copyright">© 2026 CreatorPedia</p>
      </div>
    </footer>
  );
}

function CreatorCard({ creator, compact = false }: { creator: Creator; compact?: boolean }) {
  const { t } = useI18n();
  return (
    <Link className={`creator-card ${compact ? "creator-card-compact" : ""}`} to={`/creator/${creator.slug}`}>
      <div className="creator-card-image">
        <img src={creator.avatarUrl} alt="" />
        {creator.status === "PUBLISHED" && <span className="verified-dot" title={t("creator.published")}><CircleCheck size={14} /></span>}
      </div>
      <div className="creator-card-body">
        <p className="eyebrow">{t(`creator.category.${creator.category}`)}</p>
        <h3>{creator.primaryName}</h3>
        <p className="creator-meta">
          {t(`creator.country.${creator.nationality}`)} · {creator.articleLength.split(" ")[0]} {t("creator.read")}
        </p>
      </div>
      <ArrowRight className="card-arrow" size={18} />
    </Link>
  );
}

function HomePage() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    navigate(`/explore${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  };

  const categories = [
    ["Gaming", "1,284"],
    ["Lifestyle", "942"],
    ["Comedy", "1,106"],
    ["Technology", "768"],
    ["Music", "623"],
    ["Education", "451"],
  ];

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="kicker"><span /> {t("hero.kicker")}</p>
          <h1>{t("hero.titleLine1")}<br /><em>{t("hero.titleLine2")}</em></h1>
          <p className="hero-deck">{t("hero.deck")}</p>
          <form className="hero-search" onSubmit={submitSearch}>
            <Search size={20} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("search.hero")}
              aria-label={t("search.creators")}
            />
            <button type="submit">{t("search.submit")} <ArrowRight size={16} /></button>
          </form>
          <div className="hero-suggestions">
            <span>{t("search.popular")}</span>
            {["MrBeast", "Emma Chamberlain", "Mark Rober"].map((name) => (
              <button key={name} onClick={() => navigate(`/explore?q=${encodeURIComponent(name)}`)}>{name}</button>
            ))}
          </div>
        </div>
        <div className="hero-visual" aria-label={t("network.preview")}>
          <div className="hero-grid" />
          <div className="network-line line-one" />
          <div className="network-line line-two" />
          <div className="network-person person-main">
            <img src={creators[0].avatarUrl} alt="Marques Brownlee" />
            <span>Marques Brownlee</span>
          </div>
          <div className="network-person person-two">
            <img src={creators[1].avatarUrl} alt="Emma Chamberlain" />
          </div>
          <div className="network-person person-three">
            <img src={creators[3].avatarUrl} alt="Joe Rogan" />
          </div>
          <div className="network-person person-four">
            <img src={creators[5].avatarUrl} alt="Khaby Lame" />
          </div>
          <div className="network-label">{t("network.relationship").split("\n").map((line) => <span key={line}>{line}<br /></span>)}</div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("featured.eyebrow")}</p>
            <h2>{t("featured.title")}</h2>
          </div>
          <Link className="text-link" to="/explore">{t("featured.viewAll")} <ArrowRight size={16} /></Link>
        </div>
        <div className="featured-grid">
          {creators.slice(0, 3).map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      </section>

      <section className="categories-section" id="categories">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("categories.eyebrow")}</p>
            <h2>{t("categories.title")}</h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map(([name, count], index) => (
            <Link key={name} className="category-card" to={`/explore?category=${encodeURIComponent(name)}`}>
              <span className="category-number">0{index + 1}</span>
              <div>
                <h3>{t(`creator.category.${name}`)}</h3>
                <p>{count} {t("creator.countSuffix")}</p>
              </div>
              <ArrowRight size={18} />
            </Link>
          ))}
        </div>
      </section>

      <section className="recent-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("recent.eyebrow")}</p>
            <h2>{t("recent.title")}</h2>
          </div>
          <Link className="text-link" to="/explore">{t("recent.browse")} <ArrowRight size={16} /></Link>
        </div>
        <div className="recent-layout">
          <div className="recent-list">
            {creators.slice(3).map((creator) => (
              <CreatorCard key={creator.id} creator={creator} compact />
            ))}
          </div>
          <aside className="network-callout" id="about">
            <p className="eyebrow">{t("network.behind")}</p>
            <h3>{t("network.title")}</h3>
            <p>{t("network.deck")}</p>
            <div className="mini-network">
              {creators.slice(0, 4).map((creator, index) => (
                <img key={creator.id} className={`mini-node mini-node-${index}`} src={creator.avatarUrl} alt="" />
              ))}
              <span className="mini-line mini-line-one" />
              <span className="mini-line mini-line-two" />
            </div>
            <Link className="outline-button" to="/explore">{t("network.explore")} <ArrowRight size={16} /></Link>
          </aside>
        </div>
      </section>

      <section className="principles" id="guidelines">
        <div>
          <span>01</span>
          <h3>{t("principle.1.title")}</h3>
          <p>{t("principle.1.text")}</p>
        </div>
        <div>
          <span>02</span>
          <h3>{t("principle.2.title")}</h3>
          <p>{t("principle.2.text")}</p>
        </div>
        <div>
          <span>03</span>
          <h3>{t("principle.3.title")}</h3>
          <p>{t("principle.3.text")}</p>
        </div>
      </section>
    </main>
  );
}

function ExplorePage() {
  const { t } = useI18n();
  const params = new URLSearchParams(window.location.search);
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState(params.get("category") ?? "All");
  const [sort, setSort] = useState("recent");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    return creators
      .filter((creator) => category === "All" || creator.category === category)
      .filter((creator) => {
        const haystack = `${creator.primaryName} ${creator.aliases.join(" ")} ${creator.category}`.toLowerCase();
        return haystack.includes(query.toLowerCase());
      })
      .sort((a, b) => sort === "name" ? a.primaryName.localeCompare(b.primaryName) : b.updatedAt.localeCompare(a.updatedAt));
  }, [category, query, sort]);

  const categories = ["All", "Gaming", "Lifestyle", "Comedy", "Technology", "Music", "Education"];

  return (
    <main className="explore-page">
      <div className="explore-heading">
        <p className="eyebrow">{t("explore.eyebrow")}</p>
        <h1>{t("explore.title")}</h1>
        <p>{creators.length * 1000 + filtered.length} {t("explore.indexed")}</p>
      </div>
      <div className="explore-toolbar">
        <div className="directory-search">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("search.placeholder")} aria-label={t("search.creators")} />
        </div>
        <button className="filter-button" onClick={() => setFiltersOpen(!filtersOpen)}>
          <SlidersHorizontal size={17} /> {t("explore.filters")}
        </button>
        <label className="sort-control">
          <span>{t("explore.sort")}</span>
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="recent">{t("explore.recent")}</option>
            <option value="name">{t("explore.name")}</option>
          </select>
          <ChevronDown size={14} />
        </label>
      </div>
      <div className={`explore-layout ${filtersOpen ? "filters-visible" : ""}`}>
        <aside className="filters">
          <p className="filter-title">{t("explore.category")}</p>
          {categories.map((item) => (
            <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>
              <span>{item === "All" ? t("explore.all") : t(`creator.category.${item}`)}</span>
              <span>{item === "All" ? creators.length : creators.filter((creator) => creator.category === item).length}</span>
            </button>
          ))}
        </aside>
        <section className="directory-results" aria-live="polite">
          <p className="result-count">{filtered.length} {t("explore.results")}</p>
          {filtered.length > 0 ? (
            <div className="directory-grid">
              {filtered.map((creator) => <CreatorCard key={creator.id} creator={creator} />)}
            </div>
          ) : (
            <div className="empty-state">
              <h2>{t("explore.emptyTitle")}</h2>
              <p>{t("explore.emptyText")}</p>
              <button className="outline-button" onClick={() => { setQuery(""); setCategory("All"); }}>{t("explore.clear")}</button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function ProfilePage() {
  const { locale, t } = useI18n();
  const { slug } = useParams();
  const creator = creators.find((item) => item.slug === slug);
  const [tab, setTab] = useState("Overview");

  if (!creator) {
    return (
      <main className="not-found">
        <p className="eyebrow">404</p>
        <h1>{t("profile.404")}</h1>
        <Link className="outline-button" to="/explore">{t("profile.back")}</Link>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <section className="profile-hero" style={{ "--cover": `url(${creator.coverUrl})` } as React.CSSProperties}>
        <div className="profile-cover" />
        <div className="profile-intro">
          <img className="profile-avatar" src={creator.avatarUrl} alt={creator.primaryName} />
          <div>
            <div className="profile-name-row">
              <h1>{creator.primaryName}</h1>
              {creator.status === "PUBLISHED" && <CircleCheck size={20} />}
            </div>
            <p>{creator.aliases.join(" · ")}</p>
            <div className="profile-facts">
              <span>{t(`creator.category.${creator.category}`)}</span>
              <span>{t(`creator.country.${creator.nationality}`)}</span>
              <span>{t("profile.updated")} {creator.updatedAt}</span>
            </div>
          </div>
          <button className="share-button" aria-label={t("profile.shareLabel")}><Share2 size={17} /> {t("profile.share")}</button>
        </div>
      </section>

      <nav className="profile-tabs" aria-label={t("profile.sections")}>
        {["Overview", "Timeline", "Media", "Relationships"].map((item) => (
          <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>
            {t(`profile.${item.toLowerCase()}`)}
            {item === "Timeline" && <span>{creator.milestones.length}</span>}
          </button>
        ))}
      </nav>

      {tab === "Overview" && (
        <div className="profile-layout">
          <article className="profile-main">
            <p className="eyebrow">{t("profile.profile")}</p>
            <h2>{t("profile.about")}</h2>
            <p className="profile-bio">{creator.bio}</p>
            <div className="profile-details">
              <div><span>{t("profile.born")}</span><strong>{creator.birthDate}</strong></div>
              <div><span>{t("profile.nationality")}</span><strong>{t(`creator.country.${creator.nationality}`)}</strong></div>
              <div><span>{t("profile.category")}</span><strong>{t(`creator.category.${creator.category}`)}</strong></div>
            </div>
            <div className="profile-section-heading">
              <h2>{t("profile.career")}</h2>
              <button onClick={() => setTab("Timeline")}>{t("profile.fullTimeline")} <ArrowRight size={15} /></button>
            </div>
            {creator.milestones.length ? (
              <div className="timeline-preview">
                {creator.milestones.slice(0, 3).map((event) => (
                  <a key={event.id} href={event.referenceUrl} target="_blank" rel="noreferrer" className="timeline-item">
                    <time>{event.eventDate}</time>
                    <div>
                      <span>{t(`milestone.${event.category}`)}</span>
                      <h3>{event.title}</h3>
                      <p>{event.description}</p>
                    </div>
                    <ExternalLink size={15} />
                  </a>
                ))}
              </div>
            ) : (
              <p className="muted">{t("profile.noMilestones")}</p>
            )}
          </article>
          <aside className="profile-sidebar">
            <section>
              <p className="eyebrow">{t("profile.social")}</p>
              {creator.socialAccounts.map((account) => (
                <a key={`${account.platform}-${account.handle}`} href={account.profileUrl} target="_blank" rel="noreferrer">
                  <span className={`platform-icon platform-${account.platform.toLowerCase()}`}>{account.platform.slice(0, 1)}</span>
                  <div><strong>{account.platform}</strong><span>{account.handle}</span></div>
                  <span className="follower-count">{account.followerCount}</span>
                  <ExternalLink size={14} />
                </a>
              ))}
            </section>
            <section>
              <p className="eyebrow">{t("profile.relationship")}</p>
              {creator.relationships.length ? creator.relationships.map((relationship) => (
                relationship.targetCreatorId && relationship.targetSlug ? (
                  <Link key={relationship.id} to={`/creator/${relationship.targetSlug}`} className="relationship-row">
                    {relationship.avatarUrl ? <img src={relationship.avatarUrl} alt="" /> : <span className="initial-node">{relationship.targetName.slice(0, 1)}</span>}
                    <div><strong>{relationship.targetName}</strong><span>{t(`relationship.${relationship.relationType}`)}</span></div>
                  </Link>
                ) : (
                  <div key={relationship.id} className="relationship-row private-node">
                    <span className="initial-node">{locale === "zh-TW" ? "私" : "P"}</span>
                    <div><strong>{relationship.targetName === "Private partner" ? t("profile.privatePartner") : relationship.targetName}</strong><span>{t(`relationship.${relationship.relationType}`)}</span></div>
                  </div>
                )
              )) : <p className="muted">{t("profile.noRelationships")}</p>}
            </section>
          </aside>
        </div>
      )}

      {tab === "Timeline" && (
        <div className="tab-panel">
          <p className="eyebrow">{t("profile.career")}</p>
          <h2>{t("profile.timeline")}</h2>
          {creator.milestones.length ? creator.milestones.map((event) => (
            <a key={event.id} className="full-timeline-item" href={event.referenceUrl} target="_blank" rel="noreferrer">
              <time>{event.eventDate}</time><span>{t(`milestone.${event.category}`)}</span><h3>{event.title}</h3><p>{event.description}</p><ExternalLink size={16} />
            </a>
          )) : <p className="muted">{t("profile.noMilestones")}</p>}
        </div>
      )}

      {tab === "Media" && (
        <div className="tab-panel">
          <p className="eyebrow">{t("profile.archive")}</p>
          <h2>{t("profile.gallery")}</h2>
          {creator.media.length ? (
            <div className="media-grid">
              {creator.media.map((asset) => (
                <figure key={asset.id}>
                  <img src={asset.imageUrl} alt={asset.caption} />
                  <figcaption><strong>{asset.caption}</strong><span>{asset.takenDate}</span><small>{t("profile.source")} {asset.sourceCredit}</small></figcaption>
                </figure>
              ))}
            </div>
          ) : <p className="muted">{t("profile.noMedia")}</p>}
        </div>
      )}

      {tab === "Relationships" && (
        <div className="tab-panel relationships-panel">
          <p className="eyebrow">{t("profile.knowledge")}</p>
          <h2>{t("profile.relationships")}</h2>
          {creator.relationships.length ? (
            <div className="relationship-grid">
              {creator.relationships.map((relationship) => (
                relationship.targetCreatorId && relationship.targetSlug ? (
                  <Link key={relationship.id} to={`/creator/${relationship.targetSlug}`} className="relationship-card">
                    {relationship.avatarUrl && <img src={relationship.avatarUrl} alt="" />}
                    <strong>{relationship.targetName}</strong>
                    <span>{t(`relationship.${relationship.relationType}`)}</span>
                  </Link>
                ) : (
                  <div key={relationship.id} className="relationship-card private-node">
                    <span className="initial-node">{locale === "zh-TW" ? "私" : "P"}</span>
                    <strong>{relationship.targetName === "Private partner" ? t("profile.privatePartner") : relationship.targetName}</strong>
                    <span>{t(`relationship.${relationship.relationType}`)}</span>
                  </div>
                )
              ))}
            </div>
          ) : <p className="muted">{t("profile.noRelationships")}</p>}
        </div>
      )}
    </main>
  );
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/creator/:slug" element={<ProfilePage />} />
        <Route path="*" element={<ExplorePage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
