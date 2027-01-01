BUYUK VURGUN - 20 OYUNCULU ONLINE KURULUM

PAKET ICERIGI
- index.html / oyun.html / kapak.jpg: oyun sitesi
- server.js / package.json: Socket.IO multiplayer sunucusu

1) SUNUCUYU YAYINLA (Render)
- https://render.com adresinde hesap ac.
- New > Web Service sec.
- Bu ZIP'i bilgisayarinda acip klasoru GitHub reposuna yukle; Render'da o repoyu sec.
- Runtime: Node. Build Command: npm install. Start Command: npm start.
- Deploy tamamlaninca Render sana https://....onrender.com adresi verir.
- Sunucu kontrolu: https://....onrender.com/health adresi JSON olarak ok:true donmeli.

2) OYUNU SUNUCUYA BAGLA
- oyun.html dosyasinda su satiri bul:
  const NET_SERVER_URL=window.BUYUK_VURGUN_SERVER_URL||'BURAYA_RENDER_SUNUCU_ADRESI';
- 'BURAYA_RENDER_SUNUCU_ADRESI' yerine kendi Render adresini yaz. Ornek:
  const NET_SERVER_URL=window.BUYUK_VURGUN_SERVER_URL||'https://buyuk-vurgun-online.onrender.com';
- oyun.html dosyasini kaydet.

3) NETLIFY'A YENIDEN YUKLE
- index.html, oyun.html ve kapak.jpg dosyalarini Netlify sitenin deploy alanina birlikte yukle.
- Eski deploy'un uzerine yeni dosyalari yayinla.
- Oyunu iki farkli cihazda/sekmede ac; baglanti kuruldugunda oyuncular birbirini gorur.

NOTLAR
- Render sunucusu ve Netlify site adresi ayri seylerdir.
- Bu ilk surum 20 kisiye kadar ayni odaya baglanir; oyuncu konumu ve arac durumu senkronize edilir.
- Gorev ilerlemesi, para, hasar, polis/NPC davranisi ve arac fizik simulasyonu henuz ortak sunucuya tasinmamistir; her cihazda yerel olarak calisir.
- Oyuncularin konumlari sunucu tarafinda temel aralik kontrollerinden gecirilir. Gercek yayina cikmadan once kimlik dogrulama, oda/oyuncu yetkilendirme, rate limiting ve hile onleme eklenmelidir.
