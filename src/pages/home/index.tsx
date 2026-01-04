import { SearchOutlined, PlusOutlined } from "@ant-design/icons";
import ChatDetail from "../../components/ChatDetail";
import { useContact } from "../../context/ContactContext";
import "./index.css";

function Index() {
  const { contacts, selectedContactId, setSelectedContactId, drafts } = useContact();

  return (
    <div className="chat-container">
      {/* 中间列表栏 */}
      <div className="chat-list-panel">
        <div className="chat-list-header">
          <div className="search-box">
            <SearchOutlined className="search-icon" />
            <input type="text" placeholder="搜索" />
          </div>
          <button className="add-btn">
            <PlusOutlined />
          </button>
        </div>

        <div className="chat-list-content">
          {contacts.map((item) => (
            <div
              key={item.id}
              className={`chat-item ${selectedContactId === item.id ? "active" : ""}`}
              onClick={() => setSelectedContactId(item.id)}
            >
              <div className="chat-avatar">
                {item.avatar ? (
                  <img src={item.avatar} alt={item.name} />
                ) : (
                  <div className="avatar-placeholder">{item.name[0]}</div>
                )}
              </div>
              <div className="chat-info">
                <div className="chat-top">
                  <span className="chat-name">{item.name}</span>
                  <span className="chat-time">{item.time}</span>
                </div>
                <div className="chat-bottom">
                  {drafts && drafts[item.id] ? (
                    <span className="chat-msg">
                      <span style={{ color: "#ff4d4f", marginRight: 4 }}>[草稿]</span>
                      {drafts[item.id]}
                    </span>
                  ) : (
                    <span className="chat-msg">{item.lastMessage}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 右侧详情栏 */}
      <ChatDetail />
    </div>
  );
}

export default Index;
