import { useEffect, useState } from "react";
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  addMembersApi,
  createConversationApi,
  getConversationsApi,
  getMessagesApi,
  getPeopleApi,
  markAsReadApi,
  sendMessageApi,
} from "../api/chatApi";
import { useChatStream } from "./useChatStream";

// only used while the event stream is down
const FALLBACK_INTERVAL = 15000;

const usePageVisible = () => {
  const [isVisible, setIsVisible] = useState(!document.hidden);

  useEffect(() => {
    const handler = () => setIsVisible(!document.hidden);
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);

  return isVisible;
};

export const useChat = () => {
  let queryClient = useQueryClient();
  let isPageVisible = usePageVisible();
  const [activeId, setActiveId] = useState(null);

  const refreshList = () =>
    queryClient.invalidateQueries({ queryKey: ["chats", "list"] });

  const refreshMessages = (conversationId) =>
    queryClient.invalidateQueries({
      queryKey: ["chats", "messages", ...(conversationId ? [conversationId] : [])],
    });

  const [isListLoaded, setIsListLoaded] = useState(false);

  let isLive = useChatStream(isListLoaded, (conversationId) => {
    refreshList();
    refreshMessages(conversationId);
  });

  let refetchInterval = isLive ? false : FALLBACK_INTERVAL;

  let list = useQuery({
    queryKey: ["chats", "list"],
    queryFn: getConversationsApi,
    refetchInterval,
  });

  if (list.isSuccess && !isListLoaded) setIsListLoaded(true);

  let messages = useInfiniteQuery({
    queryKey: ["chats", "messages", activeId],
    queryFn: ({ pageParam }) =>
      getMessagesApi({ conversationId: activeId, before: pageParam }),
    initialPageParam: undefined,
    // the pages go back in time, the oldest message is the first of its page
    getNextPageParam: (page) => (page.hasMore ? page.messages[0]._id : undefined),
    enabled: Boolean(activeId),
    refetchInterval,
  });

  let people = useQuery({ queryKey: ["chats", "people"], queryFn: getPeopleApi });

  let markAsRead = useMutation({ mutationFn: markAsReadApi, onSuccess: refreshList });

  let unreadCount =
    list.data?.find((item) => item._id === activeId)?.unreadCount || 0;
  let { mutate: markRead } = markAsRead;

  useEffect(() => {
    if (activeId && unreadCount && isPageVisible) markRead(activeId);
  }, [activeId, unreadCount, isPageVisible, markRead]);

  let sending = useMutation({
    mutationFn: sendMessageApi,
    onSuccess: (_, { conversationId }) => {
      refreshList();
      // wait for it, so the message is on screen when the box is emptied
      return refreshMessages(conversationId);
    },
  });

  let adding = useMutation({ mutationFn: addMembersApi, onSuccess: refreshList });

  let creating = useMutation({
    mutationFn: createConversationApi,
    onSuccess: async (conversation) => {
      await refreshList();
      setActiveId(conversation._id);
    },
  });

  return {
    isPending: list.isPending,
    // a failed refresh keeps the conversations that are already shown
    error: list.data ? null : list.error,
    refetch: list.refetch,
    isLive,
    conversations: list.data || [],
    activeId,
    openConversation: setActiveId,

    messages: {
      data: messages.data?.pages.flatMap((_, index, pages) =>
        pages[pages.length - 1 - index].messages,
      ) || [],
      isPending: messages.isPending,
      error: messages.data ? null : messages.error,
      refetch: messages.refetch,
      hasOlder: messages.hasNextPage,
      isLoadingOlder: messages.isFetchingNextPage,
      loadOlder: messages.fetchNextPage,
    },

    people,
    createConversation: creating.mutateAsync,
    sendMessage: (conversationId, text) =>
      sending.mutateAsync({ conversationId, text }),
    addMembers: (conversationId, members) =>
      adding.mutateAsync({ conversationId, members }),
  };
};
