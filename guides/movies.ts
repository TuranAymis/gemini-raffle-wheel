import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Film gecesi için çarkı kullanmak',
        body: [
          'Herkesin izlediği filmleri baştan ayıklarsanız çark işe yarar. Listeyi ana çarkta açın, izlediklerinizi silin, sonra herkes bir film eklesin. Çark dönünce karar verilmiş olur; tartışma film başlamadan biter.',
          {
            steps: [
              'Burada bir kez çevirip çıkana bakın.',
              'Beğenmediyseniz grubun bir “veto” hakkı olsun ve yeniden çevirin.',
              'İkinci gelen film izlenir. Üçüncü tur yoktur, yoksa gece çark çevirmekle geçer.',
            ],
          },
        ],
      },
      {
        title: 'Listede neler var?',
        body: [
          {
            list: [
              '**Çocuklarla:** Toy Story, Up, Coco, WALL·E, Ratatouille, The Lion King, Shrek ve Spirited Away canlandırma filmleridir.',
              '**Yerli:** Eşkıya, Hababam Sınıfı, Babam ve Oğlum, Neşeli Günler.',
              '**İngilizce dışında:** Amélie ve The Intouchables Fransızca, Parasite Korece, Life Is Beautiful İtalyancadır.',
              '**Kafa yoran:** Inception, Interstellar, The Prestige, The Matrix.',
            ],
          },
          'Süreye de bakın: The Green Mile üç saati aşar, Interstellar üç saate yaklaşır. Hafta içi bir akşamda Toy Story ya da WALL·E bir buçuk saat civarında biter.',
        ],
      },
    ],
    faq: [
      {
        q: 'Filmler nereden izlenir?',
        a: 'Sayfa film göstermez ve yayın yeri bildirmez. Hangi platformda olduğu ülkeye ve zamana göre değiştiği için filmin adını kendi platformunuzda aratın.',
      },
      {
        q: 'Bütün filmler her yaşa uygun mu?',
        a: 'Hayır. The Dark Knight, Gladiator, Parasite ve Whiplash gibi filmler yetişkinler içindir. Çocuklarla izleyecekseniz önce yaş sınırına bakın.',
      },
      {
        q: 'Daha uzun bir liste var mı?',
        a: 'Evet, IMDb Top 250 sayfasında 250 film var. Buradaki 30 film daha kısa sürede seçim yapmanız için seçildi.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'Using the wheel on movie night',
        body: [
          'The wheel works best once the films everyone has seen are out of the way. Open the list in the main wheel, delete those, and let each person add one of their own. After the spin the matter is settled before the popcorn is cold.',
          {
            steps: [
              'Spin once here and see what comes up.',
              'If nobody likes it, the group has a single veto: spin again.',
              'Watch the second film, whatever it is. There is no third round, or you’ll spend the evening spinning.',
            ],
          },
        ],
      },
      {
        title: 'What is on the list?',
        body: [
          {
            list: [
              '**With children:** Toy Story, Up, Coco, WALL·E, Ratatouille, The Lion King, Shrek and Spirited Away are animated.',
              '**From Turkey:** Eşkıya, Hababam Sınıfı, Babam ve Oğlum, Neşeli Günler.',
              '**Not in English:** Amélie and The Intouchables are French, Parasite is Korean, Life Is Beautiful is Italian.',
              '**To puzzle over:** Inception, Interstellar, The Prestige, The Matrix.',
            ],
          },
          'Check the running time, too: The Green Mile is over three hours and Interstellar close to it. On a weeknight, Toy Story or WALL·E is done in about an hour and a half.',
        ],
      },
    ],
    faq: [
      {
        q: 'Where can I watch these films?',
        a: 'This page doesn’t show films or say where they are streamed. That changes by country and over time, so search for the title on the service you use.',
      },
      {
        q: 'Are they all suitable for children?',
        a: 'No. The Dark Knight, Gladiator, Parasite and Whiplash, for example, are for grown-ups. Check the age rating before you watch with children.',
      },
      {
        q: 'Is there a longer list?',
        a: 'Yes, the IMDb Top 250 page has 250 films. The 30 here are meant for a quicker choice.',
      },
    ],
  },
};

export default guide;
