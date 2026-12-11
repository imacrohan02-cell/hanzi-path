// Radicals/components: id -> [glyph, pinyin, meaning]
const RAD={
 ren:['人/亻','rén','person'],kou:['口','kǒu','mouth'],nv:['女','nǚ','woman'],zi:['子','zǐ','child'],
 ri:['日','rì','sun/day'],yue:['月','yuè','moon/flesh'],mu:['木','mù','tree/wood'],shui:['水/氵','shuǐ','water'],
 huo:['火/灬','huǒ','fire'],xin:['心/忄','xīn','heart'],yan:['言/讠','yán','speech'],shou:['手/扌','shǒu','hand'],
 da:['大','dà','big'],tian:['田','tián','field'],li:['力','lì','strength'],men:['门','mén','door'],
 shi:['食/饣','shí','food'],yi:['一','yī','one'],bai:['白','bái','white'],tu:['土','tǔ','earth'],ma:['马','mǎ','horse'],shan:['山','shān','mountain'],mi:['米','mǐ','rice']
};
// Units in order. word: [hanzi, pinyin, meaning, [components], hint, example]
const UNITS=[
 {t:'Tones & Numbers',intro:'Mandarin has 4 tones + neutral: mā (high), má (rising), mǎ (dip), mà (falling), ma (light). Numbers are built from simple strokes.',w:[
  ['一','yī','one',['yi'],'One stroke = one.','一个人 yí ge rén – one person'],
  ['二','èr','two',['yi'],'Two strokes.','二月 èryuè – February'],
  ['三','sān','three',['yi'],'Three strokes.','三天 sān tiān – three days'],
  ['十','shí','ten',[],'A cross: all ten fingers.','十月 shíyuè – October'],
  ['妈','mā','mother',['nv','ma'],'Woman + 马 mǎ (sound).','妈妈 māma – mom'],
  ['马','mǎ','horse',['ma'],'A horse with mane and legs.','马上 mǎshàng – right away'],
  ['吗','ma','question particle',['kou','ma'],'Mouth + 马: asking sound.','你好吗? nǐ hǎo ma – how are you?']]},
 {t:'Nature Building Blocks',intro:'Many characters are pictures. Learn them – they reappear inside other characters.',w:[
  ['人','rén','person',['ren'],'Two legs walking.','中国人 Zhōngguó rén – Chinese person'],
  ['口','kǒu','mouth',['kou'],'An open mouth.','人口 rénkǒu – population'],
  ['日','rì','sun, day',['ri'],'The sun with a line inside.','日本 Rìběn – Japan'],
  ['月','yuè','moon, month',['yue'],'A crescent moon.','一月 yīyuè – January'],
  ['木','mù','tree',['mu'],'Trunk, branches and roots.','木头 mùtou – wood'],
  ['山','shān','mountain',['shan'],'Three peaks.','火山 huǒshān – volcano'],
  ['水','shuǐ','water',['shui'],'A flowing stream.','喝水 hē shuǐ – drink water'],
  ['火','huǒ','fire',['huo'],'Flames rising.','火车 huǒchē – train'],
  ['大','dà','big',['da','ren'],'A person stretching arms wide.','大人 dàrén – adult']]},
 {t:'Combining Ideas',intro:'Put two pictures together to make a new meaning. Notice how the components connect!',w:[
  ['好','hǎo','good',['nv','zi'],'Woman + child = good.','你好 nǐ hǎo – hello'],
  ['明','míng','bright',['ri','yue'],'Sun + moon = bright.','明天 míngtiān – tomorrow'],
  ['林','lín','woods',['mu'],'Two trees = woods.','森林 sēnlín – forest'],
  ['休','xiū','rest',['ren','mu'],'A person leaning on a tree.','休息 xiūxi – to rest'],
  ['男','nán','male',['tian','li'],'Strength in the field.','男人 nánrén – man'],
  ['安','ān','peace',['nv'],'A woman under a roof.','安全 ānquán – safe'],
  ['天','tiān','sky, day',['yi','da'],'Above the big person: sky.','今天 jīntiān – today']]},
 {t:'People & Greetings',intro:'Use what you know to say hello and talk about people.',w:[
  ['你','nǐ','you',['ren'],'Person radical 亻 on the left.','你好 nǐ hǎo – hello'],
  ['我','wǒ','I, me',['shou'],'A hand holding a weapon: "me".','我是… wǒ shì – I am…'],
  ['他','tā','he',['ren'],'Person radical = a person.','他是谁? tā shì shéi – who is he?'],
  ['她','tā','she',['nv'],'Woman radical = she.','她很好 tā hěn hǎo – she is well'],
  ['们','men','plural suffix',['ren','men'],'Person + door: people group.','我们 wǒmen – we'],
  ['谢','xiè','thank',['yan'],'Speech radical: words of thanks.','谢谢 xièxie – thank you'],
  ['说','shuō','speak',['yan'],'Speech radical.','说中文 shuō Zhōngwén – speak Chinese']]},
 {t:'Daily Life',intro:'Food, drink, feelings – radicals tell you the topic before you even know the word.',w:[
  ['吃','chī','eat',['kou'],'Mouth radical: eating.','吃饭 chīfàn – eat a meal'],
  ['喝','hē','drink',['kou'],'Mouth radical: drinking.','喝茶 hē chá – drink tea'],
  ['饭','fàn','rice, meal',['shi'],'Food radical 饣.','米饭 mǐfàn – cooked rice'],
  ['米','mǐ','rice grain',['mi'],'Grains scattered.','米饭 mǐfàn – cooked rice'],
  ['想','xiǎng','think, want',['mu','xin'],'Heart at the bottom: thinking.','我想… wǒ xiǎng – I want…'],
  ['爱','ài','love',['xin'],'Old form had 心 heart inside.','我爱你 wǒ ài nǐ – I love you'],
  ['看','kàn','look',['shou'],'Hand over the eye: looking.','看书 kàn shū – read a book'],
  ['问','wèn','ask',['men','kou'],'A mouth at the door: asking.','问题 wèntí – question']]}
];
Object.assign(RAD,{
 shi4:['讠/言','yán','speech'],zou:['走','zǒu','walk'],che:['车','chē','vehicle'],jin:['金/钅','jīn','metal/gold'],
 yu:['雨','yǔ','rain'],mian:['宀','mián','roof'],gong:['工','gōng','work'],shang:['上','shàng','up'],zhong:['中','zhōng','middle'],
 bei:['贝','bèi','shell/money'],xiao:['小','xiǎo','small'],chuo:['辶','chuò','walking road'],mu4:['目','mù','eye'],er:['耳','ěr','ear'],
 cao:['艹','cǎo','grass'],niu:['牛','niú','cow'],zu:['足/⻊','zú','foot'],jian:['见','jiàn','see']});
UNITS.push(
 {t:'Numbers & Time',intro:'Count to ten, then use numbers with 年 year, 月 month and 日 day to talk about time.',w:[
  ['四','sì','four',[],'A box with legs inside.','四个 sì ge – four (things)'],
  ['五','wǔ','five',['yi'],'Lines crossed between heaven and earth.','五月 wǔyuè – May'],
  ['六','liù','six',[],'A little roof with two legs.','六点 liù diǎn – six o\'clock'],
  ['七','qī','seven',[],'A cut stroke.','七天 qī tiān – a week'],
  ['八','bā','eight',[],'Two strokes splitting apart.','八月 bāyuè – August'],
  ['九','jiǔ','nine',[],'A bent arm reaching far.','九点 jiǔ diǎn – nine o\'clock'],
  ['年','nián','year',[],'A person carrying the harvest.','今年 jīnnián – this year'],
  ['时','shí','time, hour',['ri'],'Sun radical: time passes with the sun.','时间 shíjiān – time']]},
 {t:'Places & Directions',intro:'上 up, 下 down, 中 middle – the simplest pictures of position. Then rooms, homes and countries.',w:[
  ['上','shàng','up, on',['shang'],'A mark above the line.','上面 shàngmiàn – on top'],
  ['下','xià','down, under',['yi'],'A mark below the line.','下雨 xià yǔ – it rains'],
  ['中','zhōng','middle',['zhong','kou'],'An arrow through the center.','中国 Zhōngguó – China'],
  ['小','xiǎo','small',['xiao'],'Three tiny grains.','小狗 xiǎo gǒu – puppy'],
  ['家','jiā','home, family',['mian'],'A pig under a roof = home.','回家 huí jiā – go home'],
  ['国','guó','country',['kou'],'Jade inside a border.','美国 Měiguó – USA'],
  ['门','mén','door',['men'],'Two swinging doors.','开门 kāi mén – open the door'],
  ['里','lǐ','inside',['tian','tu'],'Field + earth = village, inside.','家里 jiā lǐ – at home']]},
 {t:'The Body & Senses',intro:'Eye, ear, hand, foot – these radicals tell you a character is about the body or senses.',w:[
  ['目','mù','eye',['mu4'],'An eye turned on its side.','目光 mùguāng – gaze'],
  ['耳','ěr','ear',['er'],'An ear with its folds.','耳朵 ěrduo – ear'],
  ['手','shǒu','hand',['shou'],'Fingers spread out.','手机 shǒujī – mobile phone'],
  ['足','zú','foot',['zu','kou'],'Knee above a foot.','足球 zúqiú – football'],
  ['见','jiàn','see',['jian'],'An eye on legs: seeing.','再见 zàijiàn – goodbye'],
  ['听','tīng','listen',['kou'],'Mouth radical: sound.','听音乐 tīng yīnyuè – listen to music'],
  ['跑','pǎo','run',['zu'],'Foot radical: running.','跑步 pǎobù – jogging'],
  ['走','zǒu','walk, leave',['zou','tu'],'A person striding.','我走了 wǒ zǒu le – I\'m leaving']]},
 {t:'Weather & Nature 2',intro:'Rain, grass, gold – more building blocks of the natural world.',w:[
  ['雨','yǔ','rain',['yu'],'Drops falling from a cloud.','下雨 xià yǔ – it rains'],
  ['雪','xuě','snow',['yu'],'Rain radical on top: weather.','下雪 xià xuě – it snows'],
  ['电','diàn','electricity',['tian'],'Lightning through a field.','电脑 diànnǎo – computer'],
  ['花','huā','flower',['cao','ren'],'Grass radical 艹 on top.','花园 huāyuán – garden'],
  ['草','cǎo','grass',['cao','ri'],'Grass over the sun.','草地 cǎodì – lawn'],
  ['牛','niú','cow',['niu'],'A cow\'s head with horns.','牛奶 niúnǎi – milk'],
  ['金','jīn','gold, metal',['jin'],'Nuggets buried under a roof.','金子 jīnzi – gold'],
  ['土','tǔ','earth, soil',['tu'],'A sprout coming out of the ground.','土地 tǔdì – land']]},
 {t:'Travel & Money',intro:'Final dungeon! Vehicles, roads and money (贝 shell was the first money in China).',w:[
  ['车','chē','car, vehicle',['che'],'A cart seen from above.','汽车 qìchē – car'],
  ['路','lù','road',['zu'],'Foot radical: where you walk.','马路 mǎlù – street'],
  ['道','dào','way, path',['chuo'],'Walking radical 辶.','知道 zhīdào – to know'],
  ['远','yuǎn','far',['chuo'],'Walking radical: distance.','很远 hěn yuǎn – very far'],
  ['钱','qián','money',['jin'],'Metal radical: coins.','多少钱? duōshao qián – how much?'],
  ['买','mǎi','buy',['bei'],'Old form had 贝 money.','买东西 mǎi dōngxi – go shopping'],
  ['卖','mài','sell',['bei','shi'],'Buy with 十 on top = sell.','卖完了 mài wán le – sold out'],
  ['工','gōng','work',['gong'],'A builder\'s tool.','工作 gōngzuò – job']]});
