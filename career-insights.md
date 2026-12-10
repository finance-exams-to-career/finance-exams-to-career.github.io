---
layout: default
title: Career Insights
permalink: /career-insights/
---

<div class="career-insights-page">

  <p class="career-eyebrow">BEYOND THE EXAMS</p>

  <h1>Career Insights</h1>

  <p class="career-introduction">
    Reflections on working in finance, developing in FP&amp;A
    and applying financial knowledge in practice.
  </p>

  <div class="career-divider"></div>

  <h2>Explore the Articles</h2>

  <div class="career-articles">

    {% assign career_posts = site.posts | where_exp: "post", "post.categories contains 'Finance Careers'" %}

    {% for post in career_posts %}

    <article class="career-article-card">

      <p class="career-category">FINANCE CAREERS</p>

      <h3>
        <a href="{{ post.url | relative_url }}">
          {{ post.title | escape }}
        </a>
      </h3>

      <p class="career-date">
        {{ post.date | date: "%B %-d, %Y" }}
      </p>

      <p class="career-description">
        {% if post.description %}
          {{ post.description | escape }}
        {% else %}
          {{ post.excerpt | strip_html | strip_newlines | truncatewords: 40 }}
        {% endif %}
      </p>

      <a class="career-read-more"
         href="{{ post.url | relative_url }}">
        Read Article →
      </a>

    </article>

    {% else %}

    <p>
      Career articles will appear here as they are published.
    </p>

    {% endfor %}

  </div>

</div>

<style>

/* ========================================
   CAREER INSIGHTS PAGE
======================================== */

.career-insights-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 35px 20px 70px;
  box-sizing: border-box;
}

/* Small heading */

.career-eyebrow {
  color: #b99a61;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

/* Main heading */

.career-insights-page h1 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 2.8rem;
  color: #20384d;
  margin-bottom: 20px;
  line-height: 1.25;
}

/* Introduction */

.career-introduction {
  max-width: 700px;
  font-size: 1.1rem;
  line-height: 1.8;
  color: #445361;
  margin-bottom: 35px;
}

/* Divider */

.career-divider {
  width: 70px;
  height: 3px;
  background-color: #b99a61;
  margin-bottom: 45px;
}

/* Section heading */

.career-insights-page h2 {
  font-family: Georgia, "Times New Roman", serif;
  color: #20384d;
  font-size: 2rem;
  margin-bottom: 30px;
}

/* Article grid */

.career-articles {
  display: grid;
  grid-template-columns: 1fr;
  gap: 25px;
}

/* Individual article card */

.career-article-card {
  background: #ffffff;
  border-radius: 8px;
  padding: 32px;
  border-left: 4px solid #23858b;
  box-shadow: 0 4px 14px rgba(25,43,59,0.08);
  transition: transform 0.3s ease,
              box-shadow 0.3s ease;
}

.career-article-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(25,43,59,0.12);
}

/* Category */

.career-category {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #23858b;
  margin-bottom: 12px;
}

/* Article title */

.career-article-card h3 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.5rem;
  line-height: 1.4;
  margin-bottom: 12px;
}

.career-article-card h3 a {
  color: #20384d !important;
  text-decoration: none !important;
}

.career-article-card h3 a:hover {
  color: #23858b !important;
}

/* Date */

.career-date {
  color: #7a8791;
  font-size: 0.85rem;
  margin-bottom: 18px;
}

/* Description */

.career-description {
  color: #445361;
  line-height: 1.75;
  margin-bottom: 24px;
}

/* Read more link */

.career-read-more {
  color: #1769aa !important;
  font-weight: 600;
  text-decoration: none !important;
}

.career-read-more:hover {
  color: #155e63 !important;
  text-decoration: underline !important;
}

/* ========================================
   MOBILE
======================================== */

@media (max-width: 768px) {

  .career-insights-page {
    padding: 25px 10px 50px;
  }

  .career-insights-page h1 {
    font-size: 2.2rem;
  }

  .career-insights-page h2 {
    font-size: 1.7rem;
  }

  .career-article-card {
    padding: 24px 20px;
  }

  .career-article-card h3 {
    font-size: 1.3rem;
  }

}

</style>
