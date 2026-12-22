import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Oyunun kuralları',
        body: [
          {
            steps: [
              'Daire olun, ilk oyuncu çarkı çevirsin.',
              'Çıkan soru yüksek sesle okunur, çeviren kişi cevaplar.',
              'İsteyen bir kez pas geçebilir; ikinci pasta soruyu sağındaki kişi seçer.',
              'Telefon ya da bilgisayar soldaki oyuncuya geçer.',
            ],
          },
          'Dört ile sekiz kişi arasında oyun akıcı olur. Daha kalabalıksanız ikiye bölünün, yoksa sıra çok geç gelir.',
        ],
      },
      {
        title: 'Sorular neden hafif?',
        body: [
          'Listedeki 30 soru zevkler, çocukluk, alışkanlıklar ve küçük tuhaflıklar üzerine: “Hep neyi unutursun?”, “En işe yaramaz yeteneğin nedir?” gibi. Aşk hayatı, para ya da sır isteyen soru yoktur. Bu yüzden iş arkadaşlarıyla, kuzenlerle ya da yeni tanışan bir grupla çekinmeden oynanır.',
          'Daha yakın bir grupta heyecan arıyorsanız kendi sorularınızı ekleyin. Kural basit olsun: sorduğunuz soruyu siz de cevaplayabilmelisiniz.',
        ],
      },
      {
        title: 'Oyun dışında kullanım',
        body: [
          {
            list: [
              'Toplantıya başlarken herkesin aynı soruyu tek cümleyle cevaplaması',
              'Uzun araba yolculuğunda sıkılan arka koltuk',
              'Dil öğrenirken konuşma pratiği: sayfayı İngilizceye alıp aynı soruları kullanın',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Çark aynı soruyu iki kez sorabilir mi?',
        a: 'Evet, çünkü bu sayfada çıkan soru çarkta kalır. Tekrar istemiyorsanız listeyi ana çarkta açın ve sorulan soruyu her turdan sonra çıkarın.',
      },
      {
        q: 'Cesaret soruları nerede?',
        a: 'Bu sayfa yalnızca doğruluk soruları içindir. Sıra gelince doğruluk mu cesaret mi çıkacağını “Doğruluk mu Cesaret mi?” sayfasındaki çark söyler.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'Rules of the game',
        body: [
          {
            steps: [
              'Sit in a circle and let the first player spin.',
              'Read the question aloud; the person who spun answers it.',
              'Everyone may pass once. The second time, the player on the right chooses the question.',
              'Hand the phone or laptop to the left.',
            ],
          },
          'It flows best with four to eight players. If there are more of you, split into two groups, or the wait gets long.',
        ],
      },
      {
        title: 'Why the questions are light',
        body: [
          'The 30 questions are about tastes, childhood, habits and small oddities, such as “What do you always forget?” or “What is your most useless talent?”. None of them asks about love life, money or secrets, so you can play with colleagues, cousins or people who have just met.',
          'In a closer group you may want more of a thrill. Add your own questions, with one simple rule: only ask what you would answer yourself.',
        ],
      },
      {
        title: 'Not only for parties',
        body: [
          {
            list: [
              'Opening a meeting, with everyone answering the same question in one sentence',
              'A bored back seat on a long drive',
              'Speaking practice in a new language: switch the page to the language you are learning and use the same questions',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Can the wheel ask the same question twice?',
        a: 'Yes, because on this page a question stays on the wheel. To avoid repeats, open the list in the main wheel and remove each question after its turn.',
      },
      {
        q: 'Where are the dares?',
        a: 'This page is only for truth questions. The wheel on the page “Truth or dare?” tells you which of the two it is when your turn comes.',
      },
    ],
  },
};

export default guide;
