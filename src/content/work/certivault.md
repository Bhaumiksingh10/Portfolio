---
title: CertiVault — Certificate Verification
summary: A Spring Boot platform where every certificate gets a unique QR code that anyone can scan to confirm it's genuine, with every verification attempt logged.
context: personal
contextLabel: Personal project
role: Backend developer
period: Aug 2025 – Nov 2025
stack: [Java, Spring Boot, Spring Security, JWT, MySQL, REST APIs]
featured: false
order: 5
# Add `repo: <GitHub link>` once the code is public.
---

## The problem

Paper and PDF certificates are easy to fake, and checking one usually means emailing whoever issued it.

## What I built

- Certificate issuing and verification in Spring Boot, where every certificate gets a unique QR code.
- A public, no-login verification endpoint: scan the QR code with a phone camera and see straight away whether the certificate is genuine.
- A MySQL schema and REST APIs for issuing, verification and an audit log of every verification attempt, with certificate IDs indexed for fast lookups.
- Issuer actions secured with Spring Security, JWT and role-based access control.
