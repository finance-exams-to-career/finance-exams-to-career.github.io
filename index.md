---
layout: default
title: Home
---

<div class="hero">
  <div class="hero-content">
    <p class="hero-label">CIMA • FP&A • CASE STUDY INSIGHTS</p>

    <h1>My Journey Through CIMA & Finance</h1>

    <p class="hero-name">
      Hi, I'm <strong>Radha Sriram</strong>.
    </p>

    <p class="hero-intro">
     What I know about professional exams didn't come only from sitting them. It also came from eventually marking mock exams!
    My journey started with CIMA straight after school, much of it through self-study, before taking me into a career in finance and FP&A. Today, alongside my finance career, I mark CIMA case study and ACCA SBL mock exams.
    </p>

    <p class="hero-intro">
Here I share what I learned as a student, what I now notice from the other side of the marking process, and what I've learned while building a career in finance.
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
    qualified accountant, FP&A professional and case study marker.
    My aim is to share practical lessons that may help students with
    their exams, give some perspective on life after qualification,
    and provide encouragement to those building their own careers
    in finance.
  </p>
</section>


<section class="featured-section">
  <h2>Explore</h2>

  <div class="featured-grid">

    <div class="featured-item">
      <div class="card-content">
        <span class="card-label">MY STORY</span>

        <h3>My CIMA Journey</h3>

        <p>
          My experience of starting CIMA straight after school,
          largely through self-study, progressing through the
          qualification and eventually building a career in finance.
          I share the challenges, achievements and lessons I picked
          up along the way.
        </p>

        <a href="/about" class="read-more">Read My Journey →</a>
      </div>
    </div>


    <div class="featured-item">
      <div class="card-content">
        <span class="card-label">FOR STUDENTS</span>

        <h3>Case Study Insights</h3>

        <p>
          Practical observations from my experience marking professional
          case study exams, including common weaknesses, applying
          knowledge to a scenario, structuring answers and communicating
          your points effectively.
        </p>

        <a href="/blog" class="read-more">Explore Exam Insights →</a>
      </div>
    </div>


    <div class="featured-item">
      <div class="card-content">
        <span class="card-label">BEYOND THE EXAMS</span>

        <h3>A Career in Finance</h3>

        <p>
          What does a career in finance actually look like after the
          exams? I share experiences from working in FP&A, including
          budgeting, forecasting, reporting, analysis, business
          partnering and developing as a finance professional.
        </p>

        <a href="/blog" class="read-more">Explore Finance Careers →</a>
      </div>
    </div>

  </div>
</section>


<section class="latest-posts">
  <div class="section-heading">
    <p class="section-label">FROM THE BLOG</p>
    <h2>Latest Insights</h2>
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

    <p class="section-label">WHY I CREATED THIS SITE</p>

    <h2>Learning from the journey, not just the destination</h2>

    <p>
      When I started CIMA straight after school, there was a lot I was
      trying to understand, not only about passing exams, but also about
      where the qualification could eventually take me.
    </p>

    <p>
      Since then, I've experienced the journey from different
      perspectives: first as a student working towards the qualification,
      then as a finance professional, and now also as a case study marker.
    </p>

    <p>
      I hope sharing some of those experiences can make the journey
      a little clearer for someone else.
    </p>

  </div>
</section>


<section class="disclaimer-section">
  <p>
    <strong>A quick note:</strong> The views and exam insights shared
    on this website are based on my personal experiences and observations.
    They are not official guidance from CIMA, ACCA, my employers or any
    other professional body or organisation.
  </p>
</section>


<style>

/* ========================================
   TYPOGRAPHY
======================================== */

body {
  font-family: Arial, Helvetica, sans-serif;
  color: #263544;
  font-size: 16px;
  line-height: 1.7;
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
  padding: 85px 30px;
  background: linear-gradient(135deg, #20384d 0%, #294d5c 52%, #155e63 100%);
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
  color: #73c2fb;
  margin-bottom: 20px !important;
}

.hero h1 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 3.3rem;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.025em;
  margin-bottom: 23px;
}

.hero-name {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 1.25rem;
  font-weight: 400;
  letter-spacing: 0;
  margin: 0 auto 20px;
  color: white;
}

.hero-name strong {
  font-weight: 700;
  color: #73c2fb;
}

.hero-intro {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 1.1rem;
  line-height: 1.75;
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


/* ========================================
   BUTTONS
======================================== */

.button {
  display: inline-block;
  font-family: Arial, Helvetica, sans-serif;
  background-color: var(--primary-color);
  color: white;
  padding: 12px 25px;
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


/* ========================================
   INTRODUCTION
======================================== */

.intro-section {
  max-width: 850px;
  margin: 0 auto 70px;
  text-align: center;
}

.intro-section h2 {
  font-family: Georgia, "Times New Roman", serif;
  color: var(--secondary-color);
  font-size: 2.15rem;
  font-weight: 600;
  margin-bottom: 22px;
}

.intro-section p {
  font-family: Arial, Helvetica, sans-serif;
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
  font-family: Georgia, "Times New Roman", serif;
  color: var(--secondary-color);
  font-size: 2.15rem;
  font-weight: 600;
  margin-bottom: 30px;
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
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.card-content {
  padding: 30px 25px;
}

.card-label {
  display: block;
  font-family: Arial, Helvetica, sans-serif;
  color: var(--primary-color);
  text-transform: uppercase;
  letter-spacing: 1.7px;
  font-size: 0.74rem;
  font-weight: 700;
  margin-bottom: 13px;
}

.featured-item h3 {
  font-family: Georgia, "Times New Roman", serif;
  color: var(--secondary-color);
  margin: 0 0 16px;
  font-size: 1.45rem;
  font-weight: 600;
}

.featured-item p {
  font-family: Arial, Helvetica, sans-serif;
  padding: 0;
  margin: 0 0 22px;
  line-height: 1.7;
  color: #445361;
}

.read-more {
  display: inline-block;
  font-family: Arial, Helvetica, sans-serif;
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 600;
  margin: 0;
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
  font-family: Arial, Helvetica, sans-serif;
  text-transform: uppercase;
  letter-spacing: 1.8px;
  font-size: 0.77rem;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 6px;
}

.latest-posts h2 {
  font-family: Georgia, "Times New Roman", serif;
  color: var(--secondary-color);
  font-size: 2.15rem;
  font-weight: 600;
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
  border-left: 4px solid var(--primary-color);
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.06);
}

.post-title {
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 600;
  margin-top: 0;
  margin-bottom: 5px;
}

.post-title a {
  color: var(--secondary-color);
  text-decoration: none;
}

.post-title a:hover {
  color: var(--primary-color);
}

.post-meta {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 0.85rem;
  color: #777;
  margin-bottom: 12px;
}

.post-excerpt {
  font-family: Arial, Helvetica, sans-serif;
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
  font-family: Georgia, "Times New Roman", serif;
  color: var(--secondary-color);
  font-size: 2.15rem;
  font-weight: 600;
  margin-top: 5px;
  margin-bottom: 22px;
}

.why-section p {
  font-family: Arial, Helvetica, sans-serif;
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
  font-family: Arial, Helvetica, sans-serif;
  font-size: 0.9rem;
  line-height: 1.65;
}


/* ========================================
   MOBILE
======================================== */

@media (max-width: 900px) {

  .featured-grid {
    grid-template-columns: 1fr;
  }

}

@media (max-width: 768px) {

  .hero {
    padding: 60px 20px;
  }

  .hero h1 {
    font-size: 2.3rem;
  }

  .hero-name {
    font-size: 1.15rem;
  }

  .hero-intro {
    font-size: 1rem;
  }

  .intro-section {
    padding: 0 15px;
  }

  .why-section {
    padding: 35px 25px;
  }

}

</style>
