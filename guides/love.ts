import type { Guide } from './types';

const guide: Guide = {
  tr: {
    sections: [
      {
        title: 'Soruları birlikte nasıl kullanırsınız?',
        body: [
          {
            steps: [
              'Bir konu seçin: birbirini tanıma, günlük hayat, anılar ya da hayaller ve planlar. Karışık olsun isterseniz “Hepsi”nde bırakın.',
              'Soruyu çekin, biri yüksek sesle okusun.',
              'Önce soran değil, öteki cevaplasın; sonra yer değiştirin.',
              'İkiniz de cevap verince yeni soruya geçin.',
            ],
          },
          'Her konuda 12 soru var. Kaçıncı soruda olduğunuz kartın altında yazar.',
        ],
      },
      {
        title: 'Hangi konu ne zaman?',
        body: [
          {
            list: [
              '**Yeni tanışıyorsanız** “Birbirini tanıma” ile başlayın; sorular kişiyi merak eder ama sıkıştırmaz.',
              '**Uzun süredir birlikteyseniz** “Anılar” daha çok güldürür, aynı günü iki ayrı ağızdan dinlersiniz.',
              '**Uzaktaysanız** görüntülü konuşmada biriniz ekranı paylaşsın, soruları birlikte çekin.',
              '**Yolda ya da restoranda sıra beklerken** “Günlük hayat” kısa cevaplar için uygundur.',
            ],
          },
        ],
      },
      {
        title: 'Sohbeti sınava çevirmeyin',
        body: [
          'Cevabı düzeltmek yerine “Neden böyle düşündün?” diye sorun. İstemediğiniz soruyu gerekçe göstermeden geçmek serbest olsun. Bir soruda takılıp yarım saat konuşursanız gerisini bırakın; amaç 48 soruyu bitirmek değil, birbirinizi dinlemektir.',
        ],
      },
    ],
    faq: [
      {
        q: 'Sorular evli çiftler için de uygun mu?',
        a: 'Evet. Soruların hiçbiri ilişkinin ne kadar yeni olduğunu varsaymaz. Arkadaşlar ve kardeşler de çoğunu kullanabilir.',
      },
      {
        q: 'Kendi sorularımızı ekleyebilir miyiz?',
        a: 'Bu sayfada eklenmez. Kendi sorularınızı ana çarka seçenek olarak yazıp Çarklarım’a kaydedebilirsiniz; bir seçenek en fazla 60 karakter olur.',
      },
    ],
  },
  en: {
    sections: [
      {
        title: 'How to use the questions together',
        body: [
          {
            steps: [
              'Choose a topic: getting to know each other, everyday life, memories, or dreams and plans. Leave it on “All” for a mix.',
              'Draw a question and have one of you read it out.',
              'The other one answers first; then swap.',
              'When you have both answered, draw the next.',
            ],
          },
          'Every topic has 12 questions. The number under the card shows how far you are.',
        ],
      },
      {
        title: 'Which topic for which moment?',
        body: [
          {
            list: [
              '**If you have just met,** start with “Getting to know each other”. The questions are curious without putting anyone on the spot.',
              '**If you have been together for years,** “Memories” gets the most laughs: you hear the same day told in two ways.',
              '**If you are far apart,** share a screen on a video call and draw the questions together.',
              '**On the road or waiting for a table,** “Everyday life” suits short answers.',
            ],
          },
        ],
      },
      {
        title: 'Keep it a conversation, not an exam',
        body: [
          'Instead of correcting an answer, ask “What makes you say that?”. Agree that either of you may skip a question without giving a reason. If one question keeps you talking for half an hour, forget the rest; the point is to listen to each other, not to finish all 48.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do the questions suit married couples?',
        a: 'Yes. None of them assumes how new the relationship is. Friends and siblings can use most of them, too.',
      },
      {
        q: 'Can we add our own questions?',
        a: 'Not on this page. You can type them as options on the main wheel and save it under My wheels; one option can have up to 60 characters.',
      },
    ],
  },
};

export default guide;
