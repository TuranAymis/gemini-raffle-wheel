import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'On parmakla oynanır',
        body: [
          {
            steps: [
              'Herkes on parmağını havaya kaldırır.',
              'Çark döner. Çıkan seçenek “Hiç yapmadım” cümlesini tamamlar; örneğin “çadırda uyumak”.',
              'Bunu daha önce yapmış olanlar bir parmağını indirir.',
              'Parmağı ilk biten kişi en çok macera yaşamış olandır ve en iyi hikâyesini anlatır.',
            ],
          },
          'Kısa bir oyun için beş parmakla başlayın.',
        ],
      },
      {
        title: 'Hikâyeyi atlamayın',
        body: [
          'Parmak indirmek oyunun yarısıdır. Öteki yarısı şu üç kısa sorudur: Ne zamandı, yanında kim vardı, bir daha yapar mısın? Herkes sorarsa oyun uzar; her turda yalnızca bir kişi anlatsın.',
          'Listede “yanlış otobüse binmek” ve “sinemada uyuyakalmak” gibi küçük kazalar da, “bir dağın zirvesine çıkmak” ve “tek başına seyahat etmek” gibi büyük anlar da var. Kimseyi utandıracak bir madde yoktur.',
        ],
      },
      {
        title: 'Yapılacaklar listesine çevirin',
        body: [
          'Oyun bitince kimsenin parmak indirmediği maddeleri not edin. Uçurtma uçurmak, sıfırdan ekmek yapmak ya da kayan yıldız aramak birlikte planlanabilecek bir hafta sonudur. Bu maddeleri ana çarka yazıp “Birlikte yapacaklarımız” adıyla kaydedebilirsiniz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Çocuklarla oynanır mı?',
        a: 'Evet. 30 maddenin hepsi günlük ve zararsız deneyimlerdir. Küçükler çoğunu yapmamış olacağından parmakları geç biter; büyükler o yüzden daha çok şey anlatır.',
      },
      {
        q: 'Çıkan maddeyi hiç kimse yapmamışsa ne olur?',
        a: 'Kimse parmak indirmez ve aynı kişi yeniden çevirir. İsterseniz o maddeyi yapılacaklar listenize ekleyin.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'Played with ten fingers',
        body: [
          {
            steps: [
              'Everybody holds up ten fingers.',
              'Spin the wheel. The option finishes the sentence “Never have I ever…”, for example “slept in a tent”.',
              'Anyone who has done it puts a finger down.',
              'The first to run out of fingers has had the most adventures, and tells their best story.',
            ],
          },
          'For a quick game, start with five fingers.',
        ],
      },
      {
        title: 'Don’t skip the story',
        body: [
          'Putting a finger down is only half of the game. The other half is three short questions: when was it, who was with you, would you do it again? If everybody asks, it drags on, so let one person tell a story each round.',
          'The list has small mishaps, such as taking the wrong bus or falling asleep in the cinema, next to big moments, such as climbing to the top of a mountain or travelling alone. There is nothing on it that would embarrass anyone.',
        ],
      },
      {
        title: 'Turn it into a to-do list',
        body: [
          'When you finish, note the things nobody has done. Flying a kite, making bread from scratch or looking for shooting stars makes a good weekend together. Type them into the main wheel and save it as “Things we will do”.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can children play?',
        a: 'Yes. All 30 are everyday, harmless experiences. Small children won’t have done many of them, so their fingers last longer and the grown-ups do most of the storytelling.',
      },
      {
        q: 'What if nobody has done what comes up?',
        a: 'Nobody puts a finger down, and the same person spins again. You could add it to your to-do list.',
      },
    ],
  },
};

export default guide;
