
# Design System

## 1. Overview

The Maahin Portfolio design system defines the visual guidelines and reusable interface principles for the portfolio website.

The design direction focuses on a modern, minimal, dark editorial aesthetic with clear typography, balanced spacing, and consistent components.

## 2. Design Principles

The interface follows these principles:

- Minimal and clean layouts.
- Clear visual hierarchy.
- Consistent spacing and alignment.
- Readable typography.
- Subtle animations and transitions.
- Responsive layouts.
- Consistent components across sections.
- Avoid unnecessary visual decoration.

## 3. Color Palette

The initial design direction uses a dark color palette.

| Token | Suggested Value | Purpose |
|---|---|---|
| Background | #0A0A0A | Main background |
| Surface | #141414 | Cards and panels |
| Elevated Surface | #1C1C1C | Elevated components |
| Primary Text | #F5F5F5 | Main text |
| Secondary Text | #A1A1AA | Supporting text |
| Muted Text | #71717A | Less prominent text |
| Border | #27272A | Component borders |
| Accent | #FFFFFF | Primary highlights |

These are initial design tokens and should be verified against the implemented interface.

## 4. Typography

Typography should maintain readability and a strong editorial appearance.

### Typography Guidelines

- Use clear and readable font families.
- Maintain consistent heading hierarchy.
- Use appropriate line height.
- Avoid excessive font weight variations.
- Keep paragraph widths comfortable for reading.

### Text Hierarchy

| Element | Usage |
|---|---|
| H1 | Main page heading |
| H2 | Section headings |
| H3 | Subsection headings |
| Body | General content |
| Small Text | Labels and supporting information |

Font families and exact sizes will be finalized during frontend implementation.

## 5. Spacing System

Use a consistent spacing scale to maintain alignment.

| Token | Value |
|---|---|
| XS | 4px |
| SM | 8px |
| MD | 16px |
| LG | 24px |
| XL | 32px |
| 2XL | 48px |
| 3XL | 64px |
| 4XL | 96px |

Spacing should remain consistent between sections, cards, buttons, and content groups.

## 6. Layout Guidelines

- Use a consistent content container.
- Maintain balanced horizontal spacing.
- Avoid overcrowded sections.
- Use whitespace to separate content.
- Keep important information visually prominent.
- Ensure layouts work across different screen sizes.

## 7. Components

The following reusable components are planned for the portfolio interface.

### Navigation

- Clear navigation labels.
- Consistent spacing.
- Visible active navigation state.
- Responsive navigation behavior.

### Buttons

Button types may include:

- Primary Button
- Secondary Button
- Text Button

Buttons should have consistent padding, typography, borders, and hover states.

### Cards

Cards may be used for:

- Portfolio projects
- Skills
- Services
- Other grouped content

Cards should use consistent spacing, borders, and surface styling.

### Forms

Contact form elements should include:

- Text inputs
- Email input
- Text area
- Submit button
- Validation feedback
- Loading and submission states

## 8. Borders and Shadows

- Use subtle borders.
- Avoid excessive shadows.
- Maintain consistent corner radius.
- Use elevation only when it improves visual hierarchy.

Exact border radius and shadow values will be finalized during implementation.

## 9. Animation and Interaction

Animations should be subtle and purposeful.

Examples:

- Button hover transitions.
- Navigation interactions.
- Card hover effects.
- Smooth section transitions.
- Form submission feedback.

Avoid excessive motion that affects usability.

Respect the user's reduced-motion preference.

## 10. Responsive Design

The website should support:

- Desktop screens
- Laptop screens
- Tablet screens
- Mobile screens

Responsive design requirements:

- Use flexible layouts.
- Prevent horizontal overflow.
- Maintain readable typography.
- Make buttons and form controls easy to interact with.
- Adjust navigation for smaller screens.
- Maintain consistent spacing.

## 11. Accessibility

- Maintain sufficient text contrast.
- Use semantic HTML elements.
- Provide accessible form labels.
- Support keyboard navigation.
- Provide visible focus states.
- Avoid using color as the only indicator of information.
- Respect reduced-motion settings.

## 12. Design Consistency

All portfolio sections should follow the same visual guidelines.

Reusable styles and components should be preferred over independently styled elements.

Design changes should be reviewed across the complete website to maintain consistency.

## 13. Future Improvements

- Finalize exact typography and font choices.
- Establish reusable component variants.
- Define final responsive breakpoints.
- Create a consistent icon system.
- Document implemented animation patterns.
- Verify color contrast.
- Align design tokens with the production interface.
