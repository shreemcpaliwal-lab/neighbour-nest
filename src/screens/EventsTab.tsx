import { useState } from 'react';
import { Plus, CalendarDays, MapPin, Users } from 'lucide-react';
import { Modal } from '@/components/ui';
import { PexelsImg } from '@/components/ui';
import { IMAGES } from '@/data/images';
import { upcomingEvents as seedUpcoming, pastEvents } from '@/data/seed';
import type { SocietyEvent } from '@/data/seed';

export function EventsTab({
  events,
  setEvents,
}: {
  events: SocietyEvent[];
  setEvents: React.Dispatch<React.SetStateAction<SocietyEvent[]>>;
}) {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ title: '', date: '', time: '', location: '' });

  const upcoming = events.filter((event) => !event.past);
  const past = events.filter((event) => event.past);
  const visible = tab === 'upcoming' ? upcoming : past;

  const toggleGoing = (id: string) => {
    setEvents((prev) =>
      prev.map((event) => {
        if (event.id !== id) return event;
        const joined = event.status === 'going';
        return {
          ...event,
          status: joined ? 'not-going' : 'going',
          attendees: event.attendees + (joined ? -1 : 1),
        };
      })
    );
  };

  const createEvent = () => {
    const title = form.title.trim();
    if (!title) return;
    const event: SocietyEvent = {
      id: `ev-${Date.now()}`,
      title,
      date: form.date.trim() || 'Date TBA',
      time: form.time.trim(),
      location: form.location.trim() || 'Cedarwood Greens',
      host: 'Rohan Kapoor',
      attendees: 1,
      status: 'going',
    };
    setEvents((prev) => [event, ...prev]);
    setForm({ title: '', date: '', time: '', location: '' });
    setShowCreate(false);
    setTab('upcoming');
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Events</h1>
        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white shadow-soft transition-transform active:scale-95"
          aria-label="Create event"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <div className="flex gap-2 px-4 pb-3">
        {(
          [
            ['upcoming', `Upcoming (${upcoming.length})`],
            ['past', `Past (${past.length})`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`flex-1 rounded-xl py-2 text-sm font-medium transition-colors ${
              tab === key
                ? 'bg-primary text-white shadow-soft'
                : 'bg-white text-slate-600 ring-1 ring-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 pb-4">
        {visible.map((event) => {
          const joined = event.status === 'going';
          return (
            <div
              key={event.id}
              className="overflow-hidden rounded-2xl bg-white shadow-card"
            >
              {IMAGES.events[event.id] && (
                <PexelsImg
                  src={IMAGES.events[event.id]}
                  alt={event.title}
                  className="h-32 w-full object-cover"
                />
              )}
              <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900">{event.title}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <CalendarDays className="h-3.5 w-3.5 text-primary" />
                    {event.date}
                    {event.time ? ` · ${event.time}` : ''}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    {event.location}
                  </p>
                  {event.host && (
                    <p className="mt-0.5 text-xs text-slate-400">Host: {event.host}</p>
                  )}
                </div>
                {!event.past && (
                  <button
                    type="button"
                    onClick={() => toggleGoing(event.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      joined
                        ? 'bg-primary text-white'
                        : 'bg-primary-50 text-primary-600 ring-1 ring-primary-100 hover:bg-primary-100'
                    }`}
                  >
                    {joined ? '\u2713 Going' : '+ Join'}
                  </button>
                )}
              </div>
              <p className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-2.5 text-xs text-slate-500">
                <Users className="h-3.5 w-3.5 text-primary" />
                {event.past
                  ? `${event.attendees} neighbours went`
                  : `${event.attendees} going`}
              </p>
              </div>
            </div>
          );
        })}
        {visible.length === 0 && (
          <p className="py-10 text-center text-sm text-slate-400">No events here yet.</p>
        )}
      </div>

      <Modal
        open={showCreate}
        title="New Event"
        onClose={() => setShowCreate(false)}
      >
        <div className="space-y-3">
          <input
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            placeholder="Event title"
            className="w-full rounded-xl bg-slate-50 px-4 py-2.5 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            value={form.date}
            onChange={(event) => setForm({ ...form, date: event.target.value })}
            placeholder="Date, e.g. Sun, Jan 17"
            className="w-full rounded-xl bg-slate-50 px-4 py-2.5 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            value={form.time}
            onChange={(event) => setForm({ ...form, time: event.target.value })}
            placeholder="Time, e.g. 5:00 PM"
            className="w-full rounded-xl bg-slate-50 px-4 py-2.5 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            value={form.location}
            onChange={(event) => setForm({ ...form, location: event.target.value })}
            placeholder="Location"
            className="w-full rounded-xl bg-slate-50 px-4 py-2.5 text-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            type="button"
            onClick={createEvent}
            disabled={!form.title.trim()}
            className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-white transition-opacity disabled:opacity-40"
          >
            Create Event
          </button>
        </div>
      </Modal>
    </div>
  );
}
