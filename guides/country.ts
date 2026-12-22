import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Çarkı çevirdiniz, sonra?',
        body: [
          'Çıkan ülkeye hemen bilet almanız gerekmez. Onu bir akşamlık araştırma konusu gibi düşünün:',
          {
            steps: [
              'Ülkeyi haritada bulun ve oraya nasıl gidildiğine bakın.',
              'Vize gerekip gerekmediğini ülkenin resmî sitesinden kontrol edin. Kurallar değişir, eski yazılara güvenmeyin.',
              'Gitmek istediğiniz ayda havanın nasıl olduğuna bakın.',
              'Üç gün için kabaca bir bütçe yazın. Hâlâ heyecanlandırıyorsa listenize ekleyin.',
            ],
          },
        ],
      },
      {
        title: 'Listedeki 30 ülke',
        body: [
          {
            list: [
              '**Avrupa:** 14 ülke. İtalya, Yunanistan ve Hırvatistan gibi deniz ülkeleri de var, Norveç ve İzlanda gibi kuzey ülkeleri de.',
              '**Asya ve Kafkasya:** Japonya, Güney Kore, Tayland, Vietnam, Endonezya ve Gürcistan.',
              '**Amerika:** Kanada, Meksika, Peru, Brezilya ve Arjantin.',
              '**Afrika:** Fas, Mısır ve Güney Afrika.',
              '**Okyanusya:** Avustralya ve Yeni Zelanda.',
            ],
          },
          'Güney yarımküredeki ülkelerde mevsimler terstir: Arjantin’de yaz aralıkta başlar.',
        ],
      },
      {
        title: 'Tatil dışında da işe yarar',
        body: [
          'Öğretmenler çarkı kısa sunumlar için kullanabilir: her öğrenci çıkan ülkenin başkentini, dilini ve bir yemeğini anlatır. Evde ise “dünya mutfağı akşamı” yapabilirsiniz; hangi ülke çıkarsa o ülkeden bir yemek pişirilir.',
        ],
      },
    ],
    faq: [
      {
        q: 'Daha önce gittiğim ülkeleri çıkarabilir miyim?',
        a: 'Evet. Listeyi ana çarkta açıp onları silin, isterseniz listede olmayan ülkeleri ekleyin. Çarkı kaydederseniz bir sonraki tatilde hazır olur.',
      },
      {
        q: 'Şehir için de bir çark var mı?',
        a: 'Ayrı bir şehir sayfası yok. Ülke belli olduktan sonra o ülkenin görmek istediğiniz şehirlerini ana çarka yazıp aynı şekilde çevirebilirsiniz.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'The wheel has stopped. Now what?',
        body: [
          'You don’t have to book a flight at once. Treat the country as something to look into for an evening:',
          {
            steps: [
              'Find it on a map and see how you would get there.',
              'Check on an official site whether you need a visa. The rules change, so don’t rely on old articles.',
              'Look up the weather in the month you want to travel.',
              'Write a rough budget for three days. If you are still excited, put it on your list.',
            ],
          },
        ],
      },
      {
        title: 'The 30 countries on the list',
        body: [
          {
            list: [
              '**Europe:** 14 countries, from the seaside in Italy, Greece and Croatia to the far north in Norway and Iceland.',
              '**Asia and the Caucasus:** Japan, South Korea, Thailand, Vietnam, Indonesia and Georgia.',
              '**The Americas:** Canada, Mexico, Peru, Brazil and Argentina.',
              '**Africa:** Morocco, Egypt and South Africa.',
              '**Oceania:** Australia and New Zealand.',
            ],
          },
          'South of the equator the seasons are the other way round: in Argentina summer begins in December.',
        ],
      },
      {
        title: 'Useful without a suitcase, too',
        body: [
          'Teachers can use the wheel for short talks: each pupil presents the capital, the language and one dish of the country they get. At home, try a world cooking night and make something from whichever country comes up.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I leave out countries I have been to?',
        a: 'Yes. Open the list in the main wheel, delete them and add any country that is missing. Save the wheel and it is ready for your next holiday.',
      },
      {
        q: 'Is there a wheel for cities?',
        a: 'There is no separate page for cities. Once you have a country, type the places you would like to see there into the main wheel and spin again.',
      },
    ],
  },
};

export default guide;
