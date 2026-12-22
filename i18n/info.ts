import type { InfoId } from './index';

/** One piece of a text page. `link` leads to another site, `page` to another of these pages, and `email` is the site's contact address. */
export type InfoBlock =
  | { kind: 'heading' | 'text'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'link'; text: string; href: string }
  | { kind: 'page'; page: InfoId }
  | { kind: 'email' };

/** Shown on the contact and privacy pages. */
export const CONTACT_EMAIL = 'aymis.dev@gmail.com';

export interface InfoText {
  intro: string;
  blocks: InfoBlock[];
}

const heading = (text: string): InfoBlock => ({ kind: 'heading', text });
const text = (value: string): InfoBlock => ({ kind: 'text', text: value });
const list = (...items: string[]): InfoBlock => ({ kind: 'list', items });
const link = (label: string, href: string): InfoBlock => ({ kind: 'link', text: label, href });
const page = (id: InfoId): InfoBlock => ({ kind: 'page', page: id });
const EMAIL: InfoBlock = { kind: 'email' };

const GOOGLE_AD_SETTINGS = 'https://www.google.com/settings/ads';
const GOOGLE_PARTNER_SITES = 'https://policies.google.com/technologies/partner-sites';

/**
 * The texts of the privacy, about and contact pages, in the two languages that have an address. The other languages show
 * the English text: a privacy text should not be published in a language nobody here can check. The build reads this file
 * too, so it imports only types.
 *
 * The privacy text describes what the code does. Change it together with: storage (every `kurala-…` key), the
 * measurement script in index.html, ads/, the fonts in i18n/index.ts and the hosting in wrangler.jsonc.
 *
 * One thing it describes is not in this repo: Cloudflare adds its own measurement script (Web Analytics) to the live pages.
 * If that is turned off in the Cloudflare dashboard, take its two paragraphs out.
 */
export const INFO: Record<InfoId, { tr: InfoText; en: InfoText }> = {
  privacy: {
    tr: {
      intro:
        'Kurala’da yazdığınız adlar, listeler ve sonuçlar tarayıcınızda kalır. Bu sayfa sitenin neyi sakladığını, neyi ölçtüğünü ve hangi hizmetlere bağlandığını anlatır.',
      blocks: [
        heading('Yazdıklarınız'),
        text('Çarka, kura çekme sayfasına ve öteki araçlara yazdıklarınız bir sunucuya gönderilmez; seçimler cihazınızda yapılır. İçe aktardığınız CSV, TXT ve Excel dosyaları da yalnızca tarayıcınızda okunur.'),
        text('Paylaşım bağlantısı oluşturduğunuzda liste bağlantının içine yazılır. Bağlantıyı alan herkes listedeki adları görür; bu yüzden onu yalnızca görmesini istediğiniz kişilere gönderin.'),
        heading('Tarayıcınızda saklananlar'),
        text('Siteyi yeniden açtığınızda kaldığınız yerden devam edebilmeniz için şunlar tarayıcınızın yerel deposunda tutulur:'),
        list(
          'çarktaki liste ve çarkın adı',
          'son 50 sonuç',
          'Çarklarım bölümüne kaydettiğiniz çarklar',
          'kura çekme sayfasındaki liste ve sonucu',
          'dil ve tema seçiminiz',
          'ipucunu gördüğünüz bilgisi ve sorulduysa reklam çerezi cevabınız',
        ),
        text('Hepsini silmek için tarayıcınızın ayarlarından kurala.fun sitesinin verilerini temizleyin. Kurala’nın kendisi çerez kullanmaz.'),
        heading('Ziyaret ölçümü'),
        text('Hangi sayfaların kullanıldığını görmek için kendi sunucumuzda çalışan Umami adlı ölçüm aracını kullanıyoruz. Umami çerez kullanmaz.'),
        text('Kaydedilenler: açtığınız sayfanın adresi ve başlığı, sizi buraya getiren sayfanın adresi, tarayıcınız, işletim sisteminiz, cihaz türünüz, ekran boyutunuz, diliniz ve ülke gibi yaklaşık konumunuz.'),
        text('Umami, ziyaretleri birbirinden ayırmak için IP adresinizden ve tarayıcı bilginizden bir kod üretir; IP adresinin kendisini kayda yazmaz.'),
        text('Sitede Cloudflare’in ölçüm aracı olan Cloudflare Web Analytics de kullanılır. O da çerez kullanmaz ve tarayıcınızda bir şey saklamaz.'),
        text('Cloudflare’e gönderilenler: açtığınız sayfanın adresi, sizi buraya getiren sayfanın adresi, tarayıcınız, işletim sisteminiz, cihaz türünüz, ülkeniz ve sayfanın ne kadar sürede açılıp tepki verdiği gibi hız bilgileri. Cloudflare, bu ölçümde IP adresinizi saklamadığını belirtiyor.'),
        text('Paylaşım bağlantısının içindeki liste iki ölçüme de gönderilmez.'),
        heading('Reklamlar'),
        text('Sayfalarda kendi uygulamalarımızın kartları görünebilir. Bunlar düz bağlantılardır, izleme kodu içermez.'),
        text('Kurala, Google AdSense reklamları da gösterebilir. Bunun için önce size sorulur ve Google’ın reklam kodu yalnızca kabul ederseniz yüklenir. Reddettiyseniz ya da böyle bir soru görmediyseniz yüklenmemiştir.'),
        text('Kabul ederseniz, Google’ın da aralarında olduğu üçüncü taraflar reklam göstermek için çerez kullanır. Google ve iş ortakları bu çerezlerle, bu siteye ve başka sitelere yaptığınız ziyaretlere göre reklam gösterebilir. Kişiselleştirilmiş reklamları Google’ın reklam ayarlarından kapatabilirsiniz. Kurala’daki cevabınızı değiştirmek için sitenin verilerini temizleyin.'),
        link('Google reklam ayarları', GOOGLE_AD_SETTINGS),
        link('Google, iş ortağı sitelerden gelen verileri nasıl kullanır?', GOOGLE_PARTNER_SITES),
        heading('Bağlandığı öteki hizmetler'),
        text('Site Cloudflare üzerinden yayınlanır. Cloudflare, sayfayı size gönderebilmek için IP adresinizi ve tarayıcı bilginizi görür.'),
        text('Dili Japonca ya da Çince yaparsanız yazı tipi Google Fonts’tan yüklenir ve Google IP adresinizi görür. Öteki dillerde yazı tipleri sitenin kendisinden gelir.'),
        heading('Sorularınız'),
        text('Gizlilikle ilgili sorularınız için bu adrese yazabilirsiniz:'),
        EMAIL,
        text('Bu metin en son 22 Aralık 2026’da güncellendi.'),
      ],
    },
    en: {
      intro:
        'The names, lists and results you enter in Kurala stay in your browser. This page explains what the site stores, what it measures and which services it connects to.',
      blocks: [
        heading('What you enter'),
        text('What you type into the wheel, the name draw and the other tools is not sent to a server; the picking happens on your device. CSV, TXT and Excel files you import are read only in your browser, too.'),
        text('When you create a share link, the list is written into the link itself. Anyone who gets the link sees the names on the list, so send it only to people who should see them.'),
        heading('What is stored in your browser'),
        text('So that you can carry on where you left off, your browser’s local storage keeps:'),
        list(
          'the list on the wheel and the wheel’s title',
          'the last 50 results',
          'the wheels you save under My wheels',
          'the list on the name draw page and its result',
          'your language and theme',
          'whether you have seen the tip and, if you were asked, your answer about ad cookies',
        ),
        text('To delete all of it, clear the data of kurala.fun in your browser’s settings. Kurala itself sets no cookies.'),
        heading('Visit statistics'),
        text('To see which pages are used, we run a measurement tool called Umami on our own server. Umami does not use cookies.'),
        text('It records the address and title of the page you open, the address of the page that brought you here, your browser, operating system, device type, screen size, language and approximate location, such as your country.'),
        text('To tell visits apart, Umami makes a code from your IP address and browser details; it does not write the IP address itself into the record.'),
        text('The site also uses Cloudflare Web Analytics, Cloudflare’s own measurement tool. It uses no cookies either and stores nothing in your browser.'),
        text('Cloudflare is sent the address of the page you open, the address of the page that brought you here, your browser, operating system, device type and country, and speed details, such as how long the page takes to load and respond. Cloudflare says that it does not keep your IP address for these statistics.'),
        text('The list inside a share link is not sent to either of them.'),
        heading('Ads'),
        text('Pages may show cards for our own apps. They are plain links with no tracking code.'),
        text('Kurala may also show Google AdSense ads. You are asked first, and Google’s ad code is loaded only if you accept. If you declined, or never saw such a question, it was not loaded.'),
        text('If you accept, third parties, including Google, use cookies to show ads. With these cookies Google and its partners can show ads based on your visits to this site and to other sites. You can turn off personalized ads in Google’s ad settings. To change your answer on Kurala, clear the site’s data.'),
        link('Google ad settings', GOOGLE_AD_SETTINGS),
        link('How Google uses information from partner sites', GOOGLE_PARTNER_SITES),
        heading('Other services it connects to'),
        text('The site is delivered by Cloudflare. To send you the page, Cloudflare sees your IP address and browser details.'),
        text('If you switch the language to Japanese or Chinese, the font is loaded from Google Fonts and Google sees your IP address. In the other languages the fonts come from the site itself.'),
        heading('Questions'),
        text('For questions about privacy, write to this address:'),
        EMAIL,
        text('This text was last updated on 22 December 2026.'),
      ],
    },
  },
  about: {
    tr: {
      intro: 'Kurala, kura çekmek ve kolayca karar vermek için hazırlanmış ücretsiz bir sitedir.',
      blocks: [
        heading('Neler yapabilirsiniz?'),
        text('Kendi listenizle çarkı çevirebilir, asıl ve yedek kazananlarla kura çekebilir, yazı tura ve zar atabilir, rastgele sayı seçebilirsiniz. Film, dizi, yemek ve oyun için hazır listeler de var.'),
        text('Site Türkçe, İngilizce, Almanca, İspanyolca, Japonca ve Çince kullanılabilir.'),
        heading('Nasıl çalışır?'),
        text('Üye olmanız ya da bir şey indirmeniz gerekmez. Çarkta bütün dilimler aynı büyüklüktedir ve çarkın duracağı yer rastgele belirlenir. Yazdığınız adlar ve listeler tarayıcınızda kalır.'),
        page('privacy'),
        heading('Kim yapıyor?'),
        text('Kurala’yı bağımsız bir geliştirici yapıyor. DevToolbox ve Vento da aynı geliştiricinin uygulamalarıdır.'),
        text('Kurala’nın ücretli bir sürümü yoktur; sayfalarında reklam alanları bulunur.'),
        page('contact'),
      ],
    },
    en: {
      intro: 'Kurala is a free site for drawing names and making easy decisions.',
      blocks: [
        heading('What can you do with it?'),
        text('Spin the wheel with your own list, draw names with winners and reserves, flip a coin, roll dice or pick a random number. There are ready-made lists for movies, series, food and games, too.'),
        text('The site works in English, Turkish, German, Spanish, Japanese and Chinese.'),
        heading('How does it work?'),
        text('There is nothing to sign up for and nothing to install. Every slice of the wheel is the same size, and where the wheel stops is random. The names and lists you enter stay in your browser.'),
        page('privacy'),
        heading('Who makes it?'),
        text('Kurala is made by an independent developer, who also makes DevToolbox and Vento.'),
        text('There is no paid version of Kurala; its pages have spaces for ads.'),
        page('contact'),
      ],
    },
  },
  contact: {
    tr: {
      intro: 'Bir hata mı gördünüz, bir öneriniz ya da gizlilikle ilgili bir sorunuz mu var? Bu adrese yazabilirsiniz.',
      blocks: [
        EMAIL,
        heading('Hata bildirirken'),
        text('Hangi sayfada olduğunuzu, hangi cihazı ve tarayıcıyı kullandığınızı ve ne olduğunu yazmanız yeterli. Listenizdeki gerçek adları göndermeyin; sorunu bulmak için gerekmez.'),
        heading('Kaybolan listeler'),
        text('Listeleriniz yalnızca sizin tarayıcınızda durur. Bu yüzden onları göremeyiz ve silinen bir listeyi geri getiremeyiz.'),
      ],
    },
    en: {
      intro: 'Found a bug, or have an idea or a question about privacy? Write to this address.',
      blocks: [
        EMAIL,
        heading('Reporting a bug'),
        text('Tell us which page you were on, which device and browser you use, and what happened. Please don’t send the real names on your list; they aren’t needed to find the problem.'),
        heading('Lost lists'),
        text('Your lists are kept only in your own browser. That means we can’t see them, and we can’t bring back a list that was deleted.'),
      ],
    },
  },
};
