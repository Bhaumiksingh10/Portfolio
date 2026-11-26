---
title: Interview Scheduling Platform
summary: The backend of a platform where recruiters book interview slots, manage candidates and collect feedback, built in Java and Spring Boot during my CodSoft internship.
context: internship
contextLabel: Internship · CodSoft (remote)
role: Backend Development Intern
period: Jul 2025 – Sep 2025
stack: [Java, Spring Boot, Spring Security, JWT, Hibernate / JPA, MySQL]
featured: false
order: 4
---

## The problem

Coordinating interviews by hand between recruiters, interviewers and candidates leads to clashing slots and lost feedback.

## What I built

- REST APIs to book interview slots, manage candidates and collect post-interview feedback, organised into controller, service and repository layers.
- A MySQL schema modelled as Hibernate/JPA entities linking candidates, interviewers and interview slots, with Spring Data JPA repositories instead of hand-written JDBC.
- Security with Spring Security and stateless JWT: a custom filter validates the signed token on every request, and role-based access control limits each role to its own endpoints.
