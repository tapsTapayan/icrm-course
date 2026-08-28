"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { searchMaterials, weeks, units, topics } from "@/content";
import { PageShell } from "@/components/layout/PageShell";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { typeLabel } from "@/lib/access";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const results = useMemo(() => searchMaterials(q, false), [q]);

  const weekHits = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    return weeks.filter(
      (w) =>
        w.id.toLowerCase().includes(needle) ||
        w.title.toLowerCase().includes(needle) ||
        w.overview.toLowerCase().includes(needle) ||
        String(w.number) === needle ||
        `week ${w.number}`.includes(needle),
    );
  }, [q]);

  const unitHits = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    return units.filter(
      (u) =>
        u.id.toLowerCase().includes(needle) ||
        u.title.toLowerCase().includes(needle) ||
        u.phase.includes(needle),
    );
  }, [q]);

  const topicHits = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return [];
    return topics.filter(
      (t) =>
        t.id.toLowerCase().includes(needle) ||
        t.title.toLowerCase().includes(needle) ||
        t.subtopics.some((s) => s.toLowerCase().includes(needle)),
    );
  }, [q]);

  return (
    <PageShell>
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Search" }]} />
      <SectionHeader
        as="h1"
        eyebrow="Find materials"
        title="Search"
        description="Search by week, unit, topic, material type, or keyword."
      />

      <label className="search-field">
        <span className="eyebrow">Query</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. W01, governance, presentation, CLO-02"
          autoComplete="off"
        />
      </label>

      {!q.trim() ? (
        <p className="empty-note">Start typing to search published materials and the semester map.</p>
      ) : (
        <div className="search-results">
          <section>
            <h2 className="section-title">Materials ({results.length})</h2>
            {results.length === 0 ? (
              <p className="empty-note">No published materials matched.</p>
            ) : (
              <ul className="plain-list">
                {results.map((m) => (
                  <li key={m.meta.id}>
                    <Link href={m.meta.route}>
                      {m.meta.id} — {m.meta.title}
                    </Link>{" "}
                    <span className="list-meta">({typeLabel(m.meta.type)})</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section>
            <h2 className="section-title">Weeks ({weekHits.length})</h2>
            <ul className="plain-list">
              {weekHits.map((w) => (
                <li key={w.id}>
                  <Link href={`/weeks/${w.id}`}>
                    {w.id} — {w.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="section-title">Units ({unitHits.length})</h2>
            <ul className="plain-list">
              {unitHits.map((u) => (
                <li key={u.id}>
                  {u.id} — {u.title}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="section-title">Topics ({topicHits.length})</h2>
            <ul className="plain-list">
              {topicHits.map((t) => (
                <li key={t.id}>
                  {t.id} — {t.title}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </PageShell>
  );
}
