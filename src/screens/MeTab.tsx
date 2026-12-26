import { useState } from 'react';
import { Copy, Check, Pencil, Plus, Languages, Heart } from 'lucide-react';
import { Avatar, Modal } from '@/components/ui';
import { currentUser } from '@/data/seed';
import { IMAGES } from '@/data/images';

export function MeTab({
  languages,
  interests,
  autoTranslate,
  onToggleTranslate,
  onAddLanguage,
  onEditInterests,
}: {
  languages: { name: string; level: string }[];
  interests: string[];
  autoTranslate: boolean;
  onToggleTranslate: () => void;
  onAddLanguage: (name: string) => void;
  onEditInterests: (next: string[]) => void;
}) {
  const [showLanguage, setShowLanguage] = useState(false);
  const [showInterests, setShowInterests] = useState(false);
  const [languageDraft, setLanguageDraft] = useState('');
  const [interestsDraft, setInterestsDraft] = useState('');
  const [copied, setCopied] = useState(false);

  const copyInvite = async () => {
    try {
      await navigator.clipboard.writeText(currentUser.inviteCode);
    } catch {
      /* clipboard unavailable in some contexts */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto px-4 pb-4 pt-4 md:px-6">
      <div className="mx-auto grid w-full max-w-2xl gap-4 lg:grid-cols-2 lg:items-start">
      <section className="rounded-2xl bg-white p-4 shadow-card">
        <div className="flex items-center gap-3.5">
          <Avatar name={currentUser.name} size="lg" src={IMAGES.rohan} />
          <div className="min-w-0 flex-1">
            <p className="text-base font-semibold text-slate-900">{currentUser.name}</p>
            <p className="text-xs text-slate-500">
              Apt {currentUser.apartment} · {currentUser.society}
            </p>
          </div>
          <button
            type="button"
            className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-200"
            onClick={() => setShowInterests(true)}
          >
            <Pencil className="h-3 w-3" />
            Edit
          </button>
        </div>
      </section>

      <section className="mt-4 rounded-2xl bg-white p-4 shadow-card">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Languages className="h-4 w-4 text-primary" />
          Languages Spoken
        </h2>
        <div className="mt-2.5 space-y-2">
          {languages.map((language) => (
            <div
              key={language.name}
              className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5"
            >
              <span className="text-sm font-medium text-slate-800">{language.name}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                  language.level === 'Primary'
                    ? 'bg-primary-50 text-primary-600'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {language.level}
              </span>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setShowLanguage(true)}
          className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary-50"
        >
          <Plus className="h-4 w-4" />
          Add language
        </button>
      </section>

      <section className="mt-4 rounded-2xl bg-white p-4 shadow-card">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Heart className="h-4 w-4 text-primary" />
            Interests
          </h2>
          <button
            type="button"
            onClick={() => setShowInterests(true)}
            className="text-xs font-semibold text-primary"
          >
            Edit interests
          </button>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {interests.map((interest) => (
            <span
              key={interest}
              className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600"
            >
              {interest}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-2xl bg-white p-4 shadow-card">
        <h2 className="text-sm font-semibold text-slate-900">My Society</h2>
        <p className="mt-1 text-sm font-medium text-slate-800">{currentUser.society}</p>
        <p className="text-xs text-slate-500">{currentUser.societyDetail}</p>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5">
          <span className="font-mono text-sm font-semibold tracking-wide text-slate-800">
            {currentUser.inviteCode}
          </span>
          <button
            type="button"
            onClick={copyInvite}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              copied
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-primary text-white hover:bg-primary-600'
            }`}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <button
          type="button"
          className="mt-3 text-sm font-medium text-primary"
          onClick={() => {}}
        >
          Join another society
        </button>
      </section>

      <section className="mt-4 rounded-2xl bg-white p-4 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Auto-translate chats</h2>
            <p className="text-xs text-slate-500">Read messages in your language</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={autoTranslate}
            onClick={onToggleTranslate}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
              autoTranslate ? 'bg-primary' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                autoTranslate ? 'translate-x-[22px]' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </section>

      <Modal open={showLanguage} title="Add a language" onClose={() => setShowLanguage(false)}>
        <div className="space-y-3">
          <input
            autoFocus
            value={languageDraft}
            onChange={(event) => setLanguageDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && languageDraft.trim()) {
                onAddLanguage(languageDraft.trim());
                setLanguageDraft('');
                setShowLanguage(false);
              }
            }}
            placeholder="e.g. Tamil"
            className="w-full rounded-xl bg-slate-50 px-4 py-2.5 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="button"
            disabled={!languageDraft.trim()}
            onClick={() => {
              onAddLanguage(languageDraft.trim());
              setLanguageDraft('');
              setShowLanguage(false);
            }}
            className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-white transition-opacity disabled:opacity-40"
          >
            Add language
          </button>
        </div>
      </Modal>

      <Modal open={showInterests} title="Edit interests" onClose={() => setShowInterests(false)}>
        <div className="space-y-3">
          <input
            autoFocus
            value={interestsDraft}
            onChange={(event) => setInterestsDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                const next = interestsDraft
                  .split(',')
                  .map((entry) => entry.trim())
                  .filter(Boolean);
                if (next.length) {
                  onEditInterests(next);
                  setShowInterests(false);
                }
              }
            }}
            placeholder="Running, Chess, Cooking"
            className="w-full rounded-xl bg-slate-50 px-4 py-2.5 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-xs text-slate-400">Separate interests with commas</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowInterests(false)}
              className="flex-1 rounded-xl bg-slate-100 py-2.5 text-sm font-semibold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                const next = interestsDraft
                  .split(',')
                  .map((entry) => entry.trim())
                  .filter(Boolean);
                if (next.length) onEditInterests(next);
                setShowInterests(false);
              }}
              className="flex-1 rounded-xl bg-primary py-2.5 text-sm font-semibold text-white"
            >
              Save
            </button>
          </div>
        </div>
      </Modal>
      </div>
    </div>
  );
}
