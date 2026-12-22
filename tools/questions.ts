import type { Locale } from '../i18n';

export const QUESTION_KINDS = ['know', 'daily', 'memories', 'dreams'] as const;
export type QuestionKind = (typeof QUESTION_KINDS)[number];

export interface Question {
  kind: QuestionKind;
  text: Record<Locale, string>;
}

const ask = (kind: QuestionKind, en: string, tr: string, de: string, es: string, ja: string, zh: string): Question => ({
  kind,
  text: { en, tr, de, es, ja, 'zh-CN': zh },
});

/** Questions for two, suitable for all ages. The build reads this file too, so it imports only types. */
export const QUESTIONS: readonly Question[] = [
  ask('know', 'What made you smile today?', 'Bugün seni ne gülümsetti?', 'Was hat dich heute zum Lächeln gebracht?', '¿Qué te ha hecho sonreír hoy?', '今日、笑顔になれたことは何？', '今天什么事让你笑了？'),
  ask('know', 'What is something few people know about you?', 'Seninle ilgili az kişinin bildiği bir şey nedir?', 'Was wissen nur wenige über dich?', '¿Qué saben pocas personas de ti?', 'あまり知られていない自分のことは？', '有什么关于你的事很少有人知道？'),
  ask('know', 'Which three words describe you best?', 'Seni en iyi hangi üç kelime anlatır?', 'Welche drei Wörter beschreiben dich am besten?', '¿Qué tres palabras te describen mejor?', '自分を一番よく表す三つの言葉は？', '哪三个词最能形容你？'),
  ask('know', 'What did you think when we first met?', 'İlk tanıştığımızda ne düşündün?', 'Was hast du gedacht, als wir uns kennengelernt haben?', '¿Qué pensaste cuando nos conocimos?', '初めて会ったとき、どう思った？', '我们第一次见面时你在想什么？'),
  ask('know', 'What do you value most in a friend?', 'Bir arkadaşta en çok neye değer verirsin?', 'Was schätzt du an Freunden am meisten?', '¿Qué valoras más en un amigo?', '友だちに一番求めるものは？', '你最看重朋友的哪一点？'),
  ask('know', 'Which book or film changed how you see things?', 'Hangi kitap ya da film bakışını değiştirdi?', 'Welches Buch oder welcher Film hat deine Sicht verändert?', '¿Qué libro o película cambió tu forma de ver las cosas?', '考え方が変わった本や映画は？', '哪本书或哪部电影改变了你的看法？'),
  ask('know', 'What are you most proud of?', 'En çok neyle gurur duyuyorsun?', 'Worauf bist du am meisten stolz?', '¿De qué te sientes más orgulloso?', '一番誇りに思っていることは？', '你最引以为豪的是什么？'),
  ask('know', 'What are you afraid of, even if it sounds silly?', 'Saçma gelse de neden korkarsın?', 'Wovor hast du Angst, auch wenn es albern klingt?', '¿A qué le tienes miedo, aunque suene tonto?', '変に聞こえても、怖いものは何？', '就算听起来傻，你害怕什么？'),
  ask('know', 'How do you like to be cheered up?', 'Üzgünken sana ne iyi gelir?', 'Was hilft dir, wenn du traurig bist?', '¿Qué te anima cuando estás triste?', '落ち込んだとき、どうしてほしい？', '难过时你希望别人怎么安慰你？'),
  ask('know', 'Who had the biggest influence on you?', 'Seni en çok kim etkiledi?', 'Wer hat dich am meisten geprägt?', '¿Quién ha influido más en ti?', '一番影響を受けた人は誰？', '谁对你的影响最大？'),
  ask('know', 'What compliment do you still remember?', 'Hâlâ hatırladığın iltifat hangisi?', 'An welches Kompliment erinnerst du dich noch?', '¿Qué cumplido recuerdas todavía?', '今も覚えている褒め言葉は？', '你至今还记得哪句赞美？'),
  ask('know', 'What would you like to be better at?', 'Neyde daha iyi olmak isterdin?', 'Worin wärst du gern besser?', '¿En qué te gustaría mejorar?', 'もっと上手になりたいことは？', '你想在哪方面变得更好？'),
  ask('daily', 'What does your perfect Sunday look like?', 'Senin için mükemmel bir pazar günü nasıldır?', 'Wie sieht dein perfekter Sonntag aus?', '¿Cómo es tu domingo perfecto?', '理想の日曜日はどんな日？', '你理想的星期天是什么样的？'),
  ask('daily', 'Are you a morning person or a night person?', 'Sabah insanı mısın, gece insanı mı?', 'Bist du ein Morgenmensch oder ein Nachtmensch?', '¿Eres de mañanas o de noches?', '朝型？それとも夜型？', '你是早起型还是夜猫子？'),
  ask('daily', 'Which chore would you gladly leave to me?', 'Hangi ev işini seve seve bana bırakırsın?', 'Welche Hausarbeit überlässt du mir gern?', '¿Qué tarea de casa me dejarías encantado?', '喜んで任せたい家事は？', '你最乐意把哪件家务交给我？'),
  ask('daily', 'What should we cook together next?', 'Birlikte bir sonraki yemeğimiz ne olsun?', 'Was sollen wir als Nächstes zusammen kochen?', '¿Qué cocinamos juntos la próxima vez?', '次に一緒に作りたい料理は？', '下次我们一起做什么菜？'),
  ask('daily', 'Which song reminds you of me?', 'Hangi şarkı sana beni hatırlatıyor?', 'Welches Lied erinnert dich an mich?', '¿Qué canción te recuerda a mí?', '私を思い出す曲は？', '哪首歌会让你想起我？'),
  ask('daily', 'What small thing do I do that you like?', 'Yaptığım hangi küçük şey hoşuna gidiyor?', 'Welche Kleinigkeit magst du an mir?', '¿Qué detalle mío te gusta?', '私の小さなしぐさで好きなものは？', '我做的哪件小事让你喜欢？'),
  ask('daily', 'What do you need after a tiring day?', 'Yorucu bir günün sonunda neye ihtiyaç duyarsın?', 'Was brauchst du nach einem anstrengenden Tag?', '¿Qué necesitas tras un día agotador?', '疲れた日の終わりに必要なものは？', '累了一天之后你需要什么？'),
  ask('daily', 'Which habit of yours makes you laugh?', 'Kendi hangi alışkanlığına gülersin?', 'Über welche deiner Gewohnheiten lachst du selbst?', '¿Qué costumbre tuya te hace reír?', '自分でも笑ってしまう癖は？', '你自己的哪个习惯会让你发笑？'),
  ask('daily', 'Text or phone call?', 'Mesaj mı, telefon mu?', 'Nachricht oder Anruf?', '¿Mensaje o llamada?', 'メッセージ派？電話派？', '发消息还是打电话？'),
  ask('daily', 'What do you do when you need time alone?', 'Yalnız kalmak istediğinde ne yaparsın?', 'Was machst du, wenn du Zeit für dich brauchst?', '¿Qué haces cuando necesitas estar a solas?', '一人の時間がほしいとき、何をする？', '需要独处时你会做什么？'),
  ask('daily', 'Which series could we watch again from the start?', 'Hangi diziyi baştan yine birlikte izleriz?', 'Welche Serie könnten wir noch einmal von vorn sehen?', '¿Qué serie volveríamos a ver desde el principio?', '最初からもう一度一緒に見たいドラマは？', '哪部剧我们可以从头再看一遍？'),
  ask('daily', 'What would make our week easier?', 'Haftamızı ne kolaylaştırırdı?', 'Was würde unsere Woche leichter machen?', '¿Qué nos haría la semana más fácil?', '何があれば、二人の一週間が楽になる？', '什么能让我们这一周更轻松？'),
  ask('memories', 'What is your happiest childhood memory?', 'En mutlu çocukluk anın hangisi?', 'Was ist deine schönste Kindheitserinnerung?', '¿Cuál es tu recuerdo más feliz de la infancia?', '子どものころの一番幸せな思い出は？', '你最快乐的童年回忆是什么？'),
  ask('memories', 'Which day with me would you live again?', 'Benimle geçen hangi günü yeniden yaşamak isterdin?', 'Welchen Tag mit mir würdest du noch einmal erleben?', '¿Qué día conmigo volverías a vivir?', 'もう一度過ごしたい二人の日は？', '和我在一起的哪一天你想再过一次？'),
  ask('memories', 'When did we laugh the hardest?', 'En çok ne zaman güldük?', 'Wann haben wir am meisten gelacht?', '¿Cuándo nos reímos más?', '二人で一番笑ったのはいつ？', '我们什么时候笑得最厉害？'),
  ask('memories', 'Which trip taught you the most?', 'Sana en çok şey katan yolculuk hangisiydi?', 'Welche Reise hat dir am meisten gebracht?', '¿Qué viaje te enseñó más?', '一番学びがあった旅は？', '哪次旅行让你收获最多？'),
  ask('memories', 'What is the best surprise you have had?', 'Sana yapılan en güzel sürpriz neydi?', 'Was war deine schönste Überraschung?', '¿Cuál ha sido tu mejor sorpresa?', '今までで一番うれしかったサプライズは？', '你收到过最棒的惊喜是什么？'),
  ask('memories', 'Which teacher do you still think about?', 'Hangi öğretmenini hâlâ hatırlarsın?', 'An welche Lehrkraft denkst du noch heute?', '¿De qué profesor te acuerdas todavía?', '今も思い出す先生は？', '你至今还会想起哪位老师？'),
  ask('memories', 'What was your first job or first earned money?', 'İlk işin ya da ilk kazandığın para neydi?', 'Was war dein erster Job oder dein erstes eigenes Geld?', '¿Cuál fue tu primer trabajo o tu primer dinero ganado?', '初めての仕事や、初めて稼いだお金は？', '你的第一份工作或第一笔收入是什么？'),
  ask('memories', 'Which photo of us is your favorite?', 'En sevdiğin fotoğrafımız hangisi?', 'Welches Foto von uns magst du am liebsten?', '¿Cuál es tu foto favorita de los dos?', '二人の写真で一番好きなのは？', '你最喜欢我们的哪张照片？'),
  ask('memories', 'What did your family do on holidays?', 'Bayramlarda ailece ne yapardınız?', 'Was hat deine Familie an Feiertagen gemacht?', '¿Qué hacía tu familia en las fiestas?', '休日や祝日、家族で何をしていた？', '过节时你家会做什么？'),
  ask('memories', 'Which toy did you never want to let go of?', 'Elinden hiç bırakmadığın oyuncak hangisiydi?', 'Welches Spielzeug wolltest du nie hergeben?', '¿Qué juguete no soltabas nunca?', '手放せなかったおもちゃは？', '小时候你最舍不得放手的玩具是什么？'),
  ask('memories', 'What advice helped you the most?', 'En çok işine yarayan öğüt hangisiydi?', 'Welcher Rat hat dir am meisten geholfen?', '¿Qué consejo te ha ayudado más?', '一番役に立った助言は？', '哪条建议对你帮助最大？'),
  ask('memories', 'What was the first thing we ate together?', 'Birlikte ilk ne yemiştik?', 'Was haben wir als Erstes zusammen gegessen?', '¿Qué fue lo primero que comimos juntos?', '二人で最初に食べたものは？', '我们第一次一起吃的是什么？'),
  ask('dreams', 'Where would you like us to travel?', 'Birlikte nereye gitmemizi istersin?', 'Wohin sollen wir zusammen reisen?', '¿Adónde te gustaría que viajáramos?', '二人で旅行に行きたい場所は？', '你想和我去哪里旅行？'),
  ask('dreams', 'What would you like to learn together?', 'Birlikte ne öğrenmek istersin?', 'Was möchtest du mit mir zusammen lernen?', '¿Qué te gustaría que aprendiéramos juntos?', '一緒に習いたいことは？', '你想和我一起学什么？'),
  ask('dreams', 'Where do you see yourself in five years?', 'Beş yıl sonra kendini nerede görüyorsun?', 'Wo siehst du dich in fünf Jahren?', '¿Dónde te ves dentro de cinco años?', '5年後、どうしていると思う？', '五年后你觉得自己会在哪里？'),
  ask('dreams', 'City, village or seaside: where would you live?', 'Şehir, köy, deniz kenarı: nerede yaşamak isterdin?', 'Stadt, Dorf oder Meer: Wo würdest du leben?', 'Ciudad, pueblo o costa: ¿dónde vivirías?', '都会、田舎、海辺。住むならどこ？', '城市、乡村还是海边：你想住在哪里？'),
  ask('dreams', 'Which dream have you put off for too long?', 'Hangi hayalini çok uzun süre erteledin?', 'Welchen Traum schiebst du schon zu lange auf?', '¿Qué sueño llevas demasiado tiempo aplazando?', 'ずっと先延ばしにしている夢は？', '哪个梦想你拖了太久？'),
  ask('dreams', 'What would you do if money did not matter?', 'Para sorun olmasaydı ne yapardın?', 'Was würdest du tun, wenn Geld keine Rolle spielte?', '¿Qué harías si el dinero no importara?', 'お金の心配がなければ何をする？', '如果不用考虑钱，你会做什么？'),
  ask('dreams', 'What new tradition should we start?', 'Birlikte hangi geleneği başlatalım?', 'Welche Tradition sollen wir beginnen?', '¿Qué tradición deberíamos empezar?', '二人で始めたい習慣は？', '我们该开始一个什么新传统？'),
  ask('dreams', 'Which pet would suit us?', 'Bize hangi evcil hayvan yakışır?', 'Welches Haustier würde zu uns passen?', '¿Qué mascota nos pegaría?', '私たちに合うペットは？', '什么宠物适合我们？'),
  ask('dreams', 'What would our house absolutely need?', 'Evimizde mutlaka ne olmalı?', 'Was müsste unser Haus unbedingt haben?', '¿Qué no podría faltar en nuestra casa?', '二人の家に絶対ほしいものは？', '我们的家一定要有什么？'),
  ask('dreams', 'What do you want to do before the year ends?', 'Yıl bitmeden ne yapmak istiyorsun?', 'Was möchtest du noch in diesem Jahr tun?', '¿Qué quieres hacer antes de que acabe el año?', '今年が終わる前にしたいことは？', '今年结束前你想做什么？'),
  ask('dreams', 'If we opened a small shop, what would it sell?', 'Küçük bir dükkân açsak ne satardık?', 'Was würden wir in einem kleinen Laden verkaufen?', 'Si abriéramos una tiendecita, ¿qué venderíamos?', '二人で小さな店を開くなら何を売る？', '如果我们开一家小店，会卖什么？'),
  ask('dreams', 'What would you write to us ten years from now?', 'On yıl sonraki bize ne yazardın?', 'Was würdest du uns in zehn Jahren schreiben?', '¿Qué nos escribirías para dentro de diez años?', '10年後の二人に何と書く？', '你会给十年后的我们写什么？'),
];
