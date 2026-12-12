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

v3 requires `@react-navigation/native` 6 or later, even for app and component hooks. Install it if your project does not already have a compatible version.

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

| Hook             | When the callback runs                                                                                                                                            |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `useAppActive`   | The app's `AppState` changes to `active`.                                                                                                                         |
| `useAppInactive` | The app leaves the foreground (`inactive` on iOS, `background` on Android).                                                                                       |
| `useShow`        | The screen gains focus while the app is active, or the app becomes active while the screen has focus. Background focus alone does not trigger the callback.       |
| `useHide`        | A visible screen loses focus, unmounts, or the app leaves the foreground. Only the first of these events triggers the callback until the screen is visible again. |
| `useMount`       | The component mounts.                                                                                                                                             |
| `useUnmount`     | The component unmounts.                                                                                                                                           |
| `useResize`      | React Native's `Dimensions` emits a change event, such as when the device rotates.                                                                                |

## Compatibility

| react-native-lifecycle | React   | React Native |
| ---------------------- | ------- | ------------ |
| 3.x                    | 18.0.0+ | 0.73.0+      |
| 2.x                    | —       | 0.65.0+      |
| 1.x (from 1.2.4)       | —       | 0.59.0+      |
