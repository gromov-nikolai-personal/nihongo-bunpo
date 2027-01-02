// Озвучка японского предложения голосом, который уже есть в системе или браузере (Web Speech API).
// Ничего не скачивает и не записывает. Модуль отключается одной строкой: ENABLED=false, тогда кнопка и настройка исчезнут.
{const ENABLED=true;
const synth=self.speechSynthesis;
// Слова, которые голос может прочитать иначе, чем в нашей фуригане: передаём их каной
const KANA=new Set('私 今日 明日 昨日 昨夜 方 家 後 間 空 表 角 辛 上手 市場 十分 訳 君 開 入 通 止 怒 汚 抱 描 訪 怠 逃 退 嫌 悔 脅 図'.split(' '));
const plain=s=>s.replace(/\{([^|]*)\|([^}]*)\}/g,(_,k,r)=>KANA.has(k)||k==='行'&&r==='おこな'?r:k).replace(/[\[\]]/g,'');
// У Apple есть шуточные голоса, их берём в последнюю очередь
const ODD=/^(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley)\b/;
const rank=v=>(ODD.test(v.name)?-8:0)+(v.localService?4:0)+(v.default?1:0);
const pickVoice=a=>a.filter(v=>/^ja([-_]|$)/i.test(v.lang)).sort((a,b)=>rank(b)-rank(a))[0];
const voices=async()=>{let a=synth.getVoices();for(let i=0;!a.length&&i<15;i++){await new Promise(r=>setTimeout(r,100));a=synth.getVoices()}return a}; // список может появиться не сразу
let run=0,cur=null,timer=0,end=null;
function stop(){run++;clearTimeout(timer);cur=null;if(end){const f=end;end=null;f();synth.cancel()}}
// on(state): 'play', 'end', 'noVoice', 'error'
async function speak(text,on){
  stop();const id=run;end=()=>on('end');on('play');
  const done=s=>{if(id!==run)return;run++;clearTimeout(timer);cur=end=null;on(s)};
  let a=synth.getVoices();if(!a.length)a=await voices(); // без ожидания, если список готов: iPhone разрешает звук только сразу после нажатия
  if(id!==run)return;
  const v=pickVoice(a);if(!v){done('noVoice');return}
  const u=cur=new SpeechSynthesisUtterance(text);u.voice=v;u.lang='ja-JP';u.rate=.9;
  u.onstart=()=>{if(id===run)clearTimeout(timer)};u.onend=()=>done('end');
  u.onerror=e=>done(/^(language|voice)-unavailable$/.test(e.error)?'noVoice':'error');
  timer=setTimeout(()=>{if(id===run){done('error');synth.cancel()}},8000); // движок молчит
  synth.speak(u)}
// в приложении из магазина читает системный синтез речи (app/native.js)
self.VOICE=ENABLED&&self.NATIVE?{plain,pickVoice,...NATIVE.voice}:ENABLED&&synth&&self.SpeechSynthesisUtterance?{plain,pickVoice,speak,stop}:null;
if(self.VOICE&&!self.NATIVE){synth.getVoices();addEventListener('pagehide',stop)}}
