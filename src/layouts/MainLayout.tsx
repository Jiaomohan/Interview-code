import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  MessageOutlined,
  UserOutlined,
  MobileOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import "./MainLayout.css";

const MainLayout = ({ children }: { children?: React.ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (path: string) => {
    navigate(path);
  };

  return (
    <div className="main-layout">
      <div className="side-nav">
        <div className="nav-top">
          <div className="avatar">
            <img
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
              alt="avatar"
            />
          </div>
          <div
            className={`nav-icon ${
              location.pathname === "/home" ? "active" : ""
            }`}
            onClick={() => handleNavClick("/home")}
            title="消息"
          >
            <MessageOutlined />
          </div>
          <div
            className={`nav-icon ${
              location.pathname === "/contacts" ? "active" : ""
            }`}
            onClick={() => handleNavClick("/contacts")}
            title="联系人"
          >
            <UserOutlined />
          </div>
        </div>

        <div className="nav-bottom">
          <div className="nav-icon" title="手机">
            <MobileOutlined />
          </div>
          <div className="nav-icon" title="菜单">
            <MenuOutlined />
          </div>
        </div>
      </div>
      <div className="content-area">{children || <Outlet />}</div>
    </div>
  );
};

export default MainLayout;
