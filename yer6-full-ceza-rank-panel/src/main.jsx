
import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Ban, Bell, Car, Crown, Gamepad2, Home, House, Menu, Search, ShieldCheck,
  ShoppingCart, Star, Ticket, UserPlus, Users, X, Zap, Plus, Trash2, Save
} from 'lucide-react';
import './style.css';

const rules = [["Ailevi Değerlere Küfür (ADK)", "3 Gün WL", "Ağır", "Genel Saygı"], ["Aktif Rolde Desteğe Çıkmak", "4x Uyarı", "Orta", "Destek / Rol"], ["Aile Kıyafet Kurallarına Uymamak (Claimsiz Gezmek)", "3x Uyarı", "Orta", "Aile / Claim"], ["Başka Ailenin Claimini Kullanmak", "1 Gün WL", "Ağır", "Aile / Claim"], ["Badcop (BC)", "2 Gün WL + İhraç + CK", "Ağır", "Devlet"], ["Bug Abuse", "3 Gün WL", "Ağır", "Abuse"], ["Pit Demirsiz Araçla Pit Atmak", "4x Uyarı", "Orta", "Araç / Polis"], ["Polisin 5 Dakika Dolmadan Pit Atması", "3x Uyarı", "Orta", "Araç / Polis"], ["Polis Bayıltma / Öldürme Durumlarında Pit Kuralı Geçersizdir", "Bilgilendirme", "Not", "Araç / Polis"], ["Polis Kıyafeti Giymek (Sivil)", "3 Gün WL", "Ağır", "Devlet"], ["Power Gaming", "1 Gün WL", "Ağır", "Genel RP"], ["Polis Soymak / Teçhizatlarını Almak / Legal Itemleri Almak veya Kullanmak", "4x Uyarı", "Orta", "Devlet"], ["RDM", "1 Gün WL", "Ağır", "Combat"], ["Refuse RP", "1 Gün WL", "Ağır", "Genel RP"], ["Retarded RP", "3x Uyarı", "Orta", "Genel RP"], ["Revenge Kill", "1 Gün WL", "Ağır", "Combat"], ["Rol Baltalama", "1 Gün WL", "Ağır", "Genel RP"], ["Rol Block Uymamak", "1 Gün WL", "Ağır", "Genel RP"], ["Rol Check", "1 Gün WL", "Ağır", "Genel RP"], ["Rol Clear'ı Hatırlamak", "1 Gün WL", "Ağır", "Genel RP"], ["Rolde OOC Konuşmak", "4x Uyarı", "Orta", "OOC"], ["Sincap / 3 Bacaklı / Travesti vb. saçma hitaplarla rol baltalamak", "5 Gün WL", "Ağır", "Genel Saygı"], ["Sarı Sayfalarda 30 Dakika Geçmeden İlan Atmak", "1x Uyarı", "Hafif", "Sarı Sayfa"], ["Sağlık Çalışanına Fiziksel Şiddet / Rehin Almak", "4x Uyarı", "Orta", "EMS"], ["SS Dışında Adam Soymak", "4x Uyarı", "Orta", "Soygun"], ["Soygunda Polis Gelmeden Gitmek (ATM/Ev Hariç)", "4x Uyarı", "Orta", "Soygun"], ["Sunucuya Küfür", "PERMA", "Perma", "Genel Saygı"], ["Tehdit / Şantaj / Data Sorgusu / Sanal Mafyacılık / Panel Muhabbetleri", "PERMA", "Perma", "Genel Saygı"], ["Triggerlamak", "1 Gün WL", "Ağır", "Genel RP"], ["Üniformalı Polisi 30+ Dakika Esir Tutmak", "3x Uyarı", "Orta", "Devlet"], ["VDM", "1 Gün WL", "Ağır", "Combat"], ["Rol sırasında araçtaki silahsız ve zor durumdaki kişi 1 kez çarpıp kaçabilir", "VDM Sayılmaz", "Not", "Combat"], ["Yanlış /ME ve /DO Kullanımı", "3x Uyarı", "Orta", "Komut"], ["Yayıncıları Ghostlamak", "1 Gün WL", "Ağır", "Yayıncı"], ["Yayıncının Yayınını Baltalamak", "1 Gün WL", "Ağır", "Yayıncı"], ["Yetkiliyi Kandırmak", "2 Gün WL", "Ağır", "Yetkili"], ["Yetkiliye Ağır Hakaret", "4 Gün WL", "Ağır", "Yetkili"], ["Yetkiliye Hakaret", "1 Gün WL", "Ağır", "Yetkili"], ["Yetkiliye 'Melek' vb. Demek", "4x Uyarı", "Orta", "Yetkili"], ["WL Cezası Varken Oyuna Girmek / Quit Atıp Geri Sunucuya Girmek", "1 Gün WL", "Ağır", "WL"], ["Uyarılar 2 Haftada 1 Silinmektedir", "Not", "Not", "Notlar"], ["5x Uyarı 1 Gün WL'ye Dönüşür", "Not", "Not", "Notlar"], ["Combatlog", "2 Gün WL + Envanter Silinecek", "Ağır", "Combat"], ["Combatlog Timeout / Crash Durumu", "Kayıtlı Kanıtlı Şekilde Destekte Sunulmalıdır", "Not", "Combat"], ["Copbait (Normal)", "3x Uyarı", "Orta", "Polis"], ["Copbait (Rol Baltalama)", "2 Gün WL", "Ağır", "Polis"], ["Destekte Yetkiliye Saygısızlık/Küfür", "1 Gün WL", "Ağır", "Destek"], ["Destekte Karşı Tarafa Saygısızlık", "3x Uyarı", "Orta", "Destek"], ["Dini Değerlere Küfür (DDK)", "PERMA", "Perma", "Genel Saygı"], ["Donate Araç/Motor ile Soygun Yapmak", "2x Uyarı", "Orta", "Donate"], ["Dolandırıcılık Rolü", "4x Uyarı", "Orta", "Rol"], ["Dupe (Eşya / Silah Çoğaltma)", "PERMA", "Perma", "Abuse"], ["Etkinlik Baltalamak", "4x Uyarı + Kick + Devamında 1 Gün WL", "Ağır", "Etkinlik"], ["Fail RP", "4x Uyarı", "Orta", "Genel RP"], ["Fear RP", "4x Uyarı", "Orta", "Genel RP"], ["Force RP", "4x Uyarı", "Orta", "Genel RP"], ["Gang Up", "1 Gün WL", "Ağır", "İllegal"], ["Gang Up Açıklaması", "Aileler için illegal kurallardan kontrol edilir; sivilde en fazla 5 kişi rol yapabilir", "Not", "İllegal"], ["Gereksiz Agresif Başlatmak / Devam Ettirmek", "4x Uyarı", "Orta", "Agresif"], ["Güvenli Bölgede Adam Kaçırmak", "4x Uyarı", "Orta", "Güvenli Bölge"], ["Güvenli Bölge Dışındaki Rolü Güvenli Bölgede Devam Ettirmek", "4x Uyarı", "Orta", "Güvenli Bölge"], ["Güvenli Bölgeye Dışarıdan Ateş Etmek", "1 Gün WL", "Ağır", "Güvenli Bölge"], ["Güvenli Bölgede Agresif Rol Başlatmak", "4x Uyarı", "Orta", "Güvenli Bölge"], ["Hile / 3. Parti Yazılım Kullanımı", "PERMA", "Perma", "Hile"], ["IC/OOC Mixing", "1 Gün WL", "Ağır", "OOC"], ["IC/OOC Mixing Açıklaması", "Discord kanallarından veya IC olarak sunucu içerisinde yapılan OOC konuşmalar işlem sebebidir", "Not", "OOC"], ["ILLEGAL RPF 1. Tespit", "Sözlü Uyarı", "İllegal RPF", "İllegal RPF"], ["ILLEGAL RPF 2. Tespit", "1x İllegal Uyarı + 3x Uyarı", "İllegal RPF", "İllegal RPF"], ["ILLEGAL RPF 3. Tespit", "2x İllegal Uyarı + 4x Uyarı", "İllegal RPF", "İllegal RPF"], ["ILLEGAL RPF 4. Tespit", "PERMA BAN", "İllegal RPF", "İllegal RPF"], ["İllegal/Legal Yasağı Kuralını Çiğnemek", "1 Gün WL", "Ağır", "İllegal"], ["İzinsiz 'E' Çekmek", "3x Uyarı", "Orta", "İllegal"], ["İzinsiz ERP", "1 Gün WL", "Ağır", "Rol"], ["İzinsiz Soygun (Banka / Kuyumcu)", "1 Gün WL", "Ağır", "Soygun"], ["Kadın Oyuncuya Cinsel Hakaret", "2 Gün WL", "Ağır", "Genel Saygı"], ["Kadın Oyuncuya Taciz", "PERMA", "Perma", "Genel Saygı"], ["Kamu Alanında Triggerlamak", "3x Uyarı", "Orta", "Genel RP"], ["Kaza Rolüne Girmemek", "3x Uyarı", "Orta", "Araç"], ["Kenevir/Meth Bölgesine Siren Açıp Girmek", "4x Uyarı", "Orta", "İllegal"], ["Low RP", "2 Gün WL", "Ağır", "Genel RP"], ["Maskesiz Soygun", "2x Uyarı", "Orta", "Soygun"], ["Meta Gaming", "2 Gün WL", "Ağır", "Genel RP"], ["Milli Değerlere Küfür (MDK)", "PERMA", "Perma", "Genel Saygı"], ["NLR (New Life Rule)", "1 Gün WL", "Ağır", "Genel RP"], ["NLR Açıklaması", "CK yedikten sonra önceki hayatını hatırlamak yasaktır", "Not", "Genel RP"], ["Non-RP Driving", "4x Uyarı", "Orta", "Araç"], ["OOC Kin", "4x Uyarı", "Orta", "OOC"], ["Devlet Araçlarını Çalmak", "3x Uyarı", "Orta", "Devlet"], ["Devlet Araçları Açıklaması", "Polis, Ambulans ve Adalet Bakanlığı araçlarını çalmak yasaktır", "Not", "Devlet"]].map(([name, penalty, level, category], id) => ({ id: id + 1, name, penalty, level, category }));
const staffRanksDefault = [{"level": 1, "rank": "Staff 1", "type": "Destek Ekibi", "power": "Oyuncu yönlendirme, temel destek"}, {"level": 2, "rank": "Staff 2", "type": "Destek Ekibi", "power": "Basit şikayet inceleme, destek kaydı"}, {"level": 3, "rank": "Staff 3", "type": "Destek Ekibi", "power": "Uyarı önerisi, oyuncu takibi"}, {"level": 4, "rank": "Staff 4", "type": "Destek Ekibi", "power": "Destek yönetimi, rol takibi"}, {"level": 5, "rank": "Staff 5", "type": "Destek Ekibi", "power": "Staff denetimi, üst yetkiliye rapor"}, {"level": 6, "rank": "Head Staff", "type": "Staff Yönetimi", "power": "Staff ekibini yönetir"}, {"level": 7, "rank": "Guide Staff", "type": "Rehber Yetkili", "power": "Yeni oyuncu ve yeni staff eğitimi"}, {"level": 8, "rank": "General Staff", "type": "Genel Staff", "power": "Genel destek ve raporlama"}, {"level": 9, "rank": "Moderatör", "type": "Moderasyon", "power": "Uyarı, ticket, basit ceza önerisi"}, {"level": 10, "rank": "Head Moderatör", "type": "Moderasyon", "power": "Moderatör ekibini denetler"}, {"level": 11, "rank": "Trial Admin", "type": "Admin", "power": "Deneme admin, kontrollü ceza işlemleri"}, {"level": 12, "rank": "Senior Admin", "type": "Admin", "power": "Ceza, destek, oyuncu dosyası inceleme"}, {"level": 13, "rank": "General Admin", "type": "Admin", "power": "Admin ekibi ve genel yönetim"}, {"level": 14, "rank": "Head Admin", "type": "Üst Admin", "power": "Admin kararları ve üst denetim"}, {"level": 15, "rank": "Trial Manager", "type": "Management", "power": "Deneme yönetim seviyesi"}, {"level": 16, "rank": "Head Of Management", "type": "Management", "power": "Yönetim kadrosu liderliği"}, {"level": 17, "rank": "Co-Founder", "type": "Kurucu Ekibi", "power": "Sunucu genel karar ve sistem yönetimi"}, {"level": 18, "rank": "Founder", "type": "Kurucu", "power": "Tam yetki, tüm sistem yönetimi"}];
const photos = ["yer6-photo-1.jpg", "yer6-photo-2.jpg", "yer6-photo-3.jpg", "yer6-photo-4.jpg", "yer6-photo-5.jpg", "yer6-photo-6.jpg", "yer6-photo-7.jpg", "yer6-photo-8.jpg"];

const starterAdmins = [
  { username:'Founder', password:'123456', discordId:'founder', role:'Founder', level:18 },
  { username:'Can Polat', password:'123456', discordId:'330748660956790785', role:'Founder', level:18 },
  { username:'Arda Eker', password:'Arda1234', discordId:'1144954440667910155', role:'General Admin', level:13 }
];

const donateDefault = [
  { type:'Araba', items:['Mercedes S63 AMG','BMW X6 M','Audi RS7','Range Rover Sport','Porsche Panamera'] },
  { type:'Ev', items:['Boğaz Villa','Şehir Dairesi','Lüks Rezidans','Garajlı Malikane'] },
  { type:'Motor', items:['Yamaha R1','Ducati Panigale','BMW S1000RR','Harley Custom'] },
  { type:'Boy', items:['Karakter boy paketi','Özel vücut ayarı','VIP görünüm'] },
  { type:'Ped', items:['Özel Ped 1','Özel Ped 2','Özel kıyafet paketi'] },
  { type:'Özel Paket', items:['Diamond VIP','Founder Destek','İşletme Paketi','Aile Paketi'] }
];

const defaultCharacters = [
  { name:'Aras Demir', owner:'Raven', job:'Mekanik', age:'27', birth:'İstanbul', blood:'0 Rh+', record:'Temiz', story:'Eski yarışçı. İstanbul sokaklarında yeni düzen kurmaya çalışıyor.' },
  { name:'Mira Kaan', owner:'Nova', job:'Galeri Sahibi', age:'24', birth:'İstanbul', blood:'A Rh+', record:'Temiz', story:'Lüks araç piyasasında güçlü bağlantıları olan karakter.' },
  { name:'Rüzgar Veli', owner:'Atlas', job:'Avukat', age:'31', birth:'Ankara', blood:'B Rh-', record:'Temiz', story:'Adliye koridorlarında sözü dinlenen genç hukukçu.' }
];

function now() { return new Date().toLocaleString('tr-TR'); }
function genId(prefix) { return prefix + '-' + Math.floor(Math.random()*90000 + 10000); }

function Button({children,onClick,variant='red',disabled=false,className=''}) {
  return <button disabled={disabled} onClick={onClick} className={`btn ${variant} ${className}`}>{children}</button>
}
function Card({children,className='',onClick}) { return <div onClick={onClick} className={`card ${className}`}>{children}</div> }
function Badge({children,tone='red'}) { return <span className={`badge ${tone}`}>{children}</span> }
function Field({value,onChange,placeholder,type='text',disabled=false}) {
  return <input disabled={disabled} type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className="field" />
}
function TextArea({value,onChange,placeholder,disabled=false}) {
  return <textarea disabled={disabled} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} className="textarea" />
}
function Title({kicker,title,text}) {
  return <div className="title"><span>{kicker}</span><h1>{title}</h1>{text && <p>{text}</p>}</div>
}
function Logo() { return <button className="logoWord">YER<span>6</span><small>ROLEPLAY</small></button> }
function Stat({icon:Icon,label,value}) { return <Card className="stat"><Icon/><div><span>{label}</span><b>{value}</b></div></Card> }

function Header({setPage,openLogin}) {
  const [open,setOpen] = useState(false);
  const nav = [
    ['home','Ana Sayfa'],
    ['rules','Kurallar'],
    ['staff','Yönetim Kadrosu'],
    ['characters','Karakterler'],
    ['game','Karakter Oyunu'],
    ['market','Donate Market']
  ];
  return <header className="header">
    <Logo/>
    <nav className={open?'show':''}>
      {nav.map(([p,n])=><button key={p} onClick={()=>{setPage(p);setOpen(false)}}>{n}</button>)}
      <button onClick={()=>openLogin('admin')}>Admin Paneli</button>
    </nav>
    <div className="headButtons">
      <Button variant="ghost" onClick={()=>openLogin('admin')}>Giriş Yap</Button>
      <Button onClick={()=>openLogin('register')}>Kayıt Ol</Button>
      <button className="hamb" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
}

function GalleryBlock({title,subtitle,imgs}) {
  const [index,setIndex] = useState(0);
  useEffect(()=>{ const t=setInterval(()=>setIndex(v=>(v+1)%imgs.length), 3000); return()=>clearInterval(t); },[imgs.length]);
  return <Card className="galleryBlock">
    {imgs.map((img,i)=><img key={img+i} src={`/images/${img}`} className={i===index?'active':''} />)}
    <div className="galleryShade"></div>
    <div className="galleryText"><span>{subtitle}</span><h2>{title}</h2><div>{imgs.map((_,i)=><b key={i} className={i===index?'on':''}></b>)}</div></div>
  </Card>
}

function HomePage({setPage,openLogin}) {
  const group1 = photos.slice(0,3).length ? photos.slice(0,3) : ['hero.jpg'];
  const group2 = photos.slice(1,4).length ? photos.slice(1,4) : group1;
  const group3 = photos.slice(2,5).length ? photos.slice(2,5) : group1;
  return <div className="site">
    <Header setPage={setPage} openLogin={openLogin}/>
    <section className="hero">
      <div className="heroOverlay"></div>
      <div className="heroContent">
        <div className="heroText">
          <span>YER6 ROLEPLAY</span>
          <h1>Bir Şehrin<br/><em>Yeni Hikayesi</em> Başlıyor!</h1>
          <p>İstanbul temalı Türkiye'nin en iyi sunucusu. Kurallar, yetkili sistemi, karakterler ve donate market tek panelde.</p>
          <div className="heroActions">
            <Button onClick={()=>openLogin('register')}><UserPlus size={18}/> Hemen Katıl</Button>
            <Button variant="ghost" onClick={()=>window.open('https://discord.gg/ysewESgQm','_blank')}>Discord'a Katıl</Button>
          </div>
        </div>
        <Card className="statusBox">
          <div className="statusHead"><i></i><b>Sunucu Durumu</b><span>Çevrimiçi</span></div>
          {[['IP Adresi','185.34.101.48'],['Oyuncular','182 / 500'],['Ping','21ms'],['Harita','İstanbul']].map(([a,b])=><div className="statusRow" key={a}><span>{a}</span><b>{b}</b></div>)}
          <Button className="full" onClick={()=>window.location.href='fivem://connect/185.34.101.48:30120'}>Sunucuya Katıl</Button>
        </Card>
      </div>
    </section>
    <section className="threeGallery">
      <GalleryBlock title="Şehirden Kareler" subtitle="YER6 Fotoğraf" imgs={group1}/>
      <GalleryBlock title="Ekip ve Sokak" subtitle="YER6 Fotoğraf" imgs={group2}/>
      <GalleryBlock title="Gece Hayatı" subtitle="YER6 Fotoğraf" imgs={group3}/>
    </section>
    <footer className="footer"><div><Logo/><p>YER6 Roleplay, İstanbul temalı gerçekçi rol deneyimi.</p></div><Card className="adminFoot"><h3>Admin Paneli</h3><p>Yönetim paneline giriş yap.</p><Button onClick={()=>openLogin('admin')}>Panel'e Giriş Yap</Button></Card></footer>
  </div>
}

function RulesPage({setPage,openLogin}) {
  const [search,setSearch] = useState('');
  const [cat,setCat] = useState('Tümü');
  const categories = ['Tümü', ...Array.from(new Set(rules.map(r=>r.category)))];
  const filtered = rules.filter(r=>
    (cat==='Tümü' || r.category===cat) &&
    (r.name+r.penalty+r.level+r.category).toLowerCase().includes(search.toLowerCase())
  );
  return <div className="inner"><Header setPage={setPage} openLogin={openLogin}/><main>
    <Title kicker="YÖNETMELİK" title="YER6 Full Ceza Listesi" text="Gönderdiğin ceza listesi eksiksiz eklendi. Arama ve kategori filtresi aktif."/>
    <div className="filterLine">
      <div className="search"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Ceza ara..."/></div>
      <select className="field mini" value={cat} onChange={e=>setCat(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select>
    </div>
    <Card className="ruleList">{filtered.map(r=><div className="rule" key={r.id}><span>{r.id}</span><b>{r.name}</b><em>{r.category}</em><Badge tone={r.level==='Perma'?'bad':r.level==='Not'?'note':'warn'}>{r.penalty}</Badge></div>)}</Card>
  </main></div>
}

function StaffPage({setPage,openLogin,staffRanks}) {
  return <div className="inner"><Header setPage={setPage} openLogin={openLogin}/><main>
    <Title kicker="YETKİ SİSTEMİ" title="Yönetim Kadrosu Seviyeleri" text="Yetkili rankları seviye sırasına göre düzenlendi."/>
    <div className="rankTimeline">
      {staffRanks.map(r=><Card className="rankCard" key={r.level}>
        <div className="rankLevel">LVL {r.level}</div>
        <div><h2>{r.rank}</h2><p>{r.type}</p><small>{r.power}</small></div>
        <Badge tone={r.level>=17?'bad':r.level>=11?'warn':'good'}>{r.rank}</Badge>
      </Card>)}
    </div>
  </main></div>
}

function CharactersPage({setPage,openLogin,characters,setCharacters}) {
  const [form,setForm] = useState({name:'',owner:'',job:'',age:'',birth:'',blood:'',record:'',story:''});
  function add() {
    if(!form.name || !form.owner || !form.story) return alert('Karakter adı, sahibi ve hikaye gerekli.');
    setCharacters(prev=>[{...form},...prev]);
    setForm({name:'',owner:'',job:'',age:'',birth:'',blood:'',record:'',story:''});
  }
  return <div className="inner"><Header setPage={setPage} openLogin={openLogin}/><main><Title kicker="KARAKTERLER" title="Oyuncu Karakterleri" text="Oyuncular karakterlerini ve hikayelerini buradan ekleyebilir."/><Card className="formCard"><h2>Karakter Ekle</h2><div className="grid4"><Field value={form.name} onChange={v=>setForm({...form,name:v})} placeholder="Karakter adı"/><Field value={form.owner} onChange={v=>setForm({...form,owner:v})} placeholder="Oyuncu adı"/><Field value={form.job} onChange={v=>setForm({...form,job:v})} placeholder="Meslek/rol"/><Field value={form.age} onChange={v=>setForm({...form,age:v})} placeholder="Yaş"/></div><div className="grid3"><Field value={form.birth} onChange={v=>setForm({...form,birth:v})} placeholder="Doğum yeri"/><Field value={form.blood} onChange={v=>setForm({...form,blood:v})} placeholder="Kan grubu"/><Field value={form.record} onChange={v=>setForm({...form,record:v})} placeholder="Sicil durumu"/></div><TextArea value={form.story} onChange={v=>setForm({...form,story:v})} placeholder="Karakter hikayesi"/><Button onClick={add}>Karakter Ekle</Button></Card><div className="charGrid">{characters.map((c,i)=><Card className="charCard" key={c.name+i}><Users/><h3>{c.name}</h3><p><b>{c.owner}</b> • {c.job || 'Rol belirtilmedi'}</p><small>{c.age} yaş • {c.birth} • {c.blood} • Sicil: {c.record}</small><span>{c.story}</span></Card>)}</div></main></div>
}

function GamePage({setPage,openLogin}) {
  const [score,setScore] = useState(null);
  const text = score ? (score>80?'Efsane karakter potansiyeli.':score>50?'Dengeli bir başlangıç.':'Zorlu ama iyi hikaye fırsatı.') : 'Zar at ve karakter kaderini belirle.';
  return <div className="inner"><Header setPage={setPage} openLogin={openLogin}/><main><Title kicker="MİNİ OYUN" title="Karakter Oyunu"/><Card className="gameBox"><Gamepad2/><h2>{score ?? '?'}</h2><p>{text}</p><Button onClick={()=>setScore(Math.ceil(Math.random()*100))}>Zar At</Button></Card></main></div>
}

function MarketPage({setPage,openLogin,donate}) {
  const icon = {Araba:Car, Ev:House, Motor:Zap, Boy:Users, Ped:Crown, 'Özel Paket':Star};
  return <div className="inner"><Header setPage={setPage} openLogin={openLogin}/><main><Title kicker="DONATE" title="Donate Market" text="Araba, Ev, Motor, Boy, Ped ve özel paketler."/><div className="marketGrid">{donate.map(cat=>{ const Icon=icon[cat.type]||ShoppingCart; return <Card className="marketCard" key={cat.type}><Icon/><h2>{cat.type}</h2>{cat.items.map(item=><p key={item}>• {item}</p>)}<Button>Satın Al</Button></Card> })}</div></main></div>
}

function LoginPage({setPage,mode,setMode,auth,setAuth,loginAdmin,loginPlayer,registerPlayer}) {
  const isAdmin = mode === 'admin';
  const isRegister = mode === 'register';
  return <div className="loginPage">
    <Button variant="ghost" className="back" onClick={()=>setPage('home')}><Home size={16}/> Ana Sayfa</Button>
    <Card className="loginCard">
      <h1>YER6 Giriş</h1>
      <p>Admin girişi, oyuncu girişi ve kayıt sistemi.</p>
      <div className="tabs">
        <Button variant={isAdmin?'red':'ghost'} onClick={()=>setMode('admin')}>Admin</Button>
        <Button variant={mode==='player'?'red':'ghost'} onClick={()=>setMode('player')}>Oyuncu</Button>
        <Button variant={isRegister?'red':'ghost'} onClick={()=>setMode('register')}>Kayıt</Button>
      </div>
      {isRegister && <Field value={auth.username} onChange={v=>setAuth({...auth,username:v})} placeholder="Kullanıcı adı"/>}
      <Field value={auth.discordId} onChange={v=>setAuth({...auth,discordId:v})} placeholder="Discord ID"/>
      <Field type="password" value={auth.password} onChange={v=>setAuth({...auth,password:v})} placeholder="Şifre"/>
      {isRegister && <Field value={auth.steam} onChange={v=>setAuth({...auth,steam:v})} placeholder="Steam profil linki"/>}
      <Button className="full" onClick={isAdmin ? loginAdmin : isRegister ? registerPlayer : loginPlayer}>
        {isAdmin ? 'Admin Girişi Yap' : isRegister ? 'Kayıt Ol ve Panele Gir' : 'Oyuncu Girişi Yap'}
      </Button>
    </Card>
  </div>
}

function PlayerPanel({player,setPage,setPlayer,tickets,setTickets,apps,setApps,logs,setLogs}) {
  const [ticket,setTicket] = useState({type:'Oyuncu Şikayet',title:'',description:'',proof:''});
  const [app,setApp] = useState({name:'',age:'',experience:'',reason:''});
  const hasApp = apps.some(a=>a.discordId===player.discordId);
  function log(t) { setLogs(p=>[now()+' - '+t,...p]); }
  function createTicket() {
    if(!ticket.title || !ticket.description) return log('Destek için başlık ve açıklama gerekli.');
    setTickets(prev=>[{...ticket,id:genId('TICKET'),discordId:player.discordId,steam:player.steam,state:'Açık',assigned:'Boşta'},...prev]);
    setTicket({type:'Oyuncu Şikayet',title:'',description:'',proof:''});
    log('Oyuncu destek açtı.');
  }
  function sendApp() {
    if(hasApp) return log('Başvuru tek seferliktir.');
    if(!app.name || !app.reason) return log('Başvuru için ad ve neden gerekli.');
    setApps(prev=>[{...app,discordId:player.discordId,status:'Bekliyor',locked:false},...prev]);
    log('Yetkili başvurusu gönderildi.');
  }
  return <div className="adminLayout"><aside><Logo/><Button variant="ghost" onClick={()=>{setPlayer(null);setPage('home')}}>Çıkış</Button></aside><main><Title kicker="OYUNCU PANELİ" title={'Hoş geldin, '+player.username}/><Card className="formCard"><h2>Destek Aç</h2><select className="field" value={ticket.type} onChange={e=>setTicket({...ticket,type:e.target.value})}><option>Oyuncu Şikayet</option><option>Ban İtiraz</option><option>Teknik Destek</option><option>Donate Destek</option></select><Field value={ticket.title} onChange={v=>setTicket({...ticket,title:v})} placeholder="Başlık"/><TextArea value={ticket.description} onChange={v=>setTicket({...ticket,description:v})} placeholder="Açıklama"/><Field value={ticket.proof} onChange={v=>setTicket({...ticket,proof:v})} placeholder="Kanıt linki"/><Button onClick={createTicket}>Destek Gönder</Button></Card><Card className="formCard"><h2>Yetkili Başvurusu</h2>{hasApp&&<Badge tone="warn">Bu hesap başvuru göndermiş</Badge>}<Field value={app.name} onChange={v=>setApp({...app,name:v})} placeholder="Ad Soyad"/><Field value={app.age} onChange={v=>setApp({...app,age:v})} placeholder="Yaş"/><TextArea value={app.experience} onChange={v=>setApp({...app,experience:v})} placeholder="Deneyim"/><TextArea value={app.reason} onChange={v=>setApp({...app,reason:v})} placeholder="Neden yetkili olmak istiyorsun?"/><Button disabled={hasApp} onClick={sendApp}>Başvuru Gönder</Button></Card></main></div>
}

function AdminPanel({admin,setAdmin,setPage,players,setPlayers,pending,setPending,tickets,setTickets,apps,setApps,logs,setLogs,bans,setBans,admins,setAdmins,donate,setDonate,staffRanks,setStaffRanks}) {
  const [active,setActive] = useState('Dashboard');
  const [search,setSearch] = useState('');
  const [newAdmin,setNewAdmin] = useState({username:'',discordId:'',password:'',role:'Staff 1',level:1});
  const [ban,setBan] = useState({discordId:'',reason:'AntiCheat Tespiti',duration:'PERMA'});
  const [selected,setSelected] = useState(null);
  const [punish,setPunish] = useState({discordId:'',proof:'',note:''});
  const [editDonate,setEditDonate] = useState(null);
  const [editRank,setEditRank] = useState(null);
  const [newRank,setNewRank] = useState({level:staffRanks.length+1,rank:'Yeni Rank',type:'Yetkili',power:'Yetki açıklaması'});
  const isFounder = admin.level >= 17 || admin.role==='Founder' || admin.role==='Co-Founder';
  function log(t) { setLogs(p=>[now()+' - '+t,...p]); }
  function approve(id) { const p=pending.find(x=>x.discordId===id); if(!p) return; setPlayers(prev=>[{...p,status:'Onaylandı'},...prev]); setPending(prev=>prev.filter(x=>x.discordId!==id)); log('Oyuncu onaylandı: '+p.username); }
  function reject(id) { setPending(prev=>prev.filter(x=>x.discordId!==id)); log('Oyuncu reddedildi: '+id); }
  function addAdmin() {
    if(!isFounder) return log('Yetkin yok.');
    if(!newAdmin.username||!newAdmin.discordId||!newAdmin.password) return log('Yetkili için tüm alanlar gerekli.');
    const rankObj = staffRanks.find(r=>r.rank===newAdmin.role) || staffRanks[0];
    setAdmins(prev=>[{...newAdmin, role:rankObj.rank, level:rankObj.level},...prev]);
    setNewAdmin({username:'',discordId:'',password:'',role:'Staff 1',level:1});
    log('Yetkili eklendi.');
  }
  function doBan() { if(!ban.discordId||!ban.reason) return log('Ban için alanlar gerekli.'); setBans(prev=>[{...ban,id:genId('BAN'),status:'Aktif',by:admin.username,createdAt:now()},...prev]); log('Ban atıldı: '+ban.discordId); }
  function closeTicket(tid) { setTickets(prev=>prev.map(t=>t.id===tid?{...t,state:'Kapalı'}:t)); log('Destek kapatıldı: '+tid); }
  function assignTicket(tid) { setTickets(prev=>prev.map(t=>t.id===tid?{...t,assigned:admin.username,state:'İncelemede'}:t)); log('Destek üstlenildi: '+tid); }
  function appResult(i,result) { setApps(prev=>prev.map((a,idx)=>idx===i?{...a,status:result,locked:true}:a)); log('Başvuru '+result); }
  function savePunish() { if(!selected||!punish.discordId) return log('Ceza için Discord ID gerekli.'); log('CEZA: '+selected.name+' / '+selected.penalty+' / '+punish.discordId); setSelected(null); setPunish({discordId:'',proof:'',note:''}); }
  function saveDonate() { setDonate(prev=>prev.map(d=>d.type===editDonate.type?editDonate:d)); setEditDonate(null); log('Donate düzenlendi.'); }
  function saveRank() { setStaffRanks(prev=>prev.map(r=>r.level===editRank.level?editRank:r).sort((a,b)=>a.level-b.level)); setEditRank(null); log('Rank düzenlendi.'); }
  function addRank() { setStaffRanks(prev=>[...prev,newRank].sort((a,b)=>a.level-b.level)); setNewRank({level:staffRanks.length+2,rank:'Yeni Rank',type:'Yetkili',power:'Yetki açıklaması'}); log('Yeni rank eklendi.'); }
  function deleteRank(level) { if(!isFounder) return log('Yetkin yok.'); setStaffRanks(prev=>prev.filter(r=>r.level!==level)); log('Rank silindi.'); }
  const filtered = rules.filter(r=>(r.name+r.penalty+r.category).toLowerCase().includes(search.toLowerCase()));
  const menu = ['Dashboard','Oyuncu Onayları','Cezalar','AntiCheat / Ban','Oyuncular','Başvurular','Destekler','Yetkililer','Yönetim Kadrosu','Donate Market','Karakterler','Site Ayarları','Loglar'];
  return <div className="adminLayout"><aside><Logo/><p>{admin.username} • LVL {admin.level} • {admin.role}</p>{menu.map(m=><button className={active===m?'active':''} key={m} onClick={()=>setActive(m)}>{m}</button>)}<Button variant="ghost" onClick={()=>{setAdmin(null);setPage('home')}}>Çıkış</Button></aside><main><header className="adminTop"><div><h1>{active}</h1><p>Full yönetim paneli</p></div><Button onClick={()=>log('Bildirimler kontrol edildi.')}><Bell size={16}/> Bildirim</Button></header>
    {active==='Dashboard'&&<div className="grid4"><Stat icon={Users} label="Oyuncu" value={players.length}/><Stat icon={UserPlus} label="Onay" value={pending.length}/><Stat icon={Ticket} label="Destek" value={tickets.filter(t=>t.state!=='Kapalı').length}/><Stat icon={ShieldCheck} label="Rank" value={staffRanks.length}/></div>}
    {active==='Oyuncu Onayları'&&<Panel title="Oyuncu Onayları">{pending.length===0&&<p className="muted">Bekleyen yok.</p>}{pending.map(p=><Row key={p.discordId}><div><b>{p.username}</b><p>{p.discordId}</p><small>{p.steam}</small></div><div className="actions"><Button onClick={()=>approve(p.discordId)}>Onayla</Button><Button variant="ghost" onClick={()=>reject(p.discordId)}>Reddet</Button></div></Row>)}</Panel>}
    {active==='Cezalar'&&<Panel title="Full Ceza Sistemi"><div className="search"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Ceza ara..."/></div>{filtered.map(r=><div className="rule" key={r.id}><span>{r.id}</span><b>{r.name}</b><em>{r.category}</em><Badge tone={r.level==='Perma'?'bad':r.level==='Not'?'note':'warn'}>{r.penalty}</Badge><Button onClick={()=>setSelected(r)}>Ceza Ver</Button></div>)}</Panel>}
    {active==='AntiCheat / Ban'&&<Panel title="Ban Paneli"><div className="grid3"><Field value={ban.discordId} onChange={v=>setBan({...ban,discordId:v})} placeholder="Discord ID"/><Field value={ban.reason} onChange={v=>setBan({...ban,reason:v})} placeholder="Sebep"/><select className="field" value={ban.duration} onChange={e=>setBan({...ban,duration:e.target.value})}><option>PERMA</option><option>1 Gün</option><option>7 Gün</option><option>30 Gün</option></select></div><Button onClick={doBan}>Ban At</Button>{bans.map(b=><Row key={b.id}><div><b>{b.id}</b><p>{b.discordId} • {b.reason} • {b.duration}</p></div><Badge tone="bad">{b.status}</Badge></Row>)}</Panel>}
    {active==='Oyuncular'&&<Panel title="Oyuncular">{players.map(p=><Row key={p.discordId}><div><b>{p.username}</b><p>{p.discordId}</p><small>{p.steam}</small></div><Badge tone="good">{p.status}</Badge></Row>)}</Panel>}
    {active==='Başvurular'&&<Panel title="Yetkili Başvuruları">{apps.length===0&&<p className="muted">Başvuru yok.</p>}{apps.map((a,i)=><Row key={a.discordId+i}><div><b>{a.name}</b><p>{a.discordId} • {a.status}</p><small>{a.reason}</small></div><div className="actions"><Button disabled={a.locked} onClick={()=>appResult(i,'Kabul Edildi')}>Kabul</Button><Button disabled={a.locked} variant="ghost" onClick={()=>appResult(i,'Reddedildi')}>Red</Button></div></Row>)}</Panel>}
    {active==='Destekler'&&<Panel title="Destekler">{tickets.map(t=><Row key={t.id}><div><b>{t.id} - {t.title}</b><p>{t.discordId} • {t.state} • {t.assigned}</p><small>{t.description}</small></div><div className="actions"><Button onClick={()=>assignTicket(t.id)}>Üstlen</Button><Button variant="ghost" onClick={()=>closeTicket(t.id)}>Kapat</Button></div></Row>)}</Panel>}
    {active==='Yetkililer'&&<Panel title="Yetkili Yönetimi"><div className="grid4"><Field value={newAdmin.username} onChange={v=>setNewAdmin({...newAdmin,username:v})} placeholder="Ad"/><Field value={newAdmin.discordId} onChange={v=>setNewAdmin({...newAdmin,discordId:v})} placeholder="Discord ID"/><Field value={newAdmin.password} onChange={v=>setNewAdmin({...newAdmin,password:v})} placeholder="Şifre"/><select className="field" value={newAdmin.role} onChange={e=>setNewAdmin({...newAdmin,role:e.target.value})}>{staffRanks.map(r=><option key={r.rank}>{r.rank}</option>)}</select></div><Button onClick={addAdmin}>Yetkili Ekle</Button>{admins.map(a=><Row key={a.discordId}><div><b>{a.username}</b><p>LVL {a.level} • {a.discordId} • {a.role}</p><small>Şifre panelde gizli tutulur</small></div><Badge tone={a.level>=17?'bad':a.level>=11?'warn':'good'}>LVL {a.level}</Badge></Row>)}</Panel>}
    {active==='Yönetim Kadrosu'&&<Panel title="Yetkili Rank Seviye Yönetimi"><div className="grid4"><Field value={newRank.level} onChange={v=>setNewRank({...newRank,level:Number(v)})} placeholder="Seviye"/><Field value={newRank.rank} onChange={v=>setNewRank({...newRank,rank:v})} placeholder="Rank adı"/><Field value={newRank.type} onChange={v=>setNewRank({...newRank,type:v})} placeholder="Tür"/><Button onClick={addRank}><Plus size={16}/> Rank Ekle</Button></div><TextArea value={newRank.power} onChange={v=>setNewRank({...newRank,power:v})} placeholder="Yetki açıklaması"/>{staffRanks.map(r=><Row key={r.level}><div><b>LVL {r.level} • {r.rank}</b><p>{r.type}</p><small>{r.power}</small></div><div className="actions"><Button onClick={()=>setEditRank({...r})}>Düzenle</Button><Button variant="ghost" onClick={()=>deleteRank(r.level)}><Trash2 size={16}/> Sil</Button></div></Row>)}</Panel>}
    {active==='Donate Market'&&<Panel title="Donate Yönetimi">{donate.map(d=><Row key={d.type}><div><b>{d.type}</b><p>{d.items.join(' • ')}</p></div><Button onClick={()=>setEditDonate({...d})}>Düzenle</Button></Row>)}</Panel>}
    {active==='Karakterler'&&<Panel title="Karakter Yönetimi"><p className="muted">Karakterler ön sayfadaki Karakterler bölümünden eklenebilir. Buradan denetim yapılır.</p></Panel>}
    {active==='Site Ayarları'&&<Panel title="Site Ayarları"><div className="grid3"><Button>Tema: Kırmızı</Button><Button variant="ghost">Fotoğraf Döngüsü Aktif</Button><Button variant="ghost">Tüm Tuşlar Aktif</Button></div></Panel>}
    {active==='Loglar'&&<Panel title="Loglar">{logs.map((l,i)=><div className="log" key={i}>{l}</div>)}</Panel>}
    {selected&&<div className="modal"><Card className="modalCard"><h2>Ceza Ver</h2><p>{selected.name}</p><Badge tone="bad">{selected.penalty}</Badge><Field value={punish.discordId} onChange={v=>setPunish({...punish,discordId:v})} placeholder="Ceza yiyen Discord ID"/><Field value={punish.proof} onChange={v=>setPunish({...punish,proof:v})} placeholder="Kanıt linki"/><TextArea value={punish.note} onChange={v=>setPunish({...punish,note:v})} placeholder="Not"/><div className="actions"><Button onClick={savePunish}><Save size={16}/> Kaydet</Button><Button variant="ghost" onClick={()=>setSelected(null)}>Kapat</Button></div></Card></div>}
    {editDonate&&<div className="modal"><Card className="modalCard"><h2>{editDonate.type} Düzenle</h2><TextArea value={editDonate.items.join(', ')} onChange={v=>setEditDonate({...editDonate,items:v.split(',').map(x=>x.trim()).filter(Boolean)})} placeholder="Ürünleri virgülle ayır"/><div className="actions"><Button onClick={saveDonate}>Kaydet</Button><Button variant="ghost" onClick={()=>setEditDonate(null)}>Kapat</Button></div></Card></div>}
    {editRank&&<div className="modal"><Card className="modalCard"><h2>Rank Düzenle</h2><div className="grid3"><Field value={editRank.level} onChange={v=>setEditRank({...editRank,level:Number(v)})} placeholder="Seviye"/><Field value={editRank.rank} onChange={v=>setEditRank({...editRank,rank:v})} placeholder="Rank adı"/><Field value={editRank.type} onChange={v=>setEditRank({...editRank,type:v})} placeholder="Tür"/></div><TextArea value={editRank.power} onChange={v=>setEditRank({...editRank,power:v})} placeholder="Yetki açıklaması"/><div className="actions"><Button onClick={saveRank}>Kaydet</Button><Button variant="ghost" onClick={()=>setEditRank(null)}>Kapat</Button></div></Card></div>}
  </main></div>
}

function Panel({title,children}) { return <Card className="panel"><h2>{title}</h2>{children}</Card> }
function Row({children}) { return <div className="row">{children}</div> }

function App() {
  const [page,setPage] = useState('home');
  const [mode,setMode] = useState('admin');
  const [auth,setAuth] = useState({username:'',discordId:'',password:'',steam:''});
  const [admins,setAdmins] = useState(()=>JSON.parse(localStorage.getItem('yer6_admins_rank_v1') || 'null') || starterAdmins);
  const [players,setPlayers] = useState(()=>JSON.parse(localStorage.getItem('yer6_players_rank_v1') || 'null') || []);
  const [pending,setPending] = useState([]);
  const [tickets,setTickets] = useState([]);
  const [apps,setApps] = useState([]);
  const [logs,setLogs] = useState(['Sistem hazır.']);
  const [bans,setBans] = useState([]);
  const [admin,setAdmin] = useState(null);
  const [player,setPlayer] = useState(null);
  const [characters,setCharacters] = useState(defaultCharacters);
  const [donate,setDonate] = useState(()=>JSON.parse(localStorage.getItem('yer6_donate_rank_v1') || 'null') || donateDefault);
  const [staffRanks,setStaffRanks] = useState(()=>JSON.parse(localStorage.getItem('yer6_staff_ranks_v1') || 'null') || staffRanksDefault);

  useEffect(()=>localStorage.setItem('yer6_admins_rank_v1',JSON.stringify(admins)),[admins]);
  useEffect(()=>localStorage.setItem('yer6_players_rank_v1',JSON.stringify(players)),[players]);
  useEffect(()=>localStorage.setItem('yer6_donate_rank_v1',JSON.stringify(donate)),[donate]);
  useEffect(()=>localStorage.setItem('yer6_staff_ranks_v1',JSON.stringify(staffRanks)),[staffRanks]);

  function log(t) { setLogs(p=>[now()+' - '+t,...p]); }
  function openLogin(m) { setMode(m); setPage('login'); setAuth({username:'',discordId:'',password:'',steam:''}); }
  function loginAdmin() {
    const a = admins.find(x=>String(x.discordId).trim()===String(auth.discordId).trim() && String(x.password).trim()===String(auth.password).trim());
    if(!a) return alert('Kullanıcı adı veya şifre yanlış.');
    setAdmin(a); setPage('admin'); log(a.username+' admin girişi yaptı.');
  }
  function registerPlayer() {
    if(!auth.username||!auth.discordId||!auth.password) return alert('Kullanıcı adı, Discord ID ve şifre zorunlu.');
    if(players.some(x=>String(x.discordId).trim()===String(auth.discordId).trim())) return alert('Bu Discord ID zaten kayıtlı.');
    const p={...auth,status:'Onaylandı',steam:auth.steam||'Steam eklenmedi'};
    setPlayers(prev=>[p,...prev]);
    setPlayer(p);
    setPage('player');
    log('Oyuncu direkt kayıt oldu ve giriş yaptı: '+auth.username);
  }
  function loginPlayer() {
    const p = players.find(x=>String(x.discordId).trim()===String(auth.discordId).trim() && String(x.password).trim()===String(auth.password).trim());
    if(!p) return alert('Kullanıcı adı veya şifre yanlış.');
    setPlayer(p); setPage('player'); log(p.username+' oyuncu girişi yaptı.');
  }

  if(page==='home') return <HomePage setPage={setPage} openLogin={openLogin}/>;
  if(page==='rules') return <RulesPage setPage={setPage} openLogin={openLogin}/>;
  if(page==='staff') return <StaffPage setPage={setPage} openLogin={openLogin} staffRanks={staffRanks}/>;
  if(page==='characters') return <CharactersPage setPage={setPage} openLogin={openLogin} characters={characters} setCharacters={setCharacters}/>;
  if(page==='game') return <GamePage setPage={setPage} openLogin={openLogin}/>;
  if(page==='market') return <MarketPage setPage={setPage} openLogin={openLogin} donate={donate}/>;
  if(page==='login') return <LoginPage setPage={setPage} mode={mode} setMode={setMode} auth={auth} setAuth={setAuth} loginAdmin={loginAdmin} loginPlayer={loginPlayer} registerPlayer={registerPlayer}/>;
  if(page==='player'&&player) return <PlayerPanel player={player} setPage={setPage} setPlayer={setPlayer} tickets={tickets} setTickets={setTickets} apps={apps} setApps={setApps} logs={logs} setLogs={setLogs}/>;
  if(page==='admin'&&admin) return <AdminPanel admin={admin} setAdmin={setAdmin} setPage={setPage} players={players} setPlayers={setPlayers} pending={pending} setPending={setPending} tickets={tickets} setTickets={setTickets} apps={apps} setApps={setApps} logs={logs} setLogs={setLogs} bans={bans} setBans={setBans} admins={admins} setAdmins={setAdmins} donate={donate} setDonate={setDonate} staffRanks={staffRanks} setStaffRanks={setStaffRanks}/>;
  return <HomePage setPage={setPage} openLogin={openLogin}/>;
}

createRoot(document.getElementById('root')).render(<App/>);
