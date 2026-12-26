import { useMemo, useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { Avatar, SearchBar, Tag, PexelsImg } from '@/components/ui';
import { residents, currentUser } from '@/data/seed';
import { IMAGES } from '@/data/images';
import type { Resident } from '@/data/seed';

export function NeighboursTab() {
  const [query, setQuery] = useState('');
  const [tower, setTower] = useState<'all' | 'A' | 'B'>('all');
  const [aiMatch, setAiMatch] = useState(false);

  const matches = useMemo(() => {
    const interests = currentUser.interests.map((entry) => entry.toLowerCase());
    const languages = currentUser.languages.map((entry) => entry.name.toLowerCase());
    return residents
      .map((resident) => {
        const sharedInterests = resident.interests.filter((interest) =>
          interests.includes(interest.toLowerCase())
        );
        const sharedLanguages = resident.languages.filter((language) =>
          languages.includes(language.toLowerCase())
        );
        return { resident, score: sharedInterests.length * 2 + sharedLanguages.length };
      })
      .sort((a, b) => b.score - a.score);
  }, []);

  const ranked = useMemo(() => {
    if (!aiMatch) return residents;
    const scores = new Map(matches.map((entry) => [entry.resident.id, entry.score]));
    return [...residents].sort(
      (a, b) => (scores.get(b.id) ?? 0) - (scores.get(a.id) ?? 0)
    );
  }, [aiMatch, matches]);

  const visible = ranked.filter((resident) => {
    if (tower !== 'all' && !resident.apartment.startsWith(tower)) return false;
    if (query.trim()) {
      const haystack = `${resident.name} ${resident.languages.join(' ')} ${resident.interests.join(
        ' '
      )}`.toLowerCase();
      if (!haystack.includes(query.trim().toLowerCase())) return false;
    }
    return true;
  });

  const bestMatch = matches[0]?.score ? matches[0] : null;

  return (
    <div className="flex h-full flex-col">
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-start justify-between gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Neighbours</h1>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
            Cedarwood Greens
          </span>
        </div>
        <div className="mt-3">
          <SearchBar
            placeholder="Search name, language, or interest"
            value={query}
            onChange={setQuery}
          />
        </div>
      </div>

      <div className="px-4 pb-3">
        <button
          type="button"
          onClick={() => setAiMatch((value) => !value)}
          className={`flex w-full items-center gap-3 rounded-2xl p-3.5 text-left transition-colors ${
            aiMatch ? 'bg-primary text-white shadow-card' : 'bg-white shadow-card'
          }`}
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
              aiMatch ? 'bg-white/20' : 'bg-primary-50'
            }`}
          >
            <Sparkles className={`h-4 w-4 ${aiMatch ? 'text-white' : 'text-primary'}`} />
          </span>
          <span>
            <span
              className={`block text-sm font-semibold ${
                aiMatch ? 'text-white' : 'text-slate-900'
              }`}
            >
              Find my best neighbour with AI
            </span>
            <span
              className={`block text-xs ${
                aiMatch ? 'text-blue-100' : 'text-slate-500'
              }`}
            >
              Match by shared interests &amp; languages
              {aiMatch && bestMatch
                ? ` — best match: ${bestMatch.resident.name}`
                : ''}
            </span>
          </span>
        </button>
      </div>

      <div className="flex items-center justify-between px-4 pb-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Residents · {visible.length}
        </h2>
        <div className="relative">
          <select
            value={tower}
            onChange={(event) => setTower(event.target.value as 'all' | 'A' | 'B')}
            className="appearance-none rounded-lg bg-white py-1.5 pl-3 pr-8 text-xs font-medium text-slate-600 ring-1 ring-slate-200 focus:outline-none"
          >
            <option value="all">Towers A &amp; B</option>
            <option value="A">Tower A</option>
            <option value="B">Tower B</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

      <div className="flex-1 space-y-2.5 overflow-y-auto px-4 pb-4">
        {visible.map((resident, index) => (
          <ResidentCard
            key={resident.id}
            resident={resident}
            rank={aiMatch ? index + 1 : null}
            score={matches.find((entry) => entry.resident.id === resident.id)?.score ?? 0}
          />
        ))}
        {visible.length === 0 && (
          <p className="py-10 text-center text-sm text-slate-400">
            No neighbours match your search.
          </p>
        )}
      </div>
    </div>
  );
}

function ResidentCard({
  resident,
  rank,
  score,
}: {
  resident: Resident;
  rank: number | null;
  score: number;
}) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-card">
      <div className="flex items-start gap-3">
        <Avatar name={resident.name} src={IMAGES.neighbours[resident.id as keyof typeof IMAGES.neighbours]} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="truncate text-sm font-semibold text-slate-900">{resident.name}</p>
            {rank !== null && rank <= 3 && score > 0 && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                #{rank} match
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400">Apt {resident.apartment}</p>
          <p className="mt-1 text-xs text-slate-500">
            {resident.languages.join(' · ')}
          </p>
        </div>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {resident.interests.map((interest) => (
          <Tag key={interest} tone="slate">
            {interest}
          </Tag>
        ))}
      </div>
    </div>
  );
}
