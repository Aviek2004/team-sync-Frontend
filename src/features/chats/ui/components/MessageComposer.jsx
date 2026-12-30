import { useState } from "react";
import { Send } from "lucide-react";
import { getErrorMessage } from "../../../../shared/utils/errors";

const MessageComposer = ({ onSend }) => {
  const [text, setText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const send = async () => {
    if (!text.trim() || isSending) return;

    setIsSending(true);
    setError("");
    try {
      await onSend(text.trim());
      setText("");
    } catch (sendError) {
      // the text stays in the box so it can be sent again
      setError(getErrorMessage(sendError));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-sidebar)] p-4">
      {error && (
        <p role="alert" className="mb-3 text-sm text-[var(--danger)]">
          {error}
        </p>
      )}
      <div className="flex items-end gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-input)] p-2">
        <textarea
          rows={1}
          maxLength={2000}
          aria-label="Message"
          placeholder="Write a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send();
            }
          }}
          className="field-sizing-content max-h-40 min-w-0 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none"
        />
        <button
          type="button"
          aria-label="Send message"
          onClick={send}
          disabled={!text.trim() || isSending}
          className="rounded-lg bg-[var(--accent)] p-3 text-white transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send size={17} />
        </button>
      </div>
      <p className="mt-2 hidden text-center text-[11px] text-[var(--text-muted)] sm:block">
        Press Enter to send, Shift + Enter for a new line
      </p>
    </footer>
  );
};

export default MessageComposer;
