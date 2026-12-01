---
layout: default
title: Home
---

<div class="hero">
  <div class="hero-content">

    <p class="hero-label">
      STUDY • MOCK EXAM INSIGHTS • FINANCE CAREERS
    </p>

    <h1>My Journey Through CIMA & Finance</h1>

    <p class="hero-opening">
      What I know about professional exams didn't come only from sitting them.
      It also came from eventually marking mock exams!
    </p>

    <p class="hero-intro">
      My journey started with CIMA straight after school, much of it through
      self-study, before taking me into a career in finance and FP&A. Today,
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
      <span>FP&A Professional • CIMA & ACCA Mock Exam Marker</span>
    </div>

    <div class="hero-buttons">
      <a href="/about" class="button">Read My Journey</a>
      <a href="/blog" class="button button-secondary">Explore Insights</a>
    </div>

  </div>
</div>


<section class="intro-section">

  <h2>Welcome</h2>

  <p>
    Professional exams are only one part of building a career in finance.
    Studying gives you the technical foundation, but applying that knowledge,
    communicating clearly and understanding how finance works in practice are
    equally important.
  </p>

  <p>
    This website brings together my experiences as a CIMA student, qualified
    accountant, FP&A professional and mock exam marker. My aim is to share
    practical lessons from each stage of that journey.
  </p>

</section>


<section class="featured-section">

  <h2>Explore</h2>

  <div class="featured-grid">

    <div class="featured-item">
      <div class="card-content">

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

        <span class="card-label">BEYOND THE EXAMS</span>

        <h3>A Career in Finance</h3>

        <p>
          What does a career in finance actually look like after the exams?
          I share experiences from working in FP&A, including budgeting,
          forecasting, reporting, analysis and business partnering.
        </p>

        <a href="/blog" class="read-more">
          Explore Finance Careers →
        </a>

      </div>
    </div>

  </div>

</section>


<section class="latest-posts">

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
        {{ post.excerpt }}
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


<section class="why-section">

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
   OVERALL SITE
======================================== */

body {
  font-family: Arial, Helvetica, sans-serif;
  color: #263544;
  font-size: 16px;
  line-height: 1.7;
}

/* Wider site on large desktop screens */

.container,
.wrapper {
  max-width: 1400px !important;
  width: calc(100% - 80px) !important;
  margin-left: auto !important;
  margin-right: auto !important;
  box-sizing: border-box;
}

/* Darker navigation header */

.site-header {
  background-color: #172635 !important;
}

/* Reduce space between header and hero */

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
   HERO
======================================== */

.hero {
  text-align: center;
  padding: 80px 30px;
  background: linear-gradient(
    135deg,
    #20384d 0%,
    #294d5c 52%,
    #155e63 100%
  );
  color: white;
  margin-bottom: 55px;
}

.hero-content {
  max-width: 850px;
  margin: 0 auto;
}

.hero-label {
  font-family: Arial, Helvetica, sans-serif;
  text-transform: uppercase;
  letter-spacing: 2.2px;
  font-size: 0.82rem !important;
  font-weight: 700;
  color: #68c5ff;
  margin-bottom: 20px !important;
}

.hero h1 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 3.3rem;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.025em;
  margin-bottom: 28px;
}

.hero-opening {
  max-width: 760px;
  margin: 0 auto 18px;
  font-size: 1.2rem;
  line-height: 1.7;
  color: #ffffff;
  font-weight: 500;
}

.hero-intro {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 1.05rem;
  line-height: 1.75;
  max-width: 760px !important;
  margin: 0 auto 15px !important;
  color: #eef5f7;
}


/* ========================================
   AUTHOR
======================================== */

.author-line {
  margin: 28px auto 0;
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
  font-family: Arial, Helvetica, sans-serif;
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
  margin: 0 auto 70px;
  text-align: center;
}

.intro-section h2 {
  color: #20384d;
  font-size: 2.15rem;
  margin-bottom: 22px;
}

.intro-section p {
  line-height: 1.8;
  font-size: 1.05rem;
  color: #394957;
}


/* ========================================
   EXPLORE CARDS
======================================== */

.featured-section {
  margin-bottom: 75px;
}

.featured-section > h2 {
  color: #20384d;
  font-size: 2.15rem;
  margin-bottom: 30px;
}

/* Two cards rather than the old three-column layout */

.featured-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 30px;
  max-width: 1000px;
  margin: 0 auto;
}

.featured-item {
  background: white;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  border-radius: 7px;
  overflow: hidden;
  border-top: 4px solid #3498db;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.featured-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.card-content {
  padding: 30px 25px;
}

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
  color: #2980b9;
  text-decoration: none;
  font-weight: 600;
}

.read-more:hover {
  text-decoration: underline;
}


/* ========================================
   LATEST POSTS
======================================== */

.latest-posts {
  margin-bottom: 75px;
}

.section-label {
  text-transform: uppercase;
  letter-spacing: 1.8px;
  font-size: 0.77rem;
  font-weight: 700;
  color: #2980b9;
  margin-bottom: 6px;
}

.latest-posts h2 {
  color: #20384d;
  font-size: 2.15rem;
  margin-top: 0;
}

.post-list {
  list-style: none;
  padding: 0;
  margin: 25px 0 30px;
}

.post-item {
  background: white;
  padding: 27px;
  margin-bottom: 18px;
  border-radius: 6px;
  border-left: 4px solid #3498db;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.06);
}

.post-title {
  margin-top: 0;
  margin-bottom: 5px;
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


/* ========================================
   WHY I CREATED THIS SITE
======================================== */

.why-section {
  background-color: #f4f7f9;
  padding: 55px 40px;
  margin-bottom: 45px;
  border-radius: 7px;
}

.why-content {
  max-width: 800px;
  margin: 0 auto;
}

.why-section h2 {
  color: #20384d;
  font-size: 2.15rem;
  margin-top: 5px;
  margin-bottom: 22px;
}

.why-section p {
  line-height: 1.8;
  color: #394957;
}


/* ========================================
   DISCLAIMER
======================================== */

.disclaimer-section {
  max-width: 850px;
  margin: 0 auto 50px;
  padding: 20px 25px;
  background-color: #f8f9fa;
  border-left: 3px solid #aab7c4;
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

  .featured-grid {
    grid-template-columns: 1fr;
    max-width: 650px;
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

  .intro-section {
    padding: 0 15px;
  }

  .why-section {
    padding: 35px 25px;
  }

}

</style>
