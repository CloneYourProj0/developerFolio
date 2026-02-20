import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import * as serviceWorker from "./serviceWorker";

ReactDOM.render(<App />, document.getElementById("root"));

// 如果你希望应用支持离线并在二次访问时更快，可将下面的
// unregister() 改为 register()。但这也会带来一些注意事项。
// 更多关于 Service Worker 的说明：https://bit.ly/CRA-PWA
serviceWorker.unregister();
