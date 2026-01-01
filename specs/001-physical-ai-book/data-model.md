# Data Model: Physical AI & Humanoid Robotics Educational Book

## Core Entities

### Chapter
- **Name**: String (e.g., "Foundations of Physical AI", "Humanoid Perception Systems")
- **Fields**:
  - id: String (unique identifier, e.g., "ch1-foundations")
  - title: String (chapter title)
  - description: String (brief summary of chapter content)
  - content: String (chapter content in MDX format)
  - wordCount: Number (estimated word count)
  - concepts: Array<String> (key concepts covered in the chapter)
  - diagrams: Array<String> (diagram references used in the chapter)
  - citations: Array<Citation> (citations used in the chapter)
  - examples: Array<String> (real-world examples discussed)
  - prerequisites: Array<String> (prerequisite knowledge required)
  - learningOutcomes: Array<String> (what reader should understand after reading)
  - relatedChapters: Array<String> (IDs of related chapters)

### Concept
- **Name**: String (e.g., "Embodied Intelligence", "Motor Policy", "Perception-Action Loop")
- **Fields**:
  - id: String (unique identifier, e.g., "concept-embodied-intelligence")
  - name: String (concept name)
  - definition: String (clear definition of the concept)
  - explanation: String (detailed explanation of the concept)
  - relatedConcepts: Array<String> (IDs of related concepts)
  - chapters: Array<String> (IDs of chapters where this concept appears)
  - diagrams: Array<String> (diagram references that illustrate this concept)

### Citation
- **Name**: String (e.g., "Siciliano2017", "TeslaOptimus2023")
- **Fields**:
  - id: String (unique identifier, e.g., "cite-siciliano2017")
  - type: String (e.g., "academic", "industry", "technical-report", "video")
  - authors: Array<String> (list of authors)
  - title: String (title of the work)
  - journal: String (journal or conference name)
  - year: Number (publication year)
  - link: String (URL to the source)
  - accessedDate: String (date when source was accessed)
  - contentSummary: String (brief summary of the content)
  - relevance: String (how this source is relevant to the book)
  - chapters: Array<String> (IDs of chapters where this citation is used)

### Diagram
- **Name**: String (e.g., "KinematicChain", "ControlLoop")
- **Fields**:
  - id: String (unique identifier, e.g., "diag-kinematic-chain")
  - title: String (diagram title)
  - description: String (description of what the diagram illustrates)
  - type: String (e.g., "kinematics", "control-loop", "sensor-fusion", "actuator-layout", "morphology")
  - filePath: String (path to the diagram file in static/img/diagrams/)
  - altText: String (alternative text for accessibility)
  - chapters: Array<String> (IDs of chapters where this diagram is used)
  - concepts: Array<String> (IDs of concepts illustrated by this diagram)

### Humanoid System
- **Name**: String (e.g., "Tesla Optimus", "Boston Dynamics Atlas")
- **Fields**:
  - id: String (unique identifier, e.g., "system-tesla-optimus")
  - name: String (name of the humanoid system)
  - manufacturer: String (company that created the system)
  - releaseYear: Number (year of first public demonstration or announcement)
  - keyFeatures: Array<String> (main capabilities and features)
  - technicalSpecifications: Object (detailed technical specs like height, weight, degrees of freedom)
  - controlApproach: String (how the system is controlled)
  - learningApproach: String (how the system learns or is programmed)
  - applications: Array<String> (intended or demonstrated applications)
  - limitations: Array<String> (known limitations or constraints)
  - chapters: Array<String> (IDs of chapters where this system is discussed)
  - citations: Array<String> (citations related to this system)

### Real-World Example
- **Name**: String (e.g., "Tesla Optimus Use Case", "Atlas Walking Gait")
- **Fields**:
  - id: String (unique identifier, e.g., "example-tesla-optimus-use-case")
  - title: String (title of the example)
  - description: String (detailed description of the example)
  - systemId: String (ID of the humanoid system involved)
  - scenario: String (the specific scenario or situation)
  - technicalApproach: String (how the system addresses the scenario)
  - outcome: String (result or capability demonstrated)
  - chapters: Array<String> (IDs of chapters where this example is used)
  - concepts: Array<String> (IDs of concepts illustrated by this example)

## Relationships

### Chapter Relationships
- A Chapter may contain multiple Concepts
- A Chapter may reference multiple Citations
- A Chapter may include multiple Diagrams
- A Chapter may discuss multiple Humanoid Systems
- A Chapter may include multiple Real-World Examples
- A Chapter may have prerequisite knowledge from other Chapters
- A Chapter may be related to other Chapters

### Concept Relationships
- A Concept may be explained in multiple Chapters
- A Concept may be illustrated by multiple Diagrams
- A Concept may be related to other Concepts

### Citation Relationships
- A Citation may be used in multiple Chapters
- A Citation may be related to multiple Concepts

### Diagram Relationships
- A Diagram may be used in multiple Chapters
- A Diagram may illustrate multiple Concepts

### Humanoid System Relationships
- A Humanoid System may be discussed in multiple Chapters
- A Humanoid System may be referenced in multiple Citations
- A Humanoid System may be featured in multiple Real-World Examples

## Validation Rules

### Chapter Validation
- Title must not be empty
- Content must be between 800-2000 words (appropriate for chapter section)
- Must include at least 3 key concepts
- Must include at least 1 citation
- Must have 1-3 learning outcomes
- Word count must be within project constraints

### Concept Validation
- Name must be unique across all concepts
- Definition must be concise (1-2 sentences)
- Explanation must be detailed but accessible
- Must be referenced in at least one chapter

### Citation Validation
- All required fields must be present
- Link must be a valid URL
- Accessed date must be recent (within 6 months for web sources)
- Type must be one of the defined types

### Diagram Validation
- File must exist at the specified path
- Alt text must be provided for accessibility
- Type must be one of the defined types

### Humanoid System Validation
- Name must be unique
- Must include all technical specifications
- Must have at least one chapter that discusses it

## State Transitions (if applicable)

Not applicable for this static content project.