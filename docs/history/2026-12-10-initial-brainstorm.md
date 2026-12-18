> **Estado:** histórico · **Fecha original:** 2026-12-10 · **Idioma:** inglés (se conserva tal cual)
>
> Documento de origen: la primera lluvia de ideas del producto, antes de definir la práctica orquestada por expertos. **No es la fuente de verdad**: la visión vigente está en [`../product/product-brief.md`](../product/product-brief.md). Las ideas de marketplace y espacios institucionales se conservan como visión de distribución a futuro. Las instituciones mencionadas son ejemplos ilustrativos; no existe ninguna relación ni respaldo de su parte. "Eduverse" era un nombre provisional; el producto se llama Prometheus.

# Educational Learning Platform — Initial Brainstorming

**Project status:** Initial product discovery / brainstorming  
**Development approach:** SDD (Specification-Driven Development)  
**Purpose of this document:** Preserve the first product ideas and design principles discussed for future development.

> This document consolidates the conversation into a durable Markdown record. It preserves the original product direction, examples, UI concepts, and architectural ideas while organizing them for use as an initial SDD artifact. It is not yet a formal, implementation-ready specification.

---

## 1. Initial idea — the unified learning platform

### Original idea

The product is a web application for educational purposes, loosely comparable to Udemy, but designed to support both individual learners and institutional partners such as schools, universities, and independent teachers.

Students should be able to:
- Search for courses across the platform.
- Purchase courses directly.
- Access courses assigned to them by a school, university, or other institution.
- See all their learning in one account, even when courses come from different providers.

Possible examples of course providers or institutional spaces:
- Personal courses from independent teachers.
- Anáhuac University.
- Tecnológico de Monterrey (ITESM).
- UNAM.
- Other universities or education providers.

A university might create or link a student's account and enroll them in a course such as “Math 101.” Separately, the student might search the public catalog and purchase other courses.

### Core product idea

**A unified educational platform where independent teachers, universities, schools, and students coexist in the same ecosystem.**

The student should not need separate accounts or separate websites to access courses from different participating providers. They log in once and see their available learning opportunities in one place.

---

## 2. Initial landing page / student dashboard concept

The first visual direction explored a modern educational SaaS dashboard with:
- A dark navy sidebar.
- A light main content area.
- A global search bar for courses, topics, and institutions.
- A welcome banner with a message such as “Learn. Grow. Achieve.”
- Learning statistics.
- “My Courses” cards with progress indicators.
- Institutional browsing cards.
- Course recommendations.

The initial generated visual concept used the placeholder brand name **Eduverse**.

### Possible dashboard content

**Primary navigation**
- Home
- Explore
- My Courses / My Learning
- Certificates
- Notifications
- For Institutions
- For Teachers

**Dashboard sections**
1. Global course search.
2. A welcoming hero banner and “Explore Courses” call to action.
3. Learning statistics, such as enrolled courses, certificates, and learning time.
4. Courses in progress, including completion percentages.
5. Browse by institution.
6. Recommended courses.

**Example course cards**
- Python for Data Science — Personal Course.
- Business Analytics — Anáhuac.
- Liderazgo y Estrategia — ITESM.
- Historia de México — UNAM.

These examples are illustrative placeholders, not confirmed offerings from the named institutions.

### Suggested visual direction

- Dark navy for the main navigation and strong visual anchors.
- Indigo or blue accents for primary actions.
- A light gray or off-white canvas.
- Consistent course cards with thumbnails, provider identity, progress, and a clear action.
- Institutional colors used as accents within institutional spaces.
- Responsive layouts for mobile and desktop.

The brand name “Eduverse” is only a working placeholder; availability has not been checked.

---

## 3. A unified learning library

The student-facing product should separate **learning already available to the student** from **discovering new courses**.

### Main student destinations

**Home**  
A personalized dashboard with current courses, recent activity, deadlines, announcements, and recommendations.

**Explore**  
A marketplace where students can search and filter courses by subject, price, difficulty, language, instructor, or institution.

**My Learning**  
A consolidated library of every course the student is authorized to access, regardless of the provider or how access was granted. Filters could separate personal purchases, university courses, and other assigned learning.

**Certificates**  
Completed courses, completion dates, assessment results where appropriate, and verifiable certificates.

**Institutions**  
A directory of participating schools, universities, and training providers. Students can discover their institutional spaces and available offerings.

Institution-specific spaces should be accessible from the dashboard without forcing students into separate applications.

---

## 4. The central product differentiator: institutional identity inside one platform

The product should feel like one coherent platform, while letting each institution maintain a recognizable identity.

A student might be taking an ITESM course and feel as though they have entered the ITESM learning space. When they open an Anáhuac course, the experience should feel like entering Anáhuac territory.

This should **not** require:
- A separate website for each institution.
- A separate application or codebase for each institution.
- A completely different user experience or navigation model for every provider.

Instead, the product can offer **institutional learning spaces** within the shared platform.

### What can make a learning space feel authentic?

- Institution logo, colors, and visual identity.
- Institution-curated courses and collections.
- Academic program organization and terminology.
- Institution announcements and communications.
- Context about the course's relationship to the institution.
- Institution-specific learning paths and program information.

The visual design is the entry point; the educational context makes the experience feel authentic.

### Example institutional spaces

**Anáhuac**
- Engineering and professional development.
- Institution-assigned courses.
- A curated Anáhuac catalog.
- Academic announcements and program context.

**Tecnológico de Monterrey (ITESM)**
- Its own branded learning space.
- Its courses, collections, and announcements.
- The same underlying educational capabilities as other institutions.

**Global marketplace**
- Search across the entire ecosystem.
- Browse subjects, instructors, institutions, and professional skills.
- Discover courses without being limited to the institution that introduced a student to a topic.

---

## 5. SolidWorks example — a cross-provider learning journey

This example captures the intended student experience.

Imagine Carlos, an engineering student at Anáhuac, is taking a class called **Diseño de componentes**.

### Stage 1: An institution-assigned introductory course

Anáhuac grants Carlos access to an introductory SolidWorks course of approximately eight hours as a bonus or complement to his academic studies.

The course page feels like an Anáhuac experience:
- Anáhuac branding.
- Academic context.
- Clear information that the course is included in his program.
- Progress tracking.
- Completion status.

Carlos finishes the introductory course. The platform records his progress and completion.

### Stage 2: A related optional course

After completing the introduction, Carlos discovers a specialized SolidWorks course of approximately 20 hours.

This second course might be offered by an independent instructor or another provider. It is not included in his Anáhuac access, so Carlos can decide whether to purchase it.

The platform can recommend it as the next step in a learning path.

Carlos:
- Keeps the same account.
- Remains on the same platform.
- Does not lose his Anáhuac course access.
- Can continue his learning journey across providers.

**Important distinction:** “Certified” should only be used when the course genuinely provides an authorized or clearly defined certification. Completing a course is not necessarily equivalent to earning a professional certification.

### The principle

**The platform connects learning opportunities. Institutions and instructors provide the educational experiences.**

Discovery should not be limited to the institution that introduced the student to a subject. An Anáhuac learning path could recommend a relevant course from an independent instructor or another provider, provided the recommendation is presented accurately.

The platform must not imply that an institution endorses a course, recognizes its credits, or guarantees a certification unless that is explicitly true.

---

## 6. Equal platform capabilities, different identities

A key product principle is fairness between participating institutions.

**Every participating institution should have access to the same platform capabilities under the same applicable rules. Its educational experience may differ, but its technical capabilities should not be arbitrarily restricted because another institution is considered more prestigious.**

### Shared platform capabilities

Depending on the eventual product scope, common capabilities could include:
- Video and text lessons.
- Quizzes and assessments.
- Assignments and educational resources.
- Learning progress and analytics.
- Certificates, where authorized.
- Discussion and interaction tools.
- Teacher and administrator roles.

### Institution-specific customization

Institutions can differ in:
- Branding, colors, and logos.
- Course descriptions and terminology.
- Curated collections and recommendations.
- Institutional announcements.
- Custom learning paths.
- Academic program organization.
- Institution-specific policies.

Equal capabilities do not mean every user has identical permissions or that every feature is automatically enabled. For example, a teacher should not automatically have access to another teacher's student grades. Data isolation, permissions, configuration, and contractual rules still apply.

The goal is to avoid requiring a separately developed version of the application for each institution just to provide the same core functionality.

---

## 7. Product and architecture concepts

The following is a conceptual separation of responsibilities, not a finalized architecture.

### Layer 1 — Unified platform
- Identity and authentication.
- Global navigation.
- Search and discovery.
- Notifications.
- Student learning dashboard.

### Layer 2 — Experiences
**Institution spaces**
- Institutional identity.
- Curated catalogs.
- Academic organization.
- Institutional policies and announcements.

**Global marketplace**
- Search and discovery across providers.
- Course listings.
- Provider profiles.
- Purchase flows.

### Layer 3 — Shared learning engine
- Courses and lessons.
- Assessments.
- Progress tracking.
- Certificates and completion records.
- Learning activities.

### Layer 4 — Enrollment and entitlement
Determines:
- Who has access to a course.
- Why they have access.
- Which rules or conditions govern that access.

### Layer 5 — Shared infrastructure
Potential components include:
- Backend and frontend applications.
- Database.
- Media storage.
- Security and access controls.
- Auditing and operational monitoring.

### Important domain distinction

The **course**, the **student's enrollment/access**, and the **institutional experience** should not be treated as the same entity.

A course can be made available through multiple access arrangements. For example:
- A student purchases it personally.
- A university assigns it.
- A professor enrolls a class.
- A program includes it as part of a bundle.

These arrangements may grant access to the same course but have different enrollment sources, payment responsibilities, reporting needs, and permissions.

A student's account can aggregate learning from different providers while preserving each course's provider identity and access conditions.

---

## 8. Three modes of course discovery

The product should support three complementary ways of finding learning opportunities.

### 1. Global discovery
Search courses across the platform, subject to appropriate visibility rules.

### 2. Institution discovery
Browse a specific institution's catalog, programs, and curated recommendations.

### 3. Learning paths
Follow a sequence of related courses that can cross provider boundaries.

### Example learning path: Mechanical Design with SolidWorks

1. **Introduction to SolidWorks**
   - Provider: Anáhuac.
   - Duration: 8 hours.
   - Access: Included in an academic program.
   - Status: Completed.

2. **3D Modeling and Mechanical Assemblies**
   - Provider: Independent instructor.
   - Duration: 20 hours.
   - Access: Paid.
   - Status: Available to purchase.

3. **Advanced Simulation and Design Validation**
   - Provider: Another participating provider.
   - Duration: 12 hours.
   - Access: Optional.
   - Status: Recommended next.

This is a hypothetical example. Prerequisites and course recognition would depend on the actual providers.

Formal academic pathways must be distinguished from editorial recommendations. A recommendation must not imply that a university recognizes credits or endorses a provider unless that relationship exists.

---

## 9. Institutional and teacher experiences

The platform is not only a student dashboard. If universities and teachers are real partners, they need their own tools.

### Institution administrator
Potential responsibilities:
- Create academic groups.
- Invite staff.
- Import or provision student accounts.
- Assign courses.
- Review enrollment and completion reports.
- Manage institutional information and catalog presentation.

An early version could support CSV roster imports and manual course assignments before adding single sign-on (SSO), SCIM, or university APIs.

### Teacher dashboard
Potential responsibilities:
- Create and manage courses.
- Organize lessons.
- Upload educational material.
- Build quizzes.
- Monitor student progress.
- Manage course content.

### Course learning interface
Potential capabilities:
- Video and text lessons.
- Downloadable resources.
- Quizzes and assessments.
- Progress tracking.
- Discussion features, if included in scope.

These experiences should share common platform patterns and capabilities while respecting role-based permissions and institutional data boundaries.

---

## 10. Potential MVP sequence

The first release should demonstrate a coherent end-to-end student journey rather than attempting every feature at once.

1. **Student accounts and dashboard**
   - Authentication.
   - Profile.
   - Enrolled courses.
   - Progress display.

2. **Course catalog**
   - Course detail pages.
   - Search and categories.
   - Instructor profiles.
   - Institution identity.

3. **Enrollment and access control**
   - Support institution assignments and manually granted access.
   - Model purchases and entitlements cleanly.
   - Introduce real payment processing when the course lifecycle is ready.

4. **Learning experience**
   - Lessons.
   - Progress tracking.
   - A simple quiz.

5. **Teacher and institution portals**
   - Basic course creation.
   - Student enrollment.
   - Basic reporting.

6. **Certificates and payments**
   - Certificate verification.
   - Payment processing.
   - Refunds and instructor payouts, as later milestones.

A useful first end-to-end demonstration would let a student log in, discover a course, gain access through an enrollment, complete a lesson, and see the progress reflected on the home page.

---

## 11. Foundational product principles

These principles summarize the direction established in the brainstorming.

1. **One student identity.** Students use a single account and access all their authorized learning activities in one place.

2. **One shared learning platform.** Institutions and independent teachers use the same core educational capabilities.

3. **Distinct institutional identities.** Universities can offer recognizable, branded learning spaces without requiring separate applications.

4. **Multiple enrollment paths.** Students can gain access through purchases, institutional assignments, programs, or other authorized arrangements.

5. **Unified discovery.** The marketplace, institution catalogs, and learning paths work together to help students find their next learning opportunity.

6. **Fairness and isolation.** Institutions receive consistent core capabilities, while permissions, data access, and contractual rules are enforced appropriately.

7. **Student ownership of the learning journey.** The student's overall progress and learning history connect experiences across providers, without implying that every institution shares or recognizes every record.

### Product philosophy

> **The student belongs to their own learning journey. The institution owns its educational space. The platform connects them.**

This is the strongest current summary of the product's intended identity.

---

## 12. Open questions for future product discovery

These are deliberately unresolved. They should be discussed before treating this document as an implementation-ready specification.

### Business model
- Will the platform charge a commission on individual course sales?
- Will institutions pay subscriptions, per-student fees, or negotiate other arrangements?
- Can a course be both institution-assigned and individually purchasable?
- How will refunds, instructor payouts, and revenue sharing work?

### Identity and enrollment
- Can a student link an existing account to an institution?
- How will duplicate accounts be handled?
- Who is authorized to enroll students?
- How will access be revoked when a program or subscription ends?
- Can students retain personal purchases after leaving an institution?

### Institutional spaces
- How much branding customization is supported?
- Are institutional spaces public, private, or mixed?
- Can institutions create private courses or cohorts?
- What information can an institution see about a student's other learning activities?

### Learning paths and recognition
- Who can create learning paths: platform staff, institutions, teachers, or all of them?
- Can paths cross providers?
- How are prerequisites represented?
- How will the platform distinguish recommendations from formal academic programs?
- What constitutes a valid certificate, and who is authorized to issue it?

### Platform governance
- How are instructors and institutions verified?
- Who can publish or moderate courses?
- How are intellectual property and content ownership handled?
- What accessibility, privacy, security, and data-retention requirements apply?

### Product design
- What should the global marketplace landing page show to an anonymous visitor?
- What should the authenticated student home page prioritize?
- How should the platform communicate the difference between included, assigned, and paid courses?
- How visually distinct should institutional spaces be while retaining a consistent shared interface?

---

## 13. Handoff notes for SDD development

This document is a **product discovery artifact**, not yet a formal specification.

Before implementation, turn the agreed concepts into explicit requirements and acceptance criteria. A possible next sequence:

1. **Product brief:** target users, problems, value proposition, business model hypotheses, and non-goals.
2. **Domain model:** institution, user, role, course, provider, enrollment, entitlement, learning path, lesson, progress, and certificate.
3. **User journeys:** student discovery and enrollment; institutional assignment; teacher publishing; cross-provider learning path.
4. **Functional requirements:** precise behavior for each journey.
5. **Non-functional requirements:** security, privacy, accessibility, performance, auditability, and tenant isolation.
6. **UX specification:** student dashboard, global catalog, institutional space, course page, teacher portal, and administrator portal.
7. **Architecture decision records (ADRs):** document consequential design choices and alternatives.
8. **Implementation plan:** small, testable increments with acceptance criteria.

### Initial working assumptions
- The product is a unified platform, not a collection of institution-specific applications.
- Institutional branding is layered onto shared platform functionality.
- The global marketplace and institutional catalogs are connected.
- Course access may come from different sources.
- Learning paths can potentially span multiple providers.
- The student experience should remain cohesive while institutional identity is visible.
- No specific technology stack, pricing model, legal arrangement, or final architecture has been committed by this brainstorming alone.

---

**End of initial brainstorming record.**
