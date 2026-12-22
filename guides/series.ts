import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Yeni diziye böyle başlayın',
        body: [
          'Dizi seçmek film seçmekten zordur, çünkü haftalarınızı ayırırsınız. Çarkı şöyle kullanın: çıkan dizinin yalnızca ilk iki bölümünü izleyin. İkisinden sonra merak etmiyorsanız bırakın ve yeniden çevirin. Böylece hiçbir seçim uzun bir söz vermek anlamına gelmez.',
          {
            steps: [
              'Listeye bakın, zaten bitirdiğiniz diziler çıkarsa saymayın.',
              'Çarkı çevirin, dizinin platformunuzda olup olmadığını kontrol edin.',
              'Birlikte izliyorsanız iki bölüm kuralını baştan konuşun.',
            ],
          },
        ],
      },
      {
        title: 'Ayırabildiğiniz zamana göre',
        body: [
          {
            list: [
              '**Bir hafta sonu:** Chernobyl beş bölümde biter.',
              '**Yemek arası:** Friends, The Office, Brooklyn Nine-Nine, Parks and Recreation ve The Good Place bölümleri yirmi dakika civarındadır.',
              '**Bölüm bölüm:** Black Mirror ile Love, Death & Robots’ta her bölüm ayrı bir hikâyedir, sırayla izlemek gerekmez.',
              '**Dikkat isteyenler:** Dark, Severance ve Fargo’yu telefona bakarken izlemeyin.',
              '**Yerli diziler:** Leyla ile Mecnun, Behzat Ç., Şahsiyet, Avrupa Yakası, Ezel.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'Listede kaç dizi var?',
        a: '30 dizi var ve her birinin çıkma şansı eşittir. Beşi Türkiye yapımıdır.',
      },
      {
        q: 'Çocuklarla izlenecek diziler hangileri?',
        a: 'Bu liste yetişkinler düşünülerek hazırlandı. Game of Thrones, Narcos ve The Haunting of Hill House gibi diziler çocuklara uygun değildir; başlamadan yaş sınırına bakın.',
      },
      {
        q: 'Başladığım diziyi listeden çıkarabilir miyim?',
        a: 'Evet. Listeyi ana çarkta açın, çıkan diziyi sonuç penceresinden silin ve çarkı kaydedin. Bir sonraki dizi için aynı çarkı kullanırsınız.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'A gentle way into a new series',
        body: [
          'Choosing a series is harder than choosing a film, because it takes weeks. So let the wheel pick, but promise it only two episodes. If you aren’t curious after those, drop it and spin again. No choice has to be a long commitment.',
          {
            steps: [
              'Look through the list and agree that series you have already finished don’t count.',
              'Spin, then check that the series is on a service you have.',
              'If you watch with someone, agree on the two-episode rule first.',
            ],
          },
        ],
      },
      {
        title: 'By the time you have',
        body: [
          {
            list: [
              '**One weekend:** Chernobyl is over in five episodes.',
              '**Over dinner:** episodes of Friends, The Office, Brooklyn Nine-Nine, Parks and Recreation and The Good Place are around twenty minutes.',
              '**One at a time:** in Black Mirror and in Love, Death & Robots every episode is its own story, so the order doesn’t matter.',
              '**With your full attention:** Dark, Severance and Fargo are not for watching with a phone in your hand.',
              '**From Turkey:** Leyla ile Mecnun, Behzat Ç., Şahsiyet, Avrupa Yakası, Ezel.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: 'How many series are on the list?',
        a: 'There are 30, each with the same chance. Five of them were made in Turkey.',
      },
      {
        q: 'Which ones can we watch with children?',
        a: 'The list was put together with adults in mind. Game of Thrones, Narcos and The Haunting of Hill House, for example, are not for children; check the age rating before you start.',
      },
      {
        q: 'Can I take off a series once I have started it?',
        a: 'Yes. Open the list in the main wheel, remove the series in the result window and save the wheel. It is ready for the next time you need something to watch.',
      },
    ],
  },
};

export default guide;
