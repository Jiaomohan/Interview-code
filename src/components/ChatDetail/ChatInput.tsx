import React, { useState, useEffect, KeyboardEvent } from "react";
import {
  SmileOutlined,
  FolderOpenOutlined,
  ScissorOutlined,
  PhoneOutlined,
  VideoCameraOutlined,
} from "@ant-design/icons";

interface ChatInputProps {
  onSendMessage?: (content: string) => void;
  draftKey?: string; // 用于区分不同会话的草稿 key
  onDraftChange?: (content: string) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, draftKey, onDraftChange }) => {
  const [inputValue, setInputValue] = useState("");

  // 切换会话时，加载草稿
  useEffect(() => {
    if (draftKey) {
      const savedDraft = localStorage.getItem(`chat_draft_${draftKey}`);
      setInputValue(savedDraft || "");
    } else {
      setInputValue("");
    }
  }, [draftKey]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    if (draftKey) {
      localStorage.setItem(`chat_draft_${draftKey}`, newValue);
      onDraftChange?.(newValue);
    }
  };

  const handleSend = () => {
    if (inputValue.trim() && onSendMessage) {
      onSendMessage(inputValue);
      setInputValue("");
      if (draftKey) {
        localStorage.removeItem(`chat_draft_${draftKey}`);
        onDraftChange?.("");
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-input-area">
      <div className="input-toolbar">
        <SmileOutlined className="tool-icon" />
        <FolderOpenOutlined className="tool-icon" />
        <ScissorOutlined className="tool-icon" />
        <div style={{ flex: 1 }}></div>
        <PhoneOutlined className="tool-icon" />
        <VideoCameraOutlined className="tool-icon" />
      </div>
      <div className="input-box">
        <textarea
          placeholder=""
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        ></textarea>
      </div>
      <div className="input-footer">
        <div className="send-btn" onClick={handleSend}>
          发送
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
