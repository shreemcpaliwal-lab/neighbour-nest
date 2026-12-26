import { useEffect, useState } from 'react';
import { MessageCircle, CalendarDays, Users, Shield, User, Home } from 'lucide-react';
import { ChatsTab } from '@/screens/ChatsTab';
import { EventsTab } from '@/screens/EventsTab';
import { NeighboursTab } from '@/screens/NeighboursTab';
import { HelpTab } from '@/screens/HelpTab';
import { MeTab } from '@/screens/MeTab';
import { SignInScreen, readSession } from '@/screens/SignInScreen';
import { IMAGES } from '@/data/images';
import { PexelsImg } from '@/components/ui';
import {
  allChats as seedChats,
  upcomingEvents as seedUpcoming,
  pastEvents,
  listings as seedListings,
  currentUser,
} from '@/data/seed';
import type { Chat, SocietyEvent, Listing } from '@/data/seed';

type TabId = 'chats' | 'events' | 'neighbours' | 'help' | 'me';

const TABS: { id: TabId; label: string; icon: typeof MessageCircle }[] = [
  { id: 'chats', label: 'Chats', icon: MessageCircle },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'neighbours', label: 'Neighbours', icon: Users },
  { id: 'help', label: 'Help', icon: Shield },
  { id: 'me', label: 'Me', icon: User },
];

export default function App() {
  const [signedIn, setSignedIn] = useState(readSession);
  const [tab, setTab] = useState<TabId>('chats');
  const [chats, setChats] = useState<Chat[]>(seedChats);
  const [events, setEvents] = useState<SocietyEvent[]>([...seedUpcoming, ...pastEvents]);
  const [listings, setListings] = useState<Listing[]>(seedListings);
  const [openChatId, setOpenChatId] = useState<string | null>(null);
  const [languages, setLanguages] = useState(currentUser.languages);
  const [interests, setInterests] = useState<string[]>(currentUser.interests);
  const [autoTranslate, setAutoTranslate] = useState(true);

  const openChatWithName = (name: string) => {
    const known = chats.find((chat) => chat.name === name);
    if (known) {
      setTab('chats');
      setOpenChatId(known.id);
      return;
    }
    const newChat: Chat = {
      id: `chat-${Date.now()}`,
      kind: 'direct',
      name,
      apartment: '',
      tag: 'New conversation',
      unread: 0,
      timestamp: 'Now',
      messages: [],
    };
    setChats((prev) => [newChat, ...prev]);
    setTab('chats');
    setOpenChatId(newChat.id);
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
  }, []);

  if (!signedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-200 sm:py-6">
        <div className="relative flex h-[100dvh] w-full max-w-md flex-col overflow-hidden bg-slate-50 shadow-2xl sm:h-[860px] sm:rounded-[2.5rem] sm:ring-1 sm:ring-slate-300/60">
          <SignInScreen onSignedIn={() => setSignedIn(true)} />
        </div>
      </div>
    );
  }

  const switchTab = (next: TabId) => {
    if (next !== 'chats') setOpenChatId(null);
    setTab(next);
  };

  return (
    <div className="flex min-h-screen items-stretch justify-center bg-slate-100 md:items-center md:p-6">
      <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-slate-50 shadow-2xl md:h-[min(860px,calc(100vh-3rem))] md:max-w-6xl md:flex-row md:rounded-[2rem] md:ring-1 md:ring-slate-300/60">
        {/* Sidebar — desktop only */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
          <div className="flex items-center gap-3 px-5 pt-6 pb-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary">
              <Home className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">Nest</p>
              <p className="text-[11px] text-slate-400">Cedarwood Greens</p>
            </div>
          </div>
          <nav className="flex-1 space-y-1 px-3">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => switchTab(id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.4 : 2} />
                  {label}
                </button>
              );
            })}
          </nav>
          <div className="border-t border-slate-100 p-4">
            <div className="flex items-center gap-3">
              <PexelsImg
                src={IMAGES.rohan}
                alt="Rohan Kapoor"
                className="h-9 w-9 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {currentUser.name}
                </p>
                <p className="text-[11px] text-slate-400">Apt {currentUser.apartment}</p>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex flex-1 justify-center overflow-hidden">
          <div className="h-full w-full max-w-3xl">
          {tab === 'chats' && (
            <ChatsTab
              chats={chats}
              setChats={setChats}
              openChatId={openChatId}
              setOpenChatId={setOpenChatId}
            />
          )}
          {tab === 'events' && <EventsTab events={events} setEvents={setEvents} />}
          {tab === 'neighbours' && <NeighboursTab />}
          {tab === 'help' && (
            <HelpTab
              listings={listings}
              setListings={setListings}
              onMessageHelper={openChatWithName}
            />
          )}
          {tab === 'me' && (
            <MeTab
              languages={languages}
              interests={interests}
              autoTranslate={autoTranslate}
              onToggleTranslate={() => setAutoTranslate((value) => !value)}
              onAddLanguage={(name) =>
                setLanguages((prev) => [...prev, { name, level: 'Conversational' }])
              }
              onEditInterests={setInterests}
            />
          )}
          </div>
        </main>

        {/* Bottom tab bar — mobile only */}
        <nav className="flex shrink-0 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => switchTab(id)}
                className="flex flex-1 flex-col items-center gap-0.5 py-2.5 transition-colors"
              >
                <Icon
                  className={`h-5 w-5 transition-colors ${
                    active ? 'text-primary' : 'text-slate-400'
                  }`}
                  strokeWidth={active ? 2.4 : 2}
                />
                <span
                  className={`text-[10px] font-medium transition-colors ${
                    active ? 'text-primary' : 'text-slate-400'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
