---
id: blog-search-no-results
title: 'Blog search with a nonsense term lists no articles'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open "/resources/blog"'
    expected: 'A "Search articles" box is visible'
  - action: 'Search for "zzzzqqq"'
    expected: 'The text Results for "zzzzqqq" is shown, no article is listed and no error page appears'
tags:
  - regression
  - blog
  - negative
  - web
target: web
priority: p3
---
