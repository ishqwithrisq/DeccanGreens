import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiBookOpen, FiCheckCircle, FiClock, FiMail, FiPackage, FiUsers } from "react-icons/fi";
import { courses, products, ebooks, CoursePurchaseModal, ProductPurchaseModal, EbookPurchaseModal } from "./ASD";
import "./AcademyDetail.css";

const collections = { courses, products, ebooks };

const slugify = (value = "") =>
  value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "item";

function DetailCard({ item, type, onBuy }) {
  const title = item.englishTitle || item.title;
  return (
    <article className={`ad-related-card ${type === "products" ? "ad-related-card--product" : ""}`}>
      <img src={item.image} alt={item.title} loading="lazy" />
      <div className="ad-related-copy">
        <span>{item.tag}</span>
        <h3>{item.title}</h3>
        {item.price && <div className="ad-related-price">{item.price}</div>}
        <p>{item.description}</p>
        <div className="ad-related-actions">
          <button type="button" className="ad-related-buy" onClick={() => onBuy(item, type)}>
            Buy Now <FiArrowUpRight />
          </button>
          <Link className="ad-related-explore" to={`/academy/${type}/${slugify(title)}`}>
            Explore <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </article>
  );
}

function BulletSection({ title, items, icon: Icon = FiCheckCircle }) {
  if (!items?.length) return null;
  return (
    <section className={`ad-content-section ${title.includes("Benefits") ? "ad-benefits-section" : title.includes("Enroll") || title.includes("For?") ? "ad-audience-section" : "ad-bullet-section"}`}>
      <div className="ad-section-heading">
        <span><Icon /></span>
        <div><small>DISCOVER MORE</small><h2>{title}</h2></div>
      </div>
      <div className="ad-bullet-grid">
        {items.map((item, index) => (
          <div className="ad-bullet" key={`${item}-${index}`}>
            <FiCheckCircle /><span>{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function AcademyDetail() {
  const { type, slug } = useParams();
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedEbook, setSelectedEbook] = useState(null);

  const handleBuyNow = (entry, entryType = type) => {
    if (entryType === "courses") {
      setSelectedCourse(entry);
      return;
    }
    if (entryType === "ebooks") {
      setSelectedEbook(entry);
      return;
    }
    setSelectedProduct(entry);
  };

  const list = collections[type];
  const item = list?.find((entry) => [entry.englishTitle, entry.title, entry.slug].filter(Boolean).some((candidate) => slugify(candidate) === slug));

  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [type, slug]);

  // Curriculum is fully visible on desktop and collapsible on mobile.
  useEffect(() => {
    const syncCurriculum = () => {
      const isMobile = window.matchMedia("(max-width: 650px)").matches;
      document.querySelectorAll(".ad-module").forEach((card, index) => {
        card.open = isMobile ? index === 0 : true;
      });
    };
    syncCurriculum();
    window.addEventListener("resize", syncCurriculum);
    return () => window.removeEventListener("resize", syncCurriculum);
  }, [type, slug]);

  if (!item) {
    return (
      <main className="ad-page ad-not-found">
        <h1>We couldn't find that item.</h1>
        <p>It may have been moved or is no longer available.</p>
        <Link to="/ASD?tab=courses" className="ad-primary-btn"><FiArrowLeft /> Back to Academy & Store</Link>
      </main>
    );
  }

  const typeLabel = type === "courses" ? "Training Course" : type === "products" ? "Agricultural Product" : "Digital E-book";
  const heading = item.englishTitle || item.title;
  const related = list.filter((entry) => entry !== item).slice(0, 4);
  const isCourse = type === "courses";
  const isEbook = type === "ebooks";
  const ctaText = isCourse ? "Enquire About This Course" : isEbook ? "Get This E-book" : "Enquire About This Product";
  const contactSubject = encodeURIComponent(`Enquiry about ${heading}`);
  const contactBody = encodeURIComponent(`Hello Deccan Greens,\n\nI would like to know more about: ${heading}.\nPlease share the details and next steps.\n\nThank you.`);
  const contactHref = `mailto:hello@deccangreens.com?subject=${contactSubject}&body=${contactBody}`;

  return (
    <main className="ad-page">
      <div className="ad-breadcrumb">
        <Link to="/">Home</Link><span>/</span><Link to={`/ASD?tab=${type}`}>Academy & Store</Link><span>/</span><b>{typeLabel}</b>
      </div>

      <section className="ad-hero">
        <div className="ad-hero-copy">
          <span className="ad-eyebrow">{typeLabel} <i /> {item.tag}</span>
          <h1>{heading}</h1>
          {item.englishTitle && item.title !== item.englishTitle && <p className="ad-native-title">{item.title}</p>}
          {item.subtitle && <h2>{item.subtitle}</h2>}
          {item.tagline && <p className="ad-tagline">{item.tagline}</p>}
          {item.price && <p className="ad-price">{item.price}</p>}
          <p className="ad-intro">{item.description}</p>
          <div className="ad-hero-actions">
            <button type="button" className="ad-primary-btn" onClick={() => handleBuyNow(item, type)}>Buy Now <FiArrowUpRight /></button>
            <Link to={`/ASD?tab=${type}`} className="ad-back-link"><FiArrowLeft /> Back to {type === "ebooks" ? "E-books" : type}</Link>
          </div>
          <div className="ad-trust-row">
            <span><FiCheckCircle /> Practical knowledge</span>
            <span><FiUsers /> Deccan Greens guidance</span>
          </div>
        </div>
        <div className={`ad-cover-wrap ${isEbook ? "ad-book-cover" : ""}`}>
          <div className="ad-cover-glow" />
          <img src={item.image} alt={`${heading} cover`} />
          <span className="ad-cover-caption">{isCourse ? "LEARN WITH DECCAN GREENS" : isEbook ? "YOUR DIGITAL LEARNING GUIDE" : "GROW WITH CONFIDENCE"}</span>
        </div>
      </section>

      <section className="ad-overview">
        <div className="ad-overview-main">
          <span className="ad-eyebrow">OVERVIEW</span>
          <h2>{isCourse ? "About This Course" : isEbook ? "About This E-book" : "Product Overview"}</h2>
          <p>{item.about || item.description}</p>
          {item.note && <p className="ad-product-note">{item.note}</p>}
          {item.why && <div className="ad-why"><b>Why choose this learning resource?</b><p>{item.why}</p></div>}
        </div>
        <aside className="ad-quick-facts">
          <span className="ad-fact-icon">{isCourse ? <FiBookOpen /> : isEbook ? <FiBookOpen /> : <FiPackage />}</span>
          <h3>At a glance</h3>
          <div className="ad-fact-row"><small>Category</small><b>{item.tag}</b></div>
          {item.price && <div className="ad-fact-row"><small>Price</small><b>{item.price}</b></div>}
          <div className="ad-fact-row"><small>Offered by</small><b>Deccan Greens</b></div>
          {item.details?.slice(0, 4).map((detail, index) => (
            <div className="ad-fact-row" key={`${detail}-${index}`}><small>Details</small><b>{detail}</b></div>
          ))}
          {!isCourse && !isEbook && <p className="ad-fact-note">For product specifications, availability and pricing, please contact our team.</p>}
        </aside>
      </section>

      {isCourse && item.modules?.length > 0 && (
        <section className="ad-content-section ad-curriculum">
          <div className="ad-section-heading">
            <span><FiBookOpen /></span>
            <div><small>COURSE CONTENT</small><h2>What You Will Learn</h2><p>Explore the topics and learning areas covered in this programme.</p></div>
          </div>
          <div className="ad-module-grid">
            {item.modules.map((module, index) => (
              <details className="ad-module" key={`${module.heading}-${index}`} open={index === 0}>
                <summary>
                  <span className="ad-module-number">{String(index + 1).padStart(2, "0")}</span>
                  <b>{module.heading}</b>
                  <span className="ad-module-count">{module.items?.length || 0} topics</span>
                  <span className="ad-module-chevron" aria-hidden="true"><FiArrowRight /></span>
                </summary>
                <ul>{module.items?.map((topic, i) => <li key={`${topic}-${i}`}>{topic}</li>)}</ul>
              </details>
            ))}
          </div>
        </section>
      )}

      {isEbook && <BulletSection title="What You Will Explore" items={item.topics} icon={FiBookOpen} />}
      <BulletSection title={isCourse ? "Key Benefits of This Course" : isEbook ? "Key Benefits" : "Key Features & Benefits"} items={item.benefits || (type === "products" ? [item.description] : [])} />
      {item.outcomes && <BulletSection title="Learning Outcomes" items={item.outcomes} icon={FiCheckCircle} />}
      {item.audience && <BulletSection title={isCourse ? "Who Should Enroll?" : isEbook ? "Who Is This For?" : "Suitable Applications"} items={item.audience} icon={FiUsers} />}
      {item.packingList && <BulletSection title="Goods Packing List" items={item.packingList} icon={FiPackage} />}
      {item.livestockCapacity && <BulletSection title="Approximate Livestock Feeding Capacity" items={item.livestockCapacity} icon={FiCheckCircle} />}
      {item.resources && <BulletSection title="Included Learning Resources" items={item.resources} icon={FiBookOpen} />}

      {item.details?.length > 0 && (
        <section className="ad-details-band">
          <span className="ad-eyebrow">{isCourse ? "PROGRAMME INFORMATION" : isEbook ? "RESOURCE INFORMATION" : "SPECIFICATIONS"}</span>
          <h2>{isCourse ? "Course Details" : isEbook ? "Additional Information" : "Technical Specifications"}</h2>
          <div className="ad-detail-pills">{item.details.map((detail, index) => <span key={`${detail}-${index}`}><FiCheckCircle />{detail}</span>)}</div>
        </section>
      )}

      {related.length > 0 && (
        <section className="ad-related">
          <div className="ad-related-heading">
            <div><span className="ad-eyebrow">KEEP EXPLORING</span><h2>More {type === "courses" ? "Courses" : type === "products" ? "Products" : "E-books"}</h2><p>Discover more from Deccan Greens.</p></div>
            <Link to={`/ASD?tab=${type}`}>View all <FiArrowRight /></Link>
          </div>
          <div className="ad-related-grid">
            {related.map((entry) => <DetailCard key={entry.title} item={entry} type={type} onBuy={handleBuyNow} />)}
          </div>
        </section>
      )}

      <section className="ad-bottom-cta">
        <div>
          <span className="ad-eyebrow">LET'S GROW TOGETHER</span>
          <h2>{isCourse ? "Ready to build practical skills?" : isEbook ? "Take the next step in your learning journey." : "Looking for the right growing solution?"}</h2>
          <p>Connect with the Deccan Greens team for more information and guidance.</p>
        </div>
        <button type="button" className="ad-primary-btn" onClick={() => handleBuyNow(item, type)}>Buy Now <FiArrowUpRight /></button>
      </section>

      {selectedCourse && <CoursePurchaseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />}
      {selectedProduct && <ProductPurchaseModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
      {selectedEbook && <EbookPurchaseModal ebook={selectedEbook} onClose={() => setSelectedEbook(null)} />}
    </main>
  );
}
