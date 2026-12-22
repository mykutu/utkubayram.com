// Öğrenme motoru: beceri başına bilgi tahmini, yanlış takibi, aralıklı hatırlatma ve sonraki yolculuğun planı.
// Saf fonksiyonlar: günü dışarıdan alır, böylece benzetimle sınanabilir.
const AV={'2':{'yuz.karsi':'123','yuz.dogru':'123','yuz.kur':'123','rit.ileri':'123','rit.tek':'123','top.duz':'1','top.tahmin':'123','top.eksik':'123','cik.duz':'1','cik.fark':'123','cik.iliski':'123','car.sira':'123','car.kolay':'123','bol.pay':'123','kes.oku':'123','kes.butun':'123','kes.boya':'123','saat.kur':'123','saat.oku':'123','para.birim':'123','para.ustu':'123','para.ode':'123','para.tahmin':'123','geo.harf':'123','geo.ad':'123','geo.sim':'123','geo.cisim':'123','pro.kalan':'123','pro.grup':'123','pro.paylas':'123','pro.fazla':'123','veri.oku':'123','veri.enc':'123','yuz.deger':'23','yuz.grup':'23','yuz.yuvar':'23','rit.geri':'23','rit.kural':'23','top.elde':'23','top.yol':'23','cik.yol':'23','cik.boz':'23','car.komsu':'23','bol.aile':'23','kes.grup':'23','saat.sure':'23','saat.birim':'23','pro.sec':'23','pro.gereksiz':'23','pro.iki':'23','veri.toplam':'23','veri.fark':'23','top.uc':'3'},'3':{'yuz.karsi':'123','yuz.dogru':'123','yuz.kur':'123','rit.tek':'123','rit.ileri':'123','top.duz':'1','top.tahmin':'123','top.eksik':'123','cik.duz':'1','cik.iliski':'123','cik.fark':'123','car.sira':'123','car.kolay':'12','car.zor':'12','bol.pay':'12','bol.aile':'12','kes.oku':'123','kes.butun':'123','kes.boya':'123','saat.oku':'123','saat.kur':'123','para.ustu':'123','para.birim':'123','para.ode':'123','para.tahmin':'123','geo.harf':'1','geo.sim':'123','geo.ad':'123','geo.cisim':'123','pro.paylas':'123','pro.grup':'123','pro.kalan':'123','pro.fazla':'123','veri.enc':'123','veri.oku':'123','yuz.grup':'23','yuz.deger':'23','yuz.yuvar':'23','rit.kural':'23','rit.geri':'23','top.elde':'23','top.yol':'23','cik.boz':'23','cik.yol':'23','car.komsu':'23','kes.grup':'23','kes.karsi':'23','saat.birim':'23','saat.sure':'23','geo.cevre':'23','pro.gereksiz':'23','pro.sec':'23','pro.iki':'23','veri.fark':'23','veri.toplam':'23','top.uc':'3','car.iki':'3','car.on':'3','bol.kalan':'3','bol.yorum':'3'}};
// [kimlik, ad, ön koşullar, evde ne yapılır]
const SK=[
['yuz.kur','Sayıyı bloklarla kurma',[],'Kürdanları onar onar bağlayın. Bir sayı söyleyin, demet ve teklerle kursun.'],
['yuz.dogru','Sayının doğrudaki yeri',['yuz.kur'],'Bir ipin iki ucuna en küçük ve en büyük sayıyı yazın. Söylediğiniz sayının yerine mandal taksın.'],
['yuz.karsi','Sayıları karşılaştırma',['yuz.kur'],'Aynı rakamlardan iki sayı kurun (312 ve 321). Hangisi büyük, neden, anlatsın.'],
['yuz.deger','Rakamın basamak değeri',['yuz.kur'],'“Bu sayıdaki 4 kaç eder?” diye sorun. 4 mü, 40 mı, 400 mü?'],
['yuz.yuvar','En yakın onluğa yuvarlama',['yuz.dogru'],'Market fişindeki sayıları en yakın onluğa birlikte yuvarlayın.'],
['yuz.grup','10 birliği onluğa çevirme',['yuz.deger'],'14 tek kürdanı verin. 1 demet ve 4 tek olduğunu kendisi bulsun. Eldeli toplamanın temeli budur.'],
['rit.ileri','İleriye ritmik sayma',[],'Merdivende her basamakta aynı sayıyı ekleyerek sayın.'],
['rit.geri','Geriye ritmik sayma',['rit.ileri'],'Yukarıdan inerken geriye sayın. Çıkarma ve bölmeye hazırlar.'],
['rit.tek','Tek ve çift sayılar',[],'Çorapları eşleştirin. Açıkta kalan varsa sayı tektir.'],
['rit.kural','Örüntünün kuralını bulma',['rit.ileri'],'Siz gizli bir kuralla sayın, kuralı o bulsun. Sonra yer değiştirin.'],
['top.duz','Eldesiz toplama',['yuz.kur'],'İki fiyatı onluk ve birliklerine ayırarak toplayın.'],
['top.elde','Eldeli toplama',['top.duz','yuz.grup'],'Kürdan demetleriyle 38 + 25 yapın. 10 tek olunca yeni demet bağlatın.'],
['top.tahmin','Toplamı tahmin etme',['top.duz','yuz.yuvar'],'Kasaya varmadan sepetin tutarını tahmin etsin, sonra fişe baksın.'],
['top.eksik','Eksik parçayı bulma',['top.duz'],'“Bende 37 var, 100 olması için kaç lazım?” oyunu oynayın.'],
['top.uc','Üç sayıyı toplama',['top.elde'],'Üç fiyatı hangi sırayla toplamanın kolay olduğunu sorun.'],
['top.yol','Toplamada iki yolu karşılaştırma',['top.elde'],'Aynı toplamayı ikiniz farklı yoldan yapın ve yollarınızı anlatın.'],
['cik.duz','Onluk bozmadan çıkarma',['yuz.kur'],'Demet ve teklerden alarak çıkarma yapın.'],
['cik.boz','Onluk bozarak çıkarma',['cik.duz','yuz.grup'],'52 − 27 için bir demeti çözdürün. “Tekler yetmedi, ne yapabiliriz?” diye sorun.'],
['cik.fark','Yakın sayıların farkı',['cik.duz'],'İki yaş ya da iki tarih arasını küçükten büyüğe sayarak bulun.'],
['cik.iliski','Toplama ile çıkarma ilişkisi',['top.duz','cik.duz'],'Üç sayılık bir aile kurun (8, 5, 13) ve dört işlemini yazdırın.'],
['cik.yol','Çıkarmada iki yolu karşılaştırma',['cik.boz'],'62 − 29 yerine 62 − 30 yapıp neden 1 eklediğinizi tartışın.'],
['car.kolay','Çarpım tablosu: 2, 3, 4, 5',['rit.ileri'],'Günde üç çarpım seçin ve yemekte sorun. Tabakla eş grup kurdurun.'],
['car.zor','Çarpım tablosu: 6, 7, 8, 9',['car.kolay'],'6 × 7 için 5 × 7 ile başlatın, 7 ekletin. Ebeveyn tablosundaki sarı kutulara öncelik verin.'],
['car.sira','Çarpanların yer değiştirmesi',['car.kolay'],'Yumurta kutusunu yan çevirin. Satır ve sütun değişti, sayı değişti mi?'],
['car.komsu','Bilinenden bir sonrakini bulma',['car.kolay'],'“4 × 6 = 24 ise 4 × 7 kaç?” diye sorun.'],
['car.on','10 ve 100 ile çarpma',['car.kolay','yuz.deger'],'Kaç tane 10 TL olduğunu sayıp toplamı söyletin.'],
['car.iki','İki basamaklıyla çarpma',['car.on','car.kolay'],'14 × 3 için önce 10 × 3, sonra 4 × 3 çizdirin.'],
['bol.pay','Eşit paylaştırma',[],'Bir avuç makarnayı tabaklara birer birer dağıttırın.'],
['bol.aile','Bölmeyi çarpmayla bulma',['car.kolay','bol.pay'],'“3 kere kaç 12 eder?” diye sorarak bölün.'],
['bol.kalan','Kalanlı bölme',['bol.aile'],'13 fındığı 4 kişiye paylaştırın. Artana ne diyoruz?'],
['bol.yorum','Kalanı yorumlama',['bol.kalan'],'“14 kişiyiz, arabaya 5 kişi biniyor, kaç araba gerekir?” gibi gerçek sorular sorun.'],
['kes.boya','Kesri boyayarak gösterme',[],'Bir kâğıdı eş parçalara katlatın ve istediğiniz kadarını boyatın.'],
['kes.oku','Boyalı kesri okuma',['kes.boya'],'Ekmeği eş dilimlere bölün, bir dilimin adını sorun.'],
['kes.butun','Kesirlerden bütün yapma',['kes.boya'],'Kaç çeyreğin bir bütün ettiğini elma dilimleriyle gösterin.'],
['kes.karsi','Birim kesirleri karşılaştırma',['kes.oku'],'“Pizzayı 3 kişi mi paylaşsak, 8 kişi mi? Hangisinde dilimin büyük olur?”'],
['kes.grup','Bir çokluğun yarısı, çeyreği',['kes.oku','bol.pay'],'12 cevizin yarısını, sonra yarının yarısını ayırtın.'],
['saat.oku','Saati okuma',[],'Günde üç kez akrepli saate bakıp okutun.'],
['saat.kur','Saati ayarlama',['saat.oku'],'Eski bir saatin kollarını “8 buçuk” olacak şekilde çevirtin.'],
['saat.birim','Zaman birimleri',[],'Diş fırçalama kaç dakika, bir film kaç saat, birlikte tahmin edip ölçün.'],
['saat.sure','Geçen süreyi bulma',['saat.oku','saat.birim'],'“Film 10.30’da başladı, 45 dakika sürdü” sorusunu önce tam saate giderek çözün.'],
['para.ode','Tam para ödeme',[],'Küçük bir alışverişte parayı o hazırlasın.'],
['para.ustu','Para üstü bulma',['para.ode','cik.fark'],'Kasiyer oyunu oynayın. Para üstünü ileri sayarak versin.'],
['para.birim','Birimleri çevirme',[],'Boyunu önce metre ve santimetre, sonra yalnız santimetre olarak yazın.'],
['para.tahmin','Ölçüyü tahmin etme',[],'Bir nesnenin boyunu ya da kütlesini tahmin edip ölçün.'],
['geo.ad','Şekilleri tanıma',[],'Sokakta üçgen, dörtgen, sekizgen levha arayın.'],
['geo.cisim','Cisimlerin yüz, köşe ve ayrıtları',['geo.ad'],'Bir kutunun yüzlerine numara yazıp saydırın.'],
['geo.sim','Simetrik şekli tamamlama',[],'Kareli deftere yarım şekil çizin, aynayla kontrol ederek tamamlasın.'],
['geo.harf','Simetriyi tanıma',['geo.sim'],'Büyük harfleri kesip ortadan katlayın.'],
['geo.cevre','Çevre uzunluğu',['geo.ad','top.duz'],'Masanın çevresini mezurayla ölçün, bir turun ne demek olduğunu gösterin.'],
['pro.fazla','“Daha fazla” problemleri',['top.duz'],'İki kişinin çubuğunu çizin. Uzun olan kimin, fark nerede?'],
['pro.kalan','“Geriye kalan” problemleri',['cik.duz'],'Hikâyeyi nesnelerle canlandırın, sonra işlemi yazdırın.'],
['pro.grup','Eş gruplu problemler',['car.kolay'],'Poşet ve elma çizdirin: kaç poşet, her birinde kaç elma?'],
['pro.paylas','Paylaştırma problemleri',['bol.pay'],'Kurabiyeleri paylaştırma sorusunu o uydursun.'],
['pro.sec','İşleme uygun soruyu seçme',['pro.grup','pro.fazla'],'Bir işlem yazın (4 × 3), ona hikâye uydursun.'],
['pro.iki','İki adımlı problemler',['pro.grup','pro.fazla'],'“Önce neyi bulmalıyız?” diye sorun. İlk adımı ayrı satıra yazdırın.'],
['pro.gereksiz','Gereksiz bilgiyi ayıklama',['pro.kalan'],'Soruyu okuyup işe yaramayan bilginin üstünü çizdirin.'],
['veri.oku','Çeteleyi okuma',[],'Bir gün boyunca geçen arabaları çeteleyle sayın.'],
['veri.enc','En çok ve en azı bulma',['veri.oku'],'Aile anketinin sonucunu o yorumlasın.'],
['veri.fark','Verileri karşılaştırma',['veri.oku','cik.fark'],'“Kaç kişi daha fazla?” diye sorup iki satırı eşleştirin.'],
['veri.toplam','Toplam veriyi bulma',['veri.oku','top.duz'],'Çeteledeki tüm satırları toplatıp kişi sayısıyla karşılaştırın.']
].map(([id,ad,on,ev])=>({id,ad,on,ev,t:id.split('.')[0]}));
const SKM=Object.fromEntries(SK.map(s=>[s.id,s])),IV=[1,3,7,14,30,60],ESIK=.95;
const gunEkle=(t,n)=>{const[y,m,d]=t.split('-').map(Number),x=new Date(y,m-1,d+n);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`};
const beceriler=g=>SK.filter(s=>AV[g][s.id]);
const bos=()=>({p:.2,n:0,r:[],b:0,due:'',y:0,yd:'',last:''});
const bk=(S,k)=>S.K[k]||(S.K[k]=bos()),oku=(S,k)=>S.K[k]||bos();
// Bir yanıttan sonra tahmini güncelle. e: {ok: ilk denemede doğru, ip: ipucuyla, tah: şansla bilme olasılığı}
function guncelle(S,k,e,t){const s=bk(S,k),p=s.p,ilk=s.last!==t,sl=.1,g=e.tah,temiz=e.ok&&!e.ip;
 let q=e.ok?p*(1-sl)/(p*(1-sl)+(1-p)*g):p*sl/(p*sl+(1-p)*(1-g));if(e.ok&&e.ip)q=(p+Math.max(p,q))/2;
 s.p=Math.min(.995,Math.max(.03,q+(1-q)*(e.ok?.1:.05)));s.n++;s.r=[...s.r,temiz?1:0].slice(-8);
 if(temiz){if(s.y&&t>s.yd){s.y--;s.yd=t}
  if(!s.due){if(s.p>=.85&&s.n>=2)s.due=gunEkle(t,IV[0])}
  else if(t>=s.due&&ilk){s.b++;s.due=gunEkle(t,IV[Math.min(s.b,IV.length-1)])}}
 else if(!e.ok){s.y=2;s.yd=t;if(s.due){s.b=Math.max(0,s.b-2);s.due=gunEkle(t,1)}}
 else if(s.due&&t>=s.due)s.due=gunEkle(t,1);
 s.last=t;return s}
// Yeni, Öğreniyor, Pekiştiriyor, Öğrendi. "Öğrendi" için 1, 3 ve 7 gün arayla üç temiz hatırlama gerekir.
const evre=s=>!s.n?0:s.b>=3&&s.p>=ESIK&&!s.y?3:s.due&&!s.y&&s.p>=.8?2:1;const EVRE=['Yeni','Öğreniyor','Pekiştiriyor','Öğrendi'];
const acik=(S,g,k)=>SKM[k].on.every(o=>!AV[g][o]||oku(S,o).p>=.6);
// zayıf ön koşul: zorluğun kökü olabilir
const kok=(S,g,k)=>SKM[k].on.filter(o=>AV[g][o]&&oku(S,o).p<.6).sort((a,b)=>oku(S,a).p-oku(S,b).p)[0]||null;
const hataOrani=s=>{let a=0,b=0;[...s.r].reverse().forEach((x,i)=>{const w=.8**i;a+=w*(1-x);b+=w});return b?a/b:0};
// Takıldı: çok denedi, ilerlemedi. Üstüne gitmek yerine soru azaltılır, ebeveyne haber verilir
const takili=s=>s.r.length>=6&&s.r.reduce((a,b)=>a+b,0)<=1;
// Destek önceliği: bilgi eksikliği, yeni yanlışlar, kapanmamış yanlış ve bu beceriye dayanan diğer beceriler
function puan(S,g,k){const s=oku(S,k),dep=beceriler(g).filter(x=>x.on.includes(k)).length;return(.4+.6*Math.min(1,s.n/4))*(.4*(1-s.p)+.3*hataOrani(s)+(s.y?.15:0)+.15*Math.min(1,dep/3))}
const oncelik=(S,g)=>beceriler(g).filter(({id})=>{const s=oku(S,id);return s.n&&(s.y||s.n>=3&&(s.p<.6||hataOrani(s)>.45))}).map(x=>({k:x.id,p:puan(S,g,x.id),kok:kok(S,g,x.id)})).sort((a,b)=>b.p-a.p);
const hatirlat=(S,g,t)=>beceriler(g).map(x=>x.id).filter(k=>{const s=S.K[k];return s?.due&&s.due<=t}).sort((a,b)=>S.K[a].b-S.K[b].b||(S.K[a].due<S.K[b].due?-1:1));
// Sorunun düzeyi: hatırlatmada en ustaca düzey, öğrenirken tahmine göre
function duzey(S,g,k,w){const a=[...AV[g][k]].map(Number),s=oku(S,k),l=s.r.slice(-2);if(w==='hatirla')return a[a.length-1];if(l.length===2&&!l[0]&&!l[1])return a[0];return s.p<.45?a[0]:s.p<.75?a[Math.floor((a.length-1)/2)]:a[a.length-1]}
// Sonraki yolculuk. sira: ada sırası, ada: tek ada seçildiyse, bec: tek beceri seçildiyse
function planla(S,g,t,{sira,ada,bec,boy=8}){const P=[],say={},var_=k=>say[k]||0,ekle=(k,w,m=2)=>{if(k&&AV[g][k]&&P.length<boy&&var_(k)<m){P.push({k,w});say[k]=var_(k)+1}};
 const du=hatirlat(S,g,t),on=oncelik(S,g),hep=sira.flatMap(a=>beceriler(g).filter(x=>x.t===a).map(x=>x.id));
 if(bec){const r=kok(S,g,bec);if(r)ekle(r,'temel',1);for(let i=0;i<3;i++)ekle(bec,'duzelt',3);du.filter(k=>k!==bec).slice(0,2).forEach(k=>ekle(k,'hatirla',1))}
 else{const ic=k=>!ada||SKM[k].t===ada;
  // 1. yanlışlardan: en öncelikli iki beceri, varsa önce zayıf temeli
  on.filter(o=>ic(o.k)).slice(0,2).forEach((o,i)=>{if(o.kok&&!i)ekle(o.kok,'temel',1);ekle(o.k,'duzelt');if(!i&&!takili(oku(S,o.k)))ekle(o.k,'duzelt')});
  // 2. zamanı gelen hatırlatmalar
  const h=du.filter(k=>!var_(k)),n=Math.min(h.length,ada?2:P.length>=3?3:5);(ada?[...h.filter(k=>!ic(k)),...h.filter(ic)]:h).slice(0,n).forEach(k=>ekle(k,'hatirla',1));
  // 3. süren öğrenme, sonra kilidi açılmış yeni beceriler
  const og=hep.filter(k=>ic(k)&&S.K[k]?.n&&!S.K[k].due&&!var_(k));og.slice(0,3).forEach(k=>ekle(k,'ogren'));
  if(og.length<5){const yn=(ada?hep.filter(ic):[...new Set(sira)].map(a=>hep.find(k=>SKM[k].t===a&&!S.K[k]?.n&&acik(S,g,k)))).filter(k=>k&&!S.K[k]?.n&&(ada||acik(S,g,k)));let mx=S.n<16||ada?4:2;for(const k of yn){if(!mx--||P.length>=boy)break;ekle(k,'yeni');ekle(k,'yeni')}}
  // 4. boşluk kalırsa: süren öğrenme, kalan hatırlatmalar, en uzun süredir görülmeyenler
  og.forEach(k=>{ekle(k,'ogren',3);ekle(k,'ogren',3)});h.forEach(k=>ekle(k,'hatirla',1));
  const es=hep.filter(k=>ic(k)&&S.K[k]?.n&&!var_(k)).sort((a,b)=>S.K[a].last<S.K[b].last?-1:1);es.forEach(k=>ekle(k,'pekis',1));for(let i=0;P.length<boy&&i<40;i++)ekle((ada?hep.filter(ic):hep)[i%hep.length],'pekis',4)}
 // karıştır; güçlü olduğu bir soruyla başla, aynı beceri art arda gelmesin
 let en=null,eb=1e9;for(let i=0;i<60;i++){const a=shuf(P);let c=0;a.forEach((x,j)=>{if(j&&a[j-1].k===x.k)c+=3;else if(j&&SKM[a[j-1].k].t===SKM[x.k].t)c++});if(oku(S,a[0].k).p<Math.max(...P.map(x=>oku(S,x.k).p))-.1)c+=2;const it=a.findIndex(x=>x.w==='temel'),id=a.findIndex(x=>x.w==='duzelt');if(it>id&&id>=0)c+=2;if(c<eb){eb=c;en=a}}
 return en||P}
// İstenen beceride soru üret
function uret(k,g,L){const t=SKM[k].t,a=[...AV[g][k]].map(Number);if(!a.includes(L))L=a.reduce((x,y)=>Math.abs(y-L)<Math.abs(x-L)?y:x);let q;for(let i=0;i<4000;i++){q=make(t,g,L);if(q.k===k)return q}return q}
// Beceri kaydı olmayan eski kayıtları taşı
function tasi(S,t){if(S.K)return S;S.K={};const c=[.2,.4,.6,.75];for(const a in S.T||{}){const x=S.T[a];if(!x.seen)continue;for(const s of beceriler(S.g).filter(s=>s.t===a)){const k=bk(S,s.id);k.p=c[x.lv]||.2;k.n=1;k.r=[];k.last='';if(x.lv>=3)k.due=t}}return S}
const isik=(S,g,a)=>{const s=beceriler(g).filter(x=>x.t===a).map(x=>oku(S,x.id));return s.every(x=>evre(x)===3)?3:s.every(x=>x.n&&x.p>=.8)?2:s.filter(x=>x.n&&x.p>=.6).length>=s.length/2?1:0};
if(typeof module!=='undefined')module.exports={takili,SK,AV,SKM,guncelle,evre,oncelik,planla,uret,tasi,isik,kok,bk,oku,duzey,gunEkle,beceriler,hatirlat,hataOrani};
