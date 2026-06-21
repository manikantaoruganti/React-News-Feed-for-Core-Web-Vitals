import React from 'react';

interface SidebarProps {
  headlines: string[];
}

const Sidebar: React.FC<SidebarProps> = ({ headlines }) => {
  return (
    <aside className="bg-[#262626] rounded-2xl p-6 shadow-lg border border-[#2F2F2F]">
      <h2 className="text-2xl font-bold text-white mb-6">Trending News</h2>
      <ul className="space-y-4">
        {headlines.map((headline, index) => (
          <li key={index} className="border-b border-[#2F2F2F] pb-4 last:border-b-0 last:pb-0">
            <a href="#" className="block text-white hover:text-[#38bdf8] transition-colors duration-200 text-lg leading-snug">
              {headline}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
