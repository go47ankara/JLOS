// Firebaseコンソールの const firebaseConfig = {...}; をここに貼り替える。
 const firebaseConfig = {
    apiKey: "AIzaSyCT0incplScYmqk3QuDKupBFENlSg0uzdg",
    authDomain: "jlos-24-prefectures-final-2026.firebaseapp.com",
    projectId: "jlos-24-prefectures-final-2026",
    storageBucket: "jlos-24-prefectures-final-2026.firebasestorage.app",
    messagingSenderId: "228518466100",
    appId: "1:228518466100:web:47d0af2da3a479a3463061"
  };

// 大会情報（トルコ標準時 UTC+03:00）
const EVENT = Object.freeze({
  year: 2027,
  collection: "rankings",
  start: "2026-12-29T00:00:00+03:00",
  end: "2027-01-08T00:00:00+03:00",
  dates: "29 Aralık 2026 – 7 Ocak 2027",
  timezone: "Türkiye saati",
  sdk: "13.5.1"
});
const EVENT_CONFIGURED = !!firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("PASTE_");
const eventState = (now=Date.now()) => now < Date.parse(EVENT.start) ? "before" : now >= Date.parse(EVENT.end) ? "after" : "open";
