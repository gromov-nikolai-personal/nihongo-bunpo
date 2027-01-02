# 練習問題

[日本語](#日本語) · [Русский](#русский) · [English](#english)

**▶ https://gromov-nikolai-personal.github.io/nihongo-bunpo/**

---

## 日本語

日本語の文法の練習アプリです。説明は日本語・ロシア語・英語のほか、中国語・韓国語・スペイン語・ポルトガル語・フランス語・ネパール語・シンハラ語・ベトナム語・ベンガル語・ビルマ語の機械翻訳（母語話者は未確認）でも読めます。辞書は `docs/lang/` にあり、`node tools/lang.js` で確認できます。テーマは「受身・使役・使役受身」（542文）、「敬語」（530文）、「と・ば・たら・なら」（220文）、「自動詞・他動詞」（215文）、「あげる・くれる・もらう」（178文、「差し上げる・くださる・いただく」を含む）、「そう・よう・らしい・みたい」（196文）、「わけ・はず・べき・もの・こと」（180文）、「で・に・を・へ・と」（193文）で、一つでも、組み合わせても練習できます。文の空欄に合う動詞の形を四つの中から選ぶと、答えの説明が日本語・ロシア語・英語のいずれかで表示されます。語彙はN5〜N1レベルです。敬語では、普通の形・尊敬語・謙譲語のほかに、「お見になる」のような誤った形も選択肢に出ます。

### インストール

ブラウザから直接インストールできます。アプリストアは必要ありません。一度開けば、インターネットがなくても使えます。

**iPhone・iPad**
1. 上のリンクを **Safari** で開きます。
2. 共有ボタン（四角から上向きの矢印が出ているアイコン）を押します。
3. 「ホーム画面に追加」を選び、「追加」を押します。
4. オフラインで使えるように、インターネットに接続した状態で、ホーム画面のアイコンから一度起動します。

**Android**
1. 上のリンクを **Chrome** で開きます。
2. メニュー「⋮」から「ホーム画面に追加」または「アプリをインストール」を選びます。

**パソコン**

ChromeまたはEdgeでリンクを開き、アドレスバーのインストールアイコンを押します。タブで開いたままでも使えます。キー操作：`1`〜`4` で回答、`Enter` で次の問題、`Esc` でホームに戻ります。

**サイトを使わない場合**

リポジトリをダウンロードして（Code → Download ZIP）展開し、パソコンのブラウザで `docs/index.html` を開きます。

### 復習

間違えた問題は1日後にまた出ます。正解すると3日後、次は7日後に出て、そこでも正解すると復習が終わります。途中で間違えると最初に戻ります。答えたあとに「あとでもう一度」を押すと、正解した問題も翌日また出ます。

### 学習記録

記録は端末のブラウザにだけ保存されます。アプリやサイトのデータを削除すると、記録も消えます。

ホーム画面の一番下の「記録の移行とリセット」を開きます。「記録を保存する」でファイルに書き出し、「記録を読み込む」で同じ端末や別の端末に取り込めます。すでに記録がある場合はまとめられ、問題ごとに新しい答えの記録が残ります。

### 読み上げ

答えたあとに「聞く」を押すと、正解を入れた文が読み上げられます。設定で「答えたらすぐ」や「オフ」も選べます。端末やブラウザにある日本語の音声を使い、アプリは何もダウンロードしません。

日本語の音声がない場合は、次のように追加してから、アプリやブラウザを開き直してください。メニューの名前はバージョンによって少し違います。
- **iPhone・iPad**：設定 → アクセシビリティ → 読み上げコンテンツ → 声 → 日本語
- **Android**：設定で「テキスト読み上げ」を検索 → 音声エンジンの設定 → 音声データをインストール → 日本語
- **Windows**：設定 → 時刻と言語 → 言語と地域 → 日本語を追加し、「音声合成」も入れる
- **Mac**：システム設定 → アクセシビリティ → 読み上げコンテンツ → システムの声 → 声を管理 → 日本語

### 自分のサイトとして公開する
1. このリポジトリをforkします。
2. Settings → Pages → Source で **Deploy from a branch** を選び、ブランチを `main`、フォルダーを `/docs` にして Save を押します。
3. 数分後に `https://<ユーザー名>.github.io/nihongo-bunpo/` で公開されます。

### 例文を追加する

[Node.js](https://nodejs.org) が必要です。

1. `data/` のファイルに一行追加します。正解の形によってファイルが分かれています（`plain`、`passive`、`causative`、`causative_passive`、敬語は `keigo_plain`、`keigo_sonkei`、`keigo_kenjo`）。
   ```
   レベル|説明の型|動詞|語尾|例文|X|Y|ロシア語訳|英語訳
   4|p1|叱る|た|宿題を忘れて、[先生に]＿。|私|先生|Учитель меня отругал.|I got scolded.
   ```
   `＿` は空欄、`[...]` はヒントになる言葉、XとYは説明に出てくる人や物です（ない場合は `-`）。説明の型（`p1`、`c1`、`k1` など）は `docs/texts.js` にあります。
   条件の形は `cond_to`、`cond_ba`、`cond_tara`、`cond_nara` です。XとYはなく、書き方は各ファイルの先頭にあります。説明は `docs/cond-texts.js` です。
   自動詞・他動詞は `jita_i`、`jita_t`、`jita_te`、`jita_aru`、動詞の組は `data/jita_verbs.txt`、説明は `docs/jita-texts.js` です。
   あげる・くれる・もらうは `yari_ageru`、`yari_kureru`、`yari_morau`、`yari_sashi`、`yari_kudasaru`、`yari_itadaku`、説明は `docs/yari-texts.js` です。
   そう・よう・らしい・みたいは `sou_s`、`sou_d`、`sou_y`、`sou_r`、`sou_m`、誤答の選び方は `tools/sou.js`、説明は `docs/sou-texts.js` です。
   わけ・はず・べき・もの・ことは `hazu_h`、`hazu_w`、`hazu_b`、`hazu_m`、`hazu_k`、誤答の選び方は `tools/hazu.js`、説明は `docs/hazu-texts.js` です。
   助詞は `joshi_de`、`joshi_ni`、`joshi_wo`、`joshi_he`、`joshi_to`、誤答の選び方は `tools/joshi.js`、説明は `docs/joshi-texts.js` です。
   オノマトペは `giongo_*.txt`（意味のグループごと。意味も同じ行に書きます）、誤答の選び方は `tools/giongo.js` です。
   テーマ別の言葉は `kanji_<テーマ>.txt`、漢字の意味は `kanji_parts.txt` に書きます。誤答の選び方と一行の形式は `tools/kanji.js` にあります。一つの言葉から最大五つの問題ができます。
   レベル：言葉は `data/jlpt.txt` の一覧に合わせ、変えるときは `data/jlpt_fix.txt` に書きます。文法の文は、いちばん難しい言葉のレベルより易しくしません。一覧にない言葉は `data/jlpt_extra.txt` に書きます。ずれがあればビルドが知らせます。
   ほかの言語の機械翻訳は、例文が `data/tr/<コード>.txt`、言葉の意味が `data/words/<コード>.txt` です。訳がないものは英語で表示し、ビルドのときに知らせます。
   敬語の動詞の形と誤った形は `data/keigo_verbs.txt`、説明は `docs/keigo-texts.js` にあります。新しい動詞は先に `keigo_verbs.txt` に追加します。
2. `npm install` と `npm run build` を実行します。動詞の四つの形とふりがなが自動で作られ、誤りがあれば表示されます。ふりがなの読みは `tools/readings.json` で直せます。
3. 変更を `main` にpushすると、サイトも更新されます。

### 構成
- `docs/`：アプリ本体
- `data/`：例文
- `tools/`：ビルド用スクリプト
- `app/`、`android/`、`capacitor.config.json`：Androidアプリ。`npm run app` で `docs/` の内容を `android/` に入れます。`tools/release.ps1` で署名済みのファイルを作ります。`store/`：ストアの説明文と画像
- `CREDITS.md`：使っているものと出どころ、`licenses/`：ライセンスの本文

---

## Русский

Тренажёр японской грамматики: предложение с пропуском, четыре формы одного глагола и объяснение ответа на японском, русском или английском. Есть машинный перевод объяснений на китайский, корейский, испанский, португальский, французский, непальский, сингальский, вьетнамский, бенгальский и бирманский: словари лежат в `docs/lang/`, проверка `node tools/lang.js`, список английских строк `node tools/lang.js keys`. Носители языка его не проверяли. Темы: 受身・使役・使役受身 (542 предложения), 敬語 (530 предложений), と・ば・たら・なら (220 предложений), 自動詞・他動詞 (215 предложений), あげる・くれる・もらう вместе с 差し上げる・くださる・いただく (178 предложений), そう・よう・らしい・みたい (196 предложений), わけ・はず・べき・もの・こと (180 предложений) и частицы で・に・を・へ・と (193 предложения), их можно выбирать по одной или вместе. Лексика N5–N1. В теме 敬語 среди вариантов есть простая речь, 尊敬語, 謙譲語 и несуществующая форма вроде お見になる.

### Установка

Приложение ставится прямо из браузера, магазин не нужен. После первого открытия оно работает и без интернета.

**iPhone и iPad**
1. Откройте ссылку выше в **Safari**.
2. Нажмите «Поделиться» (квадрат со стрелкой вверх).
3. Выберите «На экран „Домой“» и нажмите «Добавить».
4. Запустите приложение с иконки один раз при включённом интернете, чтобы оно сохранилось для работы офлайн.

**Android**
1. Откройте ссылку в **Chrome**.
2. В меню «⋮» выберите «Добавить на главный экран» или «Установить приложение».

**Компьютер**

Откройте ссылку в Chrome или Edge и нажмите значок установки в адресной строке. Можно пользоваться и просто во вкладке. Клавиши: `1`–`4` выбирают ответ, `Enter` открывает следующий вопрос, `Esc` возвращает на главную.

**Без сайта**

Скачайте репозиторий (Code → Download ZIP), распакуйте и откройте `docs/index.html` в браузере на компьютере.

### Повторение

Вопрос с ошибкой возвращается на следующий день. После верного ответа он появится через 3 дня, потом через 7, и после этого считается выученным. Новая ошибка возвращает его в начало. После верного ответа есть кнопка «Повторить позже»: она тоже вернёт вопрос на следующий день.

### Прогресс

Ответы хранятся только в браузере устройства. Если удалить приложение или очистить данные сайта, прогресс пропадёт.

Внизу главного экрана откройте «Перенос и сброс прогресса». Кнопка «Сохранить прогресс» создаёт файл, а «Загрузить прогресс» восстанавливает его на этом или другом устройстве. Если прогресс уже есть, он объединяется с файлом: по каждому вопросу остаётся более поздний ответ.

### Озвучка

После ответа кнопка «Прослушать» читает предложение с верной формой. В настройках можно выбрать «Сразу после ответа» или выключить озвучку. Читает японский голос, который уже есть на устройстве или в браузере, приложение ничего не скачивает.

Если японского голоса нет, добавьте его и перезапустите приложение или браузер. Названия пунктов зависят от версии системы.
- **iPhone и iPad**: Настройки → Универсальный доступ → Устный контент → Голоса → Японский
- **Android**: в настройках найдите «Синтез речи» → параметры движка → установка голосовых данных → Японский
- **Windows**: Параметры → Время и язык → Язык и регион → добавьте японский вместе с компонентом «Преобразование текста в речь»
- **Mac**: Системные настройки → Универсальный доступ → Устный контент → Системный голос → Управлять голосами → Японский

### Своя копия сайта
1. Сделайте fork репозитория.
2. Settings → Pages → Source: **Deploy from a branch**, ветка `main`, папка `/docs` → Save.
3. Через несколько минут сайт появится по адресу `https://<ваш логин>.github.io/nihongo-bunpo/`.

### Как добавить предложения

Нужен [Node.js](https://nodejs.org).

1. Допишите строку в файл из `data/`. Файл определяет верную форму: `plain`, `passive`, `causative`, `causative_passive`, для кейго `keigo_plain`, `keigo_sonkei`, `keigo_kenjo`.
   ```
   уровень|схема|глагол|окончание|предложение|X|Y|русский|английский
   4|p1|叱る|た|宿題を忘れて、[先生に]＿。|私|先生|Учитель меня отругал.|I got scolded.
   ```
   `＿` отмечает пропуск, `[...]` слова-подсказки, X и Y участников для объяснения (`-`, если не назван). Схемы объяснений (`p1`, `c1`, `k1` и другие) описаны в `docs/texts.js`.
   Условные формы: `cond_to`, `cond_ba`, `cond_tara`, `cond_nara`. Полей X и Y там нет, формат описан в начале каждого файла, объяснения в `docs/cond-texts.js`.
   自動詞・他動詞: `jita_i`, `jita_t`, `jita_te`, `jita_aru`, пары глаголов в `data/jita_verbs.txt`, объяснения в `docs/jita-texts.js`.
   あげる・くれる・もらう: `yari_ageru`, `yari_kureru`, `yari_morau`, `yari_sashi`, `yari_kudasaru`, `yari_itadaku`, объяснения в `docs/yari-texts.js`.
   そう・よう・らしい・みたい: `sou_s`, `sou_d`, `sou_y`, `sou_r`, `sou_m`, выбор неверных вариантов в `tools/sou.js`, объяснения в `docs/sou-texts.js`.
   わけ・はず・べき・もの・こと: `hazu_h`, `hazu_w`, `hazu_b`, `hazu_m`, `hazu_k`, выбор неверных вариантов в `tools/hazu.js`, объяснения в `docs/hazu-texts.js`.
   Частицы: `joshi_de`, `joshi_ni`, `joshi_wo`, `joshi_he`, `joshi_to`, выбор неверных вариантов в `tools/joshi.js`, объяснения в `docs/joshi-texts.js`.
   オノマトペ: `giongo_*.txt`, по файлу на группу, значение слова в той же строке. Неверные варианты подбирает `tools/giongo.js`, там же список запрещённых пар.
   Слова по темам: `kanji_<тема>.txt`, значения частей слова в `kanji_parts.txt`. Неверные варианты подбирает `tools/kanji.js`. Из одного слова получается до пяти вопросов.
   Уровень: у слова как в списке `data/jlpt.txt`, отступления записываем в `data/jlpt_fix.txt`. У предложения по грамматике он не легче самого трудного слова, уровни слов не из списка лежат в `data/jlpt_extra.txt`. О расхождениях сообщает сборка.
   Машинные переводы на остальные языки: предложения в `data/tr/<код>.txt`, значения слов в `data/words/<код>.txt`. Чего нет, показывается по-английски, сборка об этом предупредит.
   Формы кейго и ошибочные варианты лежат в `data/keigo_verbs.txt`, объяснения в `docs/keigo-texts.js`. Новый глагол сначала добавьте в `keigo_verbs.txt`.
2. Выполните `npm install` и `npm run build`. Сборка сама построит четыре формы глагола и фуригану и сообщит об ошибках. Неверное чтение исправляется в `tools/readings.json`.
3. Отправьте изменения в `main`, сайт обновится сам.

### Структура
- `docs/`: само приложение
- `data/`: предложения
- `tools/`: сборка
- `app/`, `android/`, `capacitor.config.json`: приложение для Android, `npm run app` переносит в него содержимое `docs/`, `tools/release.ps1` собирает подписанный файл для Google Play. `store/`: тексты и картинки для магазина
- `CREDITS.md`: что и откуда взято, `licenses/`: тексты лицензий
- `ANALYTICS.md`: словарь событий статистики (отправляется только с согласия)
- `PRIVACY.md`: политика конфиденциальности

---

## English

A Japanese grammar trainer: a sentence with a gap, four forms of one verb, and an explanation of the answer in Japanese, Russian or English. Machine translations of the explanations are available in Chinese, Korean, Spanish, Portuguese, French, Nepali, Sinhala, Vietnamese, Bengali and Burmese: the dictionaries are in `docs/lang/`, `node tools/lang.js` checks them and `node tools/lang.js keys` lists the English strings. No native speaker has checked them. Topics: 受身・使役・使役受身 (passive, causative, causative-passive; 542 sentences), 敬語 (keigo; 530 sentences), と・ば・たら・なら (conditionals; 220 sentences), 自動詞・他動詞 (transitivity pairs; 215 sentences), あげる・くれる・もらう with 差し上げる・くださる・いただく (giving and receiving; 178 sentences), そう・よう・らしい・みたい (appearance, hearsay and comparison; 196 sentences), わけ・はず・べき・もの・こと (expectation, conclusion, duty and advice; 180 sentences) and で・に・を・へ・と (particles; 193 sentences), on their own or combined. N5–N1 vocabulary. In the keigo topic the options are plain speech, 尊敬語, 謙譲語 and an incorrect form such as お見になる.

### Installation

The app installs straight from the browser, no app store needed. After the first launch it also works offline.

**iPhone and iPad**
1. Open the link above in **Safari**.
2. Tap Share (the square with an upward arrow).
3. Choose "Add to Home Screen" and tap "Add".
4. Launch the app from its icon once while online so it is saved for offline use.

**Android**
1. Open the link in **Chrome**.
2. In the "⋮" menu, choose "Add to Home screen" or "Install app".

**Computer**

Open the link in Chrome or Edge and click the install icon in the address bar. It also works in an ordinary tab. Keys: `1`–`4` pick an answer, `Enter` opens the next question, `Esc` returns home.

**Without the site**

Download the repository (Code → Download ZIP), unpack it and open `docs/index.html` in a browser on your computer.

### Review

A question you got wrong comes back the next day. After a correct answer it returns in 3 days, then in 7, and is then considered learned. Another mistake sends it back to the start. After any answer, even a correct one, "Repeat later" also brings the question back the next day.

### Progress

Answers are stored only in the browser on your device. Deleting the app or clearing the site data erases your progress.

Open "Transfer or reset progress" at the bottom of the home screen. "Save progress" creates a file and "Load progress" restores it on the same or another device. If there is already progress, the two are merged, keeping the later answer for each question.

### Read aloud

After you answer, "Listen" reads the sentence with the correct form. In the settings you can choose "Right after the answer" or turn it off. It uses a Japanese voice already on the device or in the browser, and the app downloads nothing.

If there is no Japanese voice, add one and restart the app or browser. Menu names vary by system version.
- **iPhone and iPad**: Settings → Accessibility → Spoken Content → Voices → Japanese
- **Android**: search the settings for "Text-to-speech" → engine settings → install voice data → Japanese
- **Windows**: Settings → Time & language → Language & region → add Japanese with its text-to-speech component
- **Mac**: System Settings → Accessibility → Spoken Content → System voice → Manage Voices → Japanese

### Hosting your own copy
1. Fork the repository.
2. Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/docs` → Save.
3. After a few minutes the site appears at `https://<your username>.github.io/nihongo-bunpo/`.

### Adding sentences

You need [Node.js](https://nodejs.org).

1. Add a line to a file in `data/`. The file determines the correct form: `plain`, `passive`, `causative`, `causative_passive`, and for keigo `keigo_plain`, `keigo_sonkei`, `keigo_kenjo`.
   ```
   level|pattern|verb|ending|sentence|X|Y|Russian|English
   4|p1|叱る|た|宿題を忘れて、[先生に]＿。|私|先生|Учитель меня отругал.|I got scolded.
   ```
   `＿` marks the gap, `[...]` marks clue words, and X and Y are the participants named in the explanation (`-` if there is none). The explanation patterns (`p1`, `c1`, `k1` and others) are in `docs/texts.js`.
   Conditionals: `cond_to`, `cond_ba`, `cond_tara`, `cond_nara`. They have no X and Y fields, the format is described at the top of each file, and the explanations are in `docs/cond-texts.js`.
   自動詞・他動詞: `jita_i`, `jita_t`, `jita_te`, `jita_aru`, with the verb pairs in `data/jita_verbs.txt` and the explanations in `docs/jita-texts.js`.
   あげる・くれる・もらう: `yari_ageru`, `yari_kureru`, `yari_morau`, `yari_sashi`, `yari_kudasaru`, `yari_itadaku`, with the explanations in `docs/yari-texts.js`.
   そう・よう・らしい・みたい: `sou_s`, `sou_d`, `sou_y`, `sou_r`, `sou_m`, with wrong options chosen in `tools/sou.js` and the explanations in `docs/sou-texts.js`.
   わけ・はず・べき・もの・こと: `hazu_h`, `hazu_w`, `hazu_b`, `hazu_m`, `hazu_k`, with wrong options chosen in `tools/hazu.js` and the explanations in `docs/hazu-texts.js`.
   Particles: `joshi_de`, `joshi_ni`, `joshi_wo`, `joshi_he`, `joshi_to`, with wrong options chosen in `tools/joshi.js` and the explanations in `docs/joshi-texts.js`.
   オノマトペ: `giongo_*.txt`, one file per group, with the meaning on the same line. `tools/giongo.js` picks the wrong options and holds the list of banned pairs.
   Words by theme: `kanji_<theme>.txt`, with the meanings of word parts in `kanji_parts.txt`. `tools/kanji.js` picks the wrong options. One word makes up to five questions.
   Level: a word takes its level from `data/jlpt.txt`, and departures go in `data/jlpt_fix.txt`. A grammar sentence is never rated easier than its hardest word; levels for words missing from the list are in `data/jlpt_extra.txt`. The build reports mismatches.
   Machine translations into the other languages: sentences in `data/tr/<code>.txt`, word meanings in `data/words/<code>.txt`. Anything missing is shown in English, and the build warns about it.
   Keigo forms and the incorrect variants are in `data/keigo_verbs.txt`, and the explanations are in `docs/keigo-texts.js`. Add a new verb to `keigo_verbs.txt` first.
2. Run `npm install` and `npm run build`. The build generates the four verb forms and the furigana and reports any errors. Wrong readings are fixed in `tools/readings.json`.
3. Push the changes to `main` and the site updates itself.

### Structure
- `docs/`: the app itself
- `data/`: sentences
- `tools/`: build script
- `app/`, `android/`, `capacitor.config.json`: the Android app, `npm run app` copies `docs/` into it, `tools/release.ps1` builds the signed file for Google Play. `store/`: store texts and images
- `CREDITS.md`: sources and credits, `licenses/`: license texts
