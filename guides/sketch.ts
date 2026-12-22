import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Tek başınıza: günde bir çizim',
        body: [
          'Boş sayfanın karşısında ne çizeceğini düşünmek, çizmekten uzun sürebilir. Çark bu kısmı üstlenir.',
          {
            steps: [
              'Çarkı çevirin, çıkan nesneyi değiştirmeden kabul edin.',
              'Beş dakikaya bir sayaç kurun ve silgi kullanmadan çizin.',
              'Aynı nesneyi bir kez daha, bu sefer gerçeğine ya da bir fotoğrafına bakarak çizin.',
              'İki çizimi yan yana koyun: gözünüzün neyi atladığını orada görürsünüz.',
            ],
          },
        ],
      },
      {
        title: 'Birlikte: çiz ve tahmin et',
        body: [
          'Çizen kişi çarkı gizlice çevirir ve çizmeye başlar. Harf, rakam ve konuşmak yasaktır. İlk bilen de çizen de birer puan alır, böylece çizen anlaşılır çizmeye çalışır. Çizen her turda değişir.',
          'Kâğıt yerine sınıf tahtası, buğulu cam ya da kumsal da olur.',
        ],
      },
      {
        title: 'Listeyi zorlaştırmanın yolları',
        body: [
          {
            list: [
              'Çizimi tek çizgiyle, kalemi kaldırmadan yapın.',
              'Kullanmadığınız elinizle çizin.',
              'İki kez çevirin ve iki nesneyi birleştirin: kaktüs biçiminde bir gitar gibi.',
              'Nesneyi bir çocuk kitabı kahramanına dönüştürün; şemsiyenin de kolları olabilir.',
            ],
          },
          'Listedeki 30 nesnenin çoğu birkaç temel şekilden oluşur. Mum, anahtar ve çadır kolaydır; bisiklet, yel değirmeni ve gitar daha çok dikkat ister.',
        ],
      },
    ],
    faq: [
      {
        q: 'Sayfada çizim yapabilir miyim?',
        a: 'Hayır. Sayfa yalnızca ne çizeceğinizi söyler; çizim için kâğıt ya da kendi çizim uygulamanızı kullanın.',
      },
      {
        q: 'Küçük çocuklar için uygun mu?',
        a: 'Evet, listede yalnızca gündelik nesneler var. Okuma bilmeyen çocuklara çıkan sözcüğü siz okuyun.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'On your own: one drawing a day',
        body: [
          'Facing an empty page, deciding what to draw can take longer than drawing it. Leave that part to the wheel.',
          {
            steps: [
              'Spin and take what you get, without changing it.',
              'Set a timer for five minutes and draw without an eraser.',
              'Draw the same thing again, this time looking at a real one or a photo.',
              'Put the two side by side and see what your eye had missed.',
            ],
          },
        ],
      },
      {
        title: 'Together: draw and guess',
        body: [
          'The person drawing spins in secret and begins. Letters, numbers and talking are not allowed. Both the first to guess and the one who drew it score a point, so it pays to draw clearly. A new person draws every round.',
          'Instead of paper you can use a blackboard, a steamed-up window or the sand on a beach.',
        ],
      },
      {
        title: 'Ways to make it harder',
        body: [
          {
            list: [
              'Draw it in one line, without lifting the pen.',
              'Use the hand you don’t write with.',
              'Spin twice and combine the two: a guitar in the shape of a cactus.',
              'Turn the object into a character for a picture book; an umbrella can have arms, too.',
            ],
          },
          'Most of the 30 objects are made of a few basic shapes. A candle, a key and a tent are easy; a bicycle, a windmill and a guitar need more attention.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I draw on this page?',
        a: 'No. It only tells you what to draw; use paper or your own drawing app.',
      },
      {
        q: 'Is it suitable for small children?',
        a: 'Yes, the list has only everyday objects. Read the word aloud to children who can’t read yet.',
      },
    ],
  },
};

export default guide;
