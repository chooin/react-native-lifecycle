# React Native Lifecycle

[![npm 版本](https://img.shields.io/npm/v/react-native-lifecycle.svg)](https://www.npmjs.com/package/react-native-lifecycle)
[![MIT 许可证](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

[English](./README.md) · **简体中文** · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md)

用 7 个 React Native Hook 监听应用前后台切换、页面焦点变化、组件挂载与卸载，以及窗口尺寸变化。

![页面打开、应用切到后台再回到前台、设备旋转、页面关闭时触发的 Hook](./docs/lifecycle.svg)

## 安装

```sh
pnpm add react-native-lifecycle
```

v3 需要 `@react-navigation/native` 6 或更高版本，即使只使用应用或组件相关的 Hook 也需要安装。如果项目已安装兼容版本，可跳过这一步。

```sh
pnpm add @react-navigation/native
```

## 快速上手

跳转到其他页面时，原页面可能仍处于挂载状态。在 React Navigation 页面中调用下面的自定义 Hook，就能在页面失去焦点或应用离开前台时暂停视频。

```js
import { useHide, useShow } from 'react-native-lifecycle';

export function useScreenPlayback(player) {
  useShow(() => player.play());
  useHide(() => player.pause());
}
```

应用回到前台时，只有视频页面仍有焦点，`useShow` 才会恢复播放。要在应用每次回到前台时都执行回调，可以在根组件中使用 `useAppActive`。

## Hook 速查

每个 Hook 都接收一个类型为 `() => void` 的回调函数。`useShow` 和 `useHide` 需要在 React Navigation 的页面或其子组件中调用。

| Hook             | 回调触发时机                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------ |
| `useAppActive`   | 应用的 `AppState` 变为 `active`。                                                          |
| `useAppInactive` | 应用离开前台，iOS 上进入 `inactive` 状态，Android 上进入 `background` 状态。               |
| `useShow`        | 应用处于前台时页面获得焦点，或应用回到前台时页面仍有焦点。在后台获得焦点不会立即触发回调。 |
| `useHide`        | 可见页面失去焦点、卸载或应用离开前台。页面再次可见之前，只触发一次回调。                   |
| `useMount`       | 组件挂载。                                                                                 |
| `useUnmount`     | 组件卸载。                                                                                 |
| `useResize`      | React Native 的 `Dimensions` 发出变化事件，例如旋转设备导致窗口尺寸变化。                  |

## 版本兼容性

| react-native-lifecycle | React   | React Native |
| ---------------------- | ------- | ------------ |
| 3.x                    | 18.0.0+ | 0.73.0+      |
| 2.x                    | —       | 0.65.0+      |
| 1.x（从 1.2.4 起）     | —       | 0.59.0+      |
