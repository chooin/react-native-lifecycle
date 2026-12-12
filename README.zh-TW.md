# React Native Lifecycle

[![npm 版本](https://img.shields.io/npm/v/react-native-lifecycle.svg)](https://www.npmjs.com/package/react-native-lifecycle)
[![MIT 授權條款](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

[English](./README.md) · [简体中文](./README.zh-CN.md) · **繁體中文** · [日本語](./README.ja.md) · [한국어](./README.ko.md)

透過 7 個 React Native Hook，監聽應用程式在前景與背景之間的切換、畫面焦點變化、元件掛載與卸載，以及視窗大小變化。

![開啟畫面、將應用程式切換至背景再回到前景、旋轉裝置及關閉畫面時觸發的 Hook](./docs/lifecycle.svg)

## 安裝

```sh
pnpm add react-native-lifecycle
```

v3 需要 `@react-navigation/native` 第 6 版或更新版本，即使只使用與應用程式或元件相關的 Hook 也需要安裝。若專案已安裝相容版本，可略過此步驟。

```sh
pnpm add @react-navigation/native
```

## 快速上手

切換到其他畫面時，原本的畫面可能仍處於掛載狀態。在 React Navigation 的畫面元件中呼叫以下自訂 Hook，就能在畫面失去焦點或應用程式離開前景時暫停影片。

```js
import { useHide, useShow } from 'react-native-lifecycle';

export function useScreenPlayback(player) {
  useShow(() => player.play());
  useHide(() => player.pause());
}
```

應用程式回到前景時，只有影片畫面仍有焦點，`useShow` 才會恢復播放。若要在應用程式每次回到前景時都執行回呼函式，可以在根元件中使用 `useAppActive`。

## Hook 速查表

每個 Hook 都接受一個型別為 `() => void` 的回呼函式。請在 React Navigation 的畫面元件或其子元件中呼叫 `useShow` 和 `useHide`。

| Hook             | 回呼函式的執行時機                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| `useAppActive`   | 應用程式的 `AppState` 變為 `active`。                                                            |
| `useAppInactive` | 應用程式離開前景，在 iOS 上進入 `inactive` 狀態，在 Android 上進入 `background` 狀態。           |
| `useShow`        | 應用程式在前景時畫面取得焦點，或應用程式回到前景時畫面仍有焦點。在背景取得焦點不會立即觸發回呼。 |
| `useHide`        | 可見的畫面失去焦點、卸載，或應用程式離開前景。畫面再次可見前，只會觸發一次回呼。                 |
| `useMount`       | 元件掛載。                                                                                       |
| `useUnmount`     | 元件卸載。                                                                                       |
| `useResize`      | React Native 的 `Dimensions` 發出變更事件，例如旋轉裝置導致視窗大小改變。                        |

## 版本相容性

| react-native-lifecycle | React   | React Native |
| ---------------------- | ------- | ------------ |
| 3.x                    | 18.0.0+ | 0.73.0+      |
| 2.x                    | —       | 0.65.0+      |
| 1.x（自 1.2.4 起）     | —       | 0.59.0+      |
