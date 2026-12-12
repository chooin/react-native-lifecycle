# React Native Lifecycle

[![npm 버전](https://img.shields.io/npm/v/react-native-lifecycle.svg)](https://www.npmjs.com/package/react-native-lifecycle)
[![MIT 라이선스](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · [日本語](./README.ja.md) · **한국어**

React Native에서 앱 상태, 화면 포커스, 컴포넌트 생명 주기, 창 크기 변화를 감지하는 7가지 훅을 제공합니다.

![화면 열기, 앱의 백그라운드 전환과 포그라운드 복귀, 기기 회전, 화면 닫기 단계마다 실행되는 훅](./docs/lifecycle.svg)

## 설치

```sh
pnpm add react-native-lifecycle
```

v3에서는 앱이나 컴포넌트 관련 훅만 사용하더라도 `@react-navigation/native` 버전 6 이상이 필요합니다. 호환되는 버전이 이미 설치되어 있다면 이 단계를 건너뛰세요.

```sh
pnpm add @react-navigation/native
```

## 빠른 시작

다른 화면으로 이동해도 이전 화면이 마운트된 상태로 남아 있을 수 있습니다. React Navigation 화면에서 다음 커스텀 훅을 호출하면 화면이 포커스를 잃거나 앱이 포그라운드를 벗어날 때 동영상을 일시 정지할 수 있습니다.

```js
import { useHide, useShow } from 'react-native-lifecycle';

export function useScreenPlayback(player) {
  useShow(() => player.play());
  useHide(() => player.pause());
}
```

앱이 포그라운드로 돌아오면 동영상 화면에 여전히 포커스가 있을 때만 `useShow`가 재생을 재개합니다. 현재 화면과 관계없이 앱이 포그라운드로 돌아올 때마다 작업을 실행하려면 앱의 루트 컴포넌트에서 `useAppActive`를 사용하세요.

## 훅 목록

각 훅은 `() => void` 타입의 콜백 하나를 받습니다. `useShow`와 `useHide`는 React Navigation의 화면 컴포넌트나 그 하위 컴포넌트에서 호출하세요.

| Hook             | 콜백 실행 시점                                                                                                                                                         |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `useAppActive`   | 앱의 `AppState`가 `active`로 바뀔 때.                                                                                                                                  |
| `useAppInactive` | 앱이 포그라운드를 벗어날 때(iOS에서는 `inactive`, Android에서는 `background`).                                                                                         |
| `useShow`        | 앱이 포그라운드에 있을 때 화면이 포커스를 얻거나, 앱이 포그라운드로 돌아올 때 화면에 여전히 포커스가 있는 경우. 백그라운드에서 포커스를 얻어도 즉시 실행되지 않습니다. |
| `useHide`        | 표시 중인 화면이 포커스를 잃거나 언마운트될 때, 또는 앱이 포그라운드를 벗어날 때. 화면이 다시 표시될 때까지 한 번만 실행됩니다.                                        |
| `useMount`       | 컴포넌트가 마운트될 때.                                                                                                                                                |
| `useUnmount`     | 컴포넌트가 언마운트될 때.                                                                                                                                              |
| `useResize`      | 기기 회전 등으로 React Native의 `Dimensions`가 변경 이벤트를 보낼 때.                                                                                                  |

## 호환 버전

| react-native-lifecycle | React   | React Native |
| ---------------------- | ------- | ------------ |
| 3.x                    | 18.0.0+ | 0.73.0+      |
| 2.x                    | —       | 0.65.0+      |
| 1.x (1.2.4 이상)       | —       | 0.59.0+      |
