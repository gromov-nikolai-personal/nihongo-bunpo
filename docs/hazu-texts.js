// Тексты объяснений для わけ・はず・べき・もの・こと. Строки в порядке [ru, en, ja]. Номера мест как в tools/hazu.js
const HFORM={ja:['当然の予想','可能性の否定','外れた予定','納得','部分否定','強い否定','事情があってできない','義務・意見','してはいけない','後悔・批判','本来の性質・思い出','たしなめる','強い拒否','忠告','必要がない','規則・予定','自分の決心','経験・時々','感嘆','確認の質問','質問','過去の結論','過去の説明','過去の習わし'],
ru:['обоснованное ожидание','не может быть','должно было, но вышло иначе','понятно, вот почему','не то чтобы','никак невозможно','нельзя по обстоятельствам','следует','не следует','надо было','так устроено или воспоминание','так не делают','ни за что','совет','незачем','так заведено','я решил','было или бывает','как же!','уточняющий вопрос','вопрос','вывод о прошлом','пояснение о прошлом','обычай в прошлом'],
en:['well-founded expectation','cannot be','was supposed to, but','no wonder','not that, not necessarily','no way','cannot, given the situation','ought to','ought not to','should have','nature of things, or a memory','one does not do that','never!','advice','no need to','rule or arrangement','I decided','have done, or sometimes do','how!','checking question','question','conclusion about the past','explanation of the past','past custom']};
const HWHY={
h1:['Есть основание, и из него говорящий уверенно делает вывод: так должно быть. Это はずだ. Не путайте с べきだ: оно говорит о долге, а не об ожидании.','There is a basis, and the speaker confidently concludes that it should be so: はずだ. Do not confuse it with べきだ, which is about duty, not expectation.','根拠があり、そこから「当然そうなる」と予想しています。「べきだ」は義務や意見を表すので、予想には使いません。'],
h2:['Есть основание считать, что это невозможно: «не может быть, чтобы…». По смыслу близко わけがない.','There is reason to think it is impossible: "it cannot be that…". わけがない is close in meaning.','根拠があって、「その可能性はない」と強く判断しています。「わけがない」も近い意味です。'],
h3:['Планировалось или ожидалось одно, а вышло другое. Это はずだった, часто с のに или が.','One thing was planned or expected, but something else happened: はずだった, often with のに or が.','予定や予想と違う結果になったことを表します。「のに」「が」とよく一緒に使います。'],
w1:['Говорящий узнал причину и понял, почему всё так: «а, вот почему». どうりで обычно стоит с わけだ. はずだ здесь тоже возможно, но его нет среди вариантов.','The speaker has learned the reason and now sees why: "no wonder". どうりで typically goes with わけだ. はずだ is possible here too, but it is not among the options.','理由が分かって納得しています。「どうりで」は「わけだ」とよく使います。「はずだ」でも言えますが、選択肢にはありません。'],
w2:['Отрицается не всё, а только напрашивающийся вывод: «не то чтобы», «не обязательно». Часто с からといって, 必ずしも или с が после.','Only the expected conclusion is denied: "it is not that", "not necessarily". Often with からといって, 必ずしも, or が after it.','全部ではなく、相手が考えそうなことだけを打ち消しています。「からといって」「必ずしも」や、あとに続く「が」が目印です。'],
w3:['Решительное «это никак невозможно», причина очевидна. По смыслу близко はずがない.','A firm "there is no way", for an obvious reason. はずがない is close in meaning.','理由がはっきりしていて、「絶対にない」と強く否定しています。「はずがない」も近い意味です。'],
w4:['Сделать это физически можно, но не позволяют обстоятельства, долг или совесть. Это わけにはいかない.','It is physically possible, but circumstances, duty or conscience do not allow it: わけにはいかない.','しようと思えばできますが、立場や約束、常識などがあってできないという意味です。'],
b1:['Говорящий считает это правильным и обязательным: «следует». Это べきだ. Для する возможны обе формы: するべきだ и すべきだ.','The speaker thinks it is right and necessary: "ought to". する allows both するべきだ and すべきだ.','「そうするのが正しい」という話し手の意見を表します。「する」は「するべきだ」とも「すべきだ」とも言います。'],
b2:['Говорящий считает это неправильным: «не следует». Отрицание стоит после べき: するべきではない, а не しないべきだ.','The speaker thinks it is wrong: "ought not to". The negative comes after べき: するべきではない, not しないべきだ.','「そうするのは正しくない」という意見です。否定は「しないべきだ」ではなく、「するべきではない」とします。'],
b3:['Это не было сделано, и говорящий жалеет или упрекает: «надо было». Глагол стоит в словарной форме, в прошедшем только べきだった.','It was not done, and the speaker regrets or criticises that: "should have". The verb stays in the dictionary form; only べきだった is past.','しなかったことを後悔したり、批判したりしています。動詞は辞書形のままで、「べきだった」だけが過去の形です。'],
m1:['Речь об общем свойстве людей или вещей: «так уж устроено». Для этого служит 〜するものだ.','This is about the general nature of people or things: "that is how it is". 〜するものだ expresses this.','人や物事の一般的な性質を、「そういうものだ」と述べています。'],
m2:['Замечание с опорой на общие приличия: «так не делают». Это 〜するものではない. べきではない близко по смыслу, но звучит как личное мнение.','A reprimand based on common manners: "one does not do that". べきではない is close, but sounds like a personal opinion.','常識をもとに、「そんなことはしないのが普通だ」とたしなめています。「べきではない」も近い意味ですが、個人の意見に聞こえます。'],
m3:['Тёплое воспоминание о том, что раньше часто повторялось: форма на た + ものだ. Обычно рядом стоит よく.','A fond memory of something that used to happen often: た form + ものだ, usually with よく.','昔よくしたことを懐かしく思い出しています。「た」の形に「ものだ」を付け、「よく」と一緒によく使います。'],
m4:['Резкий отказ или возражение с восклицанием: «ни за что!». В разговоре часто もんか.','A forceful refusal or denial with an exclamation: "never!". In speech it is often もんか.','「絶対に〜ない」という強い気持ちを表します。話し言葉では「もんか」とも言います。'],
k1:['Совет: если хочешь добиться цели, делай так. 〜ことだ говорят собеседнику, обычно после たいなら или たければ.','Advice: to reach the goal, do this. 〜ことだ is said to someone, usually after たいなら or たければ.','目的のために何が大切かを忠告しています。「〜たいなら」「〜たければ」のあとによく使います。'],
k2:['Говорящий успокаивает: делать это нет нужды. 〜することはない значит «незачем».','The speaker is reassuring: there is no need to do it. 〜することはない means "no need to".','「その必要はない」と伝えて、相手を安心させたり、止めたりしています。'],
k3:['Так установлено правилами, договором или планом, а не решено самим говорящим. Это ことになっている.','It is set by rules, a contract or a plan, not decided by the speaker: ことになっている.','規則や契約、予定で決まっていることを表します。話し手が自分で決めたことではありません。'],
k4:['Говорящий сам принял решение: ことにした. Если бы решили другие или обстоятельства, было бы ことになった.','The speaker made the decision: ことにした. If others or circumstances had decided, it would be ことになった.','自分で決めたことを表します。ほかの人や事情で決まった場合は「ことになった」を使います。'],
k5:['Форма на た + ことがある говорит об опыте: «доводилось». Словарная форма или ない + ことがある значит «иногда бывает».','た form + ことがある expresses experience. Dictionary form or ない + ことがある means "it sometimes happens".','「た」の形に付くと経験を、辞書形や「ない」の形に付くと「時々そうなる」という意味を表します。'],
k6:['Восклицание: «как же!», «сколько же!». ことか стоит в паре с どんなに, どれほど, なんと или 何年.','An exclamation: "how…!". ことか pairs with どんなに, どれほど, なんと or 何年.','程度がとても大きいことを、気持ちを込めて述べています。「どんなに」「どれほど」「なんと」「何年」などと一緒に使います。']};
// что значит каждая форма, когда она выбрана неверно
const HMEAN=[
['говорит об уверенном ожидании: «должно быть».','expresses a confident expectation: "should be".','根拠のある予想を表します。'],
['отрицает саму возможность: «не может быть».','denies the very possibility: "cannot be".','可能性を強く否定します。'],
['говорит о том, что ожидалось, но не сбылось.','refers to something expected that did not happen.','予定や予想が外れたことを表します。'],
['подводит итог: «значит», «вот почему».','draws a conclusion: "so", "that is why".','事情から出てくる結論や納得を表します。'],
['отрицает лишь часть: «не то чтобы».','denies only part of it: "it is not that".','一部だけを打ち消します。'],
['решительно отрицает возможность: «никак».','firmly denies the possibility: "no way".','「絶対にない」と強く否定します。'],
['значит «не могу себе позволить» из-за обстоятельств.','means one cannot do it because of the situation.','事情があってできないという意味です。'],
['говорит о долге: «следует». Для ожиданий и советов по случаю не годится. Прилагательному и существительному перед ним нужно である.','is about duty: "ought to". It does not express expectation. Adjectives and nouns need である before it.','義務や「正しい」という意見を表します。予想には使えません。名詞や形容詞には「である」が必要です。'],
['значит «не следует».','means "ought not to".','「するのは正しくない」という意味です。'],
['выражает сожаление: «надо было».','expresses regret: "should have".','しなかったことへの後悔を表します。'],
['говорит об общем свойстве или, после た, о том, что раньше часто бывало.','describes the general nature of things or, after た, what used to happen often.','一般的な性質や、「た」のあとでは昔よくしたことを表します。'],
['делает замечание: «так не делают».','is a reprimand: "one does not do that".','常識をもとにたしなめる言い方です。'],
['выражает резкий отказ: «ни за что!».','expresses a forceful refusal: "never!".','強い拒否を表します。'],
['даёт собеседнику совет: «делай так».','gives advice: "do this".','相手への忠告を表します。'],
['значит «незачем».','means "there is no need to".','「する必要がない」という意味です。'],
['говорит о правиле или договорённости.','refers to a rule or an arrangement.','規則や予定で決まっていることを表します。'],
['говорит о собственном решении.','refers to one\'s own decision.','自分で決めたことを表します。'],
['говорит об опыте («доводилось») или о том, что иногда бывает.','refers to experience or to something that sometimes happens.','経験や、時々起こることを表します。'],
['выражает восклицание и требует слова вроде どんなに.','is an exclamation and needs a word such as どんなに.','「どんなに」などと一緒に使う感嘆の表現です。'],
['уточняет вывод: «то есть, значит…?».','checks a conclusion: "so you mean…?".','「つまり〜ということか」と確かめる言い方です。'],
['было бы вопросом о планах или ожиданиях.','would be a question about plans or expectations.','予定や予想についての質問になります。'],
['подводит итог о прошлом: «выходит, что тогда…».','draws a conclusion about the past: "so that meant…".','過去の事情から出てくる結論を表します。'],
['просто поясняет, в чём было дело. Ни плана, ни сожаления в нём нет.','merely explains what something was. It carries no plan or regret.','「何であったか」を説明するだけで、予定や後悔は表しません。'],
['говорит о том, что раньше было принято.','refers to what used to be customary.','昔はそれが普通だったという意味です。']];
const HRULE=[
['Обычная форма + はず. Существительное + の, な-прилагательное + な.','Plain form + はず. Noun + の, な-adjective + な.','普通形に付けます。名詞は「の」、「な」の形容詞は「な」が入ります。'],
['Обычная форма + わけ, な-прилагательное + な. わけにはいかない ставят только после глагола в словарной форме или на ない.','Plain form + わけ, な-adjective + な. わけにはいかない only follows a verb in the dictionary or ない form.','普通形に付け、「な」の形容詞は「な」が入ります。「わけにはいかない」は、動詞の辞書形か「ない」の形に付けます。'],
['Глагол в словарной форме + べき. する: するべき или すべき.','Dictionary form + べき. する: するべき or すべき.','動詞の辞書形に付けます。「する」は「するべき」「すべき」のどちらも使います。'],
['Общее свойство и замечание: словарная форма. Воспоминание: форма на た.','General nature and reprimand: dictionary form. Memory: た form.','性質やたしなめる言い方は辞書形、思い出は「た」の形に付けます。'],
['Совет, решение, правило: словарная форма или ない. Опыт: форма на た. Восклицание: обычная форма + ことか.','Advice, decision, rule: dictionary or ない form. Experience: た form. Exclamation: plain form + ことか.','忠告・決心・規則は辞書形か「ない」の形、経験は「た」の形、「ことか」は普通形に付けます。']];
// к какой группе относится форма: 0 はず, 1 わけ, 2 べき, 3 もの, 4 こと
const hGrp=i=>i<3?0:i<7?1:i<10?2:i<13?3:4;
const hNot=(d,i)=>parts([[HMEAN[i][1]],['Here the meaning needed is "{R}".',HFORM.en[d[3]]]],HMEAN[i].map((s,n)=>s+[' Здесь нужно другое: «',' Here the meaning needed is "','ここで必要なのは「'][n]+[HFORM.ru,HFORM.en,HFORM.ja][n][d[3]].replace(/!$/,'')+['».','".','」の意味です。'][n]));
