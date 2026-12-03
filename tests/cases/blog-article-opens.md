---
id: blog-article-opens
title: 'A blog article can be read from the blog'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open "/resources/blog"'
    expected: 'A list of blog posts is shown'
  - action: 'Click any article in the list'
    expected: 'The article opens with the same title as in the list and readable body text'
tags:
  - regression
  - blog
  - web
target: web
priority: p2
---
