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
      My journey began with CIMA straight after school, largely through
      self-study, and eventually led me into FP&amp;A.
    </p>

    <p class="hero-intro">
      Today, alongside my finance career, I provide marking and feedback
      on CIMA case study and ACCA SBL mock exams. Here I share lessons
      from both sides of the exam process, along with my experiences
      building a career in finance.
    </p>

    <div class="author-line">
      <strong>Radhalakshmi Sriram, ACMA, CGMA</strong>
      <span>FP&amp;A Professional • CIMA &amp; ACCA Mock Exam Marker</span>
    </div>

    <div class="hero-buttons">
      <a href="{{ '/about/' | relative_url }}" class="button">
        Read My Journey
      </a>

      <a href="#explore" class="button button-secondary">
        Explore Insights
      </a>
    </div>

  </div>
</div>


<!-- INTRODUCTION -->

<section class="intro-section">

  <div class="intro-illustration">
    <img
      src="{{ '/assets/images/homepage-introduction.png' | relative_url }}"
      alt="Hand-drawn illustration of a notebook and compass"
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


<!-- LEARNING JOURNEY -->

<section class="content-section pathway-section">

  <p class="section-label">FROM EXAMS TO CAREER</p>

  <h2>Different Stages, Different Lessons</h2>

  <p class="pathway-intro">
    From studying for professional exams to applying knowledge in the
    workplace, each stage brings different challenges and opportunities
    to learn.
  </p>

  <div class="pathway-grid">

    <div class="pathway-item">
      <div class="pathway-symbol" aria-hidden="true">01</div>
      <h3>Studying</h3>
      <p>
        Building technical knowledge and finding a way of learning
        that works for you.
      </p>
    </div>

    <div class="pathway-item">
      <div class="pathway-symbol" aria-hidden="true">02</div>
      <h3>Mock Exams</h3>
      <p>
        Testing your understanding, application and exam technique
        before the real assessment.
      </p>
    </div>

    <div class="pathway-item">
      <div class="pathway-symbol" aria-hidden="true">03</div>
      <h3>Qualifications</h3>
      <p>
        Building on what you've learned and recognising that
        qualification is not the end of learning.
      </p>
    </div>

    <div class="pathway-item">
      <div class="pathway-symbol" aria-hidden="true">04</div>
      <h3>Finance Career</h3>
      <p>
        Applying your knowledge, gaining experience and continuing
        to develop professionally.
      </p>
    </div>

  </div>

  <p class="pathway-note">
    These are themes explored on this website, not a fixed route
    that everyone needs to follow.
  </p>

</section>


<!-- EXPLORE -->

<section class="content-section featured-section" id="explore">

  <h2>Explore</h2>

  <div class="featured-grid">

    <div class="featured-item">
      <div class="card-content">

        <div class="card-illustration">
          <img
            src="{{ '/assets/images/homepage-mock-insights.png' | relative_url }}"
            alt="Hand-drawn illustration of a mock exam paper and clock"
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

        <a href="{{ '/blog/' | relative_url }}" class="read-more">
          Explore Exam Insights →
        </a>

      </div>
    </div>


    <div class="featured-item">
      <div class="card-content">

        <div class="card-illustration">
          <img
            src="{{ '/assets/images/homepage-finance-career.png' | relative_url }}"
            alt="Hand-drawn illustration of a calculator and financial chart"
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

        <a href="{{ '/career-journey/' | relative_url }}" class="read-more">
          Read My Career Journey →
        </a>

      </div>
    </div>

  </div>

</section>


<!-- WHERE TO START -->

<section class="content-section start-section">

  <p class="section-label">FIND YOUR STARTING POINT</p>

  <h2>Not Sure Where to Start?</h2>

  <p class="start-intro">
    Whether you're preparing for an exam or exploring a career
    in finance, here are a few places to begin.
  </p>

  <div class="start-grid">

    <div class="start-item">

      <h3>Preparing for an Exam?</h3>

      <p>
        Explore practical observations about mock exams,
        applying technical knowledge and improving your answers.
      </p>

      <a href="{{ '/blog/' | relative_url }}">
        Explore Exam Insights →
      </a>

    </div>

    <div class="start-item">

      <h3>Interested in My CIMA Journey?</h3>

      <p>
        Read about choosing CIMA after school, self-study,
        exam preparation and the lessons I learned along the way.
      </p>

      <a href="{{ '/about/' | relative_url }}">
        Read My Journey →
      </a>

    </div>

    <div class="start-item">

      <h3>Thinking About a Finance Career?</h3>

      <p>
        Explore my experiences of finding a first finance role,
        developing in FP&amp;A and navigating career changes.
      </p>

      <a href="{{ '/career-journey/' | relative_url }}">
        Explore My Career Journey →
      </a>

    </div>

  </div>

</section>


<!-- LATEST INSIGHTS -->

<section class="content-section latest-posts">

  <p class="section-label">NEW &amp; RECENT</p>

  <h2>Latest Insights</h2>

  <ul class="post-list">

    {% for post in site.posts limit:3 %}

    <li class="post-item">

      {% if post.categories.size > 0 %}
        <p class="post-category">
          {{ post.categories | join: " • " | escape }}
        </p>
      {% endif %}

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
        Read Insight →
      </a>

    </li>

    {% endfor %}

  </ul>

  <a href="{{ '/blog/' | relative_url }}" class="button">
    View All Insights
  </a>

</section>


<!-- PERSONAL QUOTATION -->

<section class="content-section reflection-section">

  <p class="section-label">A THOUGHT FROM MY JOURNEY</p>

  <blockquote>
    Your journey doesn't need to look like mine, or anyone else's,
    to be going in the right direction.
  </blockquote>

  <p class="reflection-caption">
    One of the most important lessons I've taken from my own
    experiences of studying, qualifying and building a career.
  </p>

</section>


<!-- WHY I CREATED THIS SITE -->

<section class="content-section why-section">

  <div class="why-content">

    <p class="section-label">WHY I CREATED THIS SITE</p>

    <h2>Learning from the journey, not just the destination</h2>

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


<!-- DISCLAIMER -->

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

h1, h2, h3 {
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 600;
  letter-spacing: -0.02em;
}


/* ========================================
   HEADER
======================================== */

.site-header {
  background-color: #172635 !important;
}

.site-header .site-title,
.site-header .site-title:link,
.site-header .site-title:visited,
.site-header .site-title:active {
  color: #ffffff !important;
  text-decoration: none !important;
  border-bottom: none !important;
  box-shadow: none !important;
  background-image: none !important;
  font-family: Georgia, "Times New Roman", serif !important;
  font-size: 1.7rem !important;
  font-weight: 600 !important;
}

.site-header .site-title:hover {
  color: #68c5ff !important;
}

.site-header .site-nav a,
.site-header .site-nav a:link,
.site-header .site-nav a:visited {
  color: #ffffff !important;
  text-decoration: none !important;
  font-weight: 600;
}

.site-header .site-nav a:hover {
  color: #68c5ff !important;
}


/* ========================================
   CONTENT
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
  color: #ffffff;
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
  color: #ffffff;
  font-size: 3rem;
  line-height: 1.2;
  margin-bottom: 28px;
}

.hero-opening {
  max-width: 760px;
  margin: 0 auto 22px;
  font-size: 1.15rem;
  line-height: 1.75;
  color: #ffffff;
  font-weight: 600;
}

.hero-intro {
  font-size: 1.08rem;
  line-height: 1.75;
  max-width: 760px !important;
  margin: 0 auto 15px !important;
  color: #eef5f7;
}


/* ========================================
   AUTHOR
======================================== */

.author-line {
  margin: 30px auto 0;
  padding-top: 22px;
  max-width: 600px;
  border-top: 1px solid rgba(255,255,255,0.22);
}

.author-line strong {
  display: block;
  color: #68c5ff;
  font-size: 1.08rem;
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

.button,
.button:link,
.button:visited {
  display: inline-block;
  background-color: #3498db;
  color: #ffffff !important;
  padding: 12px 25px;
  border-radius: 4px;
  text-decoration: none !important;
  font-weight: 600;
  transition: all 0.3s ease;
}

.button:hover {
  background-color: #2583c5;
  transform: translateY(-2px);
}

.button-secondary,
.button-secondary:link,
.button-secondary:visited {
  background-color: #ffffff;
  color: #20384d !important;
  border: 2px solid #ffffff;
}

.button-secondary:hover {
  background-color: #eaf6fb;
  color: #155e63 !important;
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

.intro-illustration {
  width: 100%;
  max-width: 180px;
  margin: 0 auto 25px;
}

.intro-illustration img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
}


/* ========================================
   TIMELINE
======================================== */

.pathway-section {
  margin-bottom: 85px;
  padding: 42px 35px;
  background-color: #f4f8f9;
  border-radius: 8px;
  box-sizing: border-box;
  text-align: center;
}

.pathway-section > h2 {
  color: #20384d;
  font-size: 2.15rem;
  margin: 8px 0 18px;
}

.pathway-intro {
  max-width: 740px;
  margin: 0 auto 40px;
  color: #445361;
  line-height: 1.75;
}

.pathway-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  position: relative;
}

.pathway-grid::before {
  content: "";
  position: absolute;
  top: 28px;
  left: 12%;
  right: 12%;
  height: 2px;
  background-color: #b8d5d8;
}

.pathway-item {
  position: relative;
  z-index: 1;
  text-align: center;
}

.pathway-symbol {
  width: 56px;
  height: 56px;
  margin: 0 auto 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  color: #155e63;
  border: 2px solid #23858b;
  border-radius: 50%;
  font-family: Georgia, serif;
  font-size: 1.25rem;
  font-weight: 600;
  box-sizing: border-box;
}

.pathway-item h3 {
  color: #20384d;
  font-size: 1.25rem;
  margin: 0 0 12px;
}

.pathway-item p {
  color: #445361;
  font-size: 0.92rem;
  line-height: 1.7;
  margin: 0;
}

.pathway-note {
  max-width: 700px;
  margin: 32px auto 0;
  color: #657681;
  font-size: 0.88rem;
  font-style: italic;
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

.featured-item {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #ffffff;
  box-shadow: 0 4px 14px rgba(0,0,0,0.08);
  border-radius: 7px;
  overflow: hidden;
  border-top: 4px solid #3498db;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

.featured-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.12);
  border-top-color: #23858b;
}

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

.card-illustration {
  width: 100%;
  max-width: 240px;
  margin: 0 auto 25px;
}

.card-illustration img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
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

.read-more,
.read-more:visited {
  color: #1769aa !important;
  text-decoration: none !important;
  font-weight: 600;
}

.read-more:hover {
  color: #155e63 !important;
  text-decoration: underline !important;
}


/* ========================================
   WHERE TO START
======================================== */

.start-section {
  margin-bottom: 85px;
}

.start-section h2 {
  color: #20384d;
  font-size: 2.15rem;
  margin: 8px 0 15px;
}

.start-intro {
  color: #394957;
  font-size: 1.03rem;
  line-height: 1.75;
  margin-bottom: 30px;
}

.start-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

/* NEW: HOVER EFFECT FOR STARTING-POINT CARDS */

.start-item {
  display: flex;
  flex-direction: column;
  padding: 28px 25px;
  background-color: #FFFFFF;
  border-radius: 7px;
  border-bottom: 3px solid #B99A61;
  box-shadow: 0 4px 14px rgba(25, 43, 59, 0.08);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.start-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(25, 43, 59, 0.14);
  border-bottom-color: #192B3B;
}

.start-item h3 {
  color: #20384d;
  font-size: 1.3rem;
  margin: 0 0 15px;
}

.start-item p {
  color: #445361;
  line-height: 1.75;
  margin: 0 0 22px;
}

.start-item a,
.start-item a:visited {
  margin-top: auto;
  color: #1769aa !important;
  font-weight: 600;
  text-decoration: none !important;
}

.start-item a:hover {
  color: #155e63 !important;
  text-decoration: underline !important;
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
  box-shadow: 0 3px 10px rgba(0,0,0,0.06);
}

.post-category {
  margin: 0 0 8px;
  color: #2980b9;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-transform: uppercase;
}

.post-title {
  margin: 0 0 5px;
}

.post-title a,
.post-title a:visited {
  color: #20384d !important;
  text-decoration: none !important;
}

.post-title a:hover {
  color: #2980b9 !important;
}

.post-meta {
  font-size: 0.85rem;
  color: #777;
  margin-bottom: 12px;
}

.post-excerpt {
  line-height: 1.7;
  margin-bottom: 15px;
  color: #394957;
}

.post-excerpt p {
  margin: 0;
}


/* ========================================
   PERSONAL QUOTATION
======================================== */

.reflection-section {
  margin-bottom: 85px;
  padding: 45px 50px;
  text-align: center;
  background-color: #edf5f5;
  border-radius: 8px;
  box-sizing: border-box;
}

.reflection-section .section-label {
  color: #23858b;
  margin-bottom: 22px;
}

.reflection-section blockquote {
  max-width: 850px;
  margin: 0 auto 22px;
  padding: 0;
  border: none;
  color: #155e63;
  font-family: Georgia, serif;
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1.5;
}

.reflection-caption {
  max-width: 680px;
  margin: 0 auto;
  color: #536773;
  font-size: 0.95rem;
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

  .featured-grid,
  .start-grid {
    grid-template-columns: 1fr;
  }

  .pathway-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 35px 25px;
  }

  .pathway-grid::before {
    display: none;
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

  .site-header .site-title {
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
  .intro-section h2,
  .pathway-section > h2,
  .start-section h2 {
    font-size: 1.85rem;
  }

  .intro-illustration {
    max-width: 150px;
  }

  .card-illustration {
    max-width: 210px;
  }

  .pathway-section {
    padding: 35px 20px;
  }

  .pathway-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .reflection-section {
    padding: 35px 24px;
  }

  .reflection-section blockquote {
    font-size: 1.4rem;
  }

  .why-section {
    padding: 40px 25px;
  }

}

</style>

{% include homepage-colours.html %}

