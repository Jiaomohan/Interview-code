import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Contact {
  id: number;
  name: string;
  avatar: string;
  type: "server" | "user";
  lastMessage?: string;
  time?: string;
}

interface ContactContextType {
  contacts: Contact[];
  selectedContactId: number | null;
  setSelectedContactId: (id: number) => void;
  selectedContact: Contact | undefined;
  drafts: Record<number, string>;
  updateDraft: (id: number, content: string) => void;
}

const ContactContext = createContext<ContactContextType | undefined>(undefined);

// 初始模拟数据
const mockContacts: Contact[] = [
  {
    id: 1,
    name: "张三",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zhao",
    lastMessage: "这是第 1 条模拟消息，内容随机生成...",
    time: "星期五",
    type: "user",
  },
  {
    id: 2,
    name: "张四",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zhao",
    lastMessage: "这是第 1 条模拟消息，内容随机生成...",
    time: "星期五",
    type: "user",
  },
];

export const ContactProvider = ({ children }: { children: ReactNode }) => {
  const [contacts, setContacts] = useState<Contact[]>(mockContacts);
  const [selectedContactId, setSelectedContactId] = useState<number | null>(5); // 默认选中孙女士
  const [drafts, setDrafts] = useState<Record<number, string>>({});

  const selectedContact = contacts.find((c) => c.id === selectedContactId);

  // 初始化草稿
  React.useEffect(() => {
    const initialDrafts: Record<number, string> = {};
    contacts.forEach(contact => {
       const draft = localStorage.getItem(`chat_draft_${contact.id}`);
       if (draft) {
           initialDrafts[contact.id] = draft;
       }
    });
    setDrafts(initialDrafts);
  }, [contacts]);

  const updateDraft = (id: number, content: string) => {
      setDrafts(prev => ({
          ...prev,
          [id]: content
      }));
  };

  return (
    <ContactContext.Provider
      value={{
        contacts,
        selectedContactId,
        setSelectedContactId,
        selectedContact,
        drafts,
        updateDraft
      }}
    >
      {children}
    </ContactContext.Provider>
  );
};

export const useContact = () => {
  const context = useContext(ContactContext);
  if (context === undefined) {
    throw new Error("useContact must be used within a ContactProvider");
  }
  return context;
};
