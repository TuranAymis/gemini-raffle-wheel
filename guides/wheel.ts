import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Kendi çarkınızı nasıl hazırlarsınız?',
        body: [
          {
            steps: [
              'Seçenekleri tek tek yazın ya da CSV, TXT veya Excel dosyasından alın. Dosyada ilk sütundaki adlar okunur.',
              'İsterseniz çarkın üstüne bir başlık yazın, örneğin “Bu hafta bulaşık kimde?”.',
              'Döndür düğmesine ya da bilgisayarda Space tuşuna basın.',
              'Sonuç penceresinde kazananı listeden çıkarın, yeniden çevirin ya da sonucu kopyalayın.',
            ],
          },
          'Çark 250 seçeneğe kadar alır. Seçenek sayısı arttıkça dilimler incelir; çok kalabalık listelerde yazılar gizlenir ama kazanan sonuç penceresinde açıkça yazar.',
        ],
      },
      {
        title: 'Çark hangi işlere yarar?',
        body: [
          {
            list: [
              '**Sınıfta:** öğrenci adlarını ekleyin, tahtaya kalkanı her turdan sonra listeden çıkarın. Böylece herkese sıra gelir.',
              '**Evde:** ev işlerini yazın, herkes bir kez çevirsin. Kimse “hep bana çıkıyor” diyemez; sonuçlar geçmişte durur.',
              '**İş yerinde:** toplantıyı kimin açacağını ya da öğle yemeğinin nerede yeneceğini çarka bırakın.',
              '**Oyun gecesinde:** oyuncuları sıraya koyun ya da sıradaki oyunu seçin.',
            ],
          },
          'Aynı çarkı her hafta kullanacaksanız ona bir ad verip Çarklarım’a kaydedin. Başkasıyla kullanmak için Paylaş düğmesindeki bağlantıyı gönderin; açan kişi listenin kendi kopyasıyla devam eder.',
        ],
      },
      {
        title: 'Çark mı, kura mı?',
        body: [
          'Çark birkaç seçenek arasında, herkesin gözü önünde karar vermek için iyidir. Yüzlerce katılımcısı olan ve yedek kazanan isteyen bir çekiliş için Kura Çekme sayfası daha uygundur: listeyi olduğu gibi yapıştırır, asılları ve yedekleri tek seferde çekersiniz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Bir seçeneğin şansını artırabilir miyim?',
        a: 'Hayır. Her seçenek listede bir kez yer alır ve bütün dilimler eşittir. Seçenek başına düşen şans çarkın altında yüzde olarak yazar.',
      },
      {
        q: 'Sayfayı kapatırsam listem silinir mi?',
        a: 'Silinmez. Liste, başlık ve son 50 sonuç bu tarayıcıda durur. Tarayıcının site verilerini temizlerseniz ya da gizli pencere kullanırsanız kaybolur.',
      },
      {
        q: 'Yanlışlıkla sildiğim bir seçeneği geri alabilir miyim?',
        a: 'Evet. Silince ekranın altında çıkan bildirimdeki Geri al düğmesine basın.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'How to set up your own wheel',
        body: [
          {
            steps: [
              'Type the options one by one, or import them from a CSV, TXT or Excel file. The names in the first column are read.',
              'If you like, write a title over the wheel, such as “Who does the dishes this week?”.',
              'Press Spin, or the Space key on a computer.',
              'In the result window you can remove the winner from the list, spin again or copy the result.',
            ],
          },
          'The wheel takes up to 250 options. The more there are, the thinner the slices get; on very long lists the labels are hidden, but the winner is always written out in the result window.',
        ],
      },
      {
        title: 'What people use a wheel for',
        body: [
          {
            list: [
              '**In class:** add the pupils’ names and remove each one after their turn, so everybody gets to the board once.',
              '**At home:** put the chores on the wheel and let everyone spin. The past results settle any argument about who did what.',
              '**At work:** let the wheel choose who opens the meeting or where the team has lunch.',
              '**On game night:** decide the order of the players, or the next game.',
            ],
          },
          'If you need the same wheel every week, give it a name and save it under My wheels. To use it with someone else, send the link from the Share button; the person who opens it carries on with a copy of their own.',
        ],
      },
      {
        title: 'Wheel or name draw?',
        body: [
          'A wheel is good for deciding between a few options while everyone watches. For a giveaway with hundreds of entries and reserve winners, the name draw suits better: paste the whole list and draw the winners and the reserves in one go.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I give one option a better chance?',
        a: 'No. Every option is on the list once and all slices are equal. The chance of each option is shown as a percentage under the wheel.',
      },
      {
        q: 'Is my list gone when I close the page?',
        a: 'No. The list, its title and the last 50 results stay in this browser. They are lost if you clear the site’s data or use a private window.',
      },
      {
        q: 'Can I bring back an option I deleted by mistake?',
        a: 'Yes. Press Undo in the message that appears at the bottom of the screen after you delete it.',
      },
    ],
  },
};

export default guide;
