---
id: buzz-post-edit-delete
title: 'A Buzz post can be published, edited and deleted'
persona: default
preconditions:
  - 'OrangeHRM demo is reachable at env: BASE_URL (https://opensource-demo.orangehrmlive.com)'
  - 'Signed in with the demo account shown on the login page (Admin)'
steps:
  - action: 'Open Buzz, type a unique message and click Post'
    expected: '"Successfully Saved" is shown and the post appears at the top of the feed'
  - action: 'Open the post menu, choose Edit Post, change the text and submit'
    expected: 'The updated text is shown'
  - action: 'Add a comment to that post'
    expected: 'The comment is shown under the post'
  - action: 'Open the post menu, choose Delete Post and confirm'
    expected: '"Successfully Deleted" is shown and it is no longer listed'
tags:
  - regression
  - buzz
  - web
target: web
priority: p2
---
