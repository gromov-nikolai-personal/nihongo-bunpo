// Слова по темам (漢字・語彙): data/kanji_<тема>.txt и общий разбор data/kanji_parts.txt -> docs/kanji.js
// Из каждой строки приложение делает до пяти вопросов: 0 чтение, 1 значение, 2 значение -> слово, 3 чтение -> слово, 4 предложение -> слово. У слов каной нет 0 и 3
const fs=require('fs'),path=require('path'),crypto=require('crypto'),D=path.join(__dirname,'..','data');
const TOPICS=['shigoto','machi','ryouri','ie','kazoku'];
const md=s=>crypto.createHash('md5').update(s).digest('hex'),lines=f=>fs.readFileSync(path.join(D,f),'utf8').split(/\r?\n/).map((l,n)=>({l,n:n+1})).filter(x=>x.l&&x.l[0]!=='#');
// близкие по смыслу слова: не предлагаем вместе там, где выбирают по значению
const NEAR=['退職 辞める 退社 解雇 リストラ クビ 失業 定年','会議 打ち合わせ 相談 朝礼 交渉','出勤 通勤 勤務 働く 勤める','給料 月給 時給 ボーナス','業務 作業 仕事 勤務 事務 職業 事業','締め切り 納期 定時','計画 企画 予定 スケジュール プロジェクト 提案 事業','休暇 有給休暇 休憩 欠勤 早退','雇う 採用 募集','会社 企業 株式会社 本社 支社 職場 事務所','社員 会社員 従業員 サラリーマン 店員','アルバイト パート フリーター','商品 製品 在庫','顧客 取引先','募集 応募','就職 入社 転職 採用 勤める','利益 黒字 売り上げ','赤字 経費 倒産','先輩 上司','後輩 部下 新人','生産 開発 工場','担当 責任 任せる 引き受ける','報告 連絡','昇給 昇進','書類 資料','上司 部長 課長 係長','頼む 任せる','契約 注文','働く 稼ぐ 勤める','手伝う 引き受ける','社長 偉い','予算 経費','営業 経営 事業',
 // 町・交通
 '道 道路 通り 大通り 車道 車線 路地 高速道路 近道','道路 路線 線路','町 都市 都会 商店街 繁華街 住宅街 駅前','駅 駅前 停留所 終点','電車 地下鉄 新幹線 特急 各駅停車 始発 終電 車両','車 自動車 タクシー トラック パトカー 車両 バス','場所 住所 目的地','乗る 乗り換える 乗り換え 乗車','降りる 下車','止まる 停車 駐車 駐車場 駐輪場','運賃 料金 精算','切符 定期券 指定席 自由席','出発 発車 始発','到着 終点 目的地','遅延 運休 遅れる','渋滞 ラッシュアワー 満員 混む','ホーム 乗り場 停留所','入口 出口 改札','右折 曲がる','左折 曲がる','角 交差点 曲がる 突き当たり','突き当たり 行き止まり 通行止め','遠回り 迂回','歩く 歩道 歩行者','横断歩道 歩道橋 踏切 渡る','橋 歩道橋','通る 通行 通過 渡る','追い越す 通過','看板 標識','交通 交通機関 運行 通行','運転 運転手 免許','警察署 交番 パトカー','公園 広場 動物園','急ぐ 走る 速い 特急','徐行 速度','ビル 建物 デパート','デパート コンビニ','乗客 歩行者 満員','田舎 郊外','方向 突き当たり','直進 通行','歩道 道 道路 車道 通り','屋上 建物 ビル',
 // 食事・料理
 '食べ物 料理 食事 ご飯 食材 おかず','朝ご飯 昼ご飯 晩ご飯 食事 ご飯','野菜 大根 サラダ','肉 牛肉 豚肉 鶏肉','米 ご飯','豆 大豆 納豆','食材 材料 食べ物','調味料 塩 砂糖 醤油 酢 味噌','塩 塩辛い','砂糖 甘い','飲み物 牛乳 紅茶 緑茶 お酒 お湯','お菓子 和菓子 デザート おやつ ケーキ','和食 洋食 料理','献立 メニュー レシピ','味 味見 味わう','味見 試食 一口','外食 食事 居酒屋 食堂','食堂 居酒屋 屋台','お弁当 持ち帰り 出前','自炊 料理','満腹 食べる','空腹 食欲','甘口 甘い','辛口 辛い 塩辛い','好物 好き嫌い 得意','苦手 好き嫌い','お皿 茶碗 湯飲み 食器 瓶 水筒','箸 割り箸','急須 やかん 湯飲み','冷蔵庫 冷凍庫','冷凍食品 冷凍庫 缶詰','保存 冷蔵庫 缶詰','焼く 炒める 揚げる 焦げる','煮る 茹でる 炊く 蒸す 沸かす','混ぜる 加える','温める 沸かす 電子レンジ','盛る 注ぐ 大盛り','食べる 味わう 噛む','硬い 濃い','鍋 フライパン やかん','会計 割り勘','食券 会計','漬物 漬ける','腐る 食中毒','美味しい 味わう 甘い','包丁 まな板','定食 和食 洋食 昼ご飯','乾杯 お酒','飲む 味わう','匂い 味','酸っぱい 酢',
 // 家・家事
 '部屋 居間 寝室 浴室 和室 洋室 書斎','台所 居間','浴室 洗面所 シャワー','天井 屋根','壁 塀 障子','門 玄関 塀 ドア','物置 押し入れ 車庫','一戸建て 団地 寮 アパート マンション','机 椅子 本棚 家具','布団 毛布 枕 座布団 畳','電気 照明 電球 停電 節電','暖房 冷房 扇風機 エアコン','換気扇 扇風機','洗濯機 洗濯物 洗濯','掃除機 掃除','家事 掃除 洗濯 裁縫','整理 掃除 片付ける 分別 手入れ','修理 手入れ','雑巾 掃除','鍵 戸締まり','生ごみ 粗大ごみ 空き缶','分別 回収','家賃 敷金 礼金 光熱費','大家 管理人 不動産屋','引っ越し 引っ越す','隣 日当たり','片付ける 洗う 掃く 拭く 磨く','干す 乾かす','借りる 貸す 住む','汚れる 散らかる 壊れる','住む 引っ越す','汚い 臭い 古い','ベッド テーブル','水道 蛇口','模様替え 引っ越し','間取り 部屋','ドア カーテン','タオル カーテン','消す 閉める','電気 電池 コンセント','洗剤 洗濯','同居 住む','縫う 裁縫',
 // 家族・人間関係
 '家族 家庭 核家族','両親 親 父 母 お父さん お母さん','子供 息子 娘 赤ん坊 孫 子孫','兄 弟 兄弟 長男 次男','姉 妹 姉妹 長女','父 お父さん 祖父 おじさん','母 お母さん 祖母 おばさん','夫 ご主人 彼 夫婦','妻 奥さん 彼女 夫婦','親戚 いとこ おじさん おばさん 甥 姪','甥 姪 孫','長男 次男 末っ子 一人っ子','双子 兄弟 姉妹','先祖 祖父 祖母','実家 故郷 家庭','友達 親友 仲間 知り合い 味方','恋人 彼 彼女 カップル','他人 初対面 相手 敵 知り合い','仲 人間関係 付き合い 友情','友情 愛情 恋愛 信頼','信頼 尊敬','喧嘩 仲直り','挨拶 握手 紹介','会話 冗談 噂 悪口','恋愛 片思い 失恋 嫉妬','結婚 結婚式 婚約 再婚 プロポーズ お見合い 離婚','妊娠 出産 育児','育児 介護 成長','成人 大人 青年 若者','青年 若者 少年','少年 少女 子供 赤ん坊','葬式 墓','人生 老後','贈り物 お祝い プレゼント','デート カップル','会う 訪ねる 付き合う 招く 誘う','育てる 育つ 支える 助ける','別れる 亡くなる','褒める 祝う 励ます','慰める 励ます 助ける 支える','謝る 許す','贈る 祝う','信じる 甘える','若い 幼い','親しい 恋しい','大切 幸せ'].map(s=>s.split(' '));
const near=(a,b)=>NEAR.some(g=>g.includes(a)&&g.includes(b));
const K=/[一-龯々]/,ks=w=>[...w].filter(c=>K.test(c));
const NA=['まじめ','わがまま','でたらめ','きれい','便利','不便','賑やか','静か','新鮮','苦手','得意','簡単','清潔','快適','丈夫','邪魔','大切','幸せ','親切','失礼'];
const NOUN=['匂い','好き嫌い','お祝い','片思い','お見合い','知り合い','付き合い']; // существительные, похожие на прилагательные
const pos=w=>NOUN.includes(w)?'n':NA.includes(w)?'na':!K.test(w)?'n':/[ぁ-ん]/.test(w)&&/[うくぐすつぬぶむる]$/.test(w)?'v':/[一-龯](し|な|た|か|る|っぱ|らか)?い$/.test(w)?'adj':'n';
const errs=[],parts={},usedP=new Set();
for(const{l,n}of lines('kanji_parts.txt')){const[k,...m]=l.split('|');if(m.length!==3||!m.every(Boolean)||parts[k])errs.push('kanji_parts:'+n+' '+l);parts[k]=m}
const all=TOPICS.flatMap(t=>lines(`kanji_${t}.txt`).map(({l,n})=>{
  const f=l.split('|'),[lv,word,read,pt,mr,me,mj,bad,s,sb,ru,en]=f,at=`kanji_${t}:${n}`,kana=!K.test(word);
  if(f.length!==12)errs.push(at+' поля '+f.length);
  const o={t,at,lv,word,read,kana,mean:[mr,me,mj],bad:bad?bad.split(','):null,s,sb:sb.split(','),ru,en,parts:pt==='-'?[]:pt.split('+')};
  if(kana!==!bad||bad&&new Set([...o.bad,read]).size!==4)errs.push(at+' неверные чтения');
  for(const p of o.parts)usedP.add(p);for(const p of o.parts)if(!parts[p])errs.push(at+' нет части '+p);else if(![...p].some(c=>word.includes(c)))errs.push(at+' часть не из слова '+p);
  return o}));
for(const p in parts)if(!usedP.has(p))errs.push('kanji_parts: лишняя часть '+p);
for(const t of TOPICS){const T=all.filter(o=>o.t===t),by=Object.fromEntries(T.map(o=>[o.word,o])),used=[{},{},{}];
  if(new Set(T.map(o=>o.word)).size!==T.length)errs.push(t+' повтор слова');
  for(const o of T){
    if(o.sb.length!==3||new Set([...o.sb,o.word]).size!==4)errs.push(o.at+' варианты предложения');for(const w of o.sb)if(!by[w])errs.push(o.at+' нет слова '+w);
    const pick=(n,ok)=>{const u=used[n],cost=c=>-9*ks(c.word).filter(k=>o.word.includes(k)).length+(pos(c.word)===pos(o.word)?0:60)+(c.kana===o.kana?0:30)+2*Math.abs(c.word.length-o.word.length)+3*(u[c.word]||0)+parseInt(md(o.word+n+c.word).slice(0,4),16)/65536,r=[];
      for(const c of T.filter(c=>c!==o&&ok(c)).sort((a,b)=>cost(a)-cost(b))){if(r.length<3&&!r.some(x=>near(x.word,c.word)&&n<2&&ks(x.word).every(k=>!o.word.includes(k)))){r.push(c);u[c.word]=(u[c.word]||0)+1}}
      if(r.length!==3)errs.push(o.at+' мало вариантов');return r.map(c=>c.word)};
    const far=c=>!near(o.word,c.word)&&c.mean.every((m,i)=>m!==o.mean[i]);
    o.o1=pick(0,far);o.o2=pick(1,far);o.o3=o.kana?null:pick(2,c=>!c.kana&&c.read!==o.read)}}
const idOf=(o,i)=>md(`kanji:${o.t}:${o.word}:${i}`).slice(0,7);
// rows: строки из сборки (id, предложение с фуриганой, слово с фуриганой)
function write(rows,file){
  const ids=[],out={};
  for(const o of all){const r=rows.find(r=>r[12]===o);if(!r)continue;
    const id=[0,1,2,3,4].map(i=>idOf(o,i));ids.push(...id.slice(0,4));
    (out[o.t]??=[]).push([id,+o.lv,o.word,r[7][0],o.read,o.parts.map(p=>[p,...parts[p]]),o.mean,r[6],o.ru,o.en,o.bad,o.o1,o.o2,o.o3,o.sb])}
  fs.writeFileSync(file,`// Файл создан tools/build.js. Правьте data/kanji_*.txt\n// [id пяти вопросов, уровень, слово, слово с фуриганой, чтение, [часть, ru, en, ja], значение [ru, en, ja], предложение, ru, en, неверные чтения, неверные слова для вопросов 1, 2, 3, 4]\nconst KANJI={\n`+Object.entries(out).map(([t,a])=>t+':[\n'+a.map(x=>JSON.stringify(x)).join(',\n')+'\n]').join(',\n')+'\n};\n');
  return ids}
module.exports={TOPICS,all,errs,idOf,write};
if(require.main===module){console.log(errs.join('\n'));for(const o of all)console.log(o.word,'|',o.o1.join(' '),'|',o.o2.join(' '),'|',(o.o3||[]).join(' '))}
