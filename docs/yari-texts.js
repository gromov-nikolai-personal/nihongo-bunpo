// Тексты объяснений для あげる・くれる・もらう. Строки в порядке [ru, en, ja]. {X} даёт или делает, {Y} получает.
const YFORM={ja:['あげる','くれる','もらう','差し上げる','くださる','いただく'],
ru:['кто-то даёт другому','дают мне или моим близким','получить от кого-то','дать, скромно о себе','мне даёт уважаемый человек','получить, скромно о себе'],
en:['give to someone else','give to me or my circle','receive from someone','give (humble)','a respected person gives to me','receive (humble)']};
const YWHY={
a1:['Даёт {X}, получает {Y}. Подлежащее здесь тот, кто даёт, и вещь уходит от говорящего или к постороннему человеку.','{X} gives and {Y} receives. The subject is the giver, and the thing goes away from the speaker or to an outsider.','{X}が渡して、{Y}が受け取ります。主語は渡す人で、物は話し手の側からほかの人へ移ります。'],
a2:['Делает {X}, а польза достаётся {Y}. Подлежащее здесь тот, кто делает доброе дело для другого.','{X} does it, and {Y} benefits. The subject is the one doing the favour for someone else.','{X}がして、{Y}のためになります。主語は、ほかの人のために親切なことをする人です。'],
k1:['Даёт {X}, получает {Y}, то есть сам говорящий или его близкий. Подлежащее здесь тот, кто даёт.','{X} gives and {Y} receives, meaning the speaker or someone close to them. The subject is the giver.','{X}が渡して、{Y}が受け取ります。受け取るのは話し手か身近な人で、主語は渡す人です。'],
k2:['Делает {X}, а польза достаётся {Y}, то есть говорящему или его близким. Подлежащее здесь тот, кто делает.','{X} does it, and {Y} benefits, meaning the speaker or their circle. The subject is the one doing it.','{X}がして、{Y}のためになります。助かるのは話し手の側で、主語はする人です。'],
k3:['Ловушка: получает не сам говорящий, а {Y}. Но это свой человек, а своих японский приравнивает к «я». Делает {X}, посторонний.','A trap: the one who benefits is not the speaker but {Y}. That is the speaker’s own circle, which Japanese treats like "me". The doer, {X}, is an outsider.','注意しましょう。助かるのは話し手本人ではなく{Y}ですが、身内なので「私」と同じように考えます。するのは外の人の{X}です。'],
m1:['Подлежащее здесь тот, кто получает: {Y}. Даёт {X}, и этот источник отмечен から или に.','The subject is the receiver, {Y}. The giver is {X}, the source, marked with から or に.','主語は受け取る人の{Y}です。渡すのは{X}で、「から」か「に」が付きます。'],
m2:['Подлежащее здесь тот, кому помогли: {Y}. Делает {X}, и этот человек отмечен に. Часто это значит, что о помощи попросили.','The subject is the one who was helped, {Y}. The doer is {X}, marked with に. It often implies that the help was asked for.','主語は助けられる人の{Y}です。するのは{X}で、「に」が付きます。頼んでしてもらうときによく使います。']};
YWHY.a3=YWHY.a1;
// почему нужен вежливый глагол
const YPOL={3:['Получателя нужно уважить, поэтому вместо あげる стоит скромное 差し上げる.','The receiver deserves respect, so humble 差し上げる replaces あげる.','受け取る人を敬うので、「あげる」の代わりに謙譲語の「差し上げる」を使います。'],
4:['О том, кто даёт или делает, говорят с уважением, поэтому вместо くれる стоит くださる.','The giver or doer is spoken of with respect, so くださる replaces くれる.','渡す人やする人を敬うので、「くれる」の代わりに尊敬語の「くださる」を使います。'],
5:['Тот, от кого получают, заслуживает уважения, поэтому вместо もらう стоит скромное いただく.','The person it comes from deserves respect, so humble いただく replaces もらう.','くれた人を敬うので、「もらう」の代わりに謙譲語の「いただく」を使います。'],
fav:['Осторожно: в лицо самому человеку 〜て差し上げる звучит так, будто вы делаете одолжение. Ему лучше сказать お持ちします, ご案内します.','Careful: said directly to the person, 〜て差し上げる can sound as if you are doing them a favour. To them, say お持ちします or ご案内します.','本人に直接「〜て差し上げる」と言うと、恩着せがましく聞こえることがあります。本人には「お持ちします」「ご案内します」などと言いましょう。']};
// YDIR[верное направление][выбранное направление]: 0 あげる, 1 くれる, 2 もらう
const YDIR=[
[null,['подходит, только когда получает говорящий или его близкий. Здесь получает {Y}.','only works when the receiver is the speaker or their circle. Here the receiver is {Y}.','受け取る人が話し手か身内のときに使います。ここで受け取るのは{Y}です。'],
['сделало бы подлежащее получателем. А здесь {X} даёт или делает.','would make the subject the receiver. Here {X} is the one giving or doing.','主語が受け取る人になってしまいます。ここでは{X}が渡す人、またはする人です。']],
[['не говорят, когда получает сам говорящий или его близкий. Здесь получает {Y}.','is not used when the receiver is the speaker or their circle. Here the receiver is {Y}.','受け取る人が話し手か身内のときは使えません。ここで受け取るのは{Y}です。'],null,
['требует, чтобы подлежащим был получатель. Здесь подлежащее {X}, то есть тот, кто даёт или делает.','needs the receiver as the subject. Here the subject is {X}, the one giving or doing.','受け取る人が主語になります。ここの主語は{X}で、渡す人、またはする人です。']],
[['значило бы, что подлежащее само даёт или помогает. Здесь всё наоборот: это делает {X}.','would mean the subject gives or helps. Here it is the other way round: {X} does that.','主語が渡したり助けたりする意味になります。ここでは反対に、{X}がする側です。'],
['требует, чтобы дающий был подлежащим с が или は. Здесь {X} отмечен に или から, а подлежащее получает.','needs the giver as the subject with が or は. Here {X} is marked with に or から, and the subject receives.','渡す人が主語になり、「が」や「は」が付きます。ここでは{X}に「に」か「から」が付いていて、主語は受け取る人です。'],null]];
// верное направление, но не тот стиль: ключ — выбранная форма
const YSTYLE=[
['Направление верное, и ошибки в грамматике нет, но для {Y} это звучит слишком просто.','The direction is right and the grammar is fine, but it is too plain for {Y}.','方向は合っていて、文法の間違いでもありませんが、{Y}に対しては敬意が足りません。'],
['Направление верное, и ошибки в грамматике нет, но об уважаемом человеке ({X}) это звучит слишком просто.','The direction is right and the grammar is fine, but it is too plain for a respected person ({X}).','方向は合っていて、文法の間違いでもありませんが、{X}に対しては敬意が足りません。'],
['Направление верное, и ошибки в грамматике нет, но об уважаемом человеке ({X}) это звучит слишком просто.','The direction is right and the grammar is fine, but it is too plain for a respected person ({X}).','方向は合っていて、文法の間違いでもありませんが、{X}に対しては敬意が足りません。'],
['Направление верное, но так говорят, когда получатель выше по положению. Для {Y} это слишком почтительно.','The direction is right, but this is for a receiver of higher standing. It is too deferential for {Y}.','方向は合っていますが、目上の人に渡すときの言葉です。{Y}に使うと丁寧すぎます。'],
['Направление верное, но так говорят об уважаемом или малознакомом человеке. {X} здесь свой или равный, поэтому хватает くれる.','The direction is right, but this is for someone respected or distant. {X} is close or an equal here, so くれる is enough.','方向は合っていますが、目上の人や親しくない人に使う言葉です。ここの{X}には「くれる」で十分です。'],
['Направление верное, но так говорят, когда получают от уважаемого или малознакомого человека. {X} здесь такого не требует, поэтому хватает もらう.','The direction is right, but this is for receiving from someone respected or distant. {X} does not call for that here, so もらう is enough.','方向は合っていますが、目上の人や親しくない人から受けるときの言葉です。ここの{X}には「もらう」で十分です。']];
const YRULE=[
['Схема: дающий が, получатель に, вещь を. Действие: 〜てあげる.','Pattern: giver が, receiver に, thing を. For actions: 〜てあげる.','形：渡す人が、受け取る人に、物を。動作は「〜てあげる」です。'],
['Схема: дающий が, 私に, вещь を. Действие: 〜てくれる. Слово 私に часто опускают.','Pattern: giver が, 私に, thing を. For actions: 〜てくれる. 私に is often left out.','形：渡す人が、私に、物を。動作は「〜てくれる」です。「私に」はよく省略します。'],
['Схема: получатель が, дающий に или から, вещь を. Действие: 〜てもらう, и тот, кто делает, отмечен に.','Pattern: receiver が, giver に or から, thing を. For actions: 〜てもらう, with the doer marked に.','形：受け取る人が、渡す人に（から）、物を。動作は「〜てもらう」で、する人に「に」が付きます。']];
YRULE[3]=['差し上げる строится так же, как あげる: дающий が, получатель に, вещь を.','差し上げる works like あげる: giver が, receiver に, thing を.','「差し上げる」の使い方は「あげる」と同じです。渡す人が、受け取る人に、物を。'];
YRULE[4]=['くださる строится так же, как くれる. Форма на ます особая: くださいます, а не くださります.','くださる works like くれる. Its ます form is irregular: くださいます, not くださります.','「くださる」の使い方は「くれる」と同じです。「ます」の形は「くださいます」になります。'];
YRULE[5]=['いただく строится так же, как もらう: дающий или делающий отмечен に или から.','いただく works like もらう: the giver or doer is marked with に or から.','「いただく」の使い方は「もらう」と同じです。渡す人やする人に「に」か「から」が付きます。'];
const yWhy=d=>parts([YWHY[d[2]],d[3]>2&&YPOL[d[3]],d[3]===3&&d[2]==='a2'&&YPOL.fav].filter(Boolean).map(a=>[a[1]]),YWHY[d[2]].map((s,n)=>[s,d[3]>2?YPOL[d[3]][n]:'',d[3]===3&&d[2]==='a2'?YPOL.fav[n]:''].filter(Boolean).join(n===2?'':' ')));
const yNot=(d,i)=>i%3===d[3]%3?YSTYLE[i]:YDIR[d[3]%3][i%3];
