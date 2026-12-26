// Тексты объяснений для と・ば・たら・なら. Строки в порядке [ru, en, ja].
const CFORM={ja:['〜と','〜ば','〜たら','〜なら','誤った形'],ru:['закономерный результат','условие','«когда / если» + дальше','«если речь о том, что…»','такой формы нет'],en:['automatic result','condition','"when / if", then…','"if it is the case that…"','not a correct form']};
const CWHY={
t1:['Рассказ о прошлом: один и тот же человек сделал одно и сразу, по своей воле, другое. Такую цепочку действий передаёт と.','A past narrative: the same person did one thing and then deliberately did the next. と links actions this way.','過去の話で、同じ人が一つの動作のあと、続けて自分の意志で次の動作をしています。この「続けて〜した」は「と」で表します。'],
t2:['Закономерный результат: каждый раз, когда происходит первое, наступает и второе. Так говорят о природе, механизмах, дороге и привычных реакциях.','An automatic result: whenever the first thing happens, the second follows. Used for nature, machines, directions and habitual reactions.','前のことが起こると、いつも自然に次のことが起こるという関係です。自然・機械・道案内・習慣的な反応などに使います。'],
b1:['Конструкция 〜ば〜ほど: «чем…, тем…». Слово повторяется, и первый раз оно стоит в форме на ば.','The pattern 〜ば〜ほど: "the more…, the more…". The word is repeated, first in the ば form.','「〜ば〜ほど」の文型です。同じ言葉を繰り返し、一つ目を「ば」の形にします。'],
b2:['Конструкция 〜も〜ば、〜も: «и…, и…». ば здесь не условие, а перечисление похожих фактов.','The pattern 〜も〜ば、〜も: "both… and…". Here ば lists similar facts and is not a condition.','「〜も〜ば、〜も」の文型です。条件ではなく、似たことを並べて「〜も、〜も」という意味を表します。'],
b3:['Это пословица. Форма на ば в ней застыла, заменить её нельзя.','This is a proverb. Its ば form is fixed and cannot be replaced.','ことわざです。「ば」の形で決まっているので、ほかの形に変えられません。'],
b4:['Конструкция 〜さえ〜ば: «лишь бы…, и этого достаточно». Названо единственное нужное условие.','The pattern 〜さえ〜ば: "as long as…". It names the one condition that is enough.','「〜さえ〜ば」の文型です。その条件だけで十分だという意味を表します。'],
b5:['Конструкция 〜ばよかった: сожаление о том, что не сделано, или, с отрицанием, о том, что сделано.','The pattern 〜ばよかった: regret about something not done or, in the negative, something done.','「〜ばよかった」の文型です。しなかったこと（否定形なら、してしまったこと）を後悔する気持ちを表します。'],
b6:['Конструкция 〜なければならない: «нужно, обязан». Она строится от отрицания с ば.','The pattern 〜なければならない: "must". It is built from the negative ば form.','「〜なければならない」の文型です。義務や必要を表し、否定の「ば」の形から作ります。'],
a1:['Сначала завершится первое действие, а после него последует просьба, намерение, желание или приглашение. Для этого нужно たら.','The first action will be completed, and only then comes a request, intention, wish or invitation. That calls for たら.','前の動作が終わったあとのことについて、依頼・意志・希望・誘いなどを述べています。このような文には「たら」を使います。'],
a2:['Открытие в прошлом: человек что-то сделал, и обнаружилось или случилось то, чем он не управлял.','A discovery in the past: someone did something and then found, or was met by, something outside their control.','過去の発見や結果を表します。あることをしたあとで、自分の意志とは関係のないことが分かったり起こったりしました。'],
a3:['Конструкция 〜たらどうですか: совет или предложение, «может, вам…?».','The pattern 〜たらどうですか: advice or a suggestion, "why don\'t you…?".','「〜たらどうですか」の文型です。相手に提案したり勧めたりするときに使います。'],
n1:['Берём план или тему собеседника как исходную точку и даём по ней совет или оценку: «если речь о том, чтобы…, то…».','You take the plan or topic as a starting point and give advice or an opinion on it: "if it\'s a matter of…, then…".','相手の予定や話題を取り上げて、それについて助言や意見を述べています。この場合は「なら」を使います。'],
n2:['Совет или просьба относится ко времени до первого действия или к тому, как его делать. Порядок обратный, и передать его может только なら.','The advice or request concerns what comes before the first action, or how to do it. Only なら allows this order.','前の動作より先にすること、またはその動作のしかたについて述べています。このような順序を表せるのは「なら」だけです。']};
const fix=(p)=>parts([['does not fit this pattern: {R}',p[0]]],[`не входит в эту конструкцию: ${p[0]}`,`does not fit this pattern: ${p[0]}`,`この文型（${p[0]}）には使えません。`]);
const CNOT={
t1:[null,
['говорит об условии («если бы… то»), а здесь рассказ о том, что один раз произошло на самом деле.','states a condition, but this sentence narrates something that actually happened once.','条件を表します。実際に一度起こった過去の動作の続きには使えません。'],
['в рассказе о прошлом требует, чтобы второе было неожиданным или не зависело от воли человека. Здесь он сам решил сделать следующее.','in a past narrative needs the second event to be a surprise or outside the person\'s control. Here the person chose to do it.','過去の文では、後ろに発見や意志に関係のない出来事が来ます。ここでは同じ人が自分の意志で次の動作をしているので、使えません。'],
['берёт за основу чей-то план или предположение. Для уже случившихся событий не подходит.','starts from a plan or assumption. It does not work for events that already happened.','予定や仮定を取り上げる形です。実際に起こった動作の続きには使えません。']],
t2:[null,null,null,
['берёт за основу чей-то план или тему и вводит совет или мнение. Закономерный результат им не выражают.','takes up a plan or topic to introduce advice or an opinion. It does not express an automatic result.','予定や話題を取り上げて助言や意見を述べる形です。自然な結果や決まった結果は表せません。']],
b1:[fix(['〜ば〜ほど']),null,fix(['〜ば〜ほど']),fix(['〜ば〜ほど'])],
b2:[fix(['〜も〜ば、〜も']),null,fix(['〜も〜ば、〜も']),fix(['〜も〜ば、〜も'])],
b3:[0,1,2,3].map(i=>i===1?null:['меняет устойчивую пословицу. Так её не говорят.','changes the wording of a fixed proverb. It is not said this way.','ことわざの決まった形ではありません。']),
b4:[fix(['〜さえ〜ば']),null,null,fix(['〜さえ〜ば'])],
b5:[fix(['〜ばよかった']),null,null,fix(['〜ばよかった'])],
b6:[null,null,fix(['〜なければならない']),fix(['〜なければならない'])],
a1:[
['не сочетается с просьбой, намерением, желанием или приглашением во второй части.','cannot be followed by a request, intention, wish or invitation.','後ろに依頼・意志・希望・誘いの表現を置くことができません。'],
['с глаголом действия обычно не сочетается с просьбой или намерением во второй части.','with an action verb is not normally followed by a request or intention.','前が動作を表す動詞のとき、後ろに依頼や意志などの表現はふつう置けません。'],null,
['значило бы «если вы собираетесь это сделать» и не показывает, что второе будет уже после первого.','would mean "if you are planning to do that" and does not show that the second action comes after the first is finished.','「そうするつもりなら」という意味になり、前の動作が終わったあとだということが表せません。']],
a2:[null,
['говорит об условии, а здесь то, что один раз произошло на самом деле.','states a condition, but this actually happened once.','条件を表します。過去に一度実際に起こったことには使えません。'],null,
['берёт за основу план или предположение. Для уже случившегося не подходит.','starts from a plan or assumption. It does not work for something that already happened.','予定や仮定を取り上げる形です。すでに起こったことには使えません。']],
a3:[fix(['〜たらどうですか']),null,null,fix(['〜たらどうですか'])],
n1:[
['значило бы, что второе само собой следует из первого. А здесь совет или оценка.','would mean the second part follows automatically from the first. Here it is advice or an opinion.','前のことから自然に後ろの結果が起こるという意味になります。ここは助言や意見なので合いません。'],
['значило бы, что вторая часть станет верной благодаря первой. А она верна и без этого, это просто совет по теме.','would mean the second part becomes true because of the first. It is true anyway and is simply advice on the topic.','前の条件が満たされて初めて後ろが成り立つという意味になります。ここは話題についての助言なので合いません。'],
['значило бы «когда это уже сделано». А совет или оценка нужны до того, как действие совершится.','would mean "once that is done". The advice or opinion applies before the action takes place.','「そうしたあとで」という意味になります。ここは動作をする前の助言や意見なので合いません。'],null],
n2:[
['показывает естественное следствие и не сочетается с просьбой, советом или намерением.','shows a natural consequence and does not combine with a request, advice or intention.','自然な結果を表す形なので、後ろの依頼・助言・意志などと合いません。'],
['ставит первое действие раньше второго как условие. Здесь второе нужно сделать до первого или во время него.','puts the first action before the second as a condition. Here the second comes before or during the first.','前の動作が先に成り立つ条件になってしまいます。ここでは後ろのことを先に、または同時にします。'],
['значило бы «после того как сделаете». Здесь второе нужно сделать до первого или во время него.','would mean "after you have done it". Here the second comes before or during the first.','「そうしたあとで」という意味になります。ここでは後ろのことを先に、または同時にします。'],null]};
// ошибочная форма на месте той, что тоже подошла бы; {F} правильный вид
const CBAD=[
['と присоединяется к настоящему времени, а не к форме на た. Правильно {F}, и эта форма здесь тоже возможна.','と attaches to the present form, not the た form. The correct form is {F}, which is also possible here.','「と」は「た形」ではなく、辞書形・ない形に付きます。正しい形は{F}で、この文でも使えます。'],
['ば не присоединяется к словарной форме: меняется само окончание. Правильно {F}, и эта форма здесь тоже возможна.','ば does not attach to the dictionary form: the ending itself changes. The correct form is {F}, which is also possible here.','「ば」は辞書形にそのまま付きません。正しい形は{F}で、この文でも使えます。'],
['たら образуется от прошедшего времени (た + ら). Правильно {F}, и эта форма здесь тоже возможна.','たら is built on the past form (た + ら). The correct form is {F}, which is also possible here.','「たら」はた形に「ら」を付けて作ります。正しい形は{F}で、この文でも使えます。']];
const CRULE={
to:['Словарная форма или форма на ない + と.','Dictionary form or ない form + と.','辞書形・ない形＋「と」。'],
'5':['Глагол I группы (五段): гласная う → え + ば.','Group I verb (五段): う-sound → え-sound + ば.','五段動詞：ウ段 → エ段＋「ば」。'],
'1':['Глагол II группы (一段): る → れば.','Group II verb (一段): る → れば.','一段動詞：「る」→「れば」。'],
s:['Неправильный глагол: する → すれば.','Irregular verb: する → すれば.','不規則動詞：「する」→「すれば」。'],
k:['Неправильный глагол: 来る → 来れば（くれば）.','Irregular verb: 来る → 来れば（くれば）.','不規則動詞：「来る」→「来れば（くれば）」。'],
a:['Прилагательное на い: い → ければ. Исключение: いい → よければ.','い-adjective: い → ければ. Exception: いい → よければ.','い形容詞：「い」→「ければ」。例外：「いい」→「よければ」。'],
n:['Отрицание: ない → なければ.','Negative: ない → なければ.','否定形：「ない」→「なければ」。'],
tara:['Прошедшее время (форма на た) + ら.','Past form (た form) + ら.','た形＋「ら」。'],
nara:['Словарная форма + なら.','Dictionary form + なら.','辞書形＋「なら」。']};
