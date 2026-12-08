---
layout: default
title: Home
---

<div class="hero">
  <div class="hero-content">

    <p class="hero-label">
      STUDY • MOCK EXAM INSIGHTS • FINANCE CAREERS
    </p>

    <h1>My Journey Through CIMA &amp; Finance</h1>

    <p class="hero-opening">
      What I know about professional exams didn't come only from sitting them.
      It also came from eventually marking mock exams.
    </p>

    <p class="hero-intro">
      My journey started with CIMA straight after school, much of it through
      self-study, before taking me into a career in finance and FP&amp;A. Today,
      alongside my finance career, I mark and provide feedback across CIMA
      case study levels and on ACCA SBL mock exams.
    </p>

    <p class="hero-intro">
      Here I share what I learned as a student, what I now notice from the
      other side of the marking process, and what I've learned while building
      a career in finance.
    </p>

    <div class="author-line">
      <strong>Radhalakshmi Sriram, ACMA, CGMA</strong>
      <span>FP&amp;A Professional • CIMA &amp; ACCA Mock Exam Marker</span>
    </div>

    <div class="hero-buttons">
      <a href="/about" class="button">Read My Journey</a>
      <a href="#explore" class="button button-secondary">Explore Insights</a>
    </div>

  </div>
</div>


<section class="intro-section">

  <div class="intro-illustration">
    <img
      src="{{ '/assets/images/homepage-introduction.png' | relative_url }}"
      alt="Hand-drawn illustration of a notebook and compass representing learning and finding your own direction"
      loading="lazy"
    >
  </div>

  <h2>What You'll Find Here</h2>

  <p>
    Professional exams are only one part of building a career in finance.
    Studying gives you the technical foundation, but applying that knowledge,
    communicating clearly and understanding how finance works in practice are
    equally important.
  </p>

  <p>
    This website brings together my experiences as a CIMA student, qualified
    accountant, FP&amp;A professional and mock exam marker. My aim is to share
    practical lessons from each stage of that journey.
  </p>

</section>


<section class="content-section featured-section" id="explore">

  <h2>Explore</h2>

  <div class="featured-grid">

    <div class="featured-item">
      <div class="card-content">

        <div class="card-illustration">
          <img
            src="{{ '/assets/images/homepage-mock-insights.png' | relative_url }}"
            alt="Hand-drawn illustration of a mock exam paper, feedback annotations and clock"
            loading="lazy"
          >
        </div>

        <span class="card-label">FOR STUDENTS</span>

        <h3>Mock Exam Insights</h3>

        <p>
          Practical observations from marking and providing feedback across
          CIMA case study levels and ACCA SBL mock exams, including common
          weaknesses, application to the scenario, answer structure and
          communicating your points effectively.
        </p>

        <a href="/blog" class="read-more">
          Explore Exam Insights →
        </a>

      </div>
    </div>


    <div class="featured-item">
      <div class="card-content">

        <div class="card-illustration">
          <img
            src="{{ '/assets/images/homepage-finance-career.png' | relative_url }}"
            alt="Hand-drawn illustration of a calculator, financial chart and pen"
            loading="lazy"
          >
        </div>

        <span class="card-label">BEYOND THE EXAMS</span>

        <h3>A Career in Finance</h3>

        <p>
          What does a career in finance actually look like after the exams?
          I share experiences from working in FP&amp;A, including budgeting,
          forecasting, reporting, analysis and business partnering.
        </p>

        <a href="/blog" class="read-more">
          Explore Finance Careers →
        </a>

      </div>
    </div>

  </div>

</section>


<section class="content-section latest-posts">

  <p class="section-label">FROM THE BLOG</p>

  <h2>Latest Insights</h2>

  <ul class="post-list">

    {% for post in site.posts limit:3 %}

    <li class="post-item">

      <h3 class="post-title">
        <a href="{{ post.url | relative_url }}">
          {{ post.title | escape }}
        </a>
      </h3>

      <p class="post-meta">
        {{ post.date | date: "%B %-d, %Y" }}
      </p>

      <div class="post-excerpt">
        {% if post.description %}
          <p>{{ post.description | escape }}</p>
        {% else %}
          <p>{{ post.excerpt | strip_html | strip_newlines | truncatewords: 35 }}</p>
        {% endif %}
      </div>

      <a href="{{ post.url | relative_url }}" class="read-more">
        Read More →
      </a>

    </li>

    {% endfor %}

  </ul>

  <a href="/blog" class="button">
    View All Insights
  </a>

</section>


<section class="content-section why-section">

  <div class="why-content">

    <p class="section-label">
      WHY I CREATED THIS SITE
    </p>

    <h2>
      Learning from the journey, not just the destination
    </h2>

    <p>
      When I started CIMA straight after school, there was a lot I was trying
      to understand, not only about passing exams, but also about where the
      qualification could eventually take me.
    </p>

    <p>
      Since then, I've experienced the journey from different perspectives:
      first as a student working towards the qualification, then as a finance
      professional, and now also as a mock exam marker.
    </p>

    <p>
      I hope sharing some of those experiences can make the journey a little
      clearer for someone else.
    </p>

  </div>

</section>


<section class="disclaimer-section">

  <p>
    <strong>A quick note:</strong>
    The views and exam insights shared on this website are based on my
    personal experiences and observations from marking mock exams. They are
    not official guidance from CIMA, ACCA, my employers or any other
    professional body or organisation.
  </p>

</section>


<style>

/* ========================================
   GLOBAL
======================================== */

body {
  font-family: Arial, Helvetica, sans-serif;
  color: #263544;
  font-size: 16px;
  line-height: 1.7;
}

.container,
.wrapper {
  max-width: 1400px !important;
  width: calc(100% - 80px) !important;
  margin-left: auto !important;
  margin-right: auto !important;
  box-sizing: border-box;
}

main,
.page-content {
  padding-top: 20px !important;
}

h1,
h2,
h3 {
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 600;
  letter-spacing: -0.02em;
}


/* ========================================
   SITE HEADER
======================================== */

.site-header {
  background-color: #172635 !important;
}

.site-header .site-title,
.site-header .site-title:link,
.site-header .site-title:visited,
.site-header .site-title:hover,
.site-header .site-title:active {
  color: #ffffff !important;
  text-decoration: none !important;
  border-bottom: none !important;
  box-shadow: none !important;
  background-image: none !important;
  font-family: Georgia, "Times New Roman", serif !important;
  font-size: 1.7rem !important;
  font-weight: 600 !important;
  letter-spacing: -0.02em !important;
}

.site-header .site-title:hover {
  color: #68c5ff !important;
}

.site-header .site-nav a,
.site-header .site-nav a:link,
.site-header .site-nav a:visited {
  color: #ffffff !important;
  text-decoration: none !important;
  border-bottom: none !important;
  box-shadow: none !important;
  font-weight: 600;
}

.site-header .site-nav a:hover {
  color: #68c5ff !important;
  text-decoration: none !important;
}


/* ========================================
   CONSISTENT CONTENT GRID
======================================== */

.content-section {
  width: calc(100% - 80px);
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}


/* ========================================
   HERO
======================================== */

.hero {
  text-align: center;
  padding: 80px 40px;
  background: linear-gradient(
    135deg,
    #20384d 0%,
    #294d5c 52%,
    #155e63 100%
  );
  color: white;
  margin-bottom: 70px;
}

.hero-content {
  max-width: 850px;
  margin: 0 auto;
}

.hero-label {
  text-transform: uppercase;
  letter-spacing: 2.2px;
  font-size: 0.82rem !important;
  font-weight: 700;
  color: #68c5ff;
  margin-bottom: 20px !important;
}

.hero h1 {
  font-size: 3.3rem;
  line-height: 1.15;
  letter-spacing: -0.025em;
  margin-bottom: 28px;
}

.hero-opening {
  max-width: 760px;
  margin: 0 auto 22px;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 1.12rem;
  line-height: 1.75;
  color: #ffffff;
  font-weight: 600;
}

.hero-intro {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 1.05rem;
  line-height: 1.75;
  max-width: 760px !important;
  margin: 0 auto 15px !important;
  color: #eef5f7;
  font-weight: 400;
}


/* ========================================
   AUTHOR
======================================== */

.author-line {
  margin: 30px auto 0;
  padding-top: 22px;
  max-width: 600px;
  border-top: 1px solid rgba(255, 255, 255, 0.22);
}

.author-line strong {
  display: block;
  color: #68c5ff;
  font-size: 1.08rem;
  margin-bottom: 3px;
}

.author-line span {
  display: block;
  color: #dde8eb;
  font-size: 0.88rem;
}


/* ========================================
   BUTTONS
======================================== */

.hero-buttons {
  margin-top: 30px;
  display: flex;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
}

.button {
  display: inline-block;
  background-color: #3498db;
  color: white;
  padding: 12px 25px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.button:hover {
  background-color: #2583c5;
  transform: translateY(-2px);
}

.button-secondary {
  background-color: #ffffff;
  color: #20384d;
  border: 2px solid #ffffff;
}

.button-secondary:hover {
  background-color: #eaf6fb;
  color: #155e63;
  border-color: #eaf6fb;
}


/* ========================================
   INTRODUCTION
======================================== */

.intro-section {
  max-width: 850px;
  width: calc(100% - 80px);
  margin: 0 auto 80px;
  text-align: center;
}

.intro-section h2 {
  color: #20384d;
  font-size: 2.25rem;
  margin: 0 0 24px;
}

.intro-section p {
  line-height: 1.8;
  font-size: 1.05rem;
  color: #394957;
  margin: 0 0 18px;
}


/* ========================================
   INTRODUCTION ILLUSTRATION
======================================== */

.intro-illustration {
  width: 100%;
  max-width: 180px;
  margin: 0 auto 25px;
  text-align: center;
}

.intro-illustration img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
}


/* ========================================
   EXPLORE
======================================== */

.featured-section {
  margin-bottom: 90px;
}

.featured-section > h2 {
  color: #20384d;
  font-size: 2.25rem;
  margin: 0 0 32px;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 30px;
  align-items: stretch;
}

/* Equal-height cards with a teal hover accent */

.featured-item {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #ffffff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  border-radius: 7px;
  overflow: hidden;
  border-top: 4px solid #3498db;
  box-sizing: border-box;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.featured-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  border-top-color: #23858b;
}

/* Push the Explore links to the bottom */

.card-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 32px 30px;
}

.card-content > .read-more {
  margin-top: auto;
  align-self: flex-start;
}


/* ========================================
   EXPLORE CARD ILLUSTRATIONS
======================================== */

.card-illustration {
  width: 100%;
  max-width: 240px;
  margin: 0 auto 25px;
  text-align: center;
}

.card-illustration img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
}


/* ========================================
   EXPLORE CARD TEXT
======================================== */

.card-label {
  display: block;
  color: #2980b9;
  text-transform: uppercase;
  letter-spacing: 1.7px;
  font-size: 0.74rem;
  font-weight: 700;
  margin-bottom: 13px;
}

.featured-item h3 {
  color: #20384d;
  margin: 0 0 16px;
  font-size: 1.45rem;
}

.featured-item p {
  margin: 0 0 22px;
  line-height: 1.7;
  color: #445361;
}

.read-more {
  display: inline-block;
  color: #1769aa;
  text-decoration: none;
  font-weight: 600;
}

.read-more:hover {
  text-decoration: underline;
}


/* ========================================
   LATEST INSIGHTS
======================================== */

.latest-posts {
  margin-bottom: 90px;
}

.section-label {
  text-transform: uppercase;
  letter-spacing: 1.8px;
  font-size: 0.77rem;
  font-weight: 700;
  color: #2980b9;
  margin: 0 0 6px;
}

.latest-posts h2 {
  color: #20384d;
  font-size: 2.25rem;
  margin: 0 0 30px;
}

.post-list {
  list-style: none;
  padding: 0;
  margin: 0 0 30px;
}

.post-item {
  background: #ffffff;
  padding: 28px 30px;
  margin-bottom: 22px;
  border-radius: 6px;
  border-left: 4px solid #3498db;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.06);
}

.post-title {
  margin: 0 0 5px;
}

.post-title a {
  color: #20384d;
  text-decoration: none;
}

.post-title a:hover {
  color: #2980b9;
}

.post-meta {
  font-size: 0.85rem;
  color: #777;
  margin-bottom: 12px;
}

.post-excerpt {
  line-height: 1.7;
  margin-bottom: 15px;
}

.post-excerpt p {
  margin: 0;
}


/* ========================================
   WHY I CREATED THIS SITE
======================================== */

.why-section {
  background-color: #f1f5f7;
  padding: 60px 50px;
  margin-bottom: 55px;
  border-radius: 8px;
  box-sizing: border-box;
}

.why-content {
  max-width: 850px;
  margin: 0 auto;
}

.why-section h2 {
  color: #20384d;
  font-size: 2.25rem;
  line-height: 1.35;
  margin: 8px 0 25px;
}

.why-section p {
  line-height: 1.8;
  color: #394957;
  margin-bottom: 18px;
}


/* ========================================
   DISCLAIMER
======================================== */

.disclaimer-section {
  max-width: 1000px;
  width: calc(100% - 80px);
  box-sizing: border-box;
  margin: 0 auto 60px;
  padding: 22px 25px;
  background-color: #f8f9fa;
  border-left: 3px solid #9fb6c8;
  color: #5a6670;
  font-size: 0.9rem;
  line-height: 1.65;
}


/* ========================================
   TABLET
======================================== */

@media (max-width: 900px) {

  .container,
  .wrapper {
    width: calc(100% - 40px) !important;
  }

  .content-section,
  .intro-section,
  .disclaimer-section {
    width: calc(100% - 40px);
  }

  .featured-grid {
    grid-template-columns: 1fr;
  }

}


/* ========================================
   MOBILE
======================================== */

@media (max-width: 768px) {

  .container,
  .wrapper {
    width: calc(100% - 24px) !important;
  }

  .content-section,
  .intro-section,
  .disclaimer-section {
    width: calc(100% - 24px);
  }

  .site-header .site-title,
  .site-header .site-title:link,
  .site-header .site-title:visited {
    font-size: 1.35rem !important;
  }

  .hero {
    padding: 55px 20px;
  }

  .hero h1 {
    font-size: 2.3rem;
  }

  .hero-opening {
    font-size: 1.08rem;
  }

  .hero-intro {
    font-size: 1rem;
  }

  .author-line span {
    font-size: 0.82rem;
  }

  .featured-section > h2,
  .latest-posts h2,
  .why-section h2,
  .intro-section h2 {
    font-size: 1.9rem;
  }

  .intro-illustration {
    max-width: 150px;
    margin-bottom: 22px;
  }

  .card-illustration {
    max-width: 210px;
    margin-bottom: 22px;
  }

  .why-section {
    padding: 40px 25px;
  }

}

</style>
