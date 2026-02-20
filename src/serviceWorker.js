// 这段可选代码用于注册 Service Worker。
// 默认情况下不会调用 register()。

// 这样做可以让应用在生产环境下的二次访问更快，并支持离线能力。
// 但这也意味着开发者（以及用户）通常要在再次访问页面时才能看到新版本，
// 且往往需要先关闭当前页面的所有标签页，
// 因为旧缓存资源会在后台更新。

// 了解该模式的收益与启用方式，请阅读：https://bit.ly/CRA-PWA

const isLocalhost = Boolean(
  window.location.hostname === 'localhost' ||
    // [::1] 是 IPv6 的 localhost 地址。
    window.location.hostname === '[::1]' ||
    // 在 IPv4 中，127.0.0.1/8 也被视为 localhost。
    window.location.hostname.match(
      /^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/
    )
);

export function register(config) {
  if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
    // 支持 SW 的浏览器都支持 URL 构造函数。
    const publicUrl = new URL(process.env.PUBLIC_URL, window.location.href);
    if (publicUrl.origin !== window.location.origin) {
      // 如果 PUBLIC_URL 与页面来源不是同源，Service Worker 将无法工作。
      // 例如使用 CDN 托管静态资源时可能出现该情况，参考：
      // https://github.com/facebook/create-react-app/issues/2374
      return;
    }

    window.addEventListener('load', () => {
      const swUrl = `${process.env.PUBLIC_URL}/service-worker.js`;

      if (isLocalhost) {
        // 当前运行在 localhost，先检查 Service Worker 是否仍然存在。
        checkValidServiceWorker(swUrl, config);

        // 在 localhost 增加一些日志，提示开发者查看 Service Worker/PWA 文档。
        navigator.serviceWorker.ready.then(() => {
          console.log(
            'This web app is being served cache-first by a service ' +
              'worker. To learn more, visit https://bit.ly/CRA-PWA'
          );
        });
      } else {
        // 非 localhost 环境，直接注册 Service Worker
        registerValidSW(swUrl, config);
      }
    });
  }
}

function registerValidSW(swUrl, config) {
  navigator.serviceWorker
    .register(swUrl)
    .then(registration => {
      registration.onupdatefound = () => {
        const installingWorker = registration.installing;
        if (installingWorker == null) {
          return;
        }
        installingWorker.onstatechange = () => {
          if (installingWorker.state === 'installed') {
            if (navigator.serviceWorker.controller) {
              // 到这里，新的预缓存内容已拉取完成，
              // 但旧 Service Worker 仍会继续提供旧内容，
              // 直到该页面的所有标签页都被关闭。
              console.log(
                'New content is available and will be used when all ' +
                  'tabs for this page are closed. See https://bit.ly/CRA-PWA.'
              );

              // 执行回调
              if (config && config.onUpdate) {
                config.onUpdate(registration);
              }
            } else {
              // 到这里，所有内容都已预缓存完成。
              // 这是展示“内容已缓存，可离线使用”提示的最佳时机。
              console.log('Content is cached for offline use.');

              // 执行回调
              if (config && config.onSuccess) {
                config.onSuccess(registration);
              }
            }
          }
        };
      };
    })
    .catch(error => {
      console.error('Error during service worker registration:', error);
    });
}

function checkValidServiceWorker(swUrl, config) {
  // 检查是否能找到 Service Worker；找不到则重新加载页面。
  fetch(swUrl)
    .then(response => {
      // 确保 Service Worker 存在，并且返回内容确实是 JS 文件。
      const contentType = response.headers.get('content-type');
      if (
        response.status === 404 ||
        (contentType != null && contentType.indexOf('javascript') === -1)
      ) {
        // 未找到 Service Worker，可能是另一个应用，执行页面重载。
        navigator.serviceWorker.ready.then(registration => {
          registration.unregister().then(() => {
            window.location.reload();
          });
        });
      } else {
        // 找到 Service Worker，按正常流程继续。
        registerValidSW(swUrl, config);
      }
    })
    .catch(() => {
      console.log(
        'No internet connection found. App is running in offline mode.'
      );
    });
}

export function unregister() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(registration => {
      registration.unregister();
    });
  }
}
