# Antrenman

Spor salonunda set, kilo, tekrar ve RIR kaydetmek için telefonda çalışan bir PWA.

- Google ya da e-posta ile giriş, kayıtlar Firebase Firestore'da hesap başına saklanır.
- Giriş yapmadan da çalışır, o zaman veriler sadece cihazda kalır.
- İnternet yokken de kayıt alınır, bağlantı gelince gönderilir.
- Hazır programlar kopyalanabilir ya da sıfırdan program oluşturulabilir.

Dosyalar güncellendiğinde yeni sürüm bir sonraki açılışta gelir. Takılırsa `sw.js` içindeki `V` sürümünü artır.
