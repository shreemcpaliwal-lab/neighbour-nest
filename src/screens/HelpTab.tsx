import { useState } from 'react';
import { ChevronRight, Plus, Sparkles, MessageCircle } from 'lucide-react';
import { Avatar, FilterPill, formatPrice, PexelsImg } from '@/components/ui';
import { helpers } from '@/data/seed';
import { IMAGES } from '@/data/images';
import type { Listing, MarketCategory } from '@/data/seed';

export function HelpTab({
  listings,
  setListings,
  onMessageHelper,
}: {
  listings: Listing[];
  setListings: React.Dispatch<React.SetStateAction<Listing[]>>;
  onMessageHelper: (name: string) => void;
}) {
  const [scope, setScope] = useState<'society' | 'city'>('society');
  const [filter, setFilter] = useState<MarketCategory | 'All'>('All');
  const [showSell, setShowSell] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [draft, setDraft] = useState({ title: '', price: '' });

  const visible = listings.filter((listing) => {
    if (scope === 'city' && listing.seller === '') return true;
    if (filter !== 'All' && listing.category !== filter) return false;
    return true;
  });

  const openSell = () => {
    setDraft({ title: '', price: '' });
    setStep(1);
    setShowSell(true);
  };

  const saveListing = () => {
    const title = draft.title.trim();
    if (!title) return;
    const price = draft.price.trim() ? parseInt(draft.price.replace(/[^\d]/g, ''), 10) : null;
    const listing: Listing = {
      id: `l-${Date.now()}`,
      title,
      price: price && price > 0 ? price : null,
      seller: 'Rohan Kapoor',
      apartment: 'B-402',
      category: price && price > 0 ? 'For Sale' : 'Share Shelf',
    };
    setListings((prev) => [listing, ...prev]);
    setShowSell(false);
    setFilter('All');
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Help &amp; Market</h1>
        <button
          type="button"
          onClick={openSell}
          className="flex items-center gap-1 rounded-full bg-primary px-3.5 py-2 text-xs font-semibold text-white shadow-soft transition-transform active:scale-95"
        >
          <Plus className="h-3.5 w-3.5" />
          Sell Item
        </button>
      </div>

      <div className="px-4 pb-3">
        <div className="flex rounded-xl bg-slate-100 p-1">
          {(
            [
              ['society', 'My Society Only'],
              ['city', 'City-Wide'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setScope(key)}
              className={`flex-1 rounded-lg py-1.5 text-xs font-medium transition-colors ${
                scope === key ? 'bg-white text-slate-900 shadow-soft' : 'text-slate-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <section>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Contact a Neighbour for Help
            </h2>
            <button
              type="button"
              className="flex items-center text-xs font-semibold text-primary"
              onClick={() => onMessageHelper('elena')}
            >
              Ask Nest AI
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-2.5 space-y-2">
            {helpers.map((helper) => (
              <div
                key={helper.id}
                className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-card"
              >
                <Avatar name={helper.name} src={IMAGES.helpers[helper.id]} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">{helper.name}</p>
                  <p className="text-xs text-slate-500">{helper.topic}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onMessageHelper(helper.name)}
                  className="flex shrink-0 items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-600 ring-1 ring-primary-100 transition-colors hover:bg-primary-100"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Message
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-sm font-semibold text-slate-900">Browse &amp; Sell</h2>
          <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1">
            <FilterPill label="All" active={filter === 'All'} onClick={() => setFilter('All')} />
            <FilterPill
              label="Share Shelf"
              active={filter === 'Share Shelf'}
              onClick={() => setFilter('Share Shelf')}
            />
            <FilterPill
              label="For Sale"
              active={filter === 'For Sale'}
              onClick={() => setFilter('For Sale')}
            />
          </div>
          <div className="mt-2.5 space-y-2">
            {visible.map((listing) => (
              <div
                key={listing.id}
                className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-card"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary-50">
                  {IMAGES.listings[listing.id] ? (
                    <PexelsImg
                      src={IMAGES.listings[listing.id]}
                      alt={listing.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Sparkles className="h-5 w-5 text-primary" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">{listing.title}</p>
                  <p
                    className={`text-sm font-semibold ${
                      listing.price === null ? 'text-emerald-600' : 'text-primary-600'
                    }`}
                  >
                    {listing.price === null ? 'Free to Borrow' : formatPrice(listing.price)}
                  </p>
                  {listing.seller ? (
                    <p className="text-xs text-slate-400">
                      {listing.seller} · {listing.apartment}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400">Open listing</p>
                  )}
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                    listing.category === 'Share Shelf'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-primary-50 text-primary-600'
                  }`}
                >
                  {listing.category}
                </span>
              </div>
            ))}
            {visible.length === 0 && (
              <p className="py-10 text-center text-sm text-slate-400">No listings here.</p>
            )}
          </div>
        </section>
      </div>

      {showSell && (
        <div className="absolute inset-0 z-50 flex items-end justify-center md:items-center">
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            onClick={() => setShowSell(false)}
          />
          <div className="nest-sheet relative w-full rounded-t-3xl bg-white p-5 pb-6 shadow-2xl md:max-w-md md:rounded-3xl md:pb-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                {step === 1 ? 'Sell or Share Item' : 'Price in \u20B9'}
              </h2>
              <button
                type="button"
                onClick={() => setShowSell(false)}
                className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-600"
              >
                Cancel
              </button>
            </div>
            {step === 1 ? (
              <div className="space-y-3">
                <input
                  autoFocus
                  value={draft.title}
                  onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && draft.title.trim()) setStep(2);
                  }}
                  placeholder="item title"
                  className="w-full rounded-xl bg-slate-50 px-4 py-2.5 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="button"
                  disabled={!draft.title.trim()}
                  onClick={() => setStep(2)}
                  className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-white transition-opacity disabled:opacity-40"
                >
                  Continue
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <input
                  autoFocus
                  value={draft.price}
                  onChange={(event) =>
                    setDraft({ ...draft, price: event.target.value.replace(/[^\d]/g, '') })
                  }
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') saveListing();
                  }}
                  placeholder="0"
                  inputMode="numeric"
                  className="w-full rounded-xl bg-slate-50 px-4 py-2.5 text-lg font-semibold ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <p className="text-xs text-slate-400">Leave blank for Share Shelf</p>
                <button
                  type="button"
                  onClick={saveListing}
                  className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-white"
                >
                  Save
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
