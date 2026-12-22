import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Asıl oyun “neden” sorusunda',
        body: [
          'Ya bunu ya şunu oyununda doğru cevap yoktur. Eğlence, seçiminizi savunurken başlar.',
          {
            steps: [
              'Biri çarkı çevirir ve ikilemi okur.',
              'Üçe kadar sayılır, herkes aynı anda seçimini söyler. Böylece kimse başkasını beklemez.',
              'Azınlıkta kalanlar önce konuşur ve nedenini anlatır.',
              'Fikrini değiştiren olursa ikna edene bir puan yazılır.',
            ],
          },
        ],
      },
      {
        title: 'Çarkta iki tür soru var',
        body: [
          {
            list: [
              '**Küçük keyifler (12 soru):** gün doğumunda piknik mi, gün batımında yürüyüş mü? Gerçek hayatta da seçebileceğiniz şeyler; birbirinizi tanımak için iyidir.',
              '**İmkânsız seçimler (12 soru):** bir gün zihin okumak mı, bir hafta geleceği görmek mi? Hayal gücünü çalıştırır, çocuklar bayılır.',
            ],
          },
          'İki tür aynı çarkta karışık döner. Yalnızca birini istiyorsanız ana çarktaki Hazır Şablonlar’da ayrı ayrı bulabilirsiniz.',
        ],
      },
      {
        title: 'Nerede oynanır?',
        body: [
          'Yolculukta tek telefonla oynanabildiği için arabada ve otobüste rahattır. Sınıfta öğrenciler seçtikleri tarafa göre sınıfın iki köşesine geçebilir; sonra her köşe bir cümleyle kendini savunur. Yabancı dil dersinde sayfayı o dile alırsanız hem okuma hem konuşma alıştırması olur.',
        ],
      },
    ],
    faq: [
      {
        q: 'İkisini de istemiyorsam?',
        a: 'Oyunun tek kuralı birini seçmektir. “İkisi de” ya da “hiçbiri” diyen kişi bir sonraki soruyu ilk cevaplayan olur.',
      },
      {
        q: 'Kendi ikilemlerimi ekleyebilir miyim?',
        a: 'Evet. Listeyi ana çarkta açıp yeni seçenek olarak yazın. Bir seçenek 60 karaktere kadar olur, bu yüzden soruyu kısa tutun: “Dağ mı, deniz mi?” gibi.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'The fun is in the “why”',
        body: [
          'Would you rather has no right answers. It gets good when you have to defend your choice.',
          {
            steps: [
              'Someone spins the wheel and reads out the two options.',
              'Count to three and have everyone say their choice at the same time, so nobody waits for the others.',
              'Whoever is in the minority speaks first and explains.',
              'If somebody changes their mind, the person who convinced them scores a point.',
            ],
          },
        ],
      },
      {
        title: 'Two kinds of question on one wheel',
        body: [
          {
            list: [
              '**Small joys (12 questions):** a sunrise picnic or a sunset walk? Things you could really choose, good for getting to know each other.',
              '**Impossible choices (12 questions):** read minds for a day or see the future for a week? Food for the imagination, and a favourite with children.',
            ],
          },
          'They are mixed on this wheel. If you want only one kind, you’ll find them as two separate lists under Ready-made lists on the main wheel.',
        ],
      },
      {
        title: 'Where to play it',
        body: [
          'One phone is enough, which makes it a good game for the car or the bus. In class, pupils can walk to one of two corners depending on their choice, and each corner defends itself in one sentence. In a language lesson, switch the page to that language and it becomes reading and speaking practice.',
        ],
      },
    ],
    faq: [
      {
        q: 'What if I don’t want either?',
        a: 'Choosing one is the only rule. Anyone who says “both” or “neither” has to answer the next question first.',
      },
      {
        q: 'Can I add my own?',
        a: 'Yes. Open the list in the main wheel and type a new option. An option can have up to 60 characters, so keep it short: “Mountains or sea?”.',
      },
    ],
  },
};

export default guide;
