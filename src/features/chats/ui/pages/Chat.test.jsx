import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { useChat } from "../../hooks/useChat";
import Chat from "./Chat";

// The hook is replaced, so these tests cover the interface only.
vi.mock("../../hooks/useChat", () => ({ useChat: vi.fn() }));

const people = [
  { _id: "me", name: "Asha Admin", email: "asha@x.co" },
  { _id: "1", name: "Ravi Kumar", email: "ravi@x.co" },
  { _id: "2", name: "Meera Iyer", email: "meera@x.co" },
];

let chat;

const renderChat = () => {
  useChat.mockReturnValue(chat);
  let store = configureStore({
    reducer: { auth: () => ({ employee: people[0] }) },
  });
  render(
    <Provider store={store}>
      <Chat />
    </Provider>,
  );
};

beforeEach(() => {
  chat = {
    isPending: false,
    error: null,
    conversations: [
      { _id: "c1", name: "Launch team", isGroup: true, members: [people[0]] },
    ],
    messages: {
      data: [
        { _id: "m1", text: "Hello", sender: people[0], createdAt: "2026-12-30T10:00:00Z" },
      ],
      isPending: false,
      error: null,
      hasOlder: false,
    },
    createConversation: vi.fn().mockResolvedValue(),
    activeId: "c1",
    openConversation: vi.fn(),
    sendMessage: vi.fn().mockResolvedValue(),
    addMembers: vi.fn().mockResolvedValue(),
    people: { data: people, isPending: false, error: null },
  };
});

const openAddMembers = async (user) => {
  await user.click(screen.getByRole("button", { name: "Add members" }));
  return within(screen.getByRole("dialog"));
};

describe("chat", () => {
  it("says so when the server has no chat yet", () => {
    chat.error = {
      response: { status: 404, data: { message: "Route not found: GET /api/chats" } },
    };
    renderChat();
    expect(screen.getByRole("alert")).toHaveTextContent("isn't available on the server");
    expect(screen.queryByLabelText("Message")).not.toBeInTheDocument();
  });

  it("starts a direct chat with one person and asks for a name for a group", async () => {
    let user = userEvent.setup();
    renderChat();
    await user.click(screen.getByRole("button", { name: "New chat" }));
    let dialog = within(screen.getByRole("dialog"));

    await user.click(dialog.getByRole("checkbox", { name: /Ravi/ }));
    expect(dialog.getByRole("button", { name: "Start chat" })).toBeEnabled();

    await user.click(dialog.getByRole("checkbox", { name: /Meera/ }));
    await user.click(dialog.getByRole("button", { name: "Create group" }));
    expect(dialog.getByRole("alert")).toHaveTextContent("Give the group a name");
    expect(chat.createConversation).not.toHaveBeenCalled();

    await user.type(dialog.getByLabelText(/Group name/), "Launch");
    await user.click(dialog.getByRole("button", { name: "Create group" }));
    expect(chat.createConversation).toHaveBeenCalledExactlyOnceWith({
      isGroup: true,
      name: "Launch",
      members: ["1", "2"],
    });
  });

  it("adds the selected people, leaving out current members", async () => {
    let user = userEvent.setup();
    renderChat();
    let dialog = await openAddMembers(user);

    expect(dialog.queryByText("Asha Admin")).not.toBeInTheDocument();
    let submit = dialog.getByRole("button", { name: "Add members" });
    expect(submit).toBeDisabled();

    await user.click(dialog.getByRole("checkbox", { name: /Ravi/ }));
    await user.click(dialog.getByRole("checkbox", { name: /Meera/ }));
    await user.click(dialog.getByRole("button", { name: "Remove Ravi Kumar" }));
    await user.click(submit);

    expect(chat.addMembers).toHaveBeenCalledExactlyOnceWith("c1", ["2"]);
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("stays open with the selection when adding fails", async () => {
    let user = userEvent.setup();
    chat.addMembers.mockRejectedValue({
      response: { status: 403, data: { message: "Access denied" } },
    });
    renderChat();
    let dialog = await openAddMembers(user);

    await user.click(dialog.getByRole("checkbox", { name: /Ravi/ }));
    await user.click(dialog.getByRole("button", { name: "Add members" }));

    expect(await dialog.findByRole("alert")).toHaveTextContent("Access denied");
    expect(dialog.getByRole("checkbox", { name: /Ravi/ })).toBeChecked();
  });

  it("keeps the text when sending fails", async () => {
    let user = userEvent.setup();
    chat.sendMessage.mockRejectedValueOnce({ isAxiosError: true });
    renderChat();
    let box = screen.getByLabelText("Message");

    await user.type(box, "  Hi team {Enter}");
    expect(chat.sendMessage).toHaveBeenCalledWith("c1", "Hi team");
    expect(await screen.findByRole("alert")).toHaveTextContent("Can't reach the server");
    expect(box).toHaveValue("  Hi team ");

    await user.type(box, "{Enter}");
    await waitFor(() => expect(box).toHaveValue(""));
  });
});
