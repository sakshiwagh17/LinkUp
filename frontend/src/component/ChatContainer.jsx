import React from "react";
import { useChatStore } from "../store/useChatStore";
import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";

const ChatContainer = () => {
  const { messages, selectedUser, getMessage, isMessageLoading } =
    useChatStore();
  useEffect(() => {
    getMessage(selectedUser._id);
  }, [getMessage(selectedUser._id)]);

  if (isMessageLoading) return <div>Loading...</div>;

  return (
    <div className="flex-1 flex-col overflow-auto">
      <ChatHeader />
      <p>Message....</p>
      <MessageInput />
    </div>
  );
};

export default ChatContainer;
