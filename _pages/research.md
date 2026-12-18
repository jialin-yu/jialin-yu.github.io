---
layout: page
title: Research
meta_description: Explore Jialin Yu’s research on statistical foundations, generalisation, reliable AI and scientific discovery, with selected publications.
permalink: /research/
nav: true
nav_order: 6
---

<style>
.research-intro {
  line-height: 1.7;
  margin-bottom: 1.35rem;
}

.research-questions {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
  margin-bottom: 2.25rem;
}

.research-question {
  background: var(--research-topic-bg);
  border-left: 4px solid var(--research-topic-accent);
  border-radius: 0.3rem;
  padding: 0.85rem 1rem;
}

.research-question:hover,
.research-question:focus-visible {
  outline: 2px solid var(--research-topic-accent);
  outline-offset: 2px;
  text-decoration: none;
}

.research-question-label {
  color: var(--research-topic-accent);
  display: block;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  margin-bottom: 0.45rem;
  text-transform: uppercase;
}

.research-question-text {
  color: var(--global-text-color);
  display: block;
  font-size: 0.96rem;
  line-height: 1.5;
  text-wrap: balance;
}

.research-topic--learning {
  --research-topic-bg: var(--global-code-bg-color);
  --research-topic-accent: var(--global-theme-color);
}

.research-topic--reliability {
  --research-topic-bg: #e7f4ef;
  --research-topic-accent: #276f59;
}

.research-topic--foundations {
  --research-topic-bg: #fff2e2;
  --research-topic-accent: #945b1a;
}

html[data-theme="dark"] .research-topic--reliability {
  --research-topic-bg: #20342e;
  --research-topic-accent: #8bd2b5;
}

html[data-theme="dark"] .research-topic--foundations {
  --research-topic-bg: #392d22;
  --research-topic-accent: #e8bc85;
}

.research-theme {
  margin-top: 2rem;
}

.research-theme h2,
.research-future h2 {
  font-size: 1.4rem;
  font-weight: 400;
  margin-bottom: 0.8rem;
}

.research-theme h2 {
  background: var(--research-topic-bg);
  border-left: 4px solid var(--research-topic-accent);
  border-radius: 0.3rem;
  padding: 0.45rem 0.85rem;
}

.research-theme > p,
.research-future > p {
  line-height: 1.6;
  margin-bottom: 0.85rem;
  text-wrap: pretty;
}

.research-papers {
  font-size: 0.94rem;
  line-height: 1.55;
  margin: 0.65rem 0 0;
  padding-left: 1.3rem;
}

.research-papers li {
  margin-bottom: 0.4rem;
  text-wrap: pretty;
}

.research-paper-note {
  color: var(--global-text-color-light);
}

.research-future {
  border-top: 1px solid var(--global-divider-color);
  margin-top: 2rem;
  padding-top: 1.5rem;
}

.research-footer {
  border-top: 1px solid var(--global-divider-color);
  margin-top: 1.8rem;
  padding-top: 1rem;
  font-size: 0.94rem;
}

@media (max-width: 767px) {
  .research-questions {
    grid-template-columns: 1fr;
    gap: 0.55rem;
  }

  .research-question {
    padding: 0.7rem 0.85rem;
  }

  .research-question-label {
    margin-bottom: 0.2rem;
  }
}
</style>

<p class="research-intro">My research investigates how AI systems learn, generalise and reason beyond their observed experience. I am particularly interested in the role of <strong>structural knowledge</strong> in enabling <strong>reliable generalisation</strong>. My long-term goal is to develop AI systems that can autonomously discover, validate and reuse knowledge, with a particular focus on <strong>scientific discovery and reasoning</strong>.</p>

<nav class="research-questions" aria-label="Research themes">
  <a class="research-question research-topic--foundations" href="#research-foundations">
    <span class="research-question-label">Statistical Foundations for AI</span>
    <span class="research-question-text">What makes extrapolation possible?</span>
  </a>
  <a class="research-question research-topic--learning" href="#research-learning">
    <span class="research-question-label">Learning and Generalisation</span>
    <span class="research-question-text">How can AI systems learn and exploit reusable structure?</span>
  </a>
  <a class="research-question research-topic--reliability" href="#research-reliability">
    <span class="research-question-label">Reliable AI &amp; Safety</span>
    <span class="research-question-text">When and how can we trust AI systems?</span>
  </a>
</nav>

<section class="research-theme research-topic--foundations" aria-labelledby="research-foundations">
  <h2 id="research-foundations">Statistical Foundations for AI</h2>
  <p>I study the statistical and causal conditions under which knowledge acquired in one setting can be transferred to another. My interests include causal identification, structural assumptions, intervention generalisation and learning under distribution shift.</p>
  <ul class="research-papers">
    <li><a href="https://proceedings.mlr.press/v306/yu26bx.html">Causal Fine-Tuning under Latent Confounded Shift</a> <span class="research-paper-note">— causal identification and robust adaptation (ICML&nbsp;2026)</span></li>
    <li><a href="https://proceedings.neurips.cc/paper_files/paper/2024/hash/d10c7e24c96db4b222688efd11b02940-Abstract-Conference.html">Structured Learning of Compositional Sequential Interventions</a> <span class="research-paper-note">— learning how intervention effects compose over time (NeurIPS&nbsp;2024)</span></li>
    <li><a href="https://proceedings.neurips.cc/paper_files/paper/2023/hash/88139fdcc82fc597090620d77b023282-Abstract-Conference.html">Intervention Generalization: A View from Factor Graph Models</a> <span class="research-paper-note">— predicting the effects of new interventions (NeurIPS&nbsp;2023)</span></li>
  </ul>
</section>

<section class="research-theme research-topic--learning" aria-labelledby="research-learning">
  <h2 id="research-learning">Learning and Generalisation</h2>
  <p>I investigate how structural knowledge can improve learning and reasoning in foundation models and agents. My work explores representation learning, supervision, post-training and inference strategies that enable generalisation to unfamiliar tasks and environments.</p>
  <ul class="research-papers">
    <li><a href="https://arxiv.org/abs/2605.30484">ELAN4D</a> <span class="research-paper-note">— using 3D robot motion to improve generalisation in vision-language-action models (CoRL&nbsp;2026)</span></li>
    <li><a href="https://arxiv.org/abs/2605.24697">The Path Matters</a> <span class="research-paper-note">— faster diffusion decoding with a commit policy learnt from agreement with final tokens (ICLR&nbsp;2027)</span></li>
    <li><a href="https://arxiv.org/abs/2606.02747">Plan2Map</a> <span class="research-paper-note">— a geospatial agent that reconstructs boundaries from planning records (AAAI&nbsp;2027)</span></li>
  </ul>
</section>

<section class="research-theme research-topic--reliability" aria-labelledby="research-reliability">
  <h2 id="research-reliability">Reliable AI &amp; Safety</h2>
  <p>I study how to evaluate and improve the reliability and safety of AI systems, particularly under changing conditions and limited human oversight. My interests include uncertainty quantification, failure detection, calibration and interventions in model and agent behaviour.</p>
  <ul class="research-papers">
    <li><a href="https://proceedings.mlr.press/v306/marro26a.html">Benchmarking at the Edge of Comprehension</a> <span class="research-paper-note">— evaluating AI when people struggle to verify its answers (ICML&nbsp;2026)</span></li>
    <li><a href="https://arxiv.org/abs/2608.01460">Conformalized Large Language Models under Configuration Shift</a> <span class="research-paper-note">— calibration under changing inference settings (EMNLP&nbsp;2026)</span></li>
    <li><a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/10272bfd0371ef960ec557ed6c866058-Abstract-Conference.html">TraceDet</a> <span class="research-paper-note">— hallucination detection in diffusion language models (ICLR&nbsp;2026)</span></li>
    <li><a href="https://proceedings.iclr.cc/paper_files/paper/2026/hash/a79875cc0d046ce7ce65f03f3affaa9e-Abstract-Conference.html">BiasBusters</a> <span class="research-paper-note">— how tool descriptions bias an agent’s choices (ICLR&nbsp;2026)</span></li>
    <li><a href="https://arxiv.org/abs/2612.13589">ReTrace</a> <span class="research-paper-note">— reducing hallucinations in diffusion language models through trajectory search (AAAI&nbsp;2027)</span></li>
  </ul>
</section>

<section class="research-future" aria-labelledby="research-discovery">
  <h2 id="research-discovery">AI for Scientific Discovery</h2>
  <p>When several explanations fit the same evidence, which experiment should a scientific agent choose next? I study how agents can infer causal structure from scientific records and distinguish between competing mechanisms with a limited experimental budget.</p>
  {% include phd_opening.liquid location="research" %}
</section>

<p class="research-footer">For a full list of publications, see my <a href="https://scholar.google.com/citations?user=L8tFzjgAAAAJ&amp;hl=en">Google Scholar</a> profile.</p>
