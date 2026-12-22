import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Bu listeyle sessiz sinema',
        body: [
          'Bildiğiniz sessiz sinemada film adı anlatılır. Buradaki liste film adı değil, günlük hareketlerden oluşur: sıkışmış kavanozu açmak, dar yere araba park etmek, kedi yıkamak gibi. Film bilmeyenler ve çocuklar da oynayabilir.',
          {
            steps: [
              'İki takım kurun. Anlatacak kişi çarkı çevirir, ekranı kimseye göstermez.',
              'Bir dakika boyunca konuşmadan ve ses çıkarmadan hareketi canlandırır.',
              'Takımı bilirse bir puan alır. Süre dolarsa karşı takımın bir tahmin hakkı olur.',
              'Sıra öteki takıma geçer; herkes en az iki kez anlatınca oyun biter.',
            ],
          },
          'Süreyi tutmak için Geri Sayım sayfasını ikinci bir telefonda 1 dakikaya kurabilirsiniz.',
        ],
      },
      {
        title: 'Anlatırken işe yarayan işaretler',
        body: [
          {
            list: [
              '**Kulağa dokunmak:** “buna benzer bir kelime”',
              '**Elleri birbirine yaklaştırmak:** daha kısa söyle',
              '**Elleri açmak:** devam et, yaklaştın',
              '**Başparmak yukarı:** kelimenin bir parçası doğru',
            ],
          },
          'Bir nesneyi göstermek ve dudakla heceleri söylemek çoğu grupta yasaktır. Bunu oyundan önce konuşun.',
        ],
      },
      {
        title: 'Zorluğu ayarlayın',
        body: [
          'Kolay başlamak için “Diş fırçalamak”, “Yumurta kırmak” ve “Balon şişirmek” uygundur. “Hapşırmamaya çalışmak”, “İğneye iplik geçirmek” ve “Dolaşmış kulaklığı açmak” ise küçük hareketler olduğu için uzaktan zor anlaşılır; onları süreyi uzatarak oynayın.',
        ],
      },
    ],
    faq: [
      {
        q: 'Film adlarıyla oynamak istersek?',
        a: 'Film Önerisi ya da IMDb Top 250 sayfasındaki çarkı çevirin ve çıkan filmi anlatın. Kurallar aynıdır.',
      },
      {
        q: 'Kaç kişiyle oynanır?',
        a: 'En az dört kişi rahat eder: iki takım, her turda bir anlatan ve en az bir tahmin eden. Üç kişiyseniz takımsız oynayın, bilen kişi sıradaki anlatıcı olsun.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'Charades with this list',
        body: [
          'The usual game acts out film titles. This list has everyday actions instead: opening a stuck jar, parking a car in a tight space, giving a cat a bath. Nobody needs to know any films, so children can join in.',
          {
            steps: [
              'Make two teams. The actor spins the wheel and keeps the screen hidden.',
              'For one minute the actor plays the scene without words or sounds.',
              'If the team gets it, it scores a point. If time runs out, the other team has one guess.',
              'Then it’s the other team’s turn. Stop when everybody has acted at least twice.',
            ],
          },
          'To keep time, set the countdown timer page to 1 minute on a second phone.',
        ],
      },
      {
        title: 'Signs that help while acting',
        body: [
          {
            list: [
              '**Touching your ear:** “it sounds like…”',
              '**Bringing your hands together:** say it shorter',
              '**Opening your hands wide:** go on, you’re close',
              '**Thumbs up:** part of it is right',
            ],
          },
          'Most groups don’t allow pointing at objects or mouthing the words. Settle that before you begin.',
        ],
      },
      {
        title: 'Make it easier or harder',
        body: [
          '“Brushing your teeth”, “Cracking an egg” and “Blowing up a balloon” are good for a start. “Trying not to sneeze”, “Threading a needle” and “Untangling headphones” are small movements that are hard to read from across the room; allow extra time for those.',
        ],
      },
    ],
    faq: [
      {
        q: 'What if we want film titles?',
        a: 'Spin the wheel on the movie picker or the IMDb Top 250 page and act out the film it stops on. The rules are the same.',
      },
      {
        q: 'How many players do we need?',
        a: 'Four is comfortable: two teams, each with someone acting and someone guessing. With three, play without teams and let whoever guesses right act next.',
      },
    ],
  },
};

export default guide;
