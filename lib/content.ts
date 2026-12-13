export type Lang = "et" | "en" | "ru";

export const languages: { code: Lang; label: string }[] = [
  { code: "et", label: "ET" },
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

export type SiteText = {
  navVideos: string;
  navContact: string;
  eyebrow: string;
  title: string;
  intro: string;
  watchVideos: string;
  getPriceList: string;
  heroCardTop: string;
  heroCardMain: string;
  videosEyebrow: string;
  videosTitle: string;
  videosText: string;
  playVideo: string;
  openOn: string;
  formEyebrow: string;
  formTitle: string;
  formText: string;
  formName: string;
  formNamePlaceholder: string;
  formEmail: string;
  formMessage: string;
  formMessagePlaceholder: string;
  formSend: string;
  formSending: string;
  formSuccess: string;
  formError: string;
  socialTitle: string;
  socialText: string;
  footerText: string;
  videoDescriptions: Record<string, string>;
};

export const texts: Record<Lang, SiteText> = {
  et: {
    navVideos: "Videod",
    navContact: "Kontakt",
    eyebrow: "TLN FPV · TALLINN, EESTI",
    title: "FPV-lennud Tallinnas ja üle Eesti",
    intro:
      "Olen Kristofer, A1/A3 litsentsiga droonipiloot. Filmin FPV-drooniga hooneid ja ruume ühe sujuva lennuga — nii sees kui ka väljas. Olen omanike loal filminud Linnahallis, Teletornis, Energia avastuskeskuses ja Eesti muuseumides.",
    watchVideos: "Vaata videoid",
    getPriceList: "Küsi hinnakirja",
    heroCardTop: "ÜKS LEND · SEES JA VÄLJAS",
    heroCardMain: "FLY · FILM · TALLINN",
    videosEyebrow: "VIDEOD",
    videosTitle: "Vaata, kuidas see välja näeb",
    videosText:
      "Kolm videot kolmelt platvormilt — TikTokist, Instagramist ja YouTube'ist. Vajuta, et esitada.",
    playVideo: "Esita video",
    openOn: "Ava",
    formEyebrow: "HINNAKIRI",
    formTitle: "Kirjuta mulle, et saada hinnakirja",
    formText:
      "Räägi lühidalt, mida soovid filmida — hotelli, restorani, kinnisvaraobjekti või midagi muud — ja saadan hinnakirja ning pakun sobiva lahenduse.",
    formName: "Nimi",
    formNamePlaceholder: "Sinu nimi",
    formEmail: "E-post",
    formMessage: "Sõnum",
    formMessagePlaceholder: "Mida soovid filmida?",
    formSend: "Saada",
    formSending: "Saadan…",
    formSuccess: "Sõnum saadetud. Aitäh — vastan esimesel võimalusel!",
    formError: "Sõnumit ei õnnestunud saata. Proovi uuesti või kirjuta mulle sotsiaalmeedias.",
    socialTitle: "Leia mind sotsiaalmeediast",
    socialText: "Uued videod, lühiklipid ja kaadrid kulisside tagant — iga päev.",
    footerText: "FPV-lennud Tallinnas ja üle Eesti",
    videoDescriptions: {
      pohjarannik: "Põhjaranniku sanatoorium — mosaiiksaal ja mahajäetud ruumid ühe lennuga.",
      linnahall: "Linnahall — Tallinna ikooniline hoone seest ja väljast.",
      projekteerijate: "Projekteerijate maja — ametlikult kokku lepitud sise-lend Ravala 8 hoones.",
    },
  },
  en: {
    navVideos: "Videos",
    navContact: "Contact",
    eyebrow: "TLN FPV · TALLINN, ESTONIA",
    title: "FPV flights in Tallinn and across Estonia",
    intro:
      "I'm Kristofer, an A1/A3 licensed drone pilot. I film buildings and interiors in one smooth FPV flight — inside and out. With owners' permission I've flown in Linnahall, Tallinn TV Tower, Energia Discovery Centre and Estonian museums.",
    watchVideos: "Watch videos",
    getPriceList: "Get the price list",
    heroCardTop: "ONE FLIGHT · INSIDE AND OUT",
    heroCardMain: "FLY · FILM · TALLINN",
    videosEyebrow: "VIDEOS",
    videosTitle: "See how it looks",
    videosText:
      "Three videos from three platforms — TikTok, Instagram and YouTube. Click to play.",
    playVideo: "Play video",
    openOn: "Open on",
    formEyebrow: "PRICE LIST",
    formTitle: "Message me to get the price list",
    formText:
      "Tell me briefly what you'd like filmed — a hotel, a restaurant, a property or something else — and I'll send the price list and suggest the right option.",
    formName: "Name",
    formNamePlaceholder: "Your name",
    formEmail: "Email",
    formMessage: "Message",
    formMessagePlaceholder: "What would you like filmed?",
    formSend: "Send",
    formSending: "Sending…",
    formSuccess: "Message sent. Thank you — I'll get back to you as soon as possible!",
    formError: "The message could not be sent. Please try again or message me on social media.",
    socialTitle: "Find me on social media",
    socialText: "New videos, short clips and behind-the-scenes footage — every day.",
    footerText: "FPV flights in Tallinn and across Estonia",
    videoDescriptions: {
      pohjarannik: "Põhjarannik sanatorium — the mosaic hall and abandoned rooms in one flight.",
      linnahall: "Linnahall — Tallinn's iconic building, inside and out.",
      projekteerijate: "Projekteerijate maja — an officially agreed indoor flight at Ravala 8.",
    },
  },
  ru: {
    navVideos: "Видео",
    navContact: "Контакт",
    eyebrow: "TLN FPV · ТАЛЛИНН, ЭСТОНИЯ",
    title: "FPV-полёты в Таллине и по всей Эстонии",
    intro:
      "Я Кристофер, пилот дрона с лицензией A1/A3. Снимаю здания и интерьеры одним плавным FPV-полётом — внутри и снаружи. С разрешения владельцев летал в Linnahall, Таллинской телебашне, центре Energia и эстонских музеях.",
    watchVideos: "Смотреть видео",
    getPriceList: "Узнать прайс-лист",
    heroCardTop: "ОДИН ПОЛЁТ · ВНУТРИ И СНАРУЖИ",
    heroCardMain: "FLY · FILM · TALLINN",
    videosEyebrow: "ВИДЕО",
    videosTitle: "Посмотри, как это выглядит",
    videosText:
      "Три видео с трёх площадок — TikTok, Instagram и YouTube. Нажми, чтобы смотреть.",
    playVideo: "Смотреть видео",
    openOn: "Открыть в",
    formEyebrow: "ПРАЙС-ЛИСТ",
    formTitle: "Напиши мне, чтобы узнать прайс-лист",
    formText:
      "Расскажи коротко, что хочешь снять — отель, ресторан, объект недвижимости или что-то другое, — и я пришлю прайс-лист и предложу подходящий вариант.",
    formName: "Имя",
    formNamePlaceholder: "Твоё имя",
    formEmail: "Email",
    formMessage: "Сообщение",
    formMessagePlaceholder: "Что хочешь снять?",
    formSend: "Отправить",
    formSending: "Отправляю…",
    formSuccess: "Сообщение отправлено. Спасибо — отвечу при первой возможности!",
    formError: "Не удалось отправить сообщение. Попробуй ещё раз или напиши мне в соцсетях.",
    socialTitle: "Я в соцсетях",
    socialText: "Новые видео, короткие клипы и кадры за кулисами — каждый день.",
    footerText: "FPV-полёты в Таллине и по всей Эстонии",
    videoDescriptions: {
      pohjarannik: "Санаторий Põhjarannik — мозаичный зал и заброшенные помещения одним полётом.",
      linnahall: "Linnahall — знаковое здание Таллинна внутри и снаружи.",
      projekteerijate: "Projekteerijate maja — официально согласованный полёт внутри здания на Ravala 8.",
    },
  },
};
