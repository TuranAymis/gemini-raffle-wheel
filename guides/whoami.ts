import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Ben kimim nasıl oynanır?',
        body: [
          {
            steps: [
              'Tahmin edecek oyuncu arkasını döner, başka biri çarkı çevirir.',
              'Çıkan hayvanı ondan başka herkes görür. Ekranı kapatın ya da telefonu ters çevirin.',
              'Oyuncu yalnızca evet ya da hayırla cevaplanabilecek sorular sorar: “Uçabiliyor muyum?” gibi.',
              'Bildiğinde sıra değişir. Yirmi soruda bulamazsa hayvan açıklanır.',
            ],
          },
          'Tahmin eden oyuncu listeye bakmasın: sayfadaki listede 30 hayvanın hepsi yazıyor.',
        ],
      },
      {
        title: 'İyi soru nasıl sorulur?',
        body: [
          'Her soru kalan hayvanların yaklaşık yarısını elemeli. “Panda mıyım?” diye başlamak bir hayvanı eler, “Suda mı yaşıyorum?” ise listenin büyük bir bölümünü. İşe yarayan bir sıra:',
          {
            list: [
              'Önce yaşadığı yer: su, kara, hava.',
              'Sonra beden: tüy, kürk, kabuk, bacak sayısı.',
              'Sonra boyut: kediden büyük mü?',
              'En son davranış: gece mi uyanık, et mi yiyor?',
            ],
          },
          'Yirmi doğru soruyla bir milyondan fazla seçenek ayırt edilebilir, 30 hayvan için beş altı iyi soru yeter.',
        ],
      },
      {
        title: 'Zor ve kolay hayvanlar',
        body: [
          'Küçük çocuklarla fil, zürafa, aslan ve penguen gibi bilinenlerle başlayın. Büyüklerde denizatı, bukalemun, su samuru ve ahtapot daha çok düşündürür. Listeyi ana çarkta açıp yaşa göre ayıklayabilirsiniz.',
        ],
      },
    ],
    faq: [
      {
        q: 'Hayvan yerine ünlü ya da film karakteri olur mu?',
        a: 'Bu liste yalnızca hayvanlardan oluşur. Ana çarka herkesin bildiği on beş yirmi karakter yazarsanız aynı kurallarla oynarsınız.',
      },
      {
        q: 'Kâğıt ve kalem gerekir mi?',
        a: 'Hayır. Alna kâğıt yapıştırmak yerine çarkı kullanırsınız. Soru saymak için bir kişi parmak hesabı yapabilir.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'How to play Who am I?',
        body: [
          {
            steps: [
              'The player who guesses turns away while someone else spins the wheel.',
              'Everyone but that player sees the animal. Then hide the screen or turn the phone over.',
              'The player asks questions that can be answered with yes or no, such as “Can I fly?”.',
              'When they get it, the next player turns away. After twenty questions, tell them.',
            ],
          },
          'The guesser shouldn’t look at the list on this page: all 30 animals are written there.',
        ],
      },
      {
        title: 'What makes a good question?',
        body: [
          'Each question should rule out about half of the animals that are left. “Am I a panda?” rules out one; “Do I live in the water?” rules out a large part of the list. An order that works:',
          {
            list: [
              'First, where it lives: water, land or air.',
              'Next, its body: feathers, fur, a shell, the number of legs.',
              'Then its size: is it bigger than a cat?',
              'Last, what it does: is it awake at night, does it eat meat?',
            ],
          },
          'Twenty perfect questions can tell more than a million things apart. For 30 animals, five or six good ones are enough.',
        ],
      },
      {
        title: 'Easy ones and hard ones',
        body: [
          'With small children, begin with animals everyone knows: elephant, giraffe, lion, penguin. Adults have to think harder about seahorse, chameleon, otter and octopus. Open the list in the main wheel to sort it by age.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can we play with celebrities or film characters?',
        a: 'This list has only animals. Type fifteen or twenty characters everybody knows into the main wheel, and the same rules work.',
      },
      {
        q: 'Do we need paper and pens?',
        a: 'No. The wheel replaces the note stuck to your forehead. One person can count the questions on their fingers.',
      },
    ],
  },
};

export default guide;
