import type { Language } from '../i18n'

type CaseStudy = {
  challenge: string
  role: string
  result: string
}

export const caseStudies: Record<string, Record<Language, CaseStudy>> = {
  'restaurant-pos': {
    en: {
      challenge:
        'Restaurant staff need one place to manage tables, orders and receipts.',
      role: 'Built a Django POS with waiter and admin views, menu and staff management, reports and configurable VAT.',
      result:
        'The repository contains the working flows and Railway deployment configuration; a public product demo is not provided.',
    },
    uz: {
      challenge:
        'Restoran xodimlariga stollar, buyurtmalar va cheklarni bir joyda boshqarish kerak.',
      role: 'Django asosida ofitsiant va admin panellari, menyu va xodimlar boshqaruvi, hisobotlar hamda sozlanadigan QQS bilan POS yaratdim.',
      result:
        'Repozitoriyda ish jarayonlari va Railway sozlamalari bor; ommaviy demo taqdim etilmagan.',
    },
    ru: {
      challenge:
        'Сотрудникам ресторана нужно управлять столами, заказами и чеками в одном месте.',
      role: 'Создал POS на Django с панелями официанта и администратора, управлением меню и персоналом, отчётами и настраиваемым НДС.',
      result:
        'В репозитории есть рабочие сценарии и конфигурация для Railway; публичного демо нет.',
    },
  },
  'heritage-voice': {
    en: {
      challenge:
        'Visitors need an accessible way to discover Khiva monuments in their preferred language, including when connectivity is limited.',
      role: 'Built a Flutter guide with a local monument catalogue, Uzbek/English/Russian content, TTS playback, tours and Supabase-backed admin tools.',
      result: 'The pilot includes two tours and twelve stops.',
    },
    uz: {
      challenge:
        'Sayyohlarga Xiva obidalarini o‘z tilida, internet cheklangan paytda ham tanish imkoniyati kerak.',
      role: 'Lokal obidalar katalogi, uch tildagi matnlar, TTS audio, ekskursiyalar va Supabase admin vositalari bilan Flutter gid yaratdim.',
      result: 'Pilotda ikki ekskursiya va 12 bekat bor.',
    },
    ru: {
      challenge:
        'Туристам нужен доступ к памятникам Хивы на своём языке, в том числе при слабом интернете.',
      role: 'Создал гид на Flutter с локальным каталогом, контентом на трёх языках, озвучиванием TTS, экскурсиями и админ-инструментами Supabase.',
      result: 'В пилоте две экскурсии и 12 остановок.',
    },
  },
  'xiva-bron': {
    en: {
      challenge:
        'People looking for places in Khiva need a quick way to compare venues and explore booking options.',
      role: 'Built a responsive catalogue with search, filters, venue details and a browser-only booking flow using HTML, CSS and JavaScript.',
      result:
        'The interactive demo runs in the browser. Reservations stay on that device and are not sent to venues.',
    },
    uz: {
      challenge:
        'Xivada joy izlayotganlar maskanlarni tez solishtirish va bronlash imkoniyatlarini ko‘rishni xohlaydi.',
      role: 'HTML, CSS va JavaScript bilan qidiruv, filtrlar, maskan tafsilotlari va brauzer ichidagi bron jarayoniga ega moslashuvchan katalog yaratdim.',
      result:
        'Interaktiv demo brauzerda ishlaydi. Bron so‘rovlari faqat shu qurilmada saqlanadi va maskanlarga yuborilmaydi.',
    },
    ru: {
      challenge:
        'Гостям Хивы нужен быстрый способ сравнить заведения и посмотреть варианты бронирования.',
      role: 'Создал адаптивный каталог на HTML, CSS и JavaScript с поиском, фильтрами, карточками заведений и сценарием бронирования в браузере.',
      result:
        'Интерактивное демо работает в браузере. Заявки хранятся только на устройстве и не отправляются заведениям.',
    },
  },
  'xiva-taxi': {
    en: {
      challenge:
        'Passengers and drivers need a consistent way to create, accept and follow a ride.',
      role: 'Implemented fare quotes, dispatch rules, ride transitions, GPS/WebSocket updates and a Flutter client.',
      result:
        'A local taxi MVP with demo workflows. Public service availability and production payments are not established.',
    },
    uz: {
      challenge:
        'Yo‘lovchi va haydovchiga safarni yaratish, qabul qilish va kuzatishning izchil yo‘li kerak.',
      role: 'Tariflar, dispatch qoidalari, safar holatlari, GPS/WebSocket yangilanishlari va Flutter mijozini yaratdim.',
      result:
        'Demo jarayonlari bor lokal taksi MVP. Ommaviy xizmat va production to‘lovlar tasdiqlanmagan.',
    },
    ru: {
      challenge:
        'Пассажирам и водителям нужен последовательный процесс заказа, принятия и отслеживания поездки.',
      role: 'Реализовал тарифы, назначение водителей, состояния поездки, GPS/WebSocket и клиент Flutter.',
      result:
        'Локальный MVP такси с демонстрационными сценариями. Публичный сервис и production-платежи не подтверждены.',
    },
  },
  'bilim-lms': {
    en: {
      challenge:
        'Learning centers need organized student, attendance and balance records.',
      role: 'Built role-based Django APIs, attendance rewards, payment records, a coin shop and idempotent monthly billing.',
      result:
        'An LMS/billing foundation with a partially connected Next.js interface; provider payment integrations remain unfinished.',
    },
    uz: {
      challenge:
        'O‘quv markazlariga o‘quvchilar, davomat va balans yozuvlarini tartibli boshqarish kerak.',
      role: 'Rolli Django API’lari, davomat mukofoti, to‘lov qaydlari, Coin do‘koni va takroriy yechimdan himoyalangan billingni yaratdim.',
      result:
        'Next.js interfeysi qisman ulangan LMS/billing poydevori. To‘lov provayderlari integratsiyasi tugallanmagan.',
    },
    ru: {
      challenge:
        'Учебным центрам нужны упорядоченные записи об учениках, посещаемости и балансе.',
      role: 'Создал ролевые API Django, награды за посещаемость, учёт платежей, магазин монет и идемпотентный биллинг.',
      result:
        'Основа LMS/billing с частично подключённым Next.js. Интеграции платёжных провайдеров не завершены.',
    },
  },
  karvonboshi: {
    en: {
      challenge:
        'Freight, vehicles and company deal processes need a common backend.',
      role: 'Implemented listings, company membership, rule-based matching, deal-state transitions, private document access and audit records.',
      result:
        'A logistics MVP under development. Hosting, real provider delivery and existing CI issues still need separate work.',
    },
    uz: {
      challenge:
        'Yuk, transport va kompaniya bitimlari uchun umumiy backend kerak.',
      role: 'E’lonlar, kompaniya a’zoligi, qoidali moslashtirish, bitim holatlari, yopiq hujjatlarga kirish va audit yozuvlarini yaratdim.',
      result:
        'Rivojlantirilayotgan logistika MVP. Hosting, haqiqiy provayderlar va mavjud CI muammolari ustida alohida ish kerak.',
    },
    ru: {
      challenge: 'Грузам, транспорту и сделкам компаний нужен общий backend.',
      role: 'Реализовал объявления, членство компаний, подбор по правилам, состояния сделок, приватные документы и аудит.',
      result:
        'Логистический MVP в разработке. Хостинг, реальные провайдеры и существующие ошибки CI требуют отдельной работы.',
    },
  },
  'wine-classifier': {
    en: {
      challenge:
        'Explore how a trained classification model can be served through a typed API.',
      role: "Trained a Random Forest on scikit-learn's wine dataset and exposed a 13-feature request through FastAPI.",
      result:
        'An educational inference API. No published accuracy benchmark, dedicated test suite or production deployment is claimed.',
    },
    uz: {
      challenge:
        'O‘qitilgan klassifikatsiya modelini sonli API orqali taqdim etishni o‘rganish.',
      role: 'Scikit-learn wine to‘plamida Random Forest o‘qitib, FastAPI orqali 13 belgili so‘rovni yaratdim.',
      result:
        'O‘quv inference API. E’lon qilingan aniqlik benchmarki, alohida test to‘plami yoki production deploy tasdiqlanmagan.',
    },
    ru: {
      challenge:
        'Изучить предоставление обученной модели классификации через типизированный API.',
      role: 'Обучил Random Forest на wine из scikit-learn и создал запрос из 13 признаков в FastAPI.',
      result:
        'Учебный API инференса. Опубликованные метрики, отдельный набор тестов и production-развёртывание не заявлены.',
    },
  },
  'telegram-bots': {
    en: {
      challenge:
        'Explore small conversational and utility workflows inside Telegram.',
      role: 'Worked with Python/aiogram message handlers and external API-client wiring in small bot experiments.',
      result:
        'Early learning repositories. Active hosted bots, current provider credentials and production availability are not verified.',
    },
    uz: {
      challenge:
        'Telegram ichidagi kichik muloqot va foydali vosita jarayonlarini o‘rganish.',
      role: 'Kichik bot tajribalarida Python/aiogram xabar handlerlari va tashqi API mijozlari bilan ishladim.',
      result:
        'Dastlabki o‘quv repozitoriylari. Ishlab turgan botlar, joriy provayder kalitlari va production mavjudligi tekshirilmagan.',
    },
    ru: {
      challenge: 'Изучить небольшие диалоговые и полезные сценарии в Telegram.',
      role: 'Работал с обработчиками сообщений Python/aiogram и подключением внешних API в небольших экспериментах.',
      result:
        'Ранние учебные репозитории. Работающие хостинг-боты, текущие ключи и доступность production не проверены.',
    },
  },
  'weather-bot': {
    en: {
      challenge:
        'Return city weather information in a simple Telegram conversation.',
      role: 'Connected aiogram message handlers to a weather API and formatted the replies.',
      result:
        'A small bot experiment. Provider configuration and real hosted operation require a separate check.',
    },
    uz: {
      challenge: 'Telegram muloqotida shahar ob-havosi haqida javob qaytarish.',
      role: 'Aiogram xabar handlerlarini ob-havo API’siga ulab, javoblarni shakllantirdim.',
      result:
        'Kichik bot tajribasi. Provayder sozlamalari va haqiqiy hostingda ishlashi alohida tekshiruv talab qiladi.',
    },
    ru: {
      challenge: 'Показывать погоду города в простом диалоге Telegram.',
      role: 'Подключил обработчики aiogram к погодному API и сформировал ответы.',
      result:
        'Небольшой эксперимент с ботом. Настройки провайдера и реальная работа на хостинге требуют проверки.',
    },
  },
}
