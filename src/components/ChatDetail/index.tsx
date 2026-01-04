import React, { useEffect, useState } from "react";
import {
  MoreOutlined,
  DownOutlined,
} from "@ant-design/icons";
import { getChatHistory } from "../../services/mockApi";
import { useContact, type Contact } from "../../context/ContactContext"; // 引入 Context 和 Type
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import "./index.css";

export interface ChatMessage {
  id: number;
  content: string;
  type: "text" | "image" | "location";
  isSelf: boolean;
  time?: string;
  status?: "sending" | "success" | "fail";
}

const ServerView = ({ name }: { name: string }) => {
  return (
    <>
      <div className="chat-detail-content server-view-content">
        <div className="time-divider">星期五 09:35</div>

        <div className="message-card">
          <div className="card-header">
            <div className="card-title">Apple</div>
          </div>
          <div className="card-body">
            <div className="card-subject">
              主题 &nbsp;&nbsp; &lt;广告&gt; 戴上 Apple Watch Series 1...
            </div>
            <div className="card-text">
              正文 &nbsp;&nbsp; 帮你把决心，变成每天的行动。
              直冲健身目标，懒得犯懒。 Apple Watch Series 11...
            </div>
          </div>
          <div className="card-footer">
            <span>查看详情</span>
            <span className="arrow">&gt;</span>
          </div>
        </div>

        <div className="time-divider">昨天 13:17</div>

        <div className="message-card">
          <div className="card-header">
            <div className="card-title">DEV</div>
          </div>
          <div className="card-body">
            <div className="card-subject">
              主题 &nbsp;&nbsp; Web 前端技术任务 - 消息列表性能优化与...
            </div>
            <div className="card-text">
              正文 &nbsp;&nbsp; 您好，[焦莫涵先生] 感谢你对本岗位的关注。以下是本次前端技术任务的说明与要求...
            </div>
          </div>
          <div className="card-footer">
            <span>查看详情</span>
            <span className="arrow">&gt;</span>
          </div>
        </div>
      </div>

      <div className="chat-detail-footer">
        <div className="footer-action">写邮件</div>
        <div className="footer-action">QQ邮箱 (99+)</div>
      </div>
    </>
  );
};

const UserView = ({ contact }: { contact: Contact }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const { updateDraft } = useContact();

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await getChatHistory(contact.id);
        if (res.code === 200) {
          setMessages(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch messages:", error);
      }
    };

    fetchMessages();
  }, [contact.id]);

  const handleSendMessage = async (content: string) => {
    const tempId = Date.now();
    const newMessage: ChatMessage = {
      id: tempId,
      content,
      type: "text",
      isSelf: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "sending",
    };

    setMessages((prev) => [...prev, newMessage]);

    // 模拟接口调用
    setTimeout(() => {
      const isSuccess = Math.random() > 0.3; // 70% 成功率
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === tempId
            ? { ...msg, status: isSuccess ? "success" : "fail" }
            : msg
        )
      );
    }, 1000);
  };

  const handleRetryMessage = (id: number) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id ? { ...msg, status: "sending" } : msg
      )
    );

    setTimeout(() => {
        const isSuccess = Math.random() > 0.3; // 70% 成功率
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === id
              ? { ...msg, status: isSuccess ? "success" : "fail" }
              : msg
          )
        );
      }, 1000);
  };

  const handleDraftChange = (content: string) => {
      updateDraft(contact.id, content);
  }

  return (
    <>
      <MessageList messages={messages} contact={contact} onRetry={handleRetryMessage} />
      <ChatInput onSendMessage={handleSendMessage} draftKey={String(contact.id)} onDraftChange={handleDraftChange} />
    </>
  );
};

const ChatDetail: React.FC = () => {
  const { selectedContact } = useContact(); // 从 Context 获取 selectedContact

  if (!selectedContact) {
    return (
      <div className="chat-detail-container">
        <div className="chat-detail-content" style={{ alignItems: 'center', justifyContent: 'center', color: '#666' }}>
           未选择联系人
        </div>
      </div>
    );
  }

  return (
    <div className="chat-detail-container">
      <div className="chat-detail-header">
        <div className="header-title">
            {selectedContact.name}
            {selectedContact.type === 'user' && <DownOutlined style={{ fontSize: 12, color: '#888', marginLeft: 5 }} />}
        </div>
        <div className="header-actions">
          <MoreOutlined style={{ fontSize: 20, cursor: "pointer", color: "#ccc" }} />
        </div>
      </div>
      
      {selectedContact.type === 'server' ? (
          <ServerView name={selectedContact.name} />
      ) : (
          <UserView contact={selectedContact} />
      )}
    </div>
  );
};

export default ChatDetail;
