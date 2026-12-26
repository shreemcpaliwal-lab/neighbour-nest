import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, Send, Sparkles, Languages, ChevronLeft, Paperclip } from 'lucide-react';
import { Avatar, FilterPill, SearchBar, Tag, PexelsImg } from '@/components/ui';
import { chatImage, IMAGES } from '@/data/images';
import {
  allChats as seedChats,
  residents,
  currentUser,
  CURRENT_USER_ID,
} from '@/data/seed';
import type { Chat, Message } from '@/data/seed';

type Filter = 'all' | 'unread' | 'groups' | 'translated';

function nameForSender(senderId: string): { name: string; apartment: string } {
  if (senderId === CURRENT_USER_ID) {
    return { name: currentUser.name, apartment: `Apt ${currentUser.apartment}` };
  }
  const resident = residents.find((entry) => entry.id === senderId);
  if (!resident) return { name: 'Neighbour', apartment: '' };
  return { name: resident.name, apartment: `Apt ${resident.apartment}` };
}

export function ChatsTab({
  chats,
  setChats,
  openChatId,
  setOpenChatId,
}: {
  chats: Chat[];
  setChats: React.Dispatch<React.SetStateAction<Chat[]>>;
  openChatId: string | null;
  setOpenChatId: (id: string | null) => void;
}) {
  const openChat = chats.find((chat) => chat.id === openChatId) ?? null;
  return openChat ? (
    <ConversationView
      chat={openChat}
      onBack={() => setOpenChatId(null)}
      onSend={(text) => {
        setChats((prev) =>
          prev.map((chat) => {
            if (chat.id !== openChat.id) return chat;
            const message: Message = {
              id: `m-${chat.messages.length + 1}-${Date.now()}`,
              senderId: CURRENT_USER_ID,
              text,
              time: 'Now',
            };
            return { ...chat, messages: [...chat.messages, message], unread: 0 };
          })
        );
      }}
    />
  ) : (
    <ChatList chats={chats} onOpen={setOpenChatId} />
  );
}

function ChatList({ chats, onOpen }: { chats: Chat[]; onOpen: (id: string) => void }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const unreadCount = useMemo(
    () => chats.reduce((sum, chat) => sum + (chat.unread > 0 ? 1 : 0), 0),
    [chats]
  );

  const visible = chats.filter((chat) => {
    if (filter === 'unread' && chat.unread === 0) return false;
    if (filter === 'groups' && chat.kind !== 'group') return false;
    if (filter === 'translated' && !chat.tag.toLowerCase().includes('translat')) return false;
    if (query.trim()) {
      const haystack = `${chat.name} ${chat.apartment ?? ''} ${chat.messages
        .map((message) => message.text)
        .join(' ')}`.toLowerCase();
      if (!haystack.includes(query.trim().toLowerCase())) return false;
    }
    return true;
  });

  return (
    <div className="flex h-full flex-col">
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Chats</h1>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-primary"
            aria-label="New chat"
            onClick={() => onOpen('chat-society')}
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-3">
          <SearchBar
            placeholder="Search neighbours or messages"
            value={query}
            onChange={setQuery}
          />
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
          <FilterPill label="All" active={filter === 'all'} onClick={() => setFilter('all')} />
          <FilterPill
            label="Unread"
            count={unreadCount}
            active={filter === 'unread'}
            onClick={() => setFilter('unread')}
          />
          <FilterPill
            label="Groups"
            active={filter === 'groups'}
            onClick={() => setFilter('groups')}
          />
          <FilterPill
            label="Translated"
            active={filter === 'translated'}
            onClick={() => setFilter('translated')}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="relative mt-3 overflow-hidden rounded-2xl shadow-card">
          <PexelsImg
            src={IMAGES.hero}
            alt="Cedarwood Greens neighbours"
            className="h-32 w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
          <div className="absolute bottom-3 left-4">
            <p className="text-sm font-semibold text-white">Cedarwood Greens</p>
            <p className="text-[11px] text-slate-200">48 residents · 4 languages</p>
          </div>
        </div>

        <button
          type="button"
          className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-gradient-to-r from-primary to-blue-500 p-4 text-left text-white shadow-card transition-transform active:scale-[0.99]"
          onClick={() => onOpen('chat-society')}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
            <Sparkles className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold">Ask Nest AI</span>
            <span className="block text-xs text-blue-100">
              Find neighbours by interest or language
            </span>
          </span>
        </button>

        <div className="mt-3 space-y-2">
          {visible.map((chat) => (
            <button
              key={chat.id}
              type="button"
              onClick={() => onOpen(chat.id)}
              className="flex w-full items-start gap-3 rounded-2xl bg-white p-3.5 text-left shadow-card transition-transform active:scale-[0.99]"
            >
              <Avatar name={chat.name} src={chatImage(chat.id)} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-sm font-semibold text-slate-900">
                    {chat.name}
                    {chat.apartment ? (
                      <span className="font-normal text-slate-400"> · {chat.apartment}</span>
                    ) : null}
                  </span>
                  <span className="shrink-0 text-[11px] text-slate-400">{chat.timestamp}</span>
                </div>
                <p className="mt-0.5 truncate text-sm text-slate-500">
                  {chat.messages[chat.messages.length - 1]?.text ?? 'No messages yet'}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <Tag>
                    <Languages className="mr-1 inline h-3 w-3" />
                    {chat.tag}
                  </Tag>
                  {chat.unread > 0 && (
                    <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-white">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
          {visible.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-400">No chats match your search.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function ConversationView({
  chat,
  onBack,
  onSend,
}: {
  chat: Chat;
  onBack: () => void;
  onSend: (text: string) => void;
}) {
  const [draft, setDraft] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat.messages.length, chat.id]);

  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    onSend(text);
    setDraft('');
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-slate-100 bg-white px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100"
          aria-label="Back to chats"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <Avatar name={chat.name} size="sm" src={chatImage(chat.id)} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">{chat.name}</p>
          <p className="text-xs text-slate-400">
            {chat.kind === 'group'
              ? `${chat.memberCount} residents`
              : chat.apartment}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 border-b border-slate-100 bg-emerald-50/70 px-4 py-1.5">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <span className="text-[11px] font-medium text-emerald-700">Live</span>
        <span className="text-[11px] text-slate-500">Translating to English</span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {chat.messages.map((message) => {
          const mine = message.senderId === CURRENT_USER_ID;
          const sender = nameForSender(message.senderId);
          return (
            <div key={message.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`nest-pop max-w-[80%] rounded-2xl px-3.5 py-2.5 shadow-soft ${
                  mine
                    ? 'rounded-br-md bg-primary text-white'
                    : 'rounded-bl-md bg-white text-slate-800'
                }`}
              >
                {!mine && chat.kind === 'group' && (
                  <p className="mb-0.5 text-xs font-semibold text-primary-600">
                    {sender.name}
                    <span className="font-normal text-slate-400"> · {sender.apartment}</span>
                  </p>
                )}
                {!mine && chat.kind !== 'group' && (
                  <p className="mb-0.5 text-xs font-medium text-slate-400">
                    {sender.name} · {sender.apartment}
                  </p>
                )}
                <p className="text-sm leading-snug">{message.text}</p>
                <div
                  className={`mt-1 flex items-center gap-2 ${
                    mine ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {message.translatedFrom && (
                    <span
                      className={`text-[10px] ${
                        mine ? 'text-blue-100' : 'text-primary-600'
                      }`}
                    >
                      Translated from {message.translatedFrom} to English
                    </span>
                  )}
                  <span
                    className={`text-[10px] ${mine ? 'text-blue-100' : 'text-slate-400'}`}
                  >
                    {message.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <div className="flex items-center gap-2 border-t border-slate-100 bg-white px-3 py-2.5">
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200"
          aria-label="Attach"
        >
          <Paperclip className="h-5 w-5" />
        </button>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') submit();
          }}
          placeholder="Message"
          className="h-10 flex-1 rounded-full bg-slate-100 px-4 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          type="button"
          onClick={submit}
          disabled={!draft.trim()}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-opacity disabled:opacity-40"
          aria-label="Send"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
