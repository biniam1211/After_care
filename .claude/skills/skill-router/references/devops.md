# DevOps, databases, infrastructure and performance

63 skills. **auto** = Claude can invoke it directly with the Skill tool. **manual** = read `../../<name>/SKILL.md` (relative to this file) and follow it, or tell the user to type `/<name>`.

| Skill | Mode | What it does |
|---|---|---|
| `aws-cloud-patterns` | manual | AWS cloud patterns for Lambda, ECS, S3, DynamoDB, and Infrastructure as Code with CDK/Terraform |
| `benchmark-optimization-loop` | manual | Convert 'make it faster' requests into a bounded measured optimization loop — baseline first, generate one-hypothesis variants, benchmark each against a correctness gate, and… |
| `bun-runtime` | manual | Bun as runtime, package manager, bundler, and test runner. When to choose Bun vs Node, migration notes, and Vercel support. |
| `ci-cd-and-automation` | manual | Automates CI/CD pipeline setup. Use when setting up or modifying build and deployment pipelines. Use when you need to automate quality gates, configure test runners in CI, or… |
| `ci-cd-pipelines` | manual | CI/CD pipeline patterns for GitHub Actions, GitLab CI, testing strategies, and deployment automation |
| `cisco-ios-patterns` | manual | Cisco IOS and IOS-XE review patterns for show commands, config hierarchy, wildcard masks, ACL placement, interface hygiene, and safe change-window verification. Use when… |
| `clickhouse-io` | manual | ClickHouse database patterns, query optimization, analytics, and data engineering best practices for high-performance analytical workloads. Use when writing ClickHouse schemas… |
| `dashboard-builder` | manual | Build monitoring dashboards that answer real operator questions for Grafana, SigNoz, and similar platforms. Use when turning metrics into a working dashboard instead of a… |
| `data-engineering` | manual | Data engineering patterns for ETL pipelines, data warehousing, Apache Spark, and data quality validation |
| `data-throughput-accelerator` | manual | Diagnose and accelerate large data movement — ingestion, backfill, export, ETL, warehouse loading, manifest catch-up, and table synchronization — by isolating the true… |
| `database-migrations` | auto | Write safe, reversible database migrations: schema changes, backfills, zero-downtime expand-contract changes for Postgres/MySQL/Supabase and ORMs. |
| `database-optimization` | manual | Query optimization, indexing strategies, and database performance tuning for PostgreSQL and MySQL |
| `deployment-patterns` | manual | Deployment workflows, CI/CD pipeline patterns, Docker containerization, health checks, rollback strategies, and production readiness checklists for web applications. Use when… |
| `deprecation-and-migration` | manual | Manages deprecation and migration. Use when removing old systems, APIs, or features. Use when migrating users from one implementation to another. Use when migrating a database… |
| `devops-automation` | manual | CI/CD pipeline design with GitHub Actions, Docker, Kubernetes, Helm, and GitOps patterns |
| `docker-best-practices` | manual | Docker best practices including multi-stage builds, compose patterns, image optimization, and security |
| `docker-patterns` | manual | Docker and Docker Compose patterns for local development, hardened CLI installer harnesses, container security, networking, volumes, and multi-service orchestration. Use when… |
| `flox-environments` | manual | Create reproducible, cross-platform (macOS/Linux) development environments with Flox, a declarative Nix-based environment manager. Use when setting up project toolchains,… |
| `generating-python-installer` | manual | Commercial-grade Python installer expert for Windows: Nuitka extreme compilation, dist slimming, DLL footprint analysis, and Inno Setup packaging to ship the smallest, fastest… |
| `git-advanced` | manual | Advanced git workflows including worktrees, bisect, interactive rebase, hooks, and recovery techniques |
| `git-guardrails-claude-code` | manual | Set up Claude Code hooks to block dangerous git commands (push, reset --hard, clean, branch -D, etc.) before they execute. Use when user wants to prevent destructive git… |
| `git-workflow` | manual | Git workflow patterns including branching strategies, commit conventions, keeping history clean and readable, tidying local commits before merging, merge vs rebase, conflict… |
| `git-workflow-and-versioning` | manual | Structures git workflow practices. Use when making any code change. Use when committing, branching, resolving conflicts, splitting uncommitted work in a messy working tree into… |
| `github-ops` | manual | GitHub repository operations, automation, and management. Issue triage, PR management, CI/CD operations, release management, and security monitoring using the gh CLI. Use when… |
| `homelab-network-readiness` | manual | Readiness checklist for homelab VLAN segmentation, local DNS filtering (Pi-hole, AdGuard Home), and WireGuard-style remote access. Use when planning or reviewing home network… |
| `homelab-network-setup` | manual | Practical home and homelab network planning for gateways, switches, access points, IP ranges, DHCP reservations, DNS, cabling, and common beginner mistakes. Use when planning… |
| `homelab-pihole-dns` | manual | Pi-hole installation, blocklist management, DNS-over-HTTPS setup, DHCP integration, local DNS records, and troubleshooting broken DNS resolution on a home network. Use when the… |
| `homelab-vlan-segmentation` | manual | Segmenting home networks into VLANs for IoT, guest, trusted, and server traffic using UniFi, pfSense/OPNsense, and MikroTik — including switch trunk config, firewall rules, and… |
| `homelab-wireguard-vpn` | manual | WireGuard VPN server setup, peer configuration, key generation, split tunneling vs full tunnel routing, and remote access to a home network from mobile and laptop clients. Use… |
| `i18n-sync` | manual | Translate and synchronize application JSON locale files using source-key usage, project terminology, and focused validation. Use when adding keys or languages, updating source… |
| `jira-integration` | manual | Use this skill when retrieving Jira tickets, analyzing requirements, updating ticket status, adding comments, or transitioning issues. Provides Jira API patterns via MCP or… |
| `jpa-patterns` | manual | JPA/Hibernate patterns for entity design, relationships, query optimization, transactions, auditing, indexing, pagination, and pooling in Spring Boot. Use when designing JPA… |
| `kubernetes-operations` | manual | Kubernetes operations including manifests, Helm charts, operators, troubleshooting, and resource management |
| `kubernetes-patterns` | manual | Kubernetes workload patterns, resource management, RBAC, probes, autoscaling, ConfigMap/Secret handling, and kubectl debugging for production-grade deployments. Use when… |
| `latency-critical-systems` | manual | Optimize and verify latency-sensitive systems — realtime dashboards, market data feeds, streaming agents, execution gateways, queues, and caches — by tracking p50/p95/p99… |
| `mailtrap-email-integration` | manual | Guides agents through integrating transactional email sending via Mailtrap's Email API, including sandbox testing, domain verification, and API authentication. Use when… |
| `migration` | manual | Implement reversible compatibility-safe transitions. Use for schema, data, API, protocol, configuration, or dependency migrations requiring rollback and preservation proof. |
| `monitoring-observability` | manual | Monitoring and observability with OpenTelemetry, Prometheus, Grafana dashboards, and structured logging |
| `mysql-patterns` | manual | MySQL and MariaDB schema, query, indexing, transaction, replication, and connection-pool patterns for production backends. Use when designing MySQL or MariaDB schemas and… |
| `netmiko-ssh-automation` | manual | Safe Python Netmiko patterns for read-only collection, bounded batch SSH, TextFSM parsing, guarded config changes, timeouts, and network automation error handling. Use when… |
| `network-bgp-diagnostics` | manual | Diagnostics-only BGP troubleshooting patterns for neighbor state, route exchange, prefix policy, AS path inspection, and safe evidence collection. Use when a BGP neighbor is… |
| `network-config-validation` | manual | Pre-deployment checks for router and switch configuration, including dangerous commands, duplicate addresses, subnet overlaps, stale references, management-plane risk, and… |
| `network-interface-health` | manual | Diagnose interface errors, drops, CRCs, duplex mismatches, flapping, speed negotiation issues, and counter trends on routers, switches, and Linux hosts. Use when an interface… |
| `nextjs-turbopack` | manual | Next.js 16+ and Turbopack guidance — incremental Rust bundling, file-system caching, faster dev startup and HMR, Turbopack vs webpack tradeoffs, and the middleware.ts to… |
| `observability-and-instrumentation` | manual | Instruments code so production behavior is visible and diagnosable. Use when adding logging, metrics, tracing, or alerting. Use when shipping any feature that runs in… |
| `opensource-pipeline` | manual | Open-source pipeline: fork, sanitize, and package private projects for safe public release. Chains 3 agents (forker, sanitizer, packager). Triggers: '/opensource', 'open source… |
| `performance-optimization` | auto | Optimizes application performance across frontend, backend, queries, and databases. Use when performance requirements exist, when you suspect performance regressions, when Core… |
| `postgres-optimization` | manual | PostgreSQL optimization including indexes, query plans, partitioning, JSONB operations, and connection pooling |
| `postgres-patterns` | auto | PostgreSQL database patterns for query optimization, schema design, indexing, and security. Based on Supabase best practices. Use when designing PostgreSQL schemas, indexes, or… |
| `prisma-patterns` | manual | Prisma ORM patterns for TypeScript backends — schema design, query optimization, transactions, pagination, and critical traps like updateMany returning count not records,… |
| `production-audit` | manual | Local-evidence production readiness audit for shipped apps, pre-launch reviews, post-merge checks, and "what breaks in prod?" questions without sending repo data to an external… |
| `project-flow-ops` | manual | Operate execution flow across GitHub and Linear by triaging issues and pull requests, linking active work, and keeping GitHub public-facing while Linear remains the internal… |
| `react-performance` | manual | React and Next.js performance optimization patterns adapted from Vercel Engineering's React Best Practices (https://github.com/vercel-labs/agent-skills). Organizes 70+ rules… |
| `redis-patterns` | manual | Redis data structure patterns, caching strategies, distributed locks, rate limiting, pub/sub, and connection management for production applications. Use when adding caching, a… |
| `repo-scan` | manual | Bootstrap pointer that installs the external repo-scan skill from a pinned, reviewable commit. Use when repo-scan must be installed before running its cross-stack source-code… |
| `setup-pre-commit` | manual | Set up Husky pre-commit hooks with lint-staged (Prettier), type checking, and tests in the current repo. Use when user wants to add pre-commit hooks, set up Husky, configure… |
| `shipping-and-launch` | manual | Prepares production launches. Use when preparing to deploy to production, or when asking what needs to be in place before shipping. Use when you need a pre-launch checklist,… |
| `terminal-ops` | manual | Evidence-first repo execution workflow for ECC. Use when the user wants a command run, a repo checked, a CI failure debugged, or a narrow fix pushed with exact proof of what… |
| `toolkit-performance-optimization` | manual | Web performance optimization including bundle analysis, lazy loading, caching strategies, and Core Web Vitals |
| `toolkit-redis-patterns` | manual | Redis patterns including caching strategies, pub/sub, streams for event processing, Lua scripts, and data structures |
| `uncloud` | manual | Use when managing an Uncloud cluster — deploying services, configuring Caddy ingress, adding static proxy routes for non-cluster devices, publishing ports, scaling, inspecting… |
| `vite-patterns` | manual | Vite build tool patterns including config, plugins, HMR, env variables, proxy setup, SSR, library mode, dependency pre-bundling, and build optimization. Activate when working… |
| `websocket-realtime` | manual | Real-time communication patterns with WebSocket, Socket.io, Server-Sent Events, and scaling strategies |
