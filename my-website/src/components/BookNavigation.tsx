import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useLocation } from '@docusaurus/router';

const BookNavigation = () => {
  const location = useLocation();
  const { siteConfig } = useDocusaurusContext();

  // Define the book structure for navigation
  const bookStructure = [
    {
      title: "Introduction",
      path: "/docs/intro",
      chapters: []
    },
    {
      title: "Chapter 1 - Foundations of Physical AI",
      path: "/docs/chapter-1-foundations",
      chapters: [
        { title: "Physical AI Principles", path: "/docs/chapter-1-foundations/physical-ai-principles" },
        { title: "Embodied Intelligence", path: "/docs/chapter-1-foundations/embodied-intelligence" },
        { title: "Perception-Action Loops", path: "/docs/chapter-1-foundations/perception-action-loops" }
      ]
    },
    {
      title: "Chapter 2 - Humanoid Components",
      path: "/docs/chapter-2-humanoid-components",
      chapters: [
        { title: "Perception Systems", path: "/docs/chapter-2-humanoid-components/perception-systems" },
        { title: "Planning Algorithms", path: "/docs/chapter-2-humanoid-components/planning-algorithms" },
        { title: "Control Mechanisms", path: "/docs/chapter-2-humanoid-components/control-mechanisms" }
      ]
    },
    {
      title: "Chapter 3 - Real-World Humanoid Examples",
      path: "/docs/chapter-3-real-world-examples",
      chapters: [
        { title: "Tesla Optimus", path: "/docs/chapter-3-real-world-examples/tesla-optimus" },
        { title: "Boston Dynamics Atlas", path: "/docs/chapter-3-real-world-examples/boston-dynamics-atlas" },
        { title: "Figure 01", path: "/docs/chapter-3-real-world-examples/figure-01" },
        { title: "Agility Digit", path: "/docs/chapter-3-real-world-examples/agility-digit" }
      ]
    }
  ];

  // Find the current section and chapter
  const currentSection = bookStructure.find(section => 
    location.pathname.startsWith(section.path) || 
    section.chapters.some(ch => location.pathname.startsWith(ch.path))
  );

  const currentChapter = currentSection 
    ? currentSection.chapters.find(ch => location.pathname.startsWith(ch.path))
    : null;

  // Find next and previous chapters
  let nextChapter = null;
  let prevChapter = null;

  for (let i = 0; i < bookStructure.length; i++) {
    const section = bookStructure[i];
    
    // Check if current chapter is in this section
    const chapterIndex = section.chapters.findIndex(ch => ch.path === location.pathname);
    
    if (chapterIndex !== -1) {
      // Found the current chapter
      if (chapterIndex < section.chapters.length - 1) {
        // Next chapter in the same section
        nextChapter = section.chapters[chapterIndex + 1];
      } else if (i < bookStructure.length - 1) {
        // First chapter of the next section
        nextChapter = bookStructure[i + 1].chapters[0];
      }
      
      if (chapterIndex > 0) {
        // Previous chapter in the same section
        prevChapter = section.chapters[chapterIndex - 1];
      } else if (i > 0) {
        // Last chapter of the previous section
        const prevSection = bookStructure[i - 1];
        prevChapter = prevSection.chapters[prevSection.chapters.length - 1];
      }
      break;
    }
    
    // Check if we're on a section index page
    if (location.pathname === section.path || 
        (section.path !== "/docs/intro" && location.pathname.startsWith(section.path + "/index"))) {
      if (section.chapters.length > 0) {
        nextChapter = section.chapters[0]; // First chapter of current section
      } else if (i < bookStructure.length - 1) {
        nextChapter = bookStructure[i + 1].chapters[0]; // First chapter of next section
      }
      
      if (i > 0) {
        const prevSection = bookStructure[i - 1];
        prevChapter = prevSection.chapters[prevSection.chapters.length - 1] || null;
      }
      break;
    }
  }

  return (
    <div className="book-navigation">
      <div className="navigation-container">
        {prevChapter && (
          <div className="nav-link prev">
            <Link to={prevChapter.path}>
              ← Previous: {prevChapter.title}
            </Link>
          </div>
        )}
        
        {nextChapter && (
          <div className="nav-link next">
            <Link to={nextChapter.path}>
              Next: {nextChapter.title} →
            </Link>
          </div>
        )}
      </div>
      
      <div className="toc-container">
        <h3>Table of Contents</h3>
        <ul className="toc-list">
          {bookStructure.map((section, index) => (
            <li key={index} className="toc-section">
              <Link 
                to={section.path} 
                className={location.pathname.startsWith(section.path) ? "active" : ""}
              >
                {section.title}
              </Link>
              {section.chapters.length > 0 && (
                <ul className="toc-chapters">
                  {section.chapters.map((chapter, chIndex) => (
                    <li key={chIndex}>
                      <Link 
                        to={chapter.path} 
                        className={location.pathname.startsWith(chapter.path) ? "active" : ""}
                      >
                        {chapter.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BookNavigation;