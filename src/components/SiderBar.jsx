import React from "react";
import { Link, useLocation } from "react-router-dom";

const topics = [
  { label: "Basic Grammar", slug: "basic-grammar" },
  { label: "Present Simple", slug: "present-simple" },
 
];

export default function Sidebar({ lang }) {
  const location = useLocation();

  return (
    <aside className="w-64 bg-gray-100 p-4 border-r min-h-screen">
      <ul className="space-y-2">
        {topics.map((t) => {
          const path = `/${lang}/${t.slug}`;
          const isActive = location.pathname === path;

          return (
            <li key={t.slug}>
              <Link
                to={path}
                className={`block p-2 rounded capitalize ${
                  isActive
                    ? "bg-blue-600 text-white font-semibold"
                    : "hover:bg-blue-100"
                }`}
              >
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
