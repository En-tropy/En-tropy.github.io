---
layout: academic
permalink: /publications/
title: Publications
description: Papers and preprints by Haiyu Wang on machine learning, computer systems, and computer architecture, with a focus on efficient AI and immersive computing.
nav: true
nav_order: 1
---

<div class="section-heading">
  <h1>Publications</h1>
  {% if site.data.socials.scholar_userid %}
    <a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar {% include icon.liquid name="external" %}</a>
  {% endif %}
</div>

{% include bib_search.liquid %}

<div class="publications archive">
  {% bibliography --template paper %}
</div>
