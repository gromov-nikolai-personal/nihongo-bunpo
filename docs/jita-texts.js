// Тексты объяснений для 自動詞・他動詞. Строки в порядке [ru, en, ja].
const JFORM={ja:['自動詞','他動詞','自動詞＋ている','他動詞＋てある'],ru:['непереходный: происходит само','переходный: кто-то делает','состояние','сделано нарочно и так оставлено'],en:['intransitive: it happens','transitive: someone does it','state','done on purpose and left so']};
const JWHY={
i1:['В центре то, что происходит: предмет отмечен が, а кто это сделал, не сказано. Это событие в определённый момент, поэтому нужен непереходный глагол (自動詞) без ている.','The focus is on what happens: the thing is marked with が and no doer is given. It is an event at a certain moment, so the intransitive verb (自動詞) is used without ている.','「が」の付いた物に起こる変化を述べています。だれがしたかは言わず、ある時点の出来事なので、「ている」の付かない自動詞を使います。'],
i2:['Ловушка с を! Здесь を отмечает не объект, а место, которое покидают или по которому движутся. Глагол движения остаётся непереходным (自動詞).','Watch out for を! Here を marks the place being left or passed through, not an object. The motion verb is still intransitive (自動詞).','「を」に注意しましょう。この「を」は目的語ではなく、離れる場所や通る場所を表します。移動の動詞なので自動詞です。'],
t1:['Кто-то сам действует на предмет, и этот предмет отмечен を. Нужен переходный глагол (他動詞).','Someone acts on a thing, and that thing is marked with を. The transitive verb (他動詞) is needed.','だれかが物に働きかけています。その物に「を」が付いているので、他動詞を使います。'],
t2:['Просьба, предложение или указание сделать что-то с предметом, отмеченным を. Нужен переходный глагол (他動詞).','A request, offer or instruction to do something to the thing marked with を. The transitive verb (他動詞) is needed.','「を」の付いた物に何かをするように、頼んだり申し出たりしています。働きかける動作なので、他動詞を使います。'],
s1:['Описано состояние, которое уже наступило и держится сейчас. Кто его вызвал и зачем, неважно, поэтому 自動詞 + ている.','This describes a state that has come about and still holds. Who caused it and why does not matter, so 自動詞 + ている.','変化のあとの状態が今も続いていることを述べています。だれが何のためにしたかは問題にしないので、「自動詞＋ている」を使います。'],
r1:['Названа цель или причина, значит кто-то сделал это нарочно и так оставил. Такое состояние передаёт 他動詞 + てある. Без цели то же самое можно было бы просто описать через ている.','A purpose or reason is given, so someone did it on purpose and left it that way. 他動詞 + てある expresses this. Without the purpose, ている could simply describe the same scene.','目的や理由が示されているので、だれかがわざとして、その結果を残していることが分かります。これは「他動詞＋てある」で表します。目的を言わずに様子だけを述べるなら、「ている」も使えます。']};
const JNOT={
i1:[null,
['требует того, кто действует, и предмета с を. Здесь предмет отмечен が, и действующего лица нет.','needs a doer and an object with を. Here the thing is marked with が and there is no doer.','する人と「を」の付く物が必要です。ここでは変化する物に「が」が付いていて、する人が出てきません。'],
['описывает состояние, которое длится. Здесь же назван момент, когда это произошло.','describes a continuing state. Here the moment when it happened is given.','続いている状態を表します。ここでは、それが起こった時点の出来事を述べています。'],
['значило бы, что кто-то нарочно сделал это заранее и оставил так. Здесь это просто событие.','would mean someone did it on purpose and left it so. Here it is simply an event.','だれかが目的を持ってして、そのままにしてあるという意味になります。ここは単なる出来事です。']],
i2:[null,
['значило бы, что действие направлено на само место с を, как на предмет. Но с местом ничего не делают, по нему или из него движутся.','would mean the place marked with を is itself acted on. Nothing is done to the place: someone moves through or out of it.','「を」の付いた場所そのものに働きかける意味になります。ここでは、その場所を通ったり離れたりしているだけです。'],
['описывает длящееся состояние, а здесь отдельное движение в определённое время.','describes a continuing state, but this is a single movement at a certain time.','続いている状態を表します。ここは、ある時の一回の移動です。'],
['описывает оставленный кем-то результат. С движением человека не сочетается.','describes a result someone has left. It does not fit a person\'s own movement.','だれかが残した結果を表す形です。人の移動には使えません。']],
t1:[
['не принимает предмет с を: непереходный глагол говорит о том, что происходит само.','does not take an object with を: an intransitive verb says that something happens by itself.','自動詞なので、「を」の付く目的語を取りません。'],null,
['тоже построено от непереходного глагола и предмет с を не принимает.','is also built on the intransitive verb and does not take an object with を.','これも自動詞なので、「を」の付く目的語を取りません。'],
['описывает готовый результат, а здесь рассказано о самом действии: кто и что сделал.','describes a finished result, but this sentence is about the action itself: who did what.','残っている結果を表す形です。ここでは、だれが何をしたかという動作そのものを述べています。']],
t2:[
['не принимает предмет с を: непереходный глагол говорит о том, что происходит само.','does not take an object with を: an intransitive verb says that something happens by itself.','自動詞なので、「を」の付く目的語を取りません。'],null,
['тоже построено от непереходного глагола и предмет с を не принимает.','is also built on the intransitive verb and does not take an object with を.','これも自動詞なので、「を」の付く目的語を取りません。'],
['описывает готовый результат, поэтому попросить или предложить это нельзя.','describes a finished result, so it cannot be requested or offered.','残っている結果を表す形なので、依頼や申し出には使えません。']],
s1:[
['говорит о самом изменении, а здесь важно состояние, которое держится сейчас.','refers to the change itself, but what matters here is the state that holds now.','変化そのものを表します。ここで述べているのは、今も続いている状態です。'],
['требует того, кто действует, и предмета с を. Здесь описано состояние самого предмета.','needs a doer and an object with を. Here the state of the thing itself is described.','する人と「を」の付く物が必要です。ここでは物の状態を述べています。'],null,
['значило бы, что кто-то сделал это нарочно, с какой-то целью. На цель здесь ничто не указывает.','would mean someone did it deliberately for some purpose. Nothing here suggests a purpose.','だれかが目的を持ってわざとしたという意味になります。この文にはそのような目的がありません。']],
r1:[
['говорит, что это случилось само. А здесь названа цель, значит кто-то сделал это нарочно.','says it happened by itself. A purpose is given here, so someone did it deliberately.','自然にそうなったという意味になります。ここでは目的があるので、だれかがわざとしたことが分かります。'],
['требует предмета с を. Здесь предмет отмечен が и описан результат.','needs an object with を. Here the thing is marked with が and the result is described.','「を」の付く目的語が必要です。ここでは「が」が付いていて、結果の状態を述べています。'],
['описывает состояние, но не показывает, что его создали нарочно. Когда названа цель, нужно てある.','describes the state but does not show it was created on purpose. When a purpose is given, てある is needed.','状態だけを表し、だれかがわざとしたことは表しません。目的が示されているので、「てある」が合います。'],null]};
// как связана пара глаголов
const JPAIR={
s:['Подсказка для пары: глагол на 〜す почти всегда переходный (他動詞).','Hint for the pair: a verb ending in 〜す is almost always transitive (他動詞).','見分け方：「〜す」で終わる動詞は、ほとんどが他動詞です。'],
a:['Подсказка для пары: 〜aru непереходный (自動詞), 〜eru переходный (他動詞), как 閉まる／閉める.','Hint for the pair: 〜aru is intransitive (自動詞), 〜eru is transitive (他動詞), as in 閉まる／閉める.','見分け方：「閉まる／閉める」のように、「ア段＋る」が自動詞、「エ段＋る」が他動詞です。'],
r:['Подсказка для пары: 〜れる непереходный (自動詞), 〜る переходный (他動詞), как 割れる／割る.','Hint for the pair: 〜れる is intransitive (自動詞), 〜る is transitive (他動詞), as in 割れる／割る.','見分け方：「割れる／割る」のように、「〜れる」が自動詞、「〜る」が他動詞です。'],
x:['Общего правила для этой пары нет, её лучше запомнить целиком.','There is no general rule for this pair, so memorise both verbs together.','この組には決まった規則がないので、二つ一緒に覚えましょう。']};
