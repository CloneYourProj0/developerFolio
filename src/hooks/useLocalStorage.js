import {useState} from "react";

export const useLocalStorage = (key, initialValue) => {
  // 用于保存状态值
  // 给 useState 传入初始化函数，确保初始化逻辑只执行一次
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // 根据 key 从 localStorage 读取
      const item = window.localStorage.getItem(key);
      // 解析已存储的 JSON；如果没有则返回 initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // 发生异常时也返回 initialValue
      console.log(error);
      return initialValue;
    }
  });

  // 返回对 useState setter 的一层封装，
  // 会把新值同时持久化到 localStorage
  const setValue = value => {
    try {
      // 支持函数式更新，保持与 useState 相同的 API
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      // 更新状态
      setStoredValue(valueToStore);
      // 写入 localStorage
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      // 更完善的实现可以在这里做更细粒度的错误处理
      console.log(error);
    }
  };

  return [storedValue, setValue];
};
