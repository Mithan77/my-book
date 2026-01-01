# Quickstart Guide: Physical AI & Humanoid Robotics Educational Book

## Overview

This guide provides a quick overview of how to get started with developing and contributing to the Physical AI & Humanoid Robotics educational book project.

## Prerequisites

- Node.js v18+ installed
- npm or yarn package manager
- Git for version control
- Basic understanding of Markdown and MDX syntax
- Familiarity with Docusaurus (optional but helpful)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/physical-ai-book.git
cd physical-ai-book
```

### 2. Navigate to the Website Directory

```bash
cd my-website
```

### 3. Install Dependencies

```bash
npm install
# or
yarn install
```

### 4. Run the Development Server

```bash
npm run start
# or
yarn start
```

This command starts a local development server and opens the website in your browser at `http://localhost:3000`.

### 5. Project Structure

Understanding the key directories and files:

```
my-website/
├── docs/                    # Book content in MDX format
│   ├── intro.md
│   ├── chapter-1-foundations/
│   └── ...
├── src/
│   ├── components/          # Custom React components
│   └── pages/               # Additional pages beyond docs
├── static/                  # Static assets (images, diagrams)
│   ├── img/
│   └── diagrams/
├── docusaurus.config.ts     # Docusaurus configuration
├── sidebars.ts              # Navigation structure
└── package.json             # Dependencies and scripts
```

## Adding Content

### Creating a New Chapter

1. Create a new directory in `docs/` with a descriptive name:

```bash
mkdir docs/chapter-7-learning-methods
```

2. Add an `index.md` file in the directory with basic information:

```md
---
sidebar_position: 7
title: Learning Methods in Physical AI
---

# Learning Methods in Physical AI

This chapter covers various approaches to learning in physical AI systems...
```

3. Add additional section files as needed:

```bash
touch docs/chapter-7-learning-methods/supervised-learning.md
touch docs/chapter-7-learning-methods/reinforcement-learning.md
touch docs/chapter-7-learning-methods/imitation-learning.md
```

4. Update `sidebars.ts` to include your new chapter in the navigation:

```ts
// In sidebars.ts
export default sidebar = {
  // ... other sections
  docs: [
    // ... other chapters
    {
      type: 'category',
      label: 'Learning Methods in Physical AI',
      items: [
        'chapter-7-learning-methods/index',
        'chapter-7-learning-methods/supervised-learning',
        'chapter-7-learning-methods/reinforcement-learning',
        'chapter-7-learning-methods/imitation-learning',
      ],
    },
  ],
};
```

### Adding Diagrams

1. Place SVG diagrams in the `static/diagrams/` directory
2. Reference them in your MDX files:

```md
import Diagram from '@site/static/diagrams/control-loop.svg';

<img src={Diagram} alt="Perception-Action Control Loop" />
```

### Adding Citations

Follow the IEEE citation format consistently throughout the book:

```md
According to recent research {cite:siciliano2017}, the field of robotics has evolved significantly.

<!-- At the end of the document -->
## References

{bibliography}
```

## Building the Website

To build the website for production:

```bash
npm run build
# or
yarn build
```

This generates a `build/` directory with the static files ready for deployment.

## Deployment

The website is configured for deployment to GitHub Pages. After building, the content can be deployed using:

```bash
npm run deploy
# or
yarn deploy
```

## Content Guidelines

### Writing Style

- Target audience: Beginner to intermediate learners in robotics and AI
- Use clear, concise language
- Introduce complex concepts gradually
- Include practical examples from real-world humanoid systems
- Maintain consistent terminology throughout

### Technical Accuracy

- Verify all technical claims with reliable sources
- Include citations for all non-trivial statements
- Use IEEE citation format consistently
- Have technical content reviewed by domain experts

### Diagrams and Visuals

- Include technical diagrams for kinematics, control loops, sensor fusion, etc.
- Ensure all diagrams are clearly labeled
- Provide alternative text for accessibility
- Use SVG format for scalability

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-chapter`
3. Make your changes
4. Commit your changes: `git commit -m 'Add an amazing chapter on topic X'`
5. Push to the branch: `git push origin feature/amazing-chapter`
6. Submit a pull request

## Running Tests

To validate the content and build process:

```bash
npm run test
# or
yarn test
```

This runs content validation checks, link verification, and ensures the site builds without errors.

## Additional Scripts

- `npm run serve` - Serve the built website locally for testing
- `npm run docusaurus` - Run Docusaurus commands directly
- `npm run swizzle` - Customize Docusaurus components