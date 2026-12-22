import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Yazı tura nasıl atılır?',
        body: [
          {
            steps: [
              'Kimin yazı, kimin tura olduğunu atıştan önce söyleyin.',
              '“Parayı at” düğmesine basın ve paranın durmasını bekleyin.',
              'Çıkan yüz paranın altında yazar. Atışlarınız da ayrıca sayılır.',
            ],
          },
          'Yeni bir karara geçerken “Sayacı sıfırla” ile sayımı baştan başlatın.',
        ],
      },
      {
        title: 'İki seçeneğe karar verirken',
        body: [
          {
            list: [
              'Maçta topa kimin başlayacağı ya da hangi kalenin seçileceği',
              'Son dilim pastanın kime kalacağı',
              'Arabanın ön koltuğuna kimin oturacağı',
              'Eşit beğendiğiniz iki filmden hangisinin izleneceği',
            ],
          },
          'Para havadayken içinizden hangi yüzü istediğinize dikkat edin. Çoğu zaman asıl kararı o an verirsiniz.',
          'Tek atış fazla ani geliyorsa üç atışta iki yapanın kazandığı bir tur oynayın. İkiden çok seçenek varsa çark daha uygundur.',
        ],
      },
      {
        title: 'Üst üste beş tura gelmesi normal mi?',
        body: [
          'Evet. Beş atışın beşinin de tura gelme olasılığı 32’de 1’dir, yani uzun bir oyunda birkaç kez görmeniz şaşırtıcı olmaz. Bundan sonraki atışta şans yine yarı yarıyadır; paranın hafızası yoktur.',
          'On atışta tam beş yazı, beş tura gelmesi ise sanıldığı kadar sık değildir: yaklaşık dört denemede bir. Atış sayısı arttıkça oran yarıya yaklaşır. Sayacı kullanarak bunu kendiniz deneyebilirsiniz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Para dik gelebilir mi?',
        a: 'Bu sayfada gelmez. Her atışın yalnızca iki sonucu vardır.',
      },
      {
        q: 'Atış sayım kaydediliyor mu?',
        a: 'Hayır. Sayım bu sayfada durur; sayfayı yenileyince ya da kapatınca sıfırlanır.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'How to flip',
        body: [
          {
            steps: [
              'Say who is heads and who is tails before the flip.',
              'Press “Flip the coin” and wait for the coin to stop.',
              'The side it landed on is written under the coin, and your flips are counted.',
            ],
          },
          'When you move on to a new decision, start over with “Reset the count”.',
        ],
      },
      {
        title: 'When there are two sides to choose from',
        body: [
          {
            list: [
              'Who kicks off, or who picks the goal',
              'Who gets the last slice of cake',
              'Who sits in the front seat',
              'Which of two films you like equally to watch',
            ],
          },
          'While the coin is in the air, notice which side you are hoping for. That is often the moment you really decide.',
          'If a single flip feels too sudden, play best of three. With more than two options, a wheel is the better tool.',
        ],
      },
      {
        title: 'Is five heads in a row normal?',
        body: [
          'Yes. The chance that five flips are all heads is 1 in 32, so seeing it a few times in a long session is no surprise. The next flip is still fifty-fifty: a coin has no memory.',
          'Exactly five heads in ten flips, on the other hand, is rarer than people expect: about one try in four. The more you flip, the closer the share gets to a half. You can try it with the counter.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can the coin land on its edge?',
        a: 'Not here. Every flip has only two outcomes.',
      },
      {
        q: 'Is my count saved?',
        a: 'No. It stays on this page and starts at zero when you reload or close it.',
      },
    ],
  },
};

export default guide;
