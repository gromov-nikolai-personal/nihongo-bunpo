# Credits

[Русский](#русский) · [English](#english) · [日本語](#日本語)

---

## Русский

Что использовано в приложении и откуда это взято. Тексты лицензий лежат в папке [`licenses/`](licenses/README.md).

**Автор:** Громов Николай.

### Предложения и тексты
- Японские предложения для упражнений сгенерированы с помощью Claude (Anthropic). Это не цитаты из учебников и не выборка из готового корпуса.
- Код, объяснения и переводы тоже подготовлены с помощью Claude. Переводы на китайский, корейский, испанский, португальский, французский, непальский, сингальский, вьетнамский, бенгальский и бирманский носители языка не проверяли.
- В предложениях и объяснениях возможны ошибки.
- По условиям Anthropic права на сгенерированный текст, если они есть, передаются пользователю ([условия для частных лиц](licenses/anthropic-consumer-terms.txt), [коммерческие условия](licenses/anthropic-commercial-terms.txt)).

### Уровни JLPT
Уровни слов сверены со списком [open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks) ([MIT](licenses/open-anki-jlpt-decks-MIT.txt), © 2020 Jamie Sinclair), в основе которого списки tanos.co.uk. Официального списка слов JLPT нет, поэтому уровни приблизительные. Часть уровней поставлена на глаз: слова, которых в списке нет, и отступления от него. Копия списка лежит в `data/jlpt.txt` и в приложение не входит.

### Фуригана
Чтения строятся при сборке программой [kuromoji.js](https://github.com/takuyaa/kuromoji.js) 0.1.2 (Apache 2.0) со словарём mecab-ipadic 2.7.0-20070801 (© Nara Institute of Science and Technology). Часть чтений исправлена вручную в `tools/readings.json`. Сама программа и словарь в приложение не входят.

### Озвучка
- Предложения читает синтезированный голос, который уже есть на устройстве или в браузере, через стандартную функцию браузера Web Speech API. Это не запись живого человека.
- Голос принадлежит его производителю: Apple, Google, Microsoft или другому. В проекте нет ни голосов, ни аудиозаписей, приложение ничего не скачивает и не записывает.
- Некоторые голоса работают через интернет. Тогда браузер отправляет текст предложения поставщику голоса. Если на устройстве есть голос, работающий без сети, приложение выбирает его.
- Использование голоса регулируют условия его поставщика. Например, лицензия macOS 27 разрешает системные голоса при работе с системой и для личных некоммерческих проектов, но не разрешает записывать, публиковать и публично воспроизводить их, даже без прибыли. Поэтому не записывайте озвучку для роликов и других публикаций, не проверив условия.
- Озвучку можно выключить в настройках приложения, а весь модуль строкой `ENABLED=false` в `docs/voice.js`.

### Приложение для Android
Оболочка [Capacitor](https://capacitorjs.com) с плагинами App, Filesystem и Share ([MIT](licenses/capacitor-MIT.txt)) и плагин [Text to Speech](https://github.com/capacitor-community/text-to-speech) ([MIT](licenses/capacitor-text-to-speech-MIT.txt)). На сайте они не используются.

### Шрифты и размещение
Используются шрифты устройства, в проекте файлов шрифтов нет. Сайт размещён на GitHub Pages.

---

## English

What the app uses and where it comes from. The license texts are in [`licenses/`](licenses/README.md).

**Author:** Gromov Nikolai.

### Sentences and texts
- The Japanese practice sentences were generated with Claude (Anthropic). They are not quoted from textbooks or taken from an existing corpus.
- The code, explanations and translations were also prepared with Claude. No native speaker has checked the Chinese, Korean, Spanish, Portuguese, French, Nepali, Sinhala, Vietnamese, Bengali and Burmese translations.
- The sentences and explanations may contain mistakes.
- Under Anthropic's terms, any rights in the generated text are assigned to the user ([consumer terms](licenses/anthropic-consumer-terms.txt), [commercial terms](licenses/anthropic-commercial-terms.txt)).

### JLPT levels
Word levels are checked against the [open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks) list ([MIT](licenses/open-anki-jlpt-decks-MIT.txt), © 2020 Jamie Sinclair), which is based on the tanos.co.uk lists. There is no official JLPT word list, so the levels are approximate. Some were set by judgment: words missing from the list and deliberate departures from it. A copy of the list is in `data/jlpt.txt` and is not part of the app.

### Furigana
Readings are generated at build time by [kuromoji.js](https://github.com/takuyaa/kuromoji.js) 0.1.2 (Apache 2.0) with the mecab-ipadic 2.7.0-20070801 dictionary (© Nara Institute of Science and Technology). Some readings are corrected by hand in `tools/readings.json`. Neither the program nor the dictionary is part of the app.

### Read aloud
- Sentences are read by a synthetic voice already present on the device or in the browser, through the browser's standard Web Speech API. It is not a recording of a person.
- The voice belongs to its maker: Apple, Google, Microsoft or another company. The project contains no voices or audio, and the app downloads and records nothing.
- Some voices work over the internet. In that case the browser sends the sentence to the voice provider. If the device has a voice that works offline, the app picks it.
- Use of a voice is governed by its provider's terms. For example, the macOS 27 license allows system voices while running the system and for personal, non-commercial projects, but does not allow recording, publishing or publicly performing them, even without profit. Do not record the speech for videos or other publications without checking the terms.
- Reading aloud can be turned off in the app settings, and the whole module with `ENABLED=false` in `docs/voice.js`.

### Android app
The shell is [Capacitor](https://capacitorjs.com) with the App, Filesystem and Share plugins ([MIT](licenses/capacitor-MIT.txt)) plus [Text to Speech](https://github.com/capacitor-community/text-to-speech) ([MIT](licenses/capacitor-text-to-speech-MIT.txt)). The website does not use them.

### Fonts and hosting
The app uses the device's fonts, and the project contains no font files. The site is hosted on GitHub Pages.

---

## 日本語

このアプリで使っているものと、その出どころです。ライセンスの本文は [`licenses/`](licenses/README.md) にあります。

**制作：** グロモフ・ニコライ

- **例文**：練習用の日本語の文は、Claude（Anthropic）で生成しました。教科書や既存のコーパスからの引用ではありません。プログラム・説明・翻訳もClaudeを使って作りました。間違いが含まれている可能性があります。
- **JLPTのレベル**：言葉のレベルは [open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks)（[MIT](licenses/open-anki-jlpt-decks-MIT.txt)、© 2020 Jamie Sinclair。もとは tanos.co.uk の一覧）と照らし合わせています。JLPTの公式の単語一覧はないため、目安です。一覧にない言葉などは独自の判断で決めました。一覧の写しは `data/jlpt.txt` にあり、アプリには含まれていません。
- **ふりがな**：ビルド時に [kuromoji.js](https://github.com/takuyaa/kuromoji.js) 0.1.2（Apache 2.0）と mecab-ipadic 2.7.0-20070801（© 奈良先端科学技術大学院大学）で作り、一部を手作業で直しています。どちらもアプリには含まれていません。
- **読み上げ**：端末やブラウザにある合成音声を、ブラウザの標準機能（Web Speech API）で使います。人の声の録音ではありません。音声の権利は Apple・Google・Microsoft などの提供元にあります。音声や録音はこのプロジェクトに含まれず、アプリがダウンロードや録音をすることもありません。インターネットを使う音声では、文が提供元に送られます。音声を録音して公開する場合は、先に提供元の条件を確認してください。
- **Androidアプリ**：[Capacitor](https://capacitorjs.com)（[MIT](licenses/capacitor-MIT.txt)）と [Text to Speech](https://github.com/capacitor-community/text-to-speech)（[MIT](licenses/capacitor-text-to-speech-MIT.txt)）を使っています。サイトでは使っていません。
- **フォント**：端末のフォントを使っています。
