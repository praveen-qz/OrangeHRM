---
id: blog-search-finds-articles
title: 'Blog search lists articles that match the search term'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open "/resources/blog"'
    expected: 'A "Search articles" box is visible'
  - action: 'Type "leave" and press Enter'
    expected: 'The list updates in place and the text Results for "leave" is shown'
  - action: 'Look at the results'
    expected: '"Employee Leave Management: What You Need to Know" is listed'
tags:
  - regression
  - blog
  - web
target: web
priority: p2
---
