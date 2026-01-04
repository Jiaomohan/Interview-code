import request from "../utils/request";

// 模拟接口函数
export const sendMockData = (data: Record<string, string>) => {
  return request.post("/mock/data", data);
};

// 获取聊天记录
export const getChatHistory = (userId: number) => {
  return request.get(`/mock/chat/${userId}`);
};
