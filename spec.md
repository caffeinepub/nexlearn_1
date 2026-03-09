# NexLearn

## Current State
Full-stack eLearning platform with a deep-space aesthetic. Backend has 6 seeded courses (Technology, Science, Design, Business, AI categories). Footer shows "Built with love using caffeine.ai". No course by Sarthak Arya exists.

## Requested Changes (Diff)

### Add
- New course: "Full-Stack Web Development" by instructor **Sarthak Arya**, category: Technology, level: Intermediate, duration: 10 weeks, with a detailed curriculum covering HTML/CSS, JavaScript, React/TypeScript, backend, databases, Internet Computer, deployment, and a capstone project.
- "Made by Sarthak Arya" credit in the footer.

### Modify
- Backend `initialize()` seed data: add the new Sarthak Arya course.
- Footer in `App.tsx`: add "Made by Sarthak Arya" text alongside the existing caffeine.ai credit.

### Remove
- Nothing removed.

## Implementation Plan
1. Regenerate backend Motoko with the new course added to the seed data.
2. Update `App.tsx` footer to include "Made by Sarthak Arya".
