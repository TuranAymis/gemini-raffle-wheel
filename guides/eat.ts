import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: '“Fark etmez” diyenler için',
        body: [
          'Kimse öneri getirmiyor ama her öneriye itiraz ediliyorsa sırayı değiştirin: önce itirazlar, sonra çark.',
          {
            steps: [
              'Herkes o gün istemediği bir yemeği söyler.',
              'Listeyi ana çarkta açıp o yemekleri silersiniz.',
              'Çark döner. Kalanların hepsi kabul edildiği için sonuç tartışılmaz.',
            ],
          },
        ],
      },
      {
        title: 'Listeyi nasıl kullanabilirsiniz?',
        body: [
          {
            list: [
              '**Evden sipariş:** pizza, burger, lahmacun, pide, suşi ya da noodle çıkarsa yakındaki restoranları o yemeğe göre arayın.',
              '**Ofiste öğle arası:** çarkı saat on bir gibi çevirin, sipariş kalabalığa kalmadan verilsin.',
              '**Gece acıkınca:** menemen, tost ve çorba evdeki malzemeyle de olur.',
              '**Yeni bir tat:** taco, ramen, burrito ya da falafel çıkarsa daha önce gitmediğiniz bir yer deneyin.',
            ],
          },
          'Listede 24 seçenek var; yarıdan fazlası Türkiye’de her semtte bulunan yemeklerdir.',
        ],
      },
      {
        title: 'Aynı yemek yine çıktıysa',
        body: [
          'Çark dünü hatırlamaz, bu yüzden iki gün üst üste döner çıkabilir. Bunu istemiyorsanız ana çarkta kazananı “Listeden Çıkar” ile silin. Liste bitene kadar aynı yemek bir daha gelmez.',
        ],
      },
    ],
    faq: [
      {
        q: 'Restoran da önerir mi?',
        a: 'Hayır. Sayfa konumunuzu sormaz ve restoran önermez, yalnızca ne yiyeceğinizi seçer.',
      },
      {
        q: 'Evde pişireceksem hangi sayfa daha iyi?',
        a: '“Bugün Ne Pişirsem?” sayfası ev yemekleri içindir ve çorba, sebze ya da bakliyat gibi bir tür seçmenize izin verir.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'For people who say “I don’t mind”',
        body: [
          'If nobody suggests anything but every suggestion is turned down, change the order: objections first, wheel second.',
          {
            steps: [
              'Everyone names one dish they don’t want today.',
              'Open the list in the main wheel and delete those.',
              'Spin. Everything left was fine with everybody, so there is nothing to argue about.',
            ],
          },
        ],
      },
      {
        title: 'Ways to use the list',
        body: [
          {
            list: [
              '**Ordering in:** if it says pizza, burger, sushi, lahmacun or fried noodles, search the places near you for that dish.',
              '**Lunch at the office:** spin around eleven, and your order goes in before the rush.',
              '**Late at night:** soup, a toasted sandwich or menemen, which is eggs with tomatoes and peppers, can be made from what is in the kitchen.',
              '**Something new:** when taco, ramen, burrito or falafel comes up, try a place you have never been to.',
            ],
          },
          'There are 24 options, and more than half of them are everyday food in Turkey.',
        ],
      },
      {
        title: 'When the same dish comes up again',
        body: [
          'The wheel doesn’t remember yesterday, so it can say döner two days running. If you don’t want that, remove the winner with “Remove from list” on the main wheel. The same dish then can’t come back until you add it again.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does it suggest restaurants?',
        a: 'No. The page doesn’t ask where you are and doesn’t suggest places; it only chooses what to eat.',
      },
      {
        q: 'Which page is better if I’m cooking?',
        a: '“What should I cook today?” has home-cooked dishes and lets you choose a kind first, such as soup, vegetables or beans.',
      },
    ],
  },
};

export default guide;
