# React Native Lifecycle

[![npm version](https://img.shields.io/npm/v/react-native-lifecycle.svg)](https://www.npmjs.com/package/react-native-lifecycle)
[![MIT license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

**English** · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md)

Seven hooks for tracking app state, screen focus, component lifecycles, and window size in React Native.

![Hooks triggered as a screen opens, the app leaves and returns to the foreground, the device rotates, and the screen closes](./docs/lifecycle.svg)

## Installation

```sh
pnpm add react-native-lifecycle
```

The v3 entry point imports `@react-navigation/native` even if you only use app or component hooks. If your project doesn't already have version 6 or later, install it too.

```sh
pnpm add @react-navigation/native
```

## Quick start

A screen can stay mounted when you navigate away. To pause a video when the screen loses focus or the app leaves the foreground, call this custom hook from a React Navigation screen.

```js
import { useHide, useShow } from 'react-native-lifecycle';

export function useScreenPlayback(player) {
  useShow(() => player.play());
  useHide(() => player.pause());
}
```

When the app returns to the foreground, `useShow` resumes playback only if the screen still has focus. For work that should run regardless of the focused screen, use `useAppActive` in your app's root component.

## Hooks

Each hook takes one callback of type `() => void`. Call `useShow` and `useHide` inside a React Navigation screen or one of its child components.

| Hook             | When the callback runs                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `useAppActive`   | The app's `AppState` changes to `active`.                                                                                      |
| `useAppInactive` | The app leaves the foreground (`inactive` on iOS, `background` on Android).                                                    |
| `useShow`        | The screen gains focus or mounts with focus. It also runs when the app returns to the foreground while the screen is focused.  |
| `useHide`        | The screen loses focus or unmounts while focused. It also runs when the app leaves the foreground while the screen is focused. |
| `useMount`       | The component mounts.                                                                                                          |
| `useUnmount`     | The component unmounts.                                                                                                        |
| `useResize`      | React Native's `Dimensions` emits a change event, such as when the device rotates.                                             |

## Compatibility

| react-native-lifecycle | React   | React Native |
| ---------------------- | ------- | ------------ |
| 3.x                    | 18.0.0+ | 0.73.0+      |
| 2.x                    | —       | 0.65.0+      |
| 1.x (from 1.2.4)       | —       | 0.59.0+      |
