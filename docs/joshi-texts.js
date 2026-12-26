// Тексты объяснений для частиц で・に・を・へ・と. Строки в порядке [ru, en, ja]. Места как в tools/joshi.js
const ZFORM={ja:['場所・手段・原因','時・相手・着く所','対象・通る所','方向','一緒・引用','主語','出発点','名詞をつなぐ'],
ru:['место действия, средство, причина','время, адресат, конечная точка','объект, путь','направление','вместе, цитата','подлежащее','исходная точка','связь существительных'],
en:['place of action, means, cause','time, recipient, end point','object, path','direction','together, quotation','subject','starting point','links nouns']};
const ZWHY={
d1:['Это место, где совершается действие, поэтому で. に отметило бы место, где кто-то или что-то находится.','This is the place where an action happens, so で. に would mark where someone or something is.','動作をする場所なので「で」を使います。「に」は、人や物がある場所を表します。'],
d2:['Это средство или способ: инструмент, транспорт, язык. Такое значение передаёт で.','This is the means or method: a tool, transport, a language. で expresses this.','道具や方法、乗り物、言葉などの手段を表すので「で」を使います。'],
d3:['Это материал, из которого что-то сделано, поэтому で. Если исходный материал уже не узнать, говорят и から.','This is the material something is made of, so で. If the original material is no longer recognisable, から is also used.','材料を表すので「で」を使います。元の材料が見て分からない場合は「から」も使います。'],
d4:['Это причина того, что случилось. После существительного её отмечает で.','This is the cause of what happened. After a noun it is marked with で.','起こったことの原因や理由を表します。名詞のあとでは「で」を使います。'],
d5:['Это границы, в которых сравнивают или судят: «в мире», «среди», «насколько». Их отмечает で.','This sets the range for a comparison or judgement: "in the world", "among", "as far as". で marks it.','「一番」などを決める範囲や、判断の範囲を表すので「で」を使います。'],
d6:['Это количество, срок или предел: сколько человек, за сколько, до какого момента. Его отмечает で.','This is an amount, time span or limit: how many people, for how much, by when it ends. で marks it.','人数や値段、かかる時間、終わりの時を表すので「で」を使います。'],
n1:['Это место, где кто-то или что-то находится. С ある, いる, 住む, 勤める нужно に, а не で.','This is where someone or something is. ある, いる, 住む and 勤める take に, not で.','人や物がある場所を表します。「ある」「いる」「住む」「勤める」には「で」ではなく「に」を使います。'],
n2:['Это точка во времени: час, день недели, месяц. Её отмечает に.','This is a point in time: an hour, a day of the week, a month. に marks it.','時刻や曜日、月など、その時を表すので「に」を使います。'],
n3:['Это человек, на которого направлено действие: кому, у кого, с кем встретился. Его отмечает に. В пассиве так же отмечен тот, кто действует.','This is the person the action is directed at: to whom, of whom, whom one met. に marks them. In the passive, に marks the doer.','動作が向かう相手を表すので「に」を使います。受身の文では、する人に「に」が付きます。'],
n4:['Это конечная точка: куда вошли, сели, прибыли, что-то поместили. С такими глаголами нужно に.','This is the end point: where someone enters, sits or arrives, or where something is put. Such verbs take に.','入る所、座る所、着く所、物を置く所など、動作の行き着く所を表すので「に」を使います。'],
n5:['Это цель движения: основа на ます + に + 行く или 来る, «пойти, чтобы сделать».','This is the purpose of going: ます stem + に + 行く or 来る.','移動の目的を表します。「ます」の前の形に「に」を付け、「行く」「来る」などと使います。'],
n6:['Это результат изменения: кем или чем стало, во что превратили. Его отмечает に.','This is the result of a change: what something became or was turned into. に marks it.','変化の結果を表すので「に」を使います。「〜になる」「〜にする」と同じ使い方です。'],
n7:['Это частота: сколько раз за какой срок. Срок отмечает に: 一日に三回.','This is frequency: how many times in a period. The period takes に: 一日に三回.','「一日に三回」のように、期間と回数で頻度を表すときは「に」を使います。'],
n8:['Это слово требует に, такое сочетание нужно запомнить целиком: 〜に似る, 〜に慣れる, 〜に反対する, 〜に値する.','This word requires に, so learn the combination as a whole: 〜に似る, 〜に慣れる, 〜に反対する, 〜に値する.','この言葉は「に」と一緒に使います。「〜に似る」「〜に慣れる」「〜に反対する」「〜に値する」のように、まとめて覚えましょう。'],
o1:['Это предмет, на который прямо направлено действие, прямое дополнение. Его отмечает を.','This is the thing the action is done to, the direct object. を marks it.','動作の対象となる物を表すので「を」を使います。'],
o2:['Это место, через которое или по которому движутся. С глаголами движения его отмечает を.','This is the place someone moves through or along. With motion verbs, を marks it.','通る場所や渡る場所を表します。移動の動詞と一緒に「を」を使います。'],
o3:['Это место, которое покидают: дом, транспорт, учёба, работа. Его отмечает を.','This is the place being left: home, a vehicle, school, a job. を marks it.','離れる場所を表すので「を」を使います。家や乗り物、学校、会社などに使います。'],
o4:['Это устойчивый оборот, и を входит в него: 〜をもとに, 〜をきっかけに, 〜をよそに, 〜を余儀なくされる.','This is a set expression that includes を: 〜をもとに, 〜をきっかけに, 〜をよそに, 〜を余儀なくされる.','「〜をもとに」「〜をきっかけに」「〜をよそに」「〜を余儀なくされる」のように、「を」を含む決まった表現です。'],
h1:['Это направление движения, поэтому へ. に здесь тоже подошло бы, но его нет среди вариантов.','This is the direction of movement, so へ. に would also fit, but it is not among the options.','移動の方向を表すので「へ」を使います。「に」でも言えますが、選択肢にはありません。'],
h2:['Перед の направление или адресата отмечает только へ: 母への手紙. Сочетания にの не бывает.','Before の, a direction or addressee can only take へ: 母への手紙. にの does not exist.','「の」の前で方向や相手を表すときは「への」とします。「にの」とは言いません。'],
t1:['Это тот, вместе с кем совершают действие. Его отмечает と.','This is the person one does something together with. と marks them.','一緒に何かをする人を表すので「と」を使います。'],
t2:['Действие или отношение взаимно, для него нужны двое: пожениться, поссориться, отличаться. Вторую сторону отмечает と.','The action or relation is mutual and needs two sides: marrying, quarrelling, differing. と marks the other side.','結婚する、けんかする、違うなど、相手があって成り立つことなので「と」を使います。'],
t3:['Это содержание речи, мысли, надписи или название. Его отмечает と.','This is the content of speech, thought or writing, or a name. と marks it.','言ったことや思ったこと、書いてあること、名前などの内容を表すので「と」を使います。'],
t5:['Это устойчивый оборот, и と входит в него: 〜とともに, 〜として, 〜と相まって, 〜といえども, 〜ときたら.','This is a set expression that includes と: 〜とともに, 〜として, 〜と相まって, 〜といえども, 〜ときたら.','「〜とともに」「〜として」「〜と相まって」「〜といえども」「〜ときたら」のように、「と」を含む決まった表現です。'],
t6:['と соединяет два существительных в полный перечень: «и». Для неполного перечня есть や.','と joins two nouns into a complete list: "and". For an incomplete list, use や.','二つの名詞を並べて、全部を挙げています。一部だけを挙げるときは「や」を使います。']};
const ZMEAN=[
['отмечает место действия, средство, причину или пределы.','marks the place of an action, a means, a cause or a range.','動作の場所や手段、原因、範囲を表します。'],
['отмечает место нахождения, время, адресата или конечную точку.','marks location, time, a recipient or an end point.','ある場所や時、相手、着く所を表します。'],
['отмечает прямое дополнение, а с глаголами движения путь или место, которое покидают.','marks the direct object or, with motion verbs, the path or the place left.','動作の対象や、通る所、離れる所を表します。'],
['отмечает направление движения или адресата.','marks the direction of movement or an addressee.','移動の方向や、向ける相手を表します。'],
['отмечает партнёра по действию, цитату или соединяет существительные.','marks a partner in an action or a quotation, or joins nouns.','一緒にする人や引用を表したり、名詞を並べたりします。'],
['отмечает подлежащее: кто или что.','marks the subject: who or what.','「だれが」「何が」という主語を表します。'],
['отмечает исходную точку: откуда, от кого, с какого времени.','marks the starting point: from where, from whom, since when.','場所や時の始まり、出どころを表します。'],
['соединяет два существительных.','links two nouns.','名詞と名詞をつなぎます。']];
// какое значение нужно в этом предложении
const ZROLE={d1:['место действия','the place of an action','動作の場所'],d2:['средство или способ','a means or method','手段・方法'],d3:['материал','a material','材料'],d4:['причина','a cause','原因・理由'],d5:['пределы сравнения или суждения','a range','範囲'],d6:['количество или срок','an amount or time limit','数量・期限'],
n1:['место нахождения','a location','ある場所'],n2:['точка во времени','a point in time','時'],n3:['тот, на кого направлено действие','the person the action involves','相手'],n4:['конечная точка','an end point','着く所'],n5:['цель движения','the purpose of going','移動の目的'],n6:['результат изменения','the result of a change','変化の結果'],n7:['срок, за который считают разы','the period for a frequency','回数を数える期間'],n8:['сочетание, где слово требует に','a word that requires に','「に」を取る言葉'],
o1:['прямое дополнение','a direct object','動作の対象'],o2:['путь движения','a path','通る所'],o3:['место, которое покидают','the place being left','離れる所'],o4:['устойчивый оборот с を','a set expression with を','「を」を含む決まった表現'],
h1:['направление','a direction','方向'],h2:['направление или адресат перед の','a direction or addressee before の','「の」の前の方向・相手'],
t1:['спутник в действии','a companion','一緒にする人'],t2:['вторая сторона','the other side','相手'],t3:['содержание речи, мысли или название','quoted content or a name','引用・名前'],t5:['устойчивый оборот с と','a set expression with と','「と」を含む決まった表現'],t6:['перечень из двух предметов','a list of two things','二つの物を並べること']};
const ZRULE=[
['Главное для で: где делают, чем, из-за чего, в каких пределах.','Main uses of で: where something is done, with what, because of what, within what range.','「で」の主な使い方：する場所、手段、原因、範囲。'],
['Главное для に: где находится, когда, кому, куда в итоге, во что превратилось.','Main uses of に: where something is, when, to whom, the end point, the result of a change.','「に」の主な使い方：ある場所、時、相手、着く所、変化の結果。'],
['Главное для を: что делают, а с глаголами движения по чему идут и что покидают.','Main uses of を: what is acted on and, with motion verbs, what is passed through or left.','「を」の主な使い方：動作の対象、通る所、離れる所。'],
['Главное для へ: в какую сторону. Как частица читается «э». Перед の вместо に всегда へ.','Main use of へ: which way. As a particle it is read "e". Before の, always へ instead of に.','「へ」の主な使い方：方向。助詞のときは「え」と読みます。「の」の前では「に」の代わりに「へ」を使います。'],
['Главное для と: вместе с кем, с кем взаимно, что сказано или подумано, «А и Б».','Main uses of と: together with whom, mutually with whom, what is said or thought, "A and B".','「と」の主な使い方：一緒にする人、相手、引用、「AとB」。']];
const zNot=(d,i)=>parts([[ZMEAN[i][1]],['What is needed here is {R}.',ZROLE[d[2]][1]]],ZMEAN[i].map((s,n)=>s+[' Здесь нужно другое: ',' What is needed here is ','ここで必要なのは「'][n]+ZROLE[d[2]][n]+['.','.','」です。'][n]));
