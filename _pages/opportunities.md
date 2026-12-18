---
layout: page
title: Opportunities
meta_description: PhD opportunities, student projects, research visits and collaborations with Jialin Yu at the University of Bath, including contact details for Oxford students.
permalink: /opportunities/
nav: true
nav_order: 8
---

<style>
.opportunities-phd,
.opportunities-students,
.opportunities-visiting {
  border: 1px solid var(--global-divider-color);
  border-left: 4px solid var(--global-theme-color);
  border-radius: 0.35rem;
  margin: 1.5rem 0 2rem;
  padding: 1.1rem 1.25rem;
}

.opportunities-phd {
  background: var(--global-code-bg-color);
}

.opportunities-students {
  background: #eef7f3;
  border-left-color: #2f8f6b;
}

.opportunities-visiting {
  background: #fff2e2;
  border-left-color: #945b1a;
}

html[data-theme="dark"] .opportunities-students {
  background: #1c2823;
  border-left-color: #79c6a4;
}

html[data-theme="dark"] .opportunities-visiting {
  background: #2a241e;
  border-left-color: #e8bc85;
}

.opportunities-phd h2,
.opportunities-students h2,
.opportunities-visiting h2 {
  font-size: 1.4rem;
  margin: 0 0 0.55rem;
}

.opportunities-phd > p,
.opportunities-students > p,
.opportunities-visiting > p {
  margin-bottom: 0.8rem;
}

.opportunities-phd-note,
.opportunities-reply-note {
  font-size: 0.9rem;
  color: var(--global-text-color-light);
}

.opportunities-phd > p:last-child,
.opportunities-students > p:last-child,
.opportunities-visiting > p:last-child {
  margin-bottom: 0;
}

.opportunities-contacts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 0.75rem 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.opportunities-contacts span {
  display: block;
  font-size: 0.9rem;
  color: var(--global-text-color-light);
}
</style>

For collaborations, project advice or mentoring, please take a look at my [research]({{ '/research/' | relative_url }}) before getting in touch.

<ul class="opportunities-contacts">
  <li><strong>Bath</strong> <a href="mailto:jy2209@bath.ac.uk">jy2209@bath.ac.uk</a><span>PhD enquiries, visits and collaborations</span></li>
  <li><strong>Oxford</strong> <a href="mailto:jialin.yu@eng.ox.ac.uk">jialin.yu@eng.ox.ac.uk</a><span>Thesis projects for Oxford students</span></li>
</ul>

{% include phd_opening.liquid location="opportunities" %}

<section class="opportunities-visiting" aria-labelledby="students-and-visitors-heading">
  <h2 id="students-and-visitors-heading">Student projects and research visits</h2>
  <p>I welcome master’s students, PhD students and visiting researchers for in-person projects in Bath’s Department of Computer Science.</p>
  <p>Please include a brief introduction, your CV and a project idea. Visitors can also suggest dates.</p>
</section>

<section class="opportunities-students" aria-labelledby="current-students-heading">
  <h2 id="current-students-heading">Thesis projects for current Oxford and Bath students</h2>
  <p>Please get in touch if your grades are among the highest in your cohort and you aim to publish at a top conference.</p>
</section>

<p class="opportunities-reply-note">If you don’t hear back, our research interests may not align at the moment.</p>
