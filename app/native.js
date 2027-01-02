// Только для приложения из магазина (Capacitor). На сайт этот файл не попадает: его добавляет tools/app.js при сборке www/.
// Страница и модули проверяют self.NATIVE и, если он есть, берут функции телефона вместо функций браузера.
{const C=self.capacitorExports,plug=C.registerPlugin,platform=C.Capacitor.getPlatform();
const App=plug('App'),Files=plug('Filesystem'),Share=plug('Share'),TTS=plug('TextToSpeech');

// Озвучка: во встроенном браузере Android нет speechSynthesis, читает системный синтез речи.
// Голос не выбираем, звучит тот, что стоит в настройках телефона. on(state): 'play', 'end', 'noVoice', 'error', как в voice.js
let run=0,end=null;
const quiet=()=>TTS.stop().catch(()=>{});
function stop(){run++;if(end){const f=end;end=null;f();quiet()}}
async function speak(text,on){
  stop();const id=run;end=()=>on('end');on('play');
  const done=s=>{if(id!==run)return;run++;end=null;on(s)};
  try{
    // сразу после запуска движок может быть ещё не готов
    let ok=false;for(let i=0;i<15&&id===run;i++){try{ok=(await TTS.isLanguageSupported({lang:'ja-JP'})).supported}catch(e){}if(ok)break;await new Promise(r=>setTimeout(r,100))}
    if(id!==run)return;
    if(!ok){done('noVoice');return}
    await TTS.speak({text,lang:'ja-JP',rate:.9});done('end')
  }catch(e){done('error')}}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')stop()});

// Файл прогресса: пишем во временную папку и открываем системное окно «Поделиться». true: отправлен, false: человек закрыл окно
async function saveFile(name,text){
  const{uri}=await Files.writeFile({path:name,data:text,directory:'CACHE',encoding:'utf8'});
  try{await Share.share({files:[uri]});return true}catch(e){if(/cancel/i.test(e.message))return false;throw e}}

// Кнопка и жест «Назад»: f возвращает true, если на странице было что закрыть, иначе приложение сворачивается
const onBack=f=>App.addListener('backButton',()=>{if(!f())App.minimizeApp()});

self.NATIVE={platform:platform+'_app',voice:{speak,stop},saveFile,onBack}}
