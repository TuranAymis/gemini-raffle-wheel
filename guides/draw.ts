import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Kura nasıl çekilir?',
        body: [
          {
            steps: [
              'Katılımcıları her satıra bir ad gelecek şekilde yapıştırın ya da CSV, TXT veya Excel dosyasından alın.',
              'Kuraya katılan kişi sayısını kontrol edin. Tekrar eden satırlar silindiyse kaç satır olduğu orada yazar.',
              'Asıl ve yedek kazanan sayısını girin. Her biri için en fazla 50 kişi seçebilirsiniz.',
              'Kurayı çekin, sonra sonuç kartını paylaşın ya da sonucu metin olarak kopyalayın.',
            ],
          },
          'Bir kurada 10.000 satıra kadar yer vardır. Çarklarım’da kayıtlı bir listeniz varsa onu da tek dokunuşla buraya alabilirsiniz.',
        ],
      },
      {
        title: 'Sosyal medya çekilişi için hazırlık',
        body: [
          'Çekilişin güven vermesi, kuradan önce yapılanlara bağlıdır:',
          {
            list: [
              'Son katılım saatini, kazanan ve yedek sayısını duyuruda baştan yazın.',
              'Süre dolunca katılımcı listesini bir kez alın ve sonradan ad eklemeyin.',
              'Bir kişi birden çok yorum yazabiliyorsa bunun ek şans verip vermeyeceğine önceden karar verin.',
              'Kurayı ekran kaydı alarak çekin ve sonuç kartını duyurunun altında paylaşın.',
            ],
          },
          'Kurala yorumları kendisi toplamaz; katılımcı listesini siz getirirsiniz.',
        ],
      },
      {
        title: 'Tekrar eden adlar: silinsin mi, kalsın mı?',
        body: [
          'Ayar açıkken herkes bir kez sayılır. Kapatırsanız üç kez yazılan bir adın şansı, bir kez yazılanın üç katı olur. Bu, “her arkadaş etiketi bir hak” gibi çekilişler içindir. İki durumda da bir kişi yalnızca bir kez kazanır.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kurayı yeniden çekersem ilk sonuç kaybolur mu?',
        a: 'Yeni sonuç eskisinin yerine geçer, ama çıkan bildirimden önceki sonucu geri alabilirsiniz. Güven için kurayı bir kez çekmek en iyisidir.',
      },
      {
        q: 'Okulda ya da iş yerinde de kullanabilir miyim?',
        a: 'Evet. Nöbet, sunum sırası ya da sınırlı sayıda bilet dağıtımı için uygundur. 50 kişiye kadar bir grubu sıraya koymak isterseniz asıl kazanan sayısını kişi sayısı kadar yapın; adlar çekildiği sırayla yazar.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'How to draw names',
        body: [
          {
            steps: [
              'Paste the entries, one name per line, or import them from a CSV, TXT or Excel file.',
              'Check the number of people in the draw. If repeated lines were removed, the number of lines is shown there.',
              'Enter how many winners and reserves you need, up to 50 of each.',
              'Draw, then share the result card or copy the result as text.',
            ],
          },
          'One draw takes up to 10,000 lines. If you have a list saved under My wheels, you can bring it here with one tap.',
        ],
      },
      {
        title: 'Preparing a social media giveaway',
        body: [
          'Whether people trust a giveaway depends on what happens before the draw:',
          {
            list: [
              'Say in the announcement when entries close and how many winners and reserves there will be.',
              'Take the list of entries once, when time is up, and add nobody afterwards.',
              'If one person can comment several times, decide beforehand whether that gives extra chances.',
              'Record your screen during the draw and post the result card under the announcement.',
            ],
          },
          'Kurala does not collect the comments for you; you bring the list of entries.',
        ],
      },
      {
        title: 'Repeated names: remove them or keep them?',
        body: [
          'With the setting on, everybody counts once. Turn it off, and a name written three times has three times the chance of a name written once. That is meant for giveaways where, say, every tagged friend is another entry. Either way, one person can win only once.',
        ],
      },
    ],
    faq: [
      {
        q: 'If I draw again, is the first result lost?',
        a: 'The new result takes its place, but you can bring the earlier one back from the message that appears. For the sake of trust, it is best to draw only once.',
      },
      {
        q: 'Is it useful at school or at work, too?',
        a: 'Yes: for rotas, the order of presentations or a small number of tickets. To put a group of up to 50 people in order, set the number of winners to the number of people; the names are listed in the order they were drawn.',
      },
    ],
  },
};

export default guide;
