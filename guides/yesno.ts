import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Çarka nasıl soru sorulur?',
        body: [
          {
            steps: [
              'Sorunuzu yazın ya da yalnızca aklınızdan geçirin; kutu boşken de çark döner.',
              'Kesin bir cevap istemiyorsanız “Belki” seçeneğini açın.',
              'Döndürün. Cevap, sorunuzla birlikte sonuç kutusunda görünür.',
            ],
          },
          'Soruyu değiştirirseniz eski cevap silinir, böylece cevap hep ekrandaki soruya aittir.',
        ],
      },
      {
        title: 'İyi soru, iyi cevap',
        body: [
          'Çark yalnızca evet ya da hayır diyebilir. Bu yüzden soruyu tek bir işe indirin:',
          {
            list: [
              '“Bu akşam ne yapsak?” yerine “Bu akşam sinemaya gidelim mi?”',
              '“Hangisini alsam?” yerine “Mavi olanı alayım mı?”',
              '“Spora başlasam mı?” yerine “Bugün yarım saat yürüyeyim mi?”',
            ],
          },
          'Sağlık, para ya da başka birinin hayatını ilgilendiren konuları çarka bırakmayın. Çark düşünmez, yalnızca küçük kararları hızlandırır.',
        ],
      },
      {
        title: 'Arkadaşlarla kehanet oyunu',
        body: [
          'Sırayla herkes masadaki bir kişi hakkında zararsız bir soru sorar: “Ayşe bu yaz bisiklet öğrenecek mi?” gibi. Önce herkes tahminini söyler, sonra çark döner. Doğru bilen bir puan alır; ilk beş puan yapan sonraki soruyu iki kez sorma hakkı kazanır.',
        ],
      },
    ],
    faq: [
      {
        q: '“Belki” açılınca oranlar nasıl değişiyor?',
        a: 'Çarkta iki cevap varken üçer dilimden altı dilim olur ve her cevabın şansı yüzde 50’dir. “Belki” eklenince dokuz dilim olur ve üç cevabın her biri üçte bir şans alır.',
      },
      {
        q: 'Neden evet ve hayır üçer kez yazıyor?',
        a: 'Çarkın dönüşü daha heyecanlı olsun diye. Dilimler sırayla dizildiği için şans değişmez.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'How to ask the wheel',
        body: [
          {
            steps: [
              'Type your question, or just think of it; the wheel spins with an empty box, too.',
              'If you don’t want a definite answer, turn on “Maybe”.',
              'Spin. The answer appears in the result box together with your question.',
            ],
          },
          'If you change the question, the old answer disappears, so an answer always belongs to the question on the screen.',
        ],
      },
      {
        title: 'A good question gets a useful answer',
        body: [
          'The wheel can only say yes or no, so narrow the question down to one thing:',
          {
            list: [
              'Not “What shall we do tonight?” but “Shall we go to the cinema tonight?”',
              'Not “Which one should I buy?” but “Should I take the blue one?”',
              'Not “Should I get fit?” but “Shall I walk for half an hour today?”',
            ],
          },
          'Don’t leave questions about health, money or somebody else’s life to a wheel. It does not think; it only makes small decisions quicker.',
        ],
      },
      {
        title: 'A fortune-telling game for friends',
        body: [
          'Take turns asking a harmless question about someone at the table, such as “Will Ayşe learn to ride a bike this summer?”. Everyone guesses first, then the wheel spins. A right guess is worth a point, and the first to reach five may ask the next question twice.',
        ],
      },
    ],
    faq: [
      {
        q: 'What happens to the odds with “Maybe”?',
        a: 'With two answers the wheel has six slices, three for each, so each has a 50 percent chance. With “Maybe” there are nine slices and each of the three answers has a chance of one in three.',
      },
      {
        q: 'Why are yes and no on the wheel three times?',
        a: 'To make the spin more exciting. The slices take turns around the wheel, so the odds stay the same.',
      },
    ],
  },
};

export default guide;
