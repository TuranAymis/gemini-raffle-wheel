import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Zarları nasıl atarsınız?',
        body: [
          {
            steps: [
              'Üstteki sıradan zar sayısını seçin. Sayfa iki zarla açılır.',
              '“Zarları at”a basın. Her basışta bütün zarlar yeniden atılır.',
              'Birden çok zarda toplam, zarların altında yazar.',
            ],
          },
          'Tek bir zarı ayrı tutup ötekileri yeniden atma seçeneği yoktur. Oyununuzda bu gerekiyorsa tutacağınız zarları not edin ve kalan sayıda zar atın.',
        ],
      },
      {
        title: 'Hangi oyunda kaç zar?',
        body: [
          {
            list: [
              '**1 zar:** kızma birader, yılanlar ve merdivenler',
              '**2 zar:** tavla ve emlak alıp satılan kutu oyunları',
              '**5 zar:** beş zarla kombinasyon yapılan oyunlar',
              '**6 zar:** kalabalık masada herkese birer zar atıp en yükseğe bakmak için',
            ],
          },
          'Kutudaki zar kaybolduğunda telefonu masanın ortasına koymak yeterlidir. Zarlar büyük çizilir, karşıdaki de okur.',
        ],
      },
      {
        title: 'İki zarda hangi toplam ne sıklıkta gelir?',
        body: [
          'İki zarın 36 farklı gelişi vardır:',
          {
            list: [
              '7 toplamı 36’da 6 kez gelir, en sık görülen budur.',
              '6 ve 8 toplamı 36’da 5’er kez gelir.',
              '2 ve 12 toplamı 36’da yalnızca birer kez gelir.',
              'Zarlardan en az birinin 6 olma olasılığı 36’da 11’dir, yani üçte birden biraz az.',
            ],
          },
          'Tavlada çift atma olasılığı da bu tablodan çıkar: 36 gelişin 6’sı çifttir, yani altıda bir.',
        ],
      },
    ],
    faq: [
      {
        q: 'Altıdan çok yüzü olan zar var mı?',
        a: 'Burada yalnızca altı yüzlü zar var. 20 yüzlü zar için Rastgele Sayı sayfasında 1 ile 20 arasını seçin.',
      },
      {
        q: 'Zarlar gerçekten rastgele mi?',
        a: 'Evet. Her zar tarayıcınızın güvenli rastgele sayılarıyla ayrı ayrı seçilir; önceki atış sonrakini etkilemez.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'How to roll',
        body: [
          {
            steps: [
              'Choose the number of dice in the row at the top. The page starts with two.',
              'Press “Roll”. Every press rolls all the dice again.',
              'With more than one die, the total is written under them.',
            ],
          },
          'You can’t hold one die and roll the others again. If your game needs that, note the dice you keep and roll the number that is left.',
        ],
      },
      {
        title: 'How many dice for which game?',
        body: [
          {
            list: [
              '**1 die:** ludo, snakes and ladders',
              '**2 dice:** backgammon, and board games where you buy and sell property',
              '**5 dice:** games where you collect combinations with five dice',
              '**6 dice:** one for each person at a full table, highest number starts',
            ],
          },
          'When the die from the box has gone missing, put a phone in the middle of the table. The dice are drawn large, so the player opposite can read them, too.',
        ],
      },
      {
        title: 'How often does each total come up with two dice?',
        body: [
          'Two dice can land in 36 different ways:',
          {
            list: [
              'A total of 7 comes up in 6 of the 36, more than any other.',
              'Totals of 6 and 8 come up in 5 each.',
              'Totals of 2 and 12 come up in only 1 each.',
              'At least one die shows a 6 in 11 of the 36, a little less than a third.',
            ],
          },
          'The chance of a double in backgammon follows from the same count: 6 of the 36 are doubles, one roll in six.',
        ],
      },
    ],
    faq: [
      {
        q: 'Are there dice with more than six sides?',
        a: 'Only six-sided dice here. For a twenty-sided die, choose 1 to 20 on the random number page.',
      },
      {
        q: 'Are the rolls really random?',
        a: 'Yes. Each die is picked on its own with your browser’s secure random numbers, and one roll does not affect the next.',
      },
    ],
  },
};

export default guide;
