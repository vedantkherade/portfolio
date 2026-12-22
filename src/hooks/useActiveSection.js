import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || '');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 160) {
        setActiveId('');
        return;
      }

      const triggerLine = scrollY + window.innerHeight * 0.35;
      let current = sectionIds[0];

      for (const el of elements) {
        if (el.offsetTop <= triggerLine) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds]);

  return activeId;
}
