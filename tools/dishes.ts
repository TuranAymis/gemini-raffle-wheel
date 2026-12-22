import type { Locale } from '../i18n';

export const DISH_KINDS = ['soup', 'meat', 'vegetable', 'legume', 'grain'] as const;
export type DishKind = (typeof DISH_KINDS)[number];

export interface Dish {
  kind: DishKind;
  name: Record<Locale, string>;
}

const dish = (kind: DishKind, en: string, tr: string, de: string, es: string, ja: string, zh: string): Dish => ({
  kind,
  name: { en, tr, de, es, ja, 'zh-CN': zh },
});

/** Home cooking for a weekday dinner, the same number of dishes in every kind. */
export const DISHES: readonly Dish[] = [
  dish('soup', 'Lentil soup', 'Mercimek çorbası', 'Linsensuppe', 'Sopa de lentejas', 'レンズ豆のスープ', '扁豆汤'),
  dish('soup', 'Ezogelin soup', 'Ezogelin çorbası', 'Ezogelin-Suppe', 'Sopa ezogelin', 'エゾゲリンスープ', '埃佐格林汤'),
  dish('soup', 'Yogurt soup', 'Yayla çorbası', 'Joghurtsuppe', 'Sopa de yogur', 'ヨーグルトスープ', '酸奶汤'),
  dish('soup', 'Tarhana soup', 'Tarhana çorbası', 'Tarhana-Suppe', 'Sopa tarhana', 'タルハナスープ', '塔尔哈纳汤'),
  dish('soup', 'Tomato soup', 'Domates çorbası', 'Tomatensuppe', 'Sopa de tomate', 'トマトスープ', '番茄汤'),
  dish('soup', 'Chicken soup', 'Tavuk çorbası', 'Hühnersuppe', 'Sopa de pollo', 'チキンスープ', '鸡汤'),
  dish('meat', 'Izmir meatballs', 'İzmir köfte', 'Izmir-Köfte', 'Albóndigas de Esmirna', 'イズミル風キョフテ', '伊兹密尔肉丸'),
  dish('meat', 'Chicken sauté', 'Tavuk sote', 'Hähnchenpfanne', 'Salteado de pollo', '鶏肉のソテー', '炒鸡肉'),
  dish('meat', 'Stuffed eggplant with meat', 'Karnıyarık', 'Gefüllte Auberginen', 'Berenjenas rellenas', 'ひき肉のなす詰め', '肉酿茄子'),
  dish('meat', 'Baked chicken', 'Fırında tavuk', 'Hähnchen aus dem Ofen', 'Pollo al horno', '鶏肉のオーブン焼き', '烤鸡'),
  dish('meat', 'Beef stew', 'Tas kebabı', 'Rindergulasch', 'Estofado de ternera', '牛肉の煮込み', '炖牛肉'),
  dish('meat', 'Kadınbudu meatballs', 'Kadınbudu köfte', 'Kadınbudu-Köfte', 'Albóndigas con arroz', 'お米入りキョフテ', '米饭肉饼'),
  dish('vegetable', 'Green beans in olive oil', 'Zeytinyağlı taze fasulye', 'Grüne Bohnen in Olivenöl', 'Judías verdes en aceite', 'いんげんのオリーブオイル煮', '橄榄油四季豆'),
  dish('vegetable', 'Spinach stew', 'Ispanak yemeği', 'Spinatpfanne', 'Guiso de espinacas', 'ほうれん草の煮込み', '炖菠菜'),
  dish('vegetable', 'Mixed vegetable stew', 'Türlü', 'Gemüseeintopf', 'Guiso de verduras', '野菜の煮込み', '炖杂菜'),
  dish('vegetable', 'Stuffed peppers', 'Biber dolması', 'Gefüllte Paprika', 'Pimientos rellenos', 'ピーマンの詰め物', '酿甜椒'),
  dish('vegetable', 'Leeks in olive oil', 'Zeytinyağlı pırasa', 'Lauch in Olivenöl', 'Puerros en aceite', 'ポロねぎのオリーブオイル煮', '橄榄油韭葱'),
  dish('vegetable', 'Zucchini fritters', 'Kabak mücver', 'Zucchinipuffer', 'Tortitas de calabacín', 'ズッキーニのお焼き', '西葫芦煎饼'),
  dish('legume', 'White bean stew', 'Kuru fasulye', 'Weiße Bohnen', 'Alubias guisadas', '白いんげん豆の煮込み', '炖白芸豆'),
  dish('legume', 'Chickpea stew', 'Nohut yemeği', 'Kichererbseneintopf', 'Guiso de garbanzos', 'ひよこ豆の煮込み', '炖鹰嘴豆'),
  dish('legume', 'Borlotti bean pilaki', 'Barbunya pilaki', 'Borlotti-Bohnen', 'Alubias borlotti', 'うずら豆の煮込み', '炖花芸豆'),
  dish('legume', 'Green lentil stew', 'Yeşil mercimek yemeği', 'Grüne Linsen', 'Lentejas guisadas', '緑レンズ豆の煮込み', '炖绿扁豆'),
  dish('legume', 'White bean salad', 'Piyaz', 'Bohnensalat', 'Ensalada de alubias', '白いんげん豆のサラダ', '白芸豆沙拉'),
  dish('legume', 'Falafel', 'Falafel', 'Falafel', 'Falafel', 'ファラフェル', '炸豆丸子'),
  dish('grain', 'Baked pasta', 'Fırında makarna', 'Nudelauflauf', 'Pasta al horno', 'マカロニのオーブン焼き', '烤通心粉'),
  dish('grain', 'Manti dumplings', 'Mantı', 'Manti', 'Manti turcos', 'マントゥ', '土耳其饺子'),
  dish('grain', 'Bulgur pilaf', 'Bulgur pilavı', 'Bulgurpilaw', 'Pilaf de bulgur', 'ブルグルのピラフ', '碎麦饭'),
  dish('grain', 'Spaghetti bolognese', 'Spagetti bolonez', 'Spaghetti bolognese', 'Espaguetis a la boloñesa', 'ミートソーススパゲッティ', '肉酱意面'),
  dish('grain', 'Stuffed flatbread', 'Gözleme', 'Gefülltes Fladenbrot', 'Pan plano relleno', 'ギョズレメ', '馅饼'),
  dish('grain', 'Rice with chicken', 'Tavuklu pilav', 'Reis mit Hähnchen', 'Arroz con pollo', '鶏肉のせピラフ', '鸡肉饭'),
];
