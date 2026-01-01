---
sidebar_position: 3
title: Diagram Guidelines
---

# Diagram Guidelines

This document outlines the standards and guidelines for creating technical diagrams for the Physical AI & Humanoid Robotics educational book.

## Diagram Format

All technical diagrams in this book use the SVG (Scalable Vector Graphics) format for the following reasons:
- Scalability without quality loss
- Small file sizes
- Editability
- Accessibility support

## Diagram Types

We use specific diagram types for different concepts in Physical AI and robotics:

### Kinematics Diagrams
- Show joint configurations and degrees of freedom
- Illustrate forward and inverse kinematics
- Demonstrate workspace and reachability

### Control Loop Diagrams
- Visualize perception-action cycles
- Show feedback mechanisms
- Illustrate system stability

### Sensor Fusion Diagrams
- Display integration of multiple sensor inputs
- Show data processing pipelines
- Illustrate sensor complementarity

### Actuator Layout Diagrams
- Show placement and types of actuators
- Illustrate force/torque capabilities
- Demonstrate actuator coordination

### Morphology Diagrams
- Illustrate robot form and structure
- Show design principles and constraints
- Demonstrate biomechanical inspiration

## Creating SVG Diagrams

### Tools
- Use vector graphics tools like Inkscape (free) or Adobe Illustrator
- Consider specialized tools like draw.io for simpler diagrams
- Ensure final output is valid SVG format

### Guidelines
- Use consistent color schemes throughout the book
- Maintain a clean, uncluttered appearance
- Label all important components clearly
- Include a legend if necessary
- Ensure sufficient contrast for accessibility
- Add descriptive alt text when embedding in MDX

### Accessibility
- Include descriptive alt text when embedding diagrams
- Use sufficient color contrast (minimum 4.5:1)
- Consider color-blind friendly palettes
- Provide textual descriptions of key visual information

## Diagram Directory Structure

Store SVG diagrams in the `static/diagrams/` directory with descriptive filenames:

```
static/
└── diagrams/
    ├── control-loop.svg
    ├── kinematic-chain.svg
    ├── sensor-fusion.svg
    └── humanoid-morphology.svg
```

## Embedding Diagrams in Content

To embed diagrams in your MDX content:

```md
import Diagram from '@site/static/diagrams/control-loop.svg';

<img src={Diagram} alt="Perception-Action Control Loop: Shows the feedback loop between perception, planning, and action systems in humanoid robots." />
```

## Quality Standards

- Diagrams must accurately represent the technical concepts
- Maintain consistency with the book's visual style
- Ensure diagrams enhance understanding rather than merely decorate the text
- Test diagrams at different zoom levels and screen sizes

import BookNavigation from '@site/src/components/BookNavigation';

<BookNavigation />