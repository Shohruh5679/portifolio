import type { Language } from '../i18n'

type CaseStudy = {
  challenge: string
  role: string
  result: string
}

export const caseStudies: Record<string, Record<Language, CaseStudy>> = {
  'restaurant-pos': {
    en: {
      challenge: 'Restaurant staff need one place to manage tables, orders and receipts.',
      role: 'Built a Django POS with waiter and admin views, menu and staff management, reports and configurable VAT.',
      result: 'The repository contains the working flows and Railway deployment configuration; a public product demo is not provided.',
    },
    uz: {
      challenge: 'Restoran xodimlariga stollar, buyurtmalar va cheklarni bir joyda boshqarish kerak.',
      role: 'Django asosida ofitsiant va admin panellari, menyu va xodimlar boshqaruvi, hisobotlar hamda sozlanadigan QQS bilan POS yaratdim.',
      result: 'Repozitoriyda ish jarayonlari va Railway sozlamalari bor; ommaviy demo taqdim etilmagan.',
    },
    ru: {
      challenge: 'Сотрудникам ресторана нужно управлять столами, заказами и чеками в одном месте.',
      role: 'Создал POS на Django с панелями официанта и администратора, управлением меню и персоналом, отчётами и настраиваемым НДС.',
      result: 'В репозитории есть рабочие сценарии и конфигурация для Railway; публичного демо нет.',
    },
  },
  'heritage-voice': {
    en: {
      challenge: 'Visitors need an accessible way to discover Khiva monuments in their preferred language, including when connectivity is limited.',
      role: 'Built a Flutter guide with a local monument catalogue, Uzbek/English/Russian content, TTS playback, tours and Supabase-backed admin tools.',
      result: 'The pilot includes two tours and twelve stops.',
    },
    uz: {
      challenge: 'Sayyohlarga Xiva obidalarini o‘z tilida, internet cheklangan paytda ham tanish imkoniyati kerak.',
      role: 'Lokal obidalar katalogi, uch tildagi matnlar, TTS audio, ekskursiyalar va Supabase admin vositalari bilan Flutter gid yaratdim.',
      result: 'Pilotda ikki ekskursiya va 12 bekat bor.',
    },
    ru: {
      challenge: 'Туристам нужен доступ к памятникам Хивы на своём языке, в том числе при слабом интернете.',
      role: 'Создал гид на Flutter с локальным каталогом, контентом на трёх языках, озвучиванием TTS, экскурсиями и админ-инструментами Supabase.',
      result: 'В пилоте две экскурсии и 12 остановок.',
    },
  },
  'xiva-bron': {
    en: {
      challenge: 'People looking for places in Khiva need a quick way to compare venues and explore booking options.',
      role: 'Built a responsive catalogue with search, filters, venue details and a browser-only booking flow using HTML, CSS and JavaScript.',
      result: 'The interactive demo runs in the browser. Reservations stay on that device and are not sent to venues.',
    },
    uz: {
      challenge: 'Xivada joy izlayotganlar maskanlarni tez solishtirish va bronlash imkoniyatlarini ko‘rishni xohlaydi.',
      role: 'HTML, CSS va JavaScript bilan qidiruv, filtrlar, maskan tafsilotlari va brauzer ichidagi bron jarayoniga ega moslashuvchan katalog yaratdim.',
      result: 'Interaktiv demo brauzerda ishlaydi. Bron so‘rovlari faqat shu qurilmada saqlanadi va maskanlarga yuborilmaydi.',
    },
    ru: {
      challenge: 'Гостям Хивы нужен быстрый способ сравнить заведения и посмотреть варианты бронирования.',
      role: 'Создал адаптивный каталог на HTML, CSS и JavaScript с поиском, фильтрами, карточками заведений и сценарием бронирования в браузере.',
      result: 'Интерактивное демо работает в браузере. Заявки хранятся только на устройстве и не отправляются заведениям.',
    },
  },
}
