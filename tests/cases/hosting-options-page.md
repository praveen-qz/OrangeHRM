---
id: hosting-options-page
title: 'Hosting page explains cloud and on-premise choices'
persona: default
preconditions:
  - 'OrangeHRM website is reachable at env: BASE_URL (https://orangehrm.com)'
  - 'A fresh browser context is used (no cookies or saved choices)'
steps:
  - action: 'Open "/why-orangehrm/on-premise-hosting"'
    expected: 'The heading "Choose Your Hosting: Cloud or On-Premise Hosting" is visible'
  - action: 'Scroll down'
    expected: 'A "Clients with On-Premise Hosting" section is shown'
tags:
  - regression
  - hosting
  - web
target: web
priority: p3
---
