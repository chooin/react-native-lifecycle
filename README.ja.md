# React Native Lifecycle

[![npm バージョン](https://img.shields.io/npm/v/react-native-lifecycle.svg)](https://www.npmjs.com/package/react-native-lifecycle)
[![MIT ライセンス](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

[English](./README.md) · [简体中文](./README.zh-CN.md) · [繁體中文](./README.zh-TW.md) · **日本語** · [한국어](./README.ko.md)

アプリの状態、画面のフォーカス、コンポーネントのライフサイクル、ウィンドウサイズの変化を検知する 7 つの React Native フックです。

![画面の開閉、アプリのバックグラウンド移行と復帰、端末の回転に伴うフックの実行タイミング](./docs/lifecycle.svg)

## インストール

```sh
pnpm add react-native-lifecycle
```

v3 のエントリーポイントでは、アプリやコンポーネント用のフックしか使わない場合でも `@react-navigation/native` をインポートします。バージョン 6 以上がプロジェクトに入っていない場合は、こちらもインストールしてください。

```sh
pnpm add @react-navigation/native
```

## クイックスタート

別の画面に移動しても、元の画面がマウントされたままになることがあります。React Navigation の画面で次のカスタムフックを呼び出すと、画面がフォーカスを失ったときやアプリがフォアグラウンドを離れたときに動画を一時停止できます。

```js
import { useHide, useShow } from 'react-native-lifecycle';

export function useScreenPlayback(player) {
  useShow(() => player.play());
  useHide(() => player.pause());
}
```

アプリがフォアグラウンドに戻ったとき、動画の画面にフォーカスがある場合にのみ `useShow` が再生を再開します。どの画面を開いていても復帰時に処理を実行したい場合は、アプリのルートコンポーネントで `useAppActive` を使ってください。

## フック一覧

各フックは `() => void` 型のコールバックを 1 つ受け取ります。`useShow` と `useHide` は React Navigation の画面コンポーネントまたはその子コンポーネントで呼び出してください。

| Hook             | コールバックが実行されるタイミング                                                                                                                                     |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `useAppActive`   | アプリの `AppState` が `active` に変わったとき。                                                                                                                       |
| `useAppInactive` | アプリがフォアグラウンドを離れたとき（iOS では `inactive`、Android では `background`）。                                                                               |
| `useShow`        | 画面がフォーカスを得たとき、またはフォーカスされた状態でマウントされたとき。画面がフォーカスを維持したままアプリがフォアグラウンドに戻ったときにも実行されます。       |
| `useHide`        | 画面がフォーカスを失ったとき、またはフォーカスされた状態でアンマウントされたとき。画面がフォーカスを維持したままアプリがフォアグラウンドを離れたときにも実行されます。 |
| `useMount`       | コンポーネントがマウントされたとき。                                                                                                                                   |
| `useUnmount`     | コンポーネントがアンマウントされたとき。                                                                                                                               |
| `useResize`      | 端末の回転などで React Native の `Dimensions` が変更イベントを発行したとき。                                                                                           |

## 対応バージョン

| react-native-lifecycle | React   | React Native |
| ---------------------- | ------- | ------------ |
| 3.x                    | 18.0.0+ | 0.73.0+      |
| 2.x                    | —       | 0.65.0+      |
| 1.x（1.2.4 以降）      | —       | 0.59.0+      |
