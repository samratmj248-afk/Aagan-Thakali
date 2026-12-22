"use client";

import { useMemo, useState } from "react";
import {
  menuCategories,
  regionalDishes,
  type MenuCategory,
} from "@/lib/menu-data";

export function MenuExplorer() {
  const [category, setCategory] = useState<MenuCategory>("All dishes");
  const [query, setQuery] = useState("");

  const filteredDishes = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return regionalDishes.filter((dish) => {
      const matchesCategory =
        category === "All dishes" || dish.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${dish.name} ${dish.place} ${dish.description}`
          .toLocaleLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="menu-explorer">
      <div className="menu-controls">
        <div className="category-list" role="group" aria-label="Filter menu by region">
          {menuCategories.map((item) => (
            <button
              aria-pressed={category === item}
              className={category === item ? "category-button is-active" : "category-button"}
              key={item}
              onClick={() => setCategory(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
        <label className="menu-search">
          <span className="visually-hidden">Search regional dishes</span>
          <input
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search dishes"
            type="search"
            value={query}
          />
          <span aria-hidden="true">⌕</span>
        </label>
      </div>

      <p className="menu-result-count" aria-live="polite">
        {filteredDishes.length} {filteredDishes.length === 1 ? "dish" : "dishes"}
      </p>

      {filteredDishes.length > 0 ? (
        <div className="dish-grid">
          {filteredDishes.map((dish, index) => (
            <article className="dish-card" key={dish.name}>
              <div
                className="dish-art"
                role="img"
                aria-label={`Illustrative food photograph for ${dish.name}`}
                style={{ backgroundImage: `url("${dish.image}")` }}
              >
                <span className="dish-index">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="dish-copy">
                <div className="dish-meta">
                  <span>{dish.category}</span>
                  <span>{dish.place}</span>
                </div>
                <h2>{dish.name}</h2>
                <p>{dish.description}</p>
                {dish.note ? <p className="dish-note">{dish.note}</p> : null}
                <a
                  className="button button-primary"
                  href={`https://wa.me/9779858426559?text=${encodeURIComponent(
                    `Namaste Aagan Thakali! I would like to order: ${dish.name} (${dish.place}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ marginTop: "14px", display: "inline-flex" }}
                >
                  Order on WhatsApp <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="menu-empty">
          No dishes match that search. Try another name or choose a different category.
        </p>
      )}
    </div>
  );
}
