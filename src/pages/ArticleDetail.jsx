import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCalendar, FiClock, FiCheckCircle } from "react-icons/fi";
import { articles, getArticleBySlug } from "../data/articles";
import "./ArticleDetail.css";

const image = (id, width = 1400) =>
  typeof id === "string" && id.startsWith("photo-")
    ? `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=88`
    : id;

export default function ArticleDetail() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);
  const remaining = articles.filter((entry) => entry.slug !== slug);

  useEffect(() => {
    document.documentElement.classList.add("article-light-theme");
    return () => {
      document.documentElement.classList.remove("article-light-theme");
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!article) {
    return (
      <main className="article-page article-not-found">
        <span className="article-eyebrow">KNOWLEDGE HUB</span>
        <h1>Article not found</h1>
        <p>This article may have moved or is no longer available.</p>
        <Link to="/#insights" className="article-back"><FiArrowLeft /> Back to articles</Link>
      </main>
    );
  }

  return (
    <main className="article-page">
      <div className="article-breadcrumb">
        <Link to="/">Home</Link><span>/</span><Link to="/projectKnowledgehub#knowledge">Knowledge Hub</Link><span>/</span><b>{article.category}</b>
      </div>

      <header className="article-hero">
        <div className="article-hero-copy">
          <span className="article-eyebrow">{article.category}</span>
          <h1>{article.title}</h1>
          {article.englishTitle && <p className="article-subtitle">{article.englishTitle}</p>}
          <p>{article.excerpt}</p>
          <div className="article-meta">
            <span><FiCalendar /> {article.date}</span>
            <span><FiClock /> {article.readTime}</span>
            {article.author && <span>{article.author}</span>}
          </div>
        </div>
        <div className="article-hero-image">
          <img src={image(article.photo)} alt={article.title} />
        </div>
      </header>

      <div className="article-layout">
        <article className="article-content">
          <p className="article-intro">{article.intro}</p>
          {article.sections.map((section, index) => (
            <section className="article-content-section" key={section.heading}>
              <span className="article-section-number">{String(index + 1).padStart(2, "0")}</span>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
              {section.points?.length > 0 && (
                <ul>
                  {section.points.map((point) => <li key={point}><FiCheckCircle />{point}</li>)}
                </ul>
              )}
              {section.tables?.map((tbl, tIdx) => (
                <div className="article-table-wrap" key={tIdx}>
                  <table className="article-table">
                    <thead>
                      <tr>
                        {tbl.headers.map((h, hIdx) => <th key={hIdx}>{h}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => <td key={cIdx}>{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </section>
          ))}
          {article.faqs?.length > 0 && (
            <section className="article-faqs">
              <h2>वारंवार विचारले जाणारे प्रश्न (FAQs)</h2>
              <div className="article-faq-list">
                {article.faqs.map((faq, fIdx) => (
                  <div className="article-faq-item" key={fIdx}>
                    <h3>{faq.q}</h3>
                    <p>{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          <div className="article-conclusion">
            <span>KEY TAKEAWAY</span>
            <p>{article.conclusion}</p>
          </div>
          <Link to="/#insights" className="article-back"><FiArrowLeft /> Back to Home</Link>
        </article>

        <aside className="article-sidebar">
          <div className="article-sidebar-card">
            <span className="article-sidebar-icon"><FiCheckCircle /></span>
            <h3>Keep learning with Deccan Greens</h3>
            <p>Explore practical knowledge, training and resources for better growing decisions.</p>
            <Link to="/ASD?tab=courses">Explore learning resources <FiArrowUpRight /></Link>
            <Link to="/contact">Talk to our team <FiArrowUpRight /></Link>
          </div>
        </aside>
      </div>

      <section className="article-more">
        <div className="article-more-heading">
          <div><span className="article-eyebrow">KEEP EXPLORING</span><h2>More Articles & Insights</h2><p>Continue learning with more from Deccan Greens.</p></div>
          <Link to="/projectKnowledgehub#knowledge">Visit Knowledge Hub <FiArrowRight /></Link>
        </div>
        <div className="article-more-grid">
          {remaining.map((entry) => (
            <article className="article-more-card" key={entry.slug}>
              <Link to={`/articles/${entry.slug}`} className="article-more-image">
                <img src={image(entry.photo, 650)} alt={entry.title} loading="lazy" />
              </Link>
              <div className="article-more-copy">
                <span>{entry.category}</span>
                <h3><Link to={`/articles/${entry.slug}`}>{entry.title}</Link></h3>
                <p>{entry.excerpt}</p>
                <Link className="article-read-link" to={`/articles/${entry.slug}`}>Read Article <FiArrowUpRight /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
