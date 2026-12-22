import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Bilgisayara karşı bir tur',
        body: [
          {
            steps: [
              'Taş, kağıt ya da makasa dokunun. Bilgisayar da aynı anda kendi seçimini yapar.',
              'İki seçim yan yana görünür, altında turu kimin aldığı yazar.',
              'Skor siz, bilgisayar ve berabere olarak ayrı ayrı sayılır.',
            ],
          },
          'Yeni bir maç için skoru sıfırlayın. Düzenli bir maç isterseniz üç kazanan turda bitirin ve berabere turları saymayın.',
        ],
      },
      {
        title: 'Taktik işe yarar mı?',
        body: [
          'İnsana karşı yarayabilir: birçok kişi kazandığı hareketi tekrarlar, kaybedince değiştirir. Buradaki bilgisayarın ise alışkanlığı yoktur. Ne oynarsanız oynayın bir turu kazanma, kaybetme ve berabere bitirme olasılığınız üçte birdir.',
          'Bu yüzden sayfa iki şeye iyi gelir: hareketlerini rastgele seçmeyi denemek isteyenlere ve kısa bir ara vermek isteyenlere. On turun yedisini kazanırsanız bu taktik değil, şanstır.',
        ],
      },
      {
        title: 'Karar vermek için kullanmak',
        body: [
          {
            list: [
              'Çocukla “bir bölüm daha” pazarlığını kısa kesmek: kazanırsan bir bölüm, kaybedersen uyku.',
              'Ertelediğiniz bir ev işine başlamak: bilgisayar üç tur alınca kalkıp çöpü çıkarırsınız.',
              'Kuralları yeni öğrenen birine hangi hareketin hangisini yendiğini göstermek.',
            ],
          },
          'İki kişi arasında karar vermek için elinizle oynayın; bu sayfada iki oyunculu mod yoktur.',
        ],
      },
    ],
    faq: [
      {
        q: 'Skorum sonra da durur mu?',
        a: 'Hayır. Skor yalnızca sayfa açıkken tutulur, yenileyince sıfırdan başlar.',
      },
      {
        q: 'Oyunun adı neden bazen “taş makas kağıt” diye geçiyor?',
        a: 'Sıra yöreye ve alışkanlığa göre değişir, oyun aynıdır. Kurallar da değişmez: taş makası, makas kağıdı, kağıt taşı yener.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'A round against the computer',
        body: [
          {
            steps: [
              'Tap rock, paper or scissors. The computer makes its own pick at the same moment.',
              'Both moves appear side by side, with the winner of the round below.',
              'Your wins, the computer’s wins and draws are counted separately.',
            ],
          },
          'Reset the score to start a new match. For a proper match, play until one side has won three rounds and ignore the draws.',
        ],
      },
      {
        title: 'Does strategy help?',
        body: [
          'Against people it can: many repeat a move that won and change one that lost. The computer here has no habits. Whatever you play, your chances of winning, losing and drawing a round are one in three each.',
          'That makes the page good for two things: practising to play unpredictably, and taking a short break. If you win seven rounds out of ten, it was luck, not a plan.',
        ],
      },
      {
        title: 'Using it to settle things',
        body: [
          {
            list: [
              'Cutting short the “one more episode” debate with a child: win and it’s one more, lose and it’s bedtime.',
              'Getting started on a chore you keep putting off: when the computer has won three rounds, you get up and take out the bins.',
              'Showing someone who is new to the game which move beats which.',
            ],
          },
          'To decide something between two people, use your hands; there is no two-player mode on this page.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is my score kept for later?',
        a: 'No. It is counted while the page is open and starts from zero when you reload.',
      },
      {
        q: 'Is it the same game as “paper scissors rock” or “roshambo”?',
        a: 'Yes. The name changes from place to place, the rules don’t: rock beats scissors, scissors beat paper, paper beats rock.',
      },
    ],
  },
};

export default guide;
