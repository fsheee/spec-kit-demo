<!--
Sync Impact Report:
- Version change: none -> 1.0.0
- Modified principles: All principles are new.
- Templates requiring updates:
  - ✅ F:\gemini-cli\demo\spec-kit-demo\.specify\templates\plan-template.md
  - ✅ F:\gemini-cli\demo\spec-kit-demo\README.md
-->
# Spec-Kit Demo Constitution

## Core Principles

### I. Component-Based Architecture
Code MUST be organized into small, reusable, and independent components. Each component should have a single responsibility.

### II. Separation of Concerns
Application logic MUST be separated from the UI. Data fetching, state management, and business logic should not be tightly coupled with presentation components.

### III. Performance by Default
Development MUST follow Next.js performance best practices. This includes using the `next/image` component for images, leveraging static generation (SSG) or incremental static regeneration (ISR) where possible, and code-splitting via dynamic imports.

### IV. Test-Driven Development (TDD)
All new features MUST be accompanied by tests. The Red-Green-Refactor cycle is mandatory.

### V. Consistent Styling with Tailwind CSS
All styling MUST be done using Tailwind CSS utility classes. Custom CSS should be avoided unless absolutely necessary and approved.

## Development Workflow

All new features and significant changes MUST be developed following the Spec-Kit workflow, initiated by the `speckit.*` commands. This ensures that all development adheres to the constitution.

## Governance

This constitution is the single source of truth for development standards. All code reviews MUST verify compliance with these principles. Amendments to this constitution require a pull request, discussion, and approval from the project maintainers.

**Version**: 1.0.0 | **Ratified**: 2025-11-02 | **Last Amended**: 2025-11-02
