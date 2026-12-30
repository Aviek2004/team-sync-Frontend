import { useState } from "react";
import { useSelector } from "react-redux";
import ErrorState from "../../../../shared/ui/ErrorState";
import PageLoader from "../../../../shared/ui/PageLoader";
import { useChat } from "../../hooks/useChat";
import AddMembersModal from "../components/AddMembersModal";
import ConversationList from "../components/ConversationList";
import MessageThread from "../components/MessageThread";
import NewChatModal from "../components/NewChatModal";

// the same page for admins and employees, everyone sees only their own chats
const Chat = () => {
  let { employee } = useSelector((store) => store.auth);
  let chat = useChat();
  const [dialog, setDialog] = useState(null);

  if (chat.isPending) return <PageLoader />;

  if (chat.error) {
    return (
      <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6 lg:p-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Messages</h1>
        <ErrorState error={chat.error} onRetry={chat.refetch} />
      </div>
    );
  }

  let conversation = chat.conversations.find((item) => item._id === chat.activeId);

  return (
    <div className="h-full p-0 sm:p-6">
      <div className="flex h-full min-h-[420px] overflow-hidden border-[var(--border-color)] sm:rounded-2xl sm:border">
        <ConversationList
          conversations={chat.conversations}
          activeId={conversation?._id}
          onOpen={chat.openConversation}
          onNewChat={() => setDialog("new")}
        />
        <MessageThread
          key={conversation?._id}
          conversation={conversation}
          messages={chat.messages}
          ownId={employee?._id}
          onSend={(text) => chat.sendMessage(conversation._id, text)}
          onBack={() => chat.openConversation(null)}
          onAddMembers={() => setDialog("members")}
        />
      </div>

      {dialog === "new" && (
        <NewChatModal
          people={chat.people}
          onSubmit={chat.createConversation}
          onClose={() => setDialog(null)}
        />
      )}

      {dialog === "members" && conversation && (
        <AddMembersModal
          conversation={conversation}
          employees={chat.people}
          onSubmit={(ids) => chat.addMembers(conversation._id, ids)}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  );
};

export default Chat;
