---
title: Finance Dashboard Backend
summary: A secure REST API for a finance dashboard, with JWT login, three roles enforced at two layers, filtered and paginated transactions, and dashboard summaries with monthly trends.
context: personal
contextLabel: Take-home project
role: Backend developer
period: Apr 2026
stack: [Java 17, Spring Boot 3, Spring Security, JWT, Spring Data JPA, MySQL / H2, JUnit 5, Mockito]
repo: https://github.com/Bhaumiksingh10/Finance-Data-Processing-and-Access-Control-Backend
featured: true
order: 2
---

## The brief

Build the backend for a finance dashboard where different users can see and change different things: viewers read the data, analysts manage transactions, and admins manage users.

## What I built

- **JWT authentication** with Spring Security: register and login endpoints, and a custom filter that checks the token on every request.
- **Role-based access at two layers**: URL rules in the security config, plus `@PreAuthorize` on each controller method, for viewer, analyst and admin roles.
- **A transactions API** with filtering by type, category and date range, pagination and sorting, and soft deletes so no record is ever lost.
- **Dashboard summaries**: total income, expenses and balance, totals by category, monthly trends and recent activity.
- **A consistent API**: every response uses the same envelope, input is validated on the request DTOs, and a global exception handler turns errors into clear responses.
- **Unit tests** for the transaction service with JUnit 5 and Mockito.

## Design choices

It runs on H2 with zero setup and switches to MySQL with one config change. DTOs keep the database entities out of the API, so the schema can change without breaking clients.
