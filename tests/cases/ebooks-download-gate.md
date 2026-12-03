---
id: ebooks-download-gate
title: 'An eBook asks for name and email before download'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
  - 'This is a live website: do not submit any form with real or made-up details'
steps:
  - action: 'Open "/resources/e-books"'
    expected: 'The heading "eBooks" and a list of books with "Download" links are shown'
  - action: 'Open "The Future of Recruitment"'
    expected: 'The book page shows its heading and a form with required Full Name and Email fields'
tags:
  - regression
  - resources
  - forms
  - web
target: web
priority: p2
---
