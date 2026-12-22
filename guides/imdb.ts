import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: '250 filmlik çark nasıl okunur?',
        body: [
          'Bu kadar çok dilimde yazılar okunmayacağı için çarkın üstünde film adı görünmez. Çark durunca seçilen filmin adı sonuç kutusunda yazar. Her filmin şansı 250’de 1’dir; birinci sıradaki filmle 250’nci arasında fark yoktur.',
          'Listeyi kutunun içinde kaydırarak okuyabilirsiniz. Numaralar listedeki sırayı gösterir, yani 1 numara en yüksek puanlı filmdir.',
        ],
      },
      {
        title: 'Listeyi bir izleme hedefine çevirin',
        body: [
          {
            steps: [
              '“Bu listeyi çarkta düzenleyin” ile 250 filmi ana çarkta açın.',
              'İzlediklerinizi silin. Hepsini bir oturuşta ayıklamak zorunda değilsiniz.',
              'Çarka “İzlenecekler” gibi bir ad verip Çarklarım’a kaydedin.',
              'Her izlediğiniz filmi sonuç penceresinden listeden çıkarın ve çarkı yeniden kaydedin.',
            ],
          },
          'Haftada bir film izleyen biri listeyi beş yıla yakın sürede bitirir. Haftada iki film bu süreyi yarıya indirir.',
        ],
      },
      {
        title: 'Listeye nasıl bakmalı?',
        body: [
          'Sıralama izleyicilerin verdiği puanlardan oluşur. Bu yüzden eski klasiklerle yeni gişe filmleri yan yana durur ve sıra zamanla değişir. Bizdeki liste Aralık 2026 tarihlidir; bugünkü sırayı görmek isterseniz IMDb’nin kendi sayfasına bakın.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kurala’nın IMDb ile bir bağlantısı var mı?',
        a: 'Hayır. Kurala, IMDb’nin bir hizmeti değildir; yalnızca herkese açık listedeki film adlarını kullanır.',
      },
      {
        q: 'Çarka film ekleyebilir miyim?',
        a: 'Çark en çok 250 seçenek alır ve bu liste onu doldurur. Yeni bir film eklemek için önce birini silmeniz gerekir.',
      },
      {
        q: 'Film adları neden Türkçe değil?',
        a: 'Adlar IMDb’deki uluslararası biçimiyle yazıldı. Böylece filmi hangi platformda ararsanız arayın aynı adla bulursunuz.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'Reading a wheel with 250 films',
        body: [
          'With so many slices the labels would be too small to read, so the wheel shows none. When it stops, the title appears in the result box. Every film has a chance of 1 in 250; first place and 250th place are treated the same.',
          'Scroll inside the box to read the list. The numbers are the places on the chart, so number 1 is the highest rated.',
        ],
      },
      {
        title: 'Turn the chart into a watching project',
        body: [
          {
            steps: [
              'Open the 250 films in the main wheel with “Edit this list in the wheel”.',
              'Delete the ones you have seen. You don’t have to go through them all at once.',
              'Call the wheel something like “To watch” and save it under My wheels.',
              'After each film, remove it in the result window and save the wheel again.',
            ],
          },
          'At one film a week it takes almost five years to see them all. At two a week, half that.',
        ],
      },
      {
        title: 'What the ranking means',
        body: [
          'The order comes from ratings given by viewers. That is why old classics stand next to recent blockbusters, and why the places shift over time. Our copy is from December 2026; for today’s order, look at IMDb’s own page.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is Kurala connected with IMDb?',
        a: 'No. Kurala is not an IMDb service; it only uses the titles from the public chart.',
      },
      {
        q: 'Can I add a film to the wheel?',
        a: 'The wheel takes 250 options and this list fills it. Delete one film first to make room for another.',
      },
      {
        q: 'Why are some titles not in their original language?',
        a: 'They are written the way the international chart shows them, which is also the name most streaming services find them by.',
      },
    ],
  },
};

export default guide;
