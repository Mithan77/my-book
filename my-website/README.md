# Physical AI & Humanoid Robotics Educational Book

This website hosts an educational resource on Physical AI and Humanoid Robotics, covering foundational concepts, system architectures, and real-world implementations.

## About

This book provides comprehensive coverage of:
- Physical AI fundamentals and embodied intelligence
- Humanoid robot architectures (perception, planning, control)
- Hardware stacks and actuation systems
- Real-world examples (Tesla Optimus, Boston Dynamics Atlas, Figure 01, Agility Digit)
- Perception-planning-control loops in humanoid systems

## Installation

```bash
npm install
```

## Local Development

```bash
npm start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
npm build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true npm run deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> npm run deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
