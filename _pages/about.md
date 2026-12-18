---
layout: about
title: Home
permalink: /
subtitle: Assistant Professor of Artificial Intelligence
affiliation: "[Department of Computer Science](https://www.bath.ac.uk/departments/department-of-computer-science/), University&nbsp;of&nbsp;Bath"

profile:
  align: right
  image: jialin.png
  image_circular: false # crops the image to make it circular
news: true # includes a list of news items
selected_papers: false # includes a list of papers marked as "selected={true}"
social: true # show profile links next to the name
---

<style>
.about-header {
  margin-bottom: 1.5rem;
}

.about-header + article .clearfix > p {
  text-wrap: pretty;
}

.about-identity {
  display: flow-root;
}

.about-position {
  color: var(--global-theme-color);
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.4;
  margin: 0 0 0.25rem;
  text-wrap: balance;
}

.about-affiliation p {
  color: var(--global-text-color-light);
  margin: 0;
}

.about-heading {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
  margin-bottom: 0.5rem;
}

.about-heading h1 {
  margin: 0;
}

.profile-links {
  display: flex;
  align-items: center;
  gap: 0.125rem;
}

.profile-links a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  font-size: 2rem;
  line-height: 1;
}

.profile-links .ai-google-scholar {
  font-size: 1.125em;
}

.profile-links a:hover,
.profile-links a:focus-visible {
  background-color: var(--global-code-bg-color);
  text-decoration: none;
}

.profile-links a:focus-visible {
  outline: 2px solid var(--global-theme-color);
}

@media (min-width: 576px) {
  .profile.about-profile {
    width: 22%;
    margin-top: 0.375rem;
  }
}

@media (max-width: 575.98px) {
  .about-header {
    display: flex;
    flex-direction: column-reverse;
    gap: 1.25rem;
  }

  .profile.about-profile {
    width: min(10rem, 100%);
    margin: 0 auto;
  }

  .about-profile figure {
    margin: 0;
  }
}

.about-opportunities {
  clear: both;
  margin: 1.5rem 0 1.75rem;
  padding: 0.85rem 1rem;
  border: 1px solid var(--global-divider-color);
  border-left: 3px solid var(--global-theme-color);
  border-radius: 0.25rem;
  background-color: var(--global-code-bg-color);
}

.about-phd-opening {
  color: #276f59;
  font-weight: 500;
}

.about-phd-opening a {
  color: inherit;
  text-decoration: underline;
}

html[data-theme="dark"] .about-phd-opening {
  color: #8bd2b5;
}
</style>


I study [how AI systems generalise to new settings]({{ '/research/' | relative_url }}) and how we can tell when to trust their predictions.

I am a Visiting Fellow at the [Torr Vision Group](https://torrvision.com/index.html) and a Stipendiary Lecturer at [St Catherine's College](https://www.stcatz.ox.ac.uk/), University&nbsp;of&nbsp;Oxford.

Previously, I was a postdoc at Oxford with Prof. [Philip Torr](https://scholar.google.com/citations?user=kPxa2w0AAAAJ&hl=en) and at UCL with Prof. [Ricardo Silva](https://scholar.google.co.uk/citations?user=I-ANa0QAAAAJ&hl=en). I was also a non-stipendiary Junior Research Fellow at [Christ Church](https://www.chch.ox.ac.uk/people/dr-jialin-yu) and earned my PhD at Durham under Prof. [Alexandra Cristea](https://scholar.google.ca/citations?user=jQMxCKYAAAAJ&hl=en).

<div class="about-opportunities">
  <strong class="d-block mb-1">Interested in working with me?</strong>
  {% include phd_opening.liquid location="home" %}
  See <a href="{{ '/opportunities/' | relative_url }}">Opportunities</a> for current openings, funding and contact details.
</div>
