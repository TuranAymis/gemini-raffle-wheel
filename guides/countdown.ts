import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Sayacı kurma',
        body: [
          {
            steps: [
              'Hazır sürelerden birine dokunun (1, 3, 5, 10, 15 ya da 30 dakika) veya saat, dakika ve saniyeyi kendiniz yazın.',
              '“Başlat”a basın. Ara vermeniz gerekirse “Duraklat” kalan süreyi tutar.',
              'Süre dolunca ekranda “Süre doldu!” yazar ve ses çalar.',
            ],
          },
          'Süreyi değiştirmek için önce sıfırlayın; sayaç çalışırken alanlar kilitlidir. En uzun süre 23 saat 59 dakika 59 saniyedir.',
        ],
      },
      {
        title: 'Ne için kaç dakika?',
        body: [
          {
            list: [
              '**Odaklanarak çalışmak:** 25 dakika iş, 5 dakika ara. Dört turdan sonra daha uzun bir ara verin.',
              '**Sunum provası:** size verilen sürenin iki dakika eksiğini kurun; sorulara yer kalır.',
              '**Sınıf etkinliği:** ekranı yansıtın, öğrenciler kalan süreyi uzaktan okusun.',
              '**Çocukla diş fırçalama:** 2 dakika.',
              '**Kelime ve çizim oyunları:** tur başına 1 dakika.',
            ],
          },
        ],
      },
      {
        title: 'Sesi kaçırmamak için',
        body: [
          'Başlamadan önce cihazın sesini açın ve telefonu sessizden çıkarın. Ekranın kapanmasını önlemek için telefonun ekran süresini uzatın. Başka bir sekmede çalışacaksanız kalan süreyi sekmenin adından izleyebilirsiniz.',
          'İlaç saati, ocaktaki yemek ya da uyanma gibi kaçırılmaması gereken işlerde telefonun kendi alarmını kurun. Web sayfası ekran kapanınca durabilir.',
        ],
      },
    ],
    faq: [
      {
        q: 'Sayaç geri mi kalır, ileri mi gider?',
        a: 'Hayır. Kalan süre her an cihazın saatinden hesaplanır. Sekme arkadayken görüntü seyrek yenilense de geri döndüğünüzde doğru süreyi görürsünüz.',
      },
      {
        q: 'Belli bir tarihe kaç gün kaldığını gösterir mi?',
        a: 'Hayır, bu sayfa bir günden kısa süreler içindir. Yılbaşı ya da tatil gibi bir tarihe gün saymaz.',
      },
      {
        q: 'Süre dolmadan sayfayı yenilersem ne olur?',
        a: 'Sayaç silinir ve sayfa yeniden 5 dakikayla açılır. Uzun bir süre kurduysanız sekmeyi kapatmayın.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'Setting the timer',
        body: [
          {
            steps: [
              'Tap one of the ready times (1, 3, 5, 10, 15 or 30 minutes), or type the hours, minutes and seconds yourself.',
              'Press “Start”. If you are interrupted, “Pause” keeps the time that is left.',
              'When the time runs out, the page says “Time’s up!” and plays a sound.',
            ],
          },
          'Reset it before you change the time; the fields are locked while it runs. The longest time is 23 hours, 59 minutes and 59 seconds.',
        ],
      },
      {
        title: 'How many minutes for what?',
        body: [
          {
            list: [
              '**Focused work:** 25 minutes of work, 5 minutes off. After four rounds, take a longer break.',
              '**Rehearsing a talk:** set two minutes less than you are given, which leaves room for questions.',
              '**Classroom activities:** show the page on the big screen so everyone can read the time from their seat.',
              '**Brushing teeth with a child:** 2 minutes.',
              '**Word and drawing games:** 1 minute a turn.',
            ],
          },
        ],
      },
      {
        title: 'So you don’t miss the sound',
        body: [
          'Turn up the volume and take the phone off silent before you start. Set the screen to stay on longer so it doesn’t go dark. If you work in another tab, the time left is in the name of this one.',
          'For anything you must not miss, such as medicine, food on the stove or waking up, use the alarm of your phone. A web page can stop when the screen turns off.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does the timer run slow or fast?',
        a: 'No. The time left is always worked out from the clock of your device. Even if a tab in the background is redrawn less often, the time is right when you come back.',
      },
      {
        q: 'Can it count the days to a date?',
        a: 'No, this page is for times shorter than a day. It does not count down to New Year or a holiday.',
      },
      {
        q: 'What if I reload the page before the time is up?',
        a: 'The countdown is gone and the page opens with 5 minutes again. Keep the tab open for a long countdown.',
      },
    ],
  },
};

export default guide;
