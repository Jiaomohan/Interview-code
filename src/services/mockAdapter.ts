import MockAdapter from "axios-mock-adapter";
import { axiosInstance } from "../utils/request";

// 创建 Mock Adapter 实例
const mock = new MockAdapter(axiosInstance);

// 拦截 /mock/data 请求
mock.onPost("/mock/data").reply(async (config) => {
  // 生成随机延迟 0.5s - 2s
  const delay = Math.floor(Math.random() * 1500) + 500;

  // 模拟异步延迟
  await new Promise((resolve) => setTimeout(resolve, delay));

  // 随机成功或失败
  const isSuccess = Math.random() > 0.5;

  if (isSuccess) {
    return [
      200,
      {
        code: 200,
        data: JSON.parse(config.data || "{}"),
        message: "Success",
      },
    ];
  } else {
    // 这里模拟 500 服务器错误
    return [
      500,
      {
        code: 500,
        data: null,
        message: "Internal Server Error (Mocked)",
      },
    ];
  }
});

// 模拟聊天数据生成
mock.onGet(new RegExp("/mock/chat/\\d+")).reply(() => {
  const messages = [];
  
  // 生成前 199 条随机数据
  for (let i = 0; i < 200; i++) {
    messages.push({
      id: i,
      content: `这是第 ${200-i} 条模拟消息，内容随机生成...`,
      type: "text",
      isSelf: Math.random() > 0.5,
      time:undefined, // 每10条显示一次时间
    });
  }

  return [
    200,
    {
      code: 200,
      data: messages,
      message: "Success",
    },
  ];
});

export default mock;
