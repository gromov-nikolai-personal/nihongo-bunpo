// Статистика: события уходят в PostHog (сервер в ЕС) без его библиотеки. Словарь событий и порядок включения: ANALYTICS.md
// MODE: 'off'  выключено: ничего не отправляется и не записывается на устройство
//       'log'  проверка разметки: всё как при отправке, вместе с вопросом о согласии, но события только печатаются в консоль браузера
//       'send' отправка в PostHog, нужен TOKEN
{const MODE='send';
const TOKEN='phc_tkNfMGAs7AK6usT2Jfav8jUWHACZLrh4crt5Wd8Ndess'; // ключ проекта, начинается с phc_. Он публичный; личный ключ phx_ сюда не вставлять
const CONSENT=true; // true: при первом запуске спрашиваем, до согласия ничего не отправляется. false: включено сразу, выключить можно в окне «Сбор данных» по ссылке внизу главного экрана
const URL_='https://eu.i.posthog.com/batch/',HOST='gromov-nikolai-personal.github.io',KEY='bunpo-events'; // с других адресов (копии, localhost) не отправляем
const live=MODE==='log'||MODE==='send'&&TOKEN.startsWith('phc_')&&(self.NATIVE||location.hostname===HOST);
let mem={};try{mem=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}};
const userId=()=>{if(!/^[0-9a-z]{6}$/.test(mem.id||'')){mem.id=[...crypto.getRandomValues(new Uint32Array(6))].map(n=>(n%36).toString(36)).join('');store()}return mem.id};
// null: модуль выключен; 'ask': ещё не ответили; 'on', 'off': решение человека
const state=()=>!live?null:mem.ok===1?'on':mem.ok===0?'off':CONSENT?'ask':'on';
const may=()=>state()==='on';
// iPad выдаёт себя за Mac, отличаем по сенсорному экрану. Приложение из магазина (app/native.js) само сообщает ios_app или android_app
const platform=()=>{if(self.NATIVE)return NATIVE.platform;const u=navigator.userAgent;return/iPhone|iPad|iPod/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1?'ios_web':/Android/.test(u)?'android_web':'desktop_web'};
let queue=[],timer=0,active=false;
function track(name,params={}){
  if(!may())return;
  const time=new Date().toISOString(),p=Object.fromEntries(Object.entries(params).map(([k,v])=>['PARAM_'+k,v]));
  if(MODE==='log'){console.log('[events]',time,name,JSON.stringify(p));return}
  queue.push({event:name,distinct_id:userId(),timestamp:time,properties:{...p,$process_person_profile:false,$geoip_disable:true}});
  if(queue.length>200)queue.shift();
  if(!timer)timer=setTimeout(flush,5000)}
function flush(){
  clearTimeout(timer);timer=0;if(!queue.length)return;
  const batch=queue.splice(0,50); // keepalive ограничен 64 КБ
  // text/plain: без предварительного запроса OPTIONS, иначе при закрытии страницы событие не успеет уйти
  fetch(URL_,{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain'},body:JSON.stringify({api_key:TOKEN,batch})})
   .catch(()=>{if(may())queue=[...batch,...queue].slice(-200)}); // нет сети: уйдёт со следующим событием, пока страница открыта
  if(queue.length)flush()}
const start=()=>{if(!active&&may()&&document.visibilityState==='visible'){active=true;track('APP_START',{PLATFORM:platform()})}};
const close=()=>{if(active){active=false;track('APP_CLOSE');flush()}};
// ответ на вопрос о согласии. Отказ удаляет user_id с устройства
function allow(yes){mem=yes?{...mem,ok:1}:{ok:0};store();if(yes)start();else{queue=[];active=false;clearTimeout(timer);timer=0}}
if(live){
  addEventListener('visibilitychange',()=>document.visibilityState==='hidden'?close():start());
  addEventListener('pagehide',close);addEventListener('pageshow',start);start()}
// id: номер для показа в настройках, по нему человек может попросить удалить данные
self.EVENTS={track,allow,state,id:()=>state()==='on'?userId():null}}
