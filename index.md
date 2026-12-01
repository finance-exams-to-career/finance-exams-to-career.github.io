---
layout: default
title: Home
---

<div class="hero">
  <div class="hero-content">
    <p class="hero-label">CIMA • FP&A • Case Study Insights</p>

    <h1>My Journey Through CIMA & Finance</h1>

    <p class="hero-intro">
      I started my CIMA journey straight after school. Today, I'm a
      CIMA-qualified finance professional working in FP&A and also mark
      professional case study exams.
    </p>

    <p class="hero-intro">
      I created this site to share what I've learned along the way, from
      approaching case study exams to building a career in finance.
    </p>

    <div class="hero-buttons">
      <a href="/about" class="button">Read My Journey</a>
      <a href="/blog" class="button button-secondary">Explore Insights</a>
    </div>
  </div>
</div>


<section class="intro-section">
  <h2>Welcome</h2>

  <p>
    Starting a professional qualification and building a career in finance
    can sometimes feel like two completely separate journeys. In my
    experience, they are closely connected.
  </p>

  <p>
    This website brings together my experiences as a CIMA student,
    qualified accountant, FP&A professional and case study marker. My aim
    is to share practical lessons that may help students with their exams,
    give some perspective on life after qualification, and provide
    encouragement to those building their own careers in finance.
  </p>
</section>


<section class="featured-section">
  <h2>Explore</h2>

  <div class="featured-grid">

    <div class="featured-item">
      <div class="card-content">
        <span class="card-label">My Story</span>

        <h3>My CIMA Journey</h3>

        <p>
          I started studying CIMA straight after school and eventually
          progressed from being a student to becoming a qualified finance
          professional. Here I share my experiences, challenges,
          achievements and some of the lessons I picked up along the way.
        </p>

        <a href="/about" class="read-more">Read My Journey →</a>
      </div>
    </div>


    <div class="featured-item">
      <div class="card-content">
        <span class="card-label">For Students</span>

        <h3>Case Study Insights</h3>

        <p>
          Practical observations from my experience marking professional
          case study exams, including common weaknesses, applying knowledge
          to a scenario, structuring answers and communicating your points
          effectively.
        </p>

        <a href="/blog" class="read-more">Explore Exam Insights →</a>
      </div>
    </div>


    <div class="featured-item">
      <div class="card-content">
        <span class="card-label">Beyond Qualification</span>

        <h3>A Career in Finance</h3>

        <p>
          What does a career in finance actually look like after the exams?
          I share some of my experiences working in FP&A, including
          budgeting, forecasting, reporting, analysis, business partnering
          and developing as a finance professional.
        </p>

        <a href="/blog" class="read-more">Explore Finance Careers →</a>
      </div>
    </div>

  </div>
</section>


<section class="latest-posts">
  <div class="section-heading">
    <div>
      <p class="section-label">From the Blog</p>
      <h2>Latest Insights</h2>
    </div>
  </div>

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

  <a href="/blog" class="button">View All Insights</a>
</section>


<section class="why-section">
  <div class="why-content">

    <p class="section-label">Why I Created This Site</p>

    <h2>Learning from the journey, not just the destination</h2>

    <p>
      When I started CIMA after school, there was a lot I was trying to
      understand, not only about passing exams, but about where the
      qualification could eventually take me.
    </p>

    <p>
      Since then, I've experienced the journey from both sides: first as a
      student working towards the qualification, and later as a finance
      professional and case study marker.
    </p>

    <p>
      I hope sharing some of those experiences can make the journey a
      little clearer for someone else.
    </p>

  </div>
</section>


<section class="disclaimer-section">
  <p>
    <strong>A quick note:</strong> The views and exam insights shared on
    this website are based on my personal experiences and observations.
    They are not official guidance from CIMA, ACCA, my employers or any
    other professional body or organisation.
  </p>
</section>


<style>

/* ---------- HERO ---------- */

.hero {
  text-align: center;
  padding: 85px 30px;
  background-color: var(--secondary-color);
  color: white;
  margin-bottom: 55px;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-label {
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.85rem !important;
  font-weight: 700;
  color: #73c2fb;
  margin-bottom: 18px !important;
}

.hero h1 {
  font-size: 3rem;
  line-height: 1.15;
  margin-bottom: 25px;
}

.hero-intro {
  font-size: 1.15rem;
  line-height: 1.7;
  max-width: 720px !important;
  margin: 0 auto 14px !important;
  color: #f2f5f7;
}

.hero-buttons {
  margin-top: 35px;
  display: flex;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
}


/* ---------- BUTTONS ---------- */

.button {
  display: inline-block;
  background-color: var(--primary-color);
  color: white;
  padding: 12px 24px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.button:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
}

.button-secondary {
  background-color: transparent;
  border: 1px solid rgba(255, 255, 255, 0.7);
}

.button-secondary:hover {
  background-color: white;
  color: var(--secondary-color);
}


/* ---------- INTRO ---------- */

.intro-section {
  max-width: 850px;
  margin: 0 auto 65px;
  text-align: center;
}

.intro-section h2 {
  color: var(--secondary-color);
  font-size: 2rem;
  margin-bottom: 20px;
}

.intro-section p {
  line-height: 1.75;
  font-size: 1.05rem;
}


/* ---------- FEATURED CARDS ---------- */

.featured-section {
  margin-bottom: 70px;
}

.featured-section > h2 {
  color: var(--secondary-color);
  font-size: 2rem;
  margin-bottom: 28px;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.featured-item {
  background: white;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  border-radius: 7px;
  overflow: hidden;
  border-top: 4px solid var(--primary-color);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.featured-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 7px 18px rgba(0, 0, 0, 0.12);
}

.card-content {
  padding: 28px 24px;
}

.card-label {
  display: block;
  color: var(--primary-color);
  text-transform: uppercase;
  letter-spacing: 1px;
  font
