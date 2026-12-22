import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Rastgele sayı nasıl seçilir?',
        body: [
          {
            steps: [
              'En küçük ve en büyük sayıyı yazın. Sayfa 1 ile 100 arasında açılır.',
              'Kaç sayı istediğinizi girin; tek seferde en fazla 100 sayı seçilir.',
              'Birden çok sayı istiyorsanız aynı sayının iki kez çıkıp çıkmayacağını belirleyin.',
              '“Sayı seç”e basın. Sonucu Kopyala ile aralarında virgül olan bir satır olarak alabilirsiniz.',
            ],
          },
        ],
      },
      {
        title: 'Örnek ayarlar',
        body: [
          {
            list: [
              '**Biletli çekiliş:** 1 ile son bilet numarası, istediğiniz kadar sayı, tekrar kapalı.',
              '**Sınıfta sözlü:** 1 ile mevcut arası, bir sayı. Okul numarası yerine yoklama sırasını kullanın.',
              '**Kitaptan soru:** ilk ve son soru numarası, 10 sayı. Her öğrenciye ayrı bir ödev çıkar.',
              '**Yirmi yüzlü zar:** 1 ile 20 arası, bir sayı.',
              '**Sıcaklık ya da kat gibi eksili değerler:** en küçük sayıyı eksi yazabilirsiniz.',
            ],
          },
        ],
      },
      {
        title: 'Tekrar açıkken ve kapalıyken',
        body: [
          'Tekrar kapalıyken çıkan sayı bir daha gelmez; torbadan numara çekmek gibidir. Bu yüzden istediğiniz adet, aralıktaki sayılardan fazla olamaz: 1 ile 5 arasından en çok beş sayı çıkar.',
          'Tekrar açıkken her sayı baştan seçilir; zar atmak gibidir. 1 ile 100 arasından 10 sayı seçtiğinizde en az iki sayının aynı olma olasılığı yaklaşık yüzde 37’dir. Yani aynı sayıyı görmek hata değildir.',
        ],
      },
    ],
    faq: [
      {
        q: 'Hangi sayıya kadar çıkabilirim?',
        a: 'Eksi bir milyardan bir milyara kadar tam sayı girebilirsiniz. Ondalıklı sayı seçilmez.',
      },
      {
        q: 'Sayılar neden küçükten büyüğe sıralı değil?',
        a: 'Çıktıkları sırayla yazılır. Birden çok kazananınız varsa ilk sayı birinci, ikinci sayı ikinci olur.',
      },
      {
        q: 'Şifre üretmek için kullanabilir miyim?',
        a: 'Önermeyiz. Şifre için telefonunuzun ya da tarayıcınızın kendi şifre üreticisi daha uygundur, çünkü şifreyi güvenle saklar da.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'How to pick a random number',
        body: [
          {
            steps: [
              'Type the smallest and the largest number. The page starts with 1 to 100.',
              'Enter how many numbers you need, up to 100 at a time.',
              'If you want more than one, choose whether the same number may come up twice.',
              'Press “Pick a number”. Copy gives you the result as one line, separated by commas.',
            ],
          },
        ],
      },
      {
        title: 'Settings for common jobs',
        body: [
          {
            list: [
              '**A ticket raffle:** 1 to the last ticket number, as many numbers as prizes, no repeats.',
              '**Calling on a pupil:** 1 to the number of pupils, one number, using the order of the register.',
              '**Exercises from a book:** the first and last exercise number, 10 numbers. Everyone gets a different set.',
              '**A twenty-sided die:** 1 to 20, one number.',
              '**Values below zero, such as temperatures or floors:** the smallest number can be negative.',
            ],
          },
        ],
      },
      {
        title: 'With and without repeats',
        body: [
          'Without repeats, a number that came up cannot come again, like drawing tickets from a bag. That is why you can’t ask for more numbers than the range holds: 1 to 5 gives at most five.',
          'With repeats, every number is a fresh pick, like rolling a die. If you pick 10 numbers from 1 to 100, the chance that at least two are the same is about 37 percent. Seeing the same number twice is not a mistake.',
        ],
      },
    ],
    faq: [
      {
        q: 'How large can the numbers be?',
        a: 'You can enter whole numbers from minus one billion to one billion. Decimals are not picked.',
      },
      {
        q: 'Why aren’t the numbers sorted?',
        a: 'They are shown in the order they came up. If there are several winners, the first number is first place, the second is second place.',
      },
      {
        q: 'Can I use it to make a password?',
        a: 'We don’t recommend it. The password generator of your phone or browser is a better choice, because it also stores the password safely.',
      },
    ],
  },
};

export default guide;
