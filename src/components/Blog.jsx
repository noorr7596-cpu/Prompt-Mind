
import "./Blog.css";

import webBlog from "../assets/blog-web.png";
import aiBlog from "../assets/blog-ai.png";
import designBlog from "../assets/blog-design.png";

function Blog() {
  const articles = [
    {
      category: "WEB DEVELOPMENT",
      title: "5 Essential Skills Every Beginner Web Developer Should Learn",
      description:
        "Discover the most important skills you need to start your journey in web development.",
      date: "December 10, 2026",
      image: webBlog,
    },
    {
      category: "ARTIFICIAL INTELLIGENCE",
      title: "How AI Is Changing the Future of Education",
      description:
        "Explore how artificial intelligence is transforming modern learning experiences.",
      date: "December 12, 2026",
      image: aiBlog,
    },
    {
      category: "GRAPHIC DESIGN",
      title: "7 Design Principles Every Beginner Should Know",
      description:
        "Learn the fundamental design principles that make creative work look professional.",
      date: "December 15, 2026",
      image: designBlog,
    },
  ];

  return (
    <section className="blog-section" id="blog">
      <div className="blog-container">

        <div className="blog-heading">
          <span>OUR BLOG</span>
          <h2>Explore Our Latest Insights</h2>
          <p>
            Discover helpful articles, expert tips and
            learning resources to grow your skills.
          </p>
        </div>

        <div className="blog-grid">
          {articles.map((article, index) => (
            <article className="blog-card" key={index}>

              <div className="blog-image">
                <img src={article.image} alt={article.title} />
              </div>

              <div className="blog-content">
                <span className="blog-category">
                  {article.category}
                </span>

                <h3>{article.title}</h3>

                <p>{article.description}</p>

                <div className="blog-footer">
                  <small>{article.date}</small>
                  <a href="#blog">Read More →</a>
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Blog;
