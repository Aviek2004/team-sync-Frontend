import { useEffect, useRef } from "react";
import { ArrowLeft, MessageCircle, UserPlus } from "lucide-react";
import Avatar from "../../../../shared/ui/Avatar";
import EmptyState from "../../../../shared/ui/EmptyState";
import ErrorState from "../../../../shared/ui/ErrorState";
import PageLoader from "../../../../shared/ui/PageLoader";
import MessageComposer from "./MessageComposer";

const formatTime = (date) =>
  new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

const MessageThread = ({
  conversation,
  messages,
  ownId,
  onSend,
  onBack,
  onAddMembers,
}) => {
  let endRef = useRef(null);

  // follow new messages, but stay in place when older ones are added on top
  let newestId = messages.data[messages.data.length - 1]?._id;
  useEffect(() => {
    endRef.current?.scrollIntoView?.({ block: "end" });
  }, [newestId]);

  if (!conversation) {
    return (
      <section className="hidden min-w-0 flex-1 items-center justify-center md:flex">
        <EmptyState
          icon={<MessageCircle size={26} />}
          title="Select a conversation"
          message="Choose one from the list to read and send messages."
        />
      </section>
    );
  }

  let names = conversation.members.map((member) => member.name).join(", ");

  return (
    <section
      aria-label={`Conversation with ${conversation.name}`}
      className="flex min-w-0 flex-1 flex-col"
    >
      <header className="flex items-center gap-3 border-b border-[var(--border-color)] bg-[var(--bg-sidebar)] px-4 py-4">
        <button
          type="button"
          aria-label="Back to conversations"
          onClick={onBack}
          className="rounded-lg p-2 hover:bg-[var(--bg-hover)] md:hidden"
        >
          <ArrowLeft size={19} />
        </button>
        <Avatar name={conversation.name} src={conversation.avatar} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-semibold">{conversation.name}</h2>
          <p title={names} className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
            {conversation.isGroup ? `${conversation.members.length} members: ${names}` : names}
          </p>
        </div>
        {conversation.isGroup && (
          <button
            type="button"
            onClick={onAddMembers}
            className="flex shrink-0 items-center gap-2 rounded-lg border border-[var(--border-color)] px-3 py-2 text-sm font-medium transition hover:bg-[var(--bg-hover)]"
          >
            <UserPlus size={16} />
            <span className="sr-only sm:not-sr-only">Add members</span>
          </button>
        )}
      </header>

      <div role="log" className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 md:p-6">
        {messages.isPending && <PageLoader />}
        {messages.error && (
          <ErrorState error={messages.error} onRetry={messages.refetch} />
        )}

        {messages.hasOlder && (
          <div className="text-center">
            <button
              type="button"
              onClick={() => messages.loadOlder()}
              disabled={messages.isLoadingOlder}
              className="rounded-lg border border-[var(--border-color)] px-4 py-2 text-xs font-medium transition hover:bg-[var(--bg-hover)] disabled:opacity-60"
            >
              {messages.isLoadingOlder ? "Loading..." : "Load older messages"}
            </button>
          </div>
        )}

        {!messages.isPending && !messages.error && !messages.data.length && (
          <p className="py-10 text-center text-sm text-[var(--text-muted)]">
            No messages yet. Say hello.
          </p>
        )}

        {messages.data.map((message) => {
          let isOwn = message.sender._id === ownId;

          return (
            <div
              key={message._id}
              className={`flex flex-col ${isOwn ? "items-end" : "items-start"}`}
            >
              {!isOwn && conversation.isGroup && (
                <span className="mb-1 text-xs text-[var(--text-secondary)]">
                  {message.sender.name}
                </span>
              )}
              <p
                className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${
                  isOwn
                    ? "rounded-br-sm bg-[var(--accent-hover)] text-white"
                    : "rounded-bl-sm bg-[var(--bg-card)]"
                }`}
              >
                {message.text}
              </p>
              <time
                dateTime={message.createdAt}
                className="mt-1 text-[11px] text-[var(--text-muted)]"
              >
                {formatTime(message.createdAt)}
              </time>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      <MessageComposer key={conversation._id} onSend={onSend} />
    </section>
  );
};

export default MessageThread;
