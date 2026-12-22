"use client";

import { useContext, useState } from "react";
import { Gallery } from "./portfolio";
import { projects } from "./projects";
import styles from "./skills.module.css";

import { groups } from "./toolkit";
export function Skills() {
  const { select } = useContext(Gallery);
  const [category, setCategory] = useState(0);
  const [index, setIndex] = useState(0);
  const { name, skills } = groups[category];
  const [label, , description, project] = skills[index];
  return (
    <div className={styles.explorer}>
      <div className={styles.groups} role="group" aria-label="Skill categories">
        {groups.map((group, i) => (
          <button
            key={group.name}
            aria-pressed={category === i}
            onClick={() => {
              if (category !== i) {
                setCategory(i);
                setIndex(0);
              }
            }}
          >
            {group.name}
          </button>
        ))}
      </div>
      <div className={styles.grid} role="group" aria-label={name + " skills"}>
        {skills.map(([skill, path], i) => (
          <button
            key={skill}
            aria-pressed={index === i}
            aria-controls="skill-example"
            onClick={() => setIndex(i)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={path} />
            </svg>
            {skill}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" id="skill-example">
        <div key={label} className={styles.example}>
          <p>
            <strong>{label}</strong>{" "}
            {description.charAt(0).toLowerCase() + description.slice(1)}
          </p>
          {project !== undefined && (
            <a href="#projects" onClick={() => select(project)}>
              Explore {projects[project][0]} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
