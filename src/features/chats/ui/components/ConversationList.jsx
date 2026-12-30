import { useState } from "react";
import { MessageCirclePlus, Search } from "lucide-react";
import Avatar from "../../../../shared/ui/Avatar";
import { timeAgo } from "../../../../shared/utils/format";

const ConversationList = ({ conversations, activeId, onOpen, onNewChat }) => {
  const [search, setSearch] = useState("");

  let query = search.trim().toLowerCase();
  let matches = conversations.filter((chat) =>
    chat.name.toLowerCase().includes(query),
  );

  return (
    <aside
      className={`w-full flex-col border-r border-[var(--border-color)] bg-[var(--bg-sidebar)] md:flex md:w-80 md:shrink-0 ${
        activeId ? "hidden" : "flex"
      }`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-color)] p-5">
        <div>
          <h1 className="text-xl font-semibold">Messages</h1>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Connect with your team</p>
        </div>
        <button
          type="button"
          onClick={onNewChat}
          className="flex items-center gap-2 rounded-lg bg-[var(--accent)] px-3 py-2 text-sm font-medium text-white transition hover:bg-[var(--accent-hover)]"
        >
          <MessageCirclePlus size={16} />
          New chat
        </button>
      </div>

      <div className="relative m-4">
        <Search
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
        />
        <input
          type="search"
          aria-label="Search conversations"
          placeholder="Search conversations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] py-3 pl-10 pr-3 text-sm outline-none focus:border-[var(--accent)]"
        />
      </div>

      <ul className="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
        {matches.map((chat) => (
          <li key={chat._id}>
            <button
              type="button"
              aria-current={chat._id === activeId ? "true" : undefined}
              onClick={() => onOpen(chat._id)}
              className={`mb-1 flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                chat._id === activeId ? "bg-[var(--hover-bg)]" : "hover:bg-[var(--bg-hover)]"
              }`}
            >
              <Avatar name={chat.name} src={chat.avatar} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold">{chat.name}</span>
                  {chat.lastMessage && (
                    <span className="shrink-0 text-[11px] text-[var(--text-muted)]">
                      {timeAgo(chat.lastMessage.createdAt)}
                    </span>
                  )}
                </span>
                <span className="mt-1 flex items-center justify-between gap-2">
                  <span
                    className={`truncate text-xs ${
                      chat.unreadCount
                        ? "font-semibold text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {chat.lastMessage?.text || "No messages yet"}
                  </span>
                  {chat.unreadCount > 0 && (
                    <span className="shrink-0 rounded-full bg-[var(--accent-hover)] px-2 py-0.5 text-[11px] font-semibold text-white">
                      {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
                      <span className="sr-only"> unread</span>
                    </span>
                  )}
                </span>
              </span>
            </button>
          </li>
        ))}

        {!matches.length && (
          <li className="px-3 py-8 text-center text-sm text-[var(--text-muted)]">
            {query ? "No conversations found." : "You have no conversations yet."}
          </li>
        )}
      </ul>
    </aside>
  );
};

export default ConversationList;
