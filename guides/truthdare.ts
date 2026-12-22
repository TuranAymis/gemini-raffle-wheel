import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Şişe yerine çark',
        body: [
          'Şişe çevirmede hem kişi hem şans tartışılır. Burada çark yalnızca tek bir şeye karar verir: doğruluk mu, cesaret mi? İki dilim eşittir, yani her çevirişte ikisinin de şansı yüzde 50’dir.',
          {
            steps: [
              'Sırası gelen oyuncu çarkı çevirir.',
              'Doğruluk çıkarsa grup bir soru sorar, cesaret çıkarsa küçük bir görev verir.',
              'Görevi yapan ya da soruyu cevaplayan sırayı devreder.',
            ],
          },
        ],
      },
      {
        title: 'Oyun başlamadan üç konuda anlaşın',
        body: [
          {
            list: [
              '**Sınırlar:** Kimse istemediği bir şeyi yapmak zorunda değildir. Pas hakkını baştan sayıyla belirleyin.',
              '**Yer:** Görevler bulunduğunuz odada bitsin; sokağa, balkona ya da araca taşan görev vermeyin.',
              '**Telefon:** Başkasının telefonundan mesaj attırmak ve izinsiz video çekmek yasak olsun.',
            ],
          },
        ],
      },
      {
        title: 'Hazır görev fikirleri',
        body: [
          'Çark görevin kendisini vermez, o yüzden birkaç örnek işinizi kolaylaştırır:',
          {
            list: [
              'Bir dakika boyunca yalnızca soru sorarak konuş.',
              'En sevdiğin şarkının nakaratını mırıldan, diğerleri tahmin etsin.',
              'Sağındaki kişiye üç cümlelik içten bir iltifat et.',
              'Bir sonraki sırana kadar robot gibi yürü.',
              'Buzdolabını televizyon reklamı gibi tanıt.',
            ],
          },
          'Doğruluk tarafı için Doğruluk Soruları sayfasında 30 hafif soru var.',
        ],
      },
    ],
    faq: [
      {
        q: 'Neredeyse hep cesaret çıkıyor, çark bozuk mu?',
        a: 'Hayır. İki seçenekte üst üste dört beş kez aynı sonucun gelmesi olağandır. Önceki sonuçlar sonraki çevirişi etkilemez.',
      },
      {
        q: 'Çarka oyuncu adlarını ekleyebilir miyim?',
        a: 'Kimin oynayacağını da çark seçsin isterseniz ana çarkta adlardan ikinci bir çark yapın ve kaydedin. Önce onu, sonra bu sayfayı çevirirsiniz.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'A wheel instead of a bottle',
        body: [
          'With a spinning bottle people argue about who it points at. Here the wheel settles only one thing: truth or dare? The two slices are equal, so each has a 50 percent chance on every spin.',
          {
            steps: [
              'The player whose turn it is spins the wheel.',
              'On truth, the group asks a question; on dare, it sets a small task.',
              'Once the question is answered or the task is done, the next player spins.',
            ],
          },
        ],
      },
      {
        title: 'Agree on three things first',
        body: [
          {
            list: [
              '**Limits:** nobody has to do anything they don’t want to. Decide how many passes each player gets.',
              '**Place:** dares stay in the room you are in, never out on the street, a balcony or in a car.',
              '**Phones:** no messages from somebody else’s phone and no filming without permission.',
            ],
          },
        ],
      },
      {
        title: 'Dares to get you started',
        body: [
          'The wheel doesn’t come up with the dare itself, so here are a few:',
          {
            list: [
              'Speak only in questions for one minute.',
              'Hum the chorus of your favourite song and let the others guess it.',
              'Pay the person on your right a sincere compliment of three sentences.',
              'Walk like a robot until your next turn.',
              'Present the fridge as if you were in a TV advert.',
            ],
          },
          'For the truth side, the page “Truth questions” has 30 light ones.',
        ],
      },
    ],
    faq: [
      {
        q: 'It keeps saying dare. Is the wheel broken?',
        a: 'No. With only two options it is quite normal to get the same one four or five times in a row. Earlier spins don’t affect the next one.',
      },
      {
        q: 'Can I put the players’ names on it?',
        a: 'If you want a wheel to choose the player as well, make a second one from the names on the main wheel and save it. Spin that first, then this page.',
      },
    ],
  },
};

export default guide;
