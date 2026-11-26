---
title: WhatsApp Business SaaS at Oraqosoft
summary: Full-stack features for a production multi-tenant WhatsApp Business platform, from Meta API integrations to an LLM-powered API, on Angular 17, Node.js/Express and MySQL.
context: employment
contextLabel: Oraqosoft · Current role
role: Software Developer Trainee
period: Jul 2026 – Present
stack: [Angular 17, Node.js, Express, MySQL, Meta Marketing API, OpenRouter]
featured: true
order: 1
# Product names and internal details are left out on purpose.
---

## The product

A multi-tenant SaaS that lets businesses connect their WhatsApp Business accounts and run their WhatsApp campaigns from one place. Many businesses share the same app, so every query has to stay inside its own tenant's data.

## What I built

- **Meta Embedded Signup** for WhatsApp onboarding, and **Ads Insights** through the Meta Marketing API.
- An **LLM-powered resume-tailoring API** in Express that rewrites a resume for a job description and exports PDF or Word. I moved its model layer from Gemini to OpenRouter and replaced headless-Chrome Puppeteer with pdfmake to cut server memory.
- **Password security across the stack**: a live strength meter and requirements checklist in Angular, the same rules enforced on the Express server, and the forgot-password email flow.
- **Twilio click-to-call and AI voice-campaign** proofs of concept.
- The **company website**, with Astro, React and Tailwind CSS.

## What I caught in code review

A competing implementation generated with Gemini had a hard-coded `clientId = 1`. It would have let every tenant read and overwrite one client's data. I flagged it before that implementation was adopted.

## Making the codebase easier to work in

The codebase had no documentation, so I documented all 17 of its feature areas, tracing each one from the screen through the API to its controller.
