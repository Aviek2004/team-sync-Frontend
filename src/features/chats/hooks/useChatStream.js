import { useEffect, useRef, useState } from "react";
import { currentEmployeeApi } from "../../auth/apis/authApi";
import { chatStreamUrl } from "../api/chatApi";

const FIRST_RETRY = 3000;
const LAST_RETRY = 60000;

// Listens to the server's event stream. An event only says which conversation
// changed. onChange gets that id, or null after connecting, because events may
// have been missed before that.
export const useChatStream = (enabled, onChange) => {
  const [isLive, setIsLive] = useState(false);
  let onChangeRef = useRef(onChange);

  useEffect(() => {
    onChangeRef.current = onChange;
  });

  useEffect(() => {
    if (!enabled) return;

    let source;
    let timer;
    let isStopped = false;
    let delay = FIRST_RETRY;

    const connect = () => {
      if (isStopped) return;
      source = new EventSource(chatStreamUrl, { withCredentials: true });

      source.onopen = () => {
        delay = FIRST_RETRY;
        setIsLive(true);
        onChangeRef.current(null);
      };

      source.addEventListener("conversation", (event) =>
        onChangeRef.current(JSON.parse(event.data).conversationId),
      );

      source.onerror = () => {
        setIsLive(false);
        // the browser reconnects by itself, except when the server refused
        if (source.readyState !== EventSource.CLOSED) return;

        timer = setTimeout(async () => {
          // an expired access token is the usual reason, any request renews it
          await currentEmployeeApi().catch(() => {});
          connect();
        }, delay);
        delay = Math.min(delay * 2, LAST_RETRY);
      };
    };

    connect();

    return () => {
      isStopped = true;
      clearTimeout(timer);
      source.close();
      setIsLive(false);
    };
  }, [enabled]);

  return isLive;
};
