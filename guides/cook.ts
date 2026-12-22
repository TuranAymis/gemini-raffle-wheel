import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Akşam yemeğini çarkla seçmek',
        body: [
          {
            steps: [
              'Evde ne olduğuna bakıp bir yemek türü seçin: çorba, et ve tavuk, sebze, bakliyat ya da makarna, pilav ve hamur işi. Kararsızsanız “Hepsi” kalsın.',
              'Çarkı çevirin; çıkan yemek “Bugünün yemeği” kutusunda yazar.',
              'Malzemesi eksikse ya da dün yediyseniz bir kez daha çevirin.',
            ],
          },
          'Listede her türden altı tane olmak üzere 30 ev yemeği var: mercimek çorbasından karnıyarığa, zeytinyağlı pırasadan fırında makarnaya.',
        ],
      },
      {
        title: 'Bir haftalık menü çıkarın',
        body: [
          'Her akşam aynı soruyu sormak yerine pazar günü beş dakika ayırın:',
          {
            list: [
              '**Pazartesi:** bakliyat seçip çevirin, kuru fasulye ya da nohut akşamdan ıslatılır.',
              '**Salı ve perşembe:** sebze ile bir çorba.',
              '**Çarşamba:** makarna, pilav ve hamur işi.',
              '**Cuma:** et ve tavuk.',
            ],
          },
          'Çıkanları bir kâğıda yazınca alışveriş listesi de kendiliğinden ortaya çıkar.',
        ],
      },
      {
        title: 'Listeyi kendi mutfağınıza uydurun',
        body: [
          '“Bu listeyi çarkta düzenleyin” bağlantısı, seçili türdeki yemekleri ana çarkta açar. Evde sevilmeyenleri silin, kendi tariflerinizi ekleyin ve çarkı kaydedin. Diyet ya da alerji varsa uygun olmayan yemekleri çevirmeden önce çıkarın; sayfa malzemeleri denetlemez.',
        ],
      },
    ],
    faq: [
      {
        q: 'Sayfada tarif var mı?',
        a: 'Hayır, yalnızca yemek fikri verir. Seçilen yemeğin tarifini kendi defterinizden ya da güvendiğiniz bir tarif sitesinden bulabilirsiniz.',
      },
      {
        q: 'Dışarıdan söyleyeceksek de olur mu?',
        a: 'Onun için “Bugün Ne Yesem?” sayfası var. Oradaki listede pizza, döner ve suşi gibi hazır seçenekler bulunur.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'Choosing dinner with a wheel',
        body: [
          {
            steps: [
              'See what you have at home and choose a kind of dish: soup, meat and chicken, vegetables, beans and lentils, or pasta, rice and dough. If you can’t decide, leave it on “All”.',
              'Spin the wheel; the dish appears under “Today’s dish”.',
              'Missing an ingredient, or had it yesterday? Spin once more.',
            ],
          },
          'The list has 30 home-cooked dishes, six of each kind, most of them from Turkish kitchens: from lentil soup to stuffed eggplant, from leeks in olive oil to baked pasta.',
        ],
      },
      {
        title: 'Plan a whole week',
        body: [
          'Instead of asking the same question every evening, take five minutes on Sunday:',
          {
            list: [
              '**Monday:** spin for beans and lentils, so you can soak them the night before.',
              '**Tuesday and Thursday:** vegetables with a soup.',
              '**Wednesday:** pasta, rice and dough.',
              '**Friday:** meat and chicken.',
            ],
          },
          'Write down what comes up and your shopping list is half done.',
        ],
      },
      {
        title: 'Make the list fit your kitchen',
        body: [
          'The link “Edit this list in the wheel” opens the dishes of the chosen kind in the main wheel. Delete what nobody likes, add your own recipes and save the wheel. If someone has a diet or an allergy, take out the unsuitable dishes before you spin; the page does not check ingredients.',
        ],
      },
    ],
    faq: [
      {
        q: 'Are there recipes on this page?',
        a: 'No, it only gives you an idea for a dish. Look the recipe up in your own cookbook or on a recipe site you trust.',
      },
      {
        q: 'What if we are ordering in?',
        a: 'There is another page for that: “What should I eat today?”. Its list has ready meals such as pizza, döner and sushi.',
      },
    ],
  },
};

export default guide;
