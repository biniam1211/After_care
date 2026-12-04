# Language and framework patterns

53 skills. **auto** = Claude can invoke it directly with the Skill tool. **manual** = read `../../<name>/SKILL.md` (relative to this file) and follow it, or tell the user to type `/<name>`.

| Skill | Mode | What it does |
|---|---|---|
| `android-clean-architecture` | manual | Clean Architecture patterns for Android and Kotlin Multiplatform projects — module structure, dependency rules, UseCases, Repositories, and data layer patterns. Use when… |
| `angular-developer` | manual | Generates Angular code and provides architectural guidance. Trigger when creating projects, components, or services, or for best practices on reactivity (signals, linkedSignal,… |
| `api-and-interface-design` | manual | Guides stable API and interface design. Use when designing APIs, module boundaries, or any public interface. Use when creating REST or GraphQL endpoints, defining type… |
| `api-design` | manual | REST API design patterns including resource naming, status codes, pagination, filtering, error responses, versioning, and rate limiting for production APIs. Use when designing… |
| `api-design-patterns` | manual | REST API design with resource naming, pagination, versioning, and OpenAPI spec generation |
| `backend-patterns` | manual | Backend architecture patterns, API design, database optimization, and server-side best practices for Node.js, Express, and Next.js API routes. Use when building or reviewing… |
| `coding-standards` | manual | Baseline cross-project coding conventions for naming, readability, immutability, and code-quality review. Use detailed frontend or backend skills for framework-specific… |
| `compose-multiplatform-patterns` | manual | Compose Multiplatform and Jetpack Compose patterns for KMP projects — state management, navigation, theming, performance, and platform-specific UI. Use when building Compose or… |
| `content-hash-cache-pattern` | manual | Cache expensive file processing results using SHA-256 content hashes — path-independent, auto-invalidating, with service layer separation. Use when repeated file processing is… |
| `cpp-coding-standards` | manual | C++ coding standards based on the C++ Core Guidelines (isocpp.github.io). Use when writing, reviewing, or refactoring C++ code to enforce modern, safe, and idiomatic practices. |
| `dart-flutter-patterns` | manual | Production-ready Dart and Flutter patterns covering null safety, immutable state with Freezed, async composition, widget architecture, state management (BLoC, Riverpod,… |
| `django-celery` | manual | Django + Celery async task patterns — configuration, task design, beat scheduling, retries, canvas workflows, monitoring, and testing. Use when adding background jobs,… |
| `django-patterns` | manual | Django architecture patterns, REST API design with DRF, ORM best practices, caching, signals, middleware, and production-grade Django apps. Use when building or reviewing… |
| `dotnet-patterns` | manual | Idiomatic C# and .NET patterns, conventions, dependency injection, async/await, and best practices for building robust, maintainable .NET applications. Use when writing or… |
| `error-handling` | manual | Patterns for robust error handling across TypeScript, Python, and Go. Covers typed errors, error boundaries, retries, circuit breakers, and user-facing error messages. Use when… |
| `fastapi-patterns` | manual | FastAPI best practices covering project structure, Pydantic v2 schemas, dependency injection, async handlers, authentication, authorization, transactional service layers, and… |
| `flutter-dart-code-review` | manual | Library-agnostic Flutter/Dart code review checklist covering widget best practices, state management patterns (BLoC, Riverpod, Provider, GetX, MobX, Signals), Dart idioms,… |
| `foundation-models-on-device` | manual | Apple FoundationModels framework for on-device LLM — text generation, guided generation with @Generable, tool calling, and snapshot streaming in iOS 26+. Use when adding… |
| `frontend-patterns` | manual | Frontend development patterns for React, Next.js, state management, performance optimization, and UI best practices. Use when building or reviewing React or Next.js components,… |
| `golang-idioms` | manual | Idiomatic Go patterns for error handling, interfaces, concurrency, testing, and module management |
| `golang-patterns` | manual | Idiomatic Go patterns, best practices, and conventions for building robust, efficient, and maintainable Go applications. Use when writing or reviewing Go code and idiomatic… |
| `graphql-design` | manual | GraphQL schema design, resolver patterns, subscriptions, DataLoader for N+1 prevention, and error handling |
| `hexagonal-architecture` | manual | Design, implement, and refactor Ports & Adapters systems with clear domain boundaries, dependency inversion, and testable use-case orchestration across TypeScript, Java,… |
| `java-coding-standards` | manual | Java coding standards for Spring Boot and Quarkus services: naming, immutability, Optional usage, streams, exceptions, generics, CDI, reactive patterns, and project layout.… |
| `kotlin-coroutines-flows` | manual | Kotlin Coroutines and Flow patterns for Android and KMP — structured concurrency, Flow operators, StateFlow, error handling, and testing. Use when writing coroutines or Flow… |
| `kotlin-exposed-patterns` | manual | JetBrains Exposed ORM patterns including DSL queries, DAO pattern, transactions, HikariCP connection pooling, Flyway migrations, and repository pattern. Use when working with… |
| `kotlin-ktor-patterns` | manual | Ktor server patterns including routing DSL, plugins, authentication, Koin DI, kotlinx.serialization, WebSockets, and testApplication testing. Use when building a Ktor server —… |
| `kotlin-patterns` | manual | Idiomatic Kotlin patterns, best practices, and conventions for building robust, efficient, and maintainable Kotlin applications with coroutines, null safety, and DSL builders.… |
| `laravel-patterns` | manual | Laravel architecture patterns, routing/controllers, Eloquent ORM, service layers, queues, events, caching, and API resources for production apps. Use when building or reviewing… |
| `microservices-design` | manual | Microservices design patterns including service mesh, event-driven architecture, saga pattern, and API gateway |
| `migrate-to-shoehorn` | manual | Migrate test files from `as` type assertions to @total-typescript/shoehorn. Use when user mentions shoehorn, wants to replace `as` in tests, or needs partial test data. |
| `mobile-development` | manual | Mobile development patterns for React Native and Flutter including navigation, state management, and responsive design |
| `nestjs-patterns` | manual | NestJS architecture patterns for modules, controllers, providers, DTO validation, guards, interceptors, config, and production-grade TypeScript backends. Use when building or… |
| `nextjs-mastery` | manual | Next.js 14+ App Router patterns including RSC, ISR, middleware, parallel routes, and data fetching |
| `nuxt4-patterns` | manual | Nuxt 4 app patterns for hydration safety, performance, route rules, lazy loading, and SSR-safe data fetching with useFetch and useAsyncData. Use when building or reviewing a… |
| `perl-patterns` | manual | Modern Perl 5.36+ idioms, best practices, and conventions for building robust, maintainable Perl applications. Use when writing or reviewing modern Perl 5.36+ code. |
| `python-best-practices` | manual | Pythonic code with modern type hints, dataclasses, async patterns, packaging, and testing |
| `python-patterns` | manual | Pythonic idioms, PEP 8 standards, type hints, and best practices for building robust, efficient, and maintainable Python applications. Use when writing or reviewing Python code… |
| `quarkus-patterns` | manual | Quarkus 3.x LTS architecture patterns with Camel for messaging, RESTful API design, CDI services, data access with Panache, and async processing. Use for Java Quarkus backend… |
| `rails-patterns` | manual | Ruby on Rails framework patterns for Rails 7.1+ and 8.x apps. Covers the directory contract, skinny controllers with service objects, form objects, query objects, idiomatic… |
| `react-native-patterns` | auto | React Native and Expo app patterns — Expo Router navigation, state separation (server/client/route/form), TanStack Query data fetching with Zod, performant lists,… |
| `react-patterns` | auto | React 18/19 patterns including hooks discipline, server/client component boundaries, Suspense + error boundaries, form actions, data fetching, state management decision trees,… |
| `rust-patterns` | manual | Idiomatic Rust patterns, ownership, error handling, traits, concurrency, and best practices for building safe, performant applications. Use when writing or reviewing Rust code… |
| `rust-systems` | manual | Rust systems programming patterns including ownership, traits, async runtime, error handling, and unsafe guidelines |
| `springboot-patterns` | manual | Spring Boot architecture patterns, REST API design, layered services, data access, caching, async processing, and logging. Use for Java Spring Boot backend work. Use when… |
| `swift-actor-persistence` | manual | Thread-safe data persistence in Swift using actors — in-memory cache with file-backed storage, eliminating data races by design. Use when persisting data in Swift and a data… |
| `swift-concurrency-6-2` | manual | Swift 6.2 Approachable Concurrency — single-threaded by default, @concurrent for explicit background offloading, isolated conformances for main actor types. Use when adopting… |
| `tinystruct-patterns` | manual | Expert guidance for developing with the tinystruct Java framework. Use when working on the tinystruct codebase or any project built on tinystruct — including creating… |
| `toolkit-django-patterns` | manual | Django architecture patterns including DRF, ORM optimization, signals, middleware, and project structure |
| `toolkit-react-patterns` | manual | React 19 patterns including Server Components, Actions, Suspense, hooks, and component composition |
| `toolkit-springboot-patterns` | manual | Spring Boot patterns including JPA repositories, REST controllers, layered services, and configuration |
| `typescript-advanced` | manual | Advanced TypeScript patterns including generics, conditional types, mapped types, template literals, and type guards |
| `vue-patterns` | manual | Vue.js 3 Composition API patterns, component architecture, reactivity best practices, Pinia state management, Vue Router navigation, and Nuxt SSR patterns. Activates for Vue,… |
