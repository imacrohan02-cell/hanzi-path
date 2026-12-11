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
