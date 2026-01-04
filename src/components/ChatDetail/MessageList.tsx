import React, { useRef } from "react";
import { Virtuoso, type VirtuosoHandle } from "react-virtuoso";
import { LoadingOutlined, ExclamationCircleFilled } from "@ant-design/icons";
import type { Contact } from "../../context/ContactContext";
import type { ChatMessage } from "./index";

interface MessageListProps {
  messages: ChatMessage[];
  contact: Contact;
  onRetry?: (id: number) => void;
}

const MessageList: React.FC<MessageListProps> = ({ messages, contact, onRetry }) => {
  const virtuosoRef = useRef<VirtuosoHandle>(null);

  return (
    <Virtuoso
      ref={virtuosoRef}
      className="chat-detail-content user-chat-content"
      data={messages}
      initialTopMostItemIndex={messages.length - 1}
      followOutput="auto"
      alignToBottom
      itemContent={(index, msg) => (
        <div key={msg.id} className="chat-message" style={{ paddingBottom: '20px' }}>
          {msg.time && <div className="time-divider">{msg.time}</div>}
          <div className={`chat-bubble-row ${msg.isSelf ? "self" : "other"}`} style={{ marginBottom: 0 }}>
            <div className="bubble-avatar">
              <img
                src={
                  msg.isSelf
                    ? "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                    : contact.avatar
                }
                alt="avatar"
              />
            </div>
            <div className="bubble-content-wrapper">
              {!msg.isSelf && <div className="bubble-name">{contact.name}</div>}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {msg.isSelf && msg.status === "sending" && (
                  <LoadingOutlined style={{ color: "#999", fontSize: 12 }} />
                )}
                {msg.isSelf && msg.status === "fail" && (
                  <ExclamationCircleFilled 
                      style={{ color: "#ff4d4f", fontSize: 16, cursor: "pointer" }} 
                      onClick={() => onRetry && onRetry(msg.id)}
                      title="发送失败，点击重试"
                  />
                )}
                <div className="chat-bubble">
                  {msg.type === "location" ? (
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                      {msg.content}
                      {/* 模拟地图图片 */}
                      <img
                        src="https://via.placeholder.com/50"
                        alt="map"
                        style={{ width: 30, height: 30 }}
                      />
                    </div>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    />
  );
};

export default MessageList;
