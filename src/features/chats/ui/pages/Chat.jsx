
import { useMemo, useState } from "react";
import {
  Search,
  Send,
  X,
  Paperclip,
  Smile,
  MoreVertical,
  Phone,
  Video,
  Info,
  ArrowLeft,
  Plus,
  Check,
  CheckCheck,
  MessageCircle,
} from "lucide-react";

const initialChats = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Frontend Developer",
    avatar: "RS",
    online: true,
    unread: 2,
    lastMessage: "I have completed the dashboard UI.",
    time: "10:42 AM",
    messages: [
      {
        id: 1,
        text: "Hey, how is the dashboard development going?",
        time: "10:30 AM",
        sent: false,
      },
      {
        id: 2,
        text: "Almost completed. Working on the responsive layout.",
        time: "10:35 AM",
        sent: true,
      },
      {
        id: 3,
        text: "Great! Please share it once ready.",
        time: "10:38 AM",
        sent: false,
      },
      {
        id: 4,
        text: "I have completed the dashboard UI.",
        time: "10:42 AM",
        sent: false,
      },
    ],
  },
  {
    id: 2,
    name: "Priya Singh",
    role: "HR Manager",
    avatar: "PS",
    online: true,
    unread: 0,
    lastMessage: "Meeting scheduled for tomorrow.",
    time: "09:30 AM",
    messages: [
      {
        id: 1,
        text: "Meeting scheduled for tomorrow.",
        time: "09:30 AM",
        sent: false,
      },
    ],
  },
  {
    id: 3,
    name: "Amit Kumar",
    role: "Backend Developer",
    avatar: "AK",
    online: false,
    unread: 0,
    lastMessage: "API integration is completed.",
    time: "Yesterday",
    messages: [
      {
        id: 1,
        text: "API integration is completed.",
        time: "Yesterday",
        sent: false,
      },
    ],
  },
  {
    id: 4,
    name: "Sneha Verma",
    role: "UI/UX Designer",
    avatar: "SV",
    online: false,
    unread: 0,
    lastMessage: "Shared the new design.",
    time: "Yesterday",
    messages: [
      {
        id: 1,
        text: "Shared the new design.",
        time: "Yesterday",
        sent: false,
      },
    ],
  },
];

const Chat = () => {
  const [chats, setChats] = useState(initialChats);
  const [activeChat, setActiveChat] = useState(1);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [showAddMembers, setShowAddMembers] = useState(false);
  const [memberSearch, setMemberSearch] = useState("");
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [activeChannel, setActiveChannel] = useState("general");

  const selectedChat = chats.find(
    (chat) => chat.id === activeChat
  );

  const filteredChats = useMemo(() => {
    return chats.filter((chat) =>
      chat.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [chats, search]);

  const sendMessage = () => {
    if (!message.trim() || !selectedChat) return;

    const newMessage = {
      id: Date.now(),
      text: message.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      sent: true,
    };

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChat
          ? {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastMessage: newMessage.text,
            unread: 0,
          }
          : chat
      )
    );

    setMessage("");
  };

  const openChat = (id) => {
    setActiveChat(id);

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === id ? { ...chat, unread: 0 } : chat
      )
    );
  };

  return (
    <div
      className="flex min-w-full min-h-[540px] overflow-hidden rounded-xl border"
      style={{
        background: "var(--bg-main)",
        borderColor: "var(--border-color)",
        color: "var(--text-primary)",
      }}
    >
      {/* LEFT SIDEBAR */}

      <aside
        className="flex w-full flex-col border-r md:w-[320px] md:shrink-0"
        style={{
          background: "var(--bg-sidebar)",
          borderColor: "var(--border-color)",
        }}
      >
        {/* Sidebar Header */}

        <div
          className="flex items-center justify-between border-b px-5 py-5"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div>
            <h2 className="text-xl font-semibold">
              Messages
            </h2>
            <p
              className="mt-1 text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              Connect with your team
            </p>
          </div>

          <button
            onClick={() => setShowAddMembers(true)}
            className="rounded-lg p-2 transition hover:opacity-70"
            style={{
              background: "var(--hover-bg)",
              color: "var(--accent)",
            }}
            title="Add members"
          >
            <Plus size={19} />
          </button>
        </div>

        {/* Search */}

        <div className="px-4 py-4">
          <div
            className="flex items-center gap-2 rounded-lg border px-3"
            style={{
              background: "var(--bg-input)",
              borderColor: "var(--border-color)",
            }}
          >
            <Search
              size={17}
              style={{ color: "var(--text-muted)" }}
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              className="w-full bg-transparent py-3 text-sm outline-none"
              style={{ color: "var(--text-primary)" }}
            />
          </div>
        </div>

        {/* Conversation List */}

        <div className="flex-1 overflow-y-auto px-2">
          <p
            className="px-3 pb-3 text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            Recent conversations
          </p>

          {filteredChats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => openChat(chat.id)}
              className="mb-1 flex w-full items-center gap-3 rounded-xl p-3 text-left transition"
              style={{
                background:
                  activeChat === chat.id
                    ? "var(--hover-bg)"
                    : "transparent",
              }}
            >
              {/* Avatar */}

              <div className="relative shrink-0">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold"
                  style={{
                    background: "var(--hover-bg)",
                    color: "var(--accent)",
                  }}
                >
                  {chat.avatar}
                </div>

                {chat.online && (
                  <span
                    className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2"
                    style={{
                      background: "var(--success)",
                      borderColor: "var(--bg-sidebar)",
                    }}
                  />
                )}
              </div>

              {/* Chat Info */}

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate text-sm font-semibold">
                    {chat.name}
                  </h3>

                  <span
                    className="shrink-0 text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {chat.time}
                  </span>
                </div>

                <div className="mt-1 flex items-center justify-between gap-2">
                  <p
                    className="truncate text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {chat.lastMessage}
                  </p>

                  {chat.unread > 0 && (
                    <span
                      className="flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-semibold text-white"
                      style={{ background: "var(--accent)" }}
                    >
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}

          {filteredChats.length === 0 && (
            <p
              className="px-3 py-8 text-center text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              No conversations found.
            </p>
          )}
        </div>

        {/* Sidebar Footer */}

        <div
          className="border-t p-4"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full font-semibold"
              style={{
                background: "var(--hover-bg)",
                color: "var(--accent)",
              }}
            >
              AR
            </div>

            <div>
              <p className="text-sm font-semibold">
                Admin User
              </p>
              <p
                className="text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                Administrator
              </p>
            </div>
          </div>
        </div>
      </aside>


{/* ADD MEMBERS MODAL */}

{showAddMembers && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    onClick={() => setShowAddMembers(false)}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-md overflow-hidden rounded-2xl border shadow-2xl"
      style={{
        background: "var(--bg-sidebar)",
        borderColor: "var(--border-color)",
        color: "var(--text-primary)",
      }}
    >
      {/* Modal Header */}

      <div
        className="flex items-center justify-between border-b p-5"
        style={{ borderColor: "var(--border-color)" }}
      >
        <div>
          <h2 className="text-base font-semibold">
            Add members
          </h2>
          <p
            className="mt-1 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            Invite employees to #{activeChannel}
          </p>
        </div>

        <button
          onClick={() => setShowAddMembers(false)}
          className="rounded-lg p-2 transition hover:opacity-70"
          style={{
            background: "var(--hover-bg)",
            color: "var(--text-secondary)",
          }}
        >
          <X size={17} />
        </button>
      </div>

      {/* Search Employees */}

      <div className="p-4">
        <div
          className="flex items-center gap-2 rounded-lg border px-3"
          style={{
            background: "var(--bg-input)",
            borderColor: "var(--border-color)",
          }}
        >
          <Search
            size={16}
            style={{ color: "var(--text-muted)" }}
          />

          <input
            value={memberSearch}
            onChange={(e) => setMemberSearch(e.target.value)}
            placeholder="Search employees..."
            className="w-full bg-transparent py-3 text-sm outline-none"
            style={{ color: "var(--text-primary)" }}
          />
        </div>
      </div>

      {/* Employee List */}

      <div className="max-h-72 overflow-y-auto px-4 pb-3">
        <p
          className="mb-3 text-[10px] font-semibold uppercase tracking-wider"
          style={{ color: "var(--text-muted)" }}
        >
          Available employees
        </p>

        {initialChats
          .filter((user) =>
            `${user.name} ${user.role}`
              .toLowerCase()
              .includes(memberSearch.toLowerCase())
          )
          .map((user) => {
            const selected = selectedMembers.includes(user.id);

            return (
              <button
                key={user.id}
                onClick={() =>
                  setSelectedMembers((prev) =>
                    selected
                      ? prev.filter((id) => id !== user.id)
                      : [...prev, user.id]
                  )
                }
                className="mb-1 flex w-full items-center gap-3 rounded-xl p-3 text-left transition"
                style={{
                  background: selected
                    ? "var(--hover-bg)"
                    : "transparent",
                }}
              >
                {/* Avatar */}

                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                  style={{
                    background: user.color,
                    color: "#fff",
                  }}
                >
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>

                {/* Employee Info */}

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">
                    {user.name}
                  </p>
                  <p
                    className="mt-0.5 text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {user.role}
                  </p>
                </div>

                {/* Checkbox */}

                <div
                  className="flex h-5 w-5 items-center justify-center rounded-md border"
                  style={{
                    background: selected
                      ? "var(--accent)"
                      : "transparent",
                    borderColor: selected
                      ? "var(--accent)"
                      : "var(--border-color)",
                    color: "#fff",
                  }}
                >
                  {selected && <Check size={13} />}
                </div>
              </button>
            );
          })}
      </div>

      {/* Modal Footer */}

      <div
        className="flex items-center justify-between gap-3 border-t p-4"
        style={{ borderColor: "var(--border-color)" }}
      >
        <span
          className="text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          {selectedMembers.length} selected
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => {
              setSelectedMembers([]);
              setShowAddMembers(false);
            }}
            className="rounded-lg border px-4 py-2 text-xs font-medium"
            style={{
              borderColor: "var(--border-color)",
              color: "var(--text-secondary)",
            }}
          >
            Cancel
          </button>

          <button
            disabled={selectedMembers.length === 0}
            onClick={() => {
              // Connect this with your add-members API.
              console.log("Members to add:", selectedMembers);

              setChannels((prev) =>
                prev.map((channel) =>
                  channel.name === activeChannel
                    ? {
                        ...channel,
                        members:
                          channel.members + selectedMembers.length,
                      }
                    : channel
                )
              );

              setSelectedMembers([]);
              setMemberSearch("");
              setShowAddMembers(false);
            }}
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
            style={{ background: "var(--accent)" }}
          >
            <Plus size={14} />
            Add members
          </button>
        </div>
      </div>
    </div>
  </div>
)}


      {/* RIGHT CHAT AREA */}

      <main className="hidden min-w-0 flex-1 flex-col md:flex">
        {selectedChat ? (
          <>
            {/* Chat Header */}

            <header
              className="flex items-center justify-between border-b px-5 py-4"
              style={{
                background: "var(--bg-sidebar)",
                borderColor: "var(--border-color)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full font-semibold"
                  style={{
                    background: "var(--hover-bg)",
                    color: "var(--accent)",
                  }}
                >
                  {selectedChat.avatar}
                </div>

                <div>
                  <h3 className="text-sm font-semibold">
                    {selectedChat.name}
                  </h3>

                  <p
                    className="mt-1 text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {selectedChat.online
                      ? "Online"
                      : "Offline"}{" "}
                    · {selectedChat.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {[Phone, Video, Info, MoreVertical].map(
                  (Icon, index) => (
                    <button
                      key={index}
                      className="rounded-lg p-2.5 transition"
                      style={{ color: "var(--text-secondary)" }}
                      title="Chat action"
                    >
                      <Icon size={18} />
                    </button>
                  )
                )}
              </div>
            </header>

            {/* Messages */}

            <section
              className="flex-1 space-y-5 overflow-y-auto p-5 md:p-7"
              style={{ background: "var(--bg-main)" }}
            >
              <div className="flex justify-center">
                <span
                  className="rounded-full px-3 py-1 text-[11px]"
                  style={{
                    background: "var(--bg-card)",
                    color: "var(--text-muted)",
                  }}
                >
                  Today
                </span>
              </div>

              {selectedChat.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sent ? "justify-end" : "justify-start"
                    }`}
                >
                  <div
                    className={`flex max-w-[75%] flex-col ${msg.sent ? "items-end" : "items-start"
                      }`}
                  >
                    <div
                      className="rounded-2xl px-4 py-3 text-sm leading-relaxed"
                      style={{
                        background: msg.sent
                          ? "var(--accent)"
                          : "var(--bg-card)",
                        color: msg.sent
                          ? "#ffffff"
                          : "var(--text-primary)",
                        borderBottomRightRadius: msg.sent
                          ? "4px"
                          : undefined,
                        borderBottomLeftRadius: !msg.sent
                          ? "4px"
                          : undefined,
                      }}
                    >
                      {msg.text}
                    </div>

                    <div className="mt-1.5 flex items-center gap-1">
                      <span
                        className="text-[10px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {msg.time}
                      </span>

                      {msg.sent && (
                        <CheckCheck
                          size={13}
                          style={{ color: "var(--accent)" }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </section>

            {/* Message Composer */}

            <footer
              className="border-t p-4 md:px-6 md:py-5"
              style={{
                background: "var(--bg-sidebar)",
                borderColor: "var(--border-color)",
              }}
            >
              <div
                className="flex items-center gap-2 rounded-xl border p-2"
                style={{
                  background: "var(--bg-input)",
                  borderColor: "var(--border-color)",
                }}
              >
                <button
                  className="rounded-lg p-2"
                  style={{ color: "var(--text-muted)" }}
                  title="Attach file"
                >
                  <Paperclip size={19} />
                </button>

                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  placeholder="Write a message..."
                  className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm outline-none"
                  style={{ color: "var(--text-primary)" }}
                />

                <button
                  className="rounded-lg p-2"
                  style={{ color: "var(--text-muted)" }}
                  title="Emoji"
                >
                  <Smile size={19} />
                </button>

                <button
                  onClick={sendMessage}
                  disabled={!message.trim()}
                  className="rounded-lg p-3 text-white transition disabled:cursor-not-allowed disabled:opacity-40"
                  style={{ background: "var(--accent)" }}
                  title="Send message"
                >
                  <Send size={17} />
                </button>
              </div>

              <p
                className="mt-2 text-center text-[10px]"
                style={{ color: "var(--text-muted)" }}
              >
                Press Enter to send · Shift + Enter for a new line
              </p>
            </footer>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center">
            <MessageCircle
              size={45}
              style={{ color: "var(--accent)" }}
            />
            <p className="mt-4 text-sm font-medium">
              Select a conversation
            </p>
            <p
              className="mt-2 text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              Choose an employee to start chatting.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Chat;
