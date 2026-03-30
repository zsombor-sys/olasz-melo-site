import Image from 'next/image';

const signaturePizzas = [
  {
    name: 'Margherita',
    subtitle: 'paradicsom, mozzarella, bazsalikom',
    price: '3 500 Ft',
    image: '/pizza-margherita.png',
  },
  {
    name: 'Prosciutto di Parma',
    subtitle: 'prosciutto, mozzarella, parmezán, rukkola',
    price: '4 200 Ft',
    image: '/pizza-parma.png',
  },
  {
    name: 'Salami Picante Calabria',
    subtitle: 'pikáns szalámi, mozzarella, bazsalikom',
    price: '3 950 Ft',
    image: '/pizza-salami.png',
  },
];

const highlights = [
  { title: 'Nápolyi karakter', text: 'Levegős cornicione, magas hőfok, tiszta alapanyagok és olyan perem, amin látszik a kemence munkája.' },
  { title: 'Olasz alapanyagok', text: 'San Marzano paradicsom, mozzarella, olívaolaj, bazsalikom és olyan kombinációk, amelyek nem túlírják, hanem kiemelik a pizzát.' },
  { title: 'Budapesti hely, olasz lélek', text: 'Az Olasz Meló nem díszlet. Inkább egy közvetlen, komoly pizzéria, ahol a minőség és a hangulat ugyanabba az irányba tart.' },
];

const gallery = [
  { src: '/pizza-parma.png', alt: 'Prosciutto pizza' },
  { src: '/pizza-margherita.png', alt: 'Margherita pizza' },
  { src: '/pizza-salami.png', alt: 'Szalámis pizza' },
  { src: '/focaccia.png', alt: 'Breadsticks és mártogatósok' },
  { src: '/oven.png', alt: 'Kemence' },
];

export default function Page() {
  return (
    <main className="pageShell">
      <div className="ambient ambientRed" />
      <div className="ambient ambientGold" />

      <header className="navWrap">
        <a href="#top" className="brandBlock">
          <span className="brandMini">Péceli út 218 • Budapest XVII.</span>
          <span className="brandName">OLASZ MELÓ</span>
        </a>

        <nav className="mainNav">
          <a href="#story">Rólunk</a>
          <a href="#signatures">Pizzák</a>
          <a href="#menu">Étlap</a>
          <a href="#contact">Kapcsolat</a>
        </nav>
      </header>

      <section id="top" className="heroSection shellPanel">
        <div className="heroCopy">
          <span className="eyebrow">Nem messze Nápolytól</span>
          <h1>Nápoly ritmusa,
Budapest szívében.</h1>
          <p className="lead">
            Az Olasz Meló világa a megpirult peremről, a tiszta paradicsomról, az olívaolaj fényéről és a
            bazsalikom frissességéről szól. A sötét alap mögött finoman ott marad az olasz trikolór hangulata is:
            egy kevés vörös, zöld és fehér, hogy az egész oldal még inkább a pizzákból induljon ki.
          </p>

          <div className="heroMeta">
            <div>
              <span>Cím</span>
              <strong>1171 Budapest, Péceli út 218.</strong>
            </div>
            <div>
              <span>Telefon</span>
              <strong>+36 70 167 6713</strong>
            </div>
            <div>
              <span>Nyitás</span>
              <strong>11:30</strong>
            </div>
          </div>

          <div className="ctaRow">
            <a className="primaryBtn" href="#menu">Étlap megnyitása</a>
            <a className="ghostBtn" href="https://www.google.com/maps?q=1171+Budapest+P%C3%A9celi+%C3%BAt+218" target="_blank" rel="noreferrer">Google Maps</a>
          </div>
        </div>

        <div className="heroVisual">
          <div className="heroMainImage">
            <Image src="/pizza-parma.png" alt="Olasz Meló pizza" fill priority className="cover" />
          </div>
          <div className="heroNote top">
            <span className="noteLabel">Olasz Meló</span>
            <strong>Nápolyi stílusú pizzéria</strong>
            <p>helyben fogyasztás, elvitel, házhozszállítás</p>
          </div>
          <div className="heroNote bottom">
            <span className="noteLabel">Hangulat</span>
            <strong>Kemence, olívaolaj, paradicsom, bazsalikom</strong>
            <p>budapesti cím, nápolyi hangulat</p>
          </div>
        </div>
      </section>

      <section id="story" className="storySection shellPanel">
        <div className="sectionIntro">
          <span className="eyebrow">Az étteremről</span>
          <h2>Egy pizzéria, amely nem akar többnek látszani a kelleténél, csak jobbnak.</h2>
          <p>
            Az Olasz Meló ereje abban van, hogy nem harsány. A fókusz a pizzán marad: levegős tészta,
            jól megválasztott feltétek, mély, kemencés íz és olyan olasz életérzés, ami nem díszlet,
            hanem természetes jelenlét.
          </p>
        </div>

        <div className="featureGrid">
          {highlights.map((item) => (
            <article className="featureCard" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="signatures" className="signatureSection shellPanel">
        <div className="sectionIntro split">
          <div>
            <span className="eyebrow">Kiemelt pizzák</span>
            <h2>A klasszikusoktól a karakteresebb ívekig.</h2>
          </div>
          <p>
            A margheritától a prosciuttóig minden ott erős, ahol lennie kell: az alapnál, az aránynál és a sütésnél.
          </p>
        </div>

        <div className="signatureGrid">
          {signaturePizzas.map((pizza) => (
            <article className="signatureCard" key={pizza.name}>
              <div className="signatureImage">
                <Image src={pizza.image} alt={pizza.name} fill className="cover" />
              </div>
              <div className="signatureBody">
                <div className="signatureHead">
                  <h3>{pizza.name}</h3>
                  <span>{pizza.price}</span>
                </div>
                <p>{pizza.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="gallerySection shellPanel">
        <div className="sectionIntro split galleryIntro">
          <div>
            <span className="eyebrow">Galéria</span>
            <h2>Képek, amelyekből már szinte kijön a kemence melege.</h2>
          </div>
          <p>
            A dobozból, a tányérról és közvetlenül a kemence mellől. Nem stúdióízű, hanem valódi pizzériás pillanatok.
          </p>
        </div>

        <div className="galleryGrid refined">
          <div className="galleryLarge">
            <Image src={gallery[0].src} alt={gallery[0].alt} fill className="cover" />
          </div>
          <div className="galleryTall">
            <Image src={gallery[1].src} alt={gallery[1].alt} fill className="cover" />
          </div>
          <div className="galleryWide">
            <Image src={gallery[3].src} alt={gallery[3].alt} fill className="cover" />
          </div>
          <div className="galleryWide bottom">
            <Image src={gallery[2].src} alt={gallery[2].alt} fill className="cover" />
          </div>
          <div className="galleryTall bottom">
            <Image src={gallery[4].src} alt={gallery[4].alt} fill className="cover" />
          </div>
        </div>
      </section>

      <section id="menu" className="menuShowcase shellPanel">
        <div className="sectionIntro split menuHeading">
          <div>
            <span className="eyebrow">Étlap és itallap</span>
            <h2>Árak és választék a frissített menükép alapján.</h2>
          </div>
          <p>
            A teljes étlap a hely saját arculatával, az új képből beemelve. Így egyben látszik a kínálat és az árszint is.
          </p>
        </div>

        <div className="menuShowcaseGrid">
          <div className="menuImageWrap">
            <Image src="/menu-final.png" alt="Olasz Meló étlap és itallap" width={820} height={629} className="menuImage" />
          </div>
          <div className="menuNotes">
            <div className="menuNoteCard">
              <span>Kiemelt pizzák</span>
              <strong>Marinara 2 900 Ft • Margherita 3 500 Ft • Quattro Formaggi 4 200 Ft</strong>
            </div>
            <div className="menuNoteCard">
              <span>Karakteresebb választások</span>
              <strong>Prosciutto di Parma 4 200 Ft • Pizza al Pesto 4 500 Ft • Pizza al Salmone 5 400 Ft</strong>
            </div>
            <div className="menuNoteCard">
              <span>Italok</span>
              <strong>Üdítők 800 Ft • Peroni 1 100 Ft • Espresso 700 Ft</strong>
            </div>
            <p className="menuFootnote">
              A részletes összetevők és a teljes lista a menüképen szerepelnek, az árak a feltöltött friss étlap szerint vannak beállítva.
            </p>
          </div>
        </div>
      </section>

      <section className="quoteBand shellPanel slimBand">
        <p>„Nem messze Nápolytól.”</p>
      </section>

      <section id="contact" className="contactSection shellPanel">
        <div className="contactCopy">
          <span className="eyebrow">Kapcsolat</span>
          <h2>Asztal, rendelés vagy egy gyors kitérő egy igazán jó pizzáért.</h2>
          <p>
            Ha az ember egyszer megérzi a paradicsom, a tészta és a kemence egyensúlyát, utána már nem csak enni jár vissza,
            hanem a hangulatért is. Az Olasz Meló pontosan ilyen hely.
          </p>

          <div className="contactList">
            <div>
              <span>Cím</span>
              <strong>1171 Budapest, Péceli út 218.</strong>
            </div>
            <div>
              <span>Telefon</span>
              <strong>+36 70 167 6713</strong>
            </div>
            <div>
              <span>Szolgáltatás</span>
              <strong>Helyben fogyasztás • kifőzde • házhozszállítás</strong>
            </div>
            <div>
              <span>Árkategória</span>
              <strong>kb. 2000–4000 Ft / fő</strong>
            </div>
          </div>

          <div className="ctaRow">
            <a className="primaryBtn" href="tel:+36701676713">Hívás most</a>
            <a className="ghostBtn" href="https://www.google.com/maps?q=1171+Budapest+P%C3%A9celi+%C3%BAt+218" target="_blank" rel="noreferrer">Útvonal Google Mapsben</a>
          </div>
        </div>

        <div className="mapWrap">
          <iframe
            title="Olasz Meló térkép"
            src="https://www.google.com/maps?q=1171%20Budapest%20P%C3%A9celi%20%C3%BAt%20218&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}
