import { useEffect, useState } from 'react'
import { supabase } from './supabase'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Check, Copy, Instagram, Mail, MapPin, Menu, Music2, Phone, Sparkles, X, Zap } from 'lucide-react'
import logo from './assets/dj-md-logo.png'
import pyro from './assets/pyro.jpg';
import dryice from './assets/dryice.jpg';
import selfie360 from './assets/360 selfie booth.png';
import dancefloor from './assets/dancefloor.jpeg';
import teddy from './assets/teddy.jpg';
import djsetup from './assets/dj setup.jpg';
import paper from './assets/blaster.webp';

const PHONE1 = '+91 79046 54036'
const PHONE2 = '+91 98948 14086'
const WA = '917904654036'
const INSTA = 'https://www.instagram.com/dj_md_vicky/'
const MAPS = 'https://www.google.com/maps/place/Palladam,+Tamil+Nadu/@11.009305,77.2626191,14z/data=!3m1!4b1!4m15!1m8!3m7!1s0x3ba9a95673dd8dfb:0x6effc31a8745d016!2sPalladam,+Tamil+Nadu!3b1!8m2!3d10.9955767!4d77.2852097!16zL20vMGY1eGcx!3m5!1s0x3ba9a95673dd8dfb:0x6effc31a8745d016!8m2!3d10.9955767!4d77.2852097!16zL20vMGY1eGcx?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D'
const photo = (id: string, w = 1000) =>
  id.startsWith('photo-')
    ? `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`
    : id;
const services = [
  { title:'Professional DJ Setup', desc:'Powerful sound, pro-grade decks and a stage-ready setup.', img:djsetup},
  { title:'360° Selfie Booth', desc:'Capture every angle and turn moments into memories.', img:selfie360},
  { title:'Teddy & Mascot Costume', desc:'A playful welcome and larger-than-life celebration energy.', img:teddy},
  { title:'Pyro Effects', desc:'Spectacular spark fountains for unforgettable entrances.', img:pyro},
  { title:'Dry Ice Effects', desc:'Dreamy floor-level fog for magical grand entries.', img:dryice},
  { title:'Illuminated Dance Floor', desc:'A glowing dance floor that brings the party alive.', img:dancefloor},
  { title:'Indoor Paper Blaster', desc:'A burst of colour and confetti for your big moment.', img:paper },
]

const packages = [
  { price:'₹15,000', name:'DJ Basic Combo', tag:'THE ESSENTIALS', color:'violet', items:['2 Top Speakers','2 Subwoofers','6 Bargan Lights','2 Rotater Ball Lights','1 RGB Light','Amplifier','Mixer','Smoker','DJ Player'] },
  { price:'₹20,000', name:'Honeycomb Setup', tag:'MAKE AN ENTRANCE', color:'blue', items:['Honeycomb Setup'], note:'Enquire with our team for detailed setup specifications.' },
  { price:'₹25,000', name:'Welcome Entry Combo', tag:'GRAND ENTRY', color:'pink', items:['Welcome Entry Setup','Low Fog Machine','3 Pairs of Pyros','Indoor Paper Blaster','One Big Toy','2 Top Speakers','2 Subwoofers','6 Bargan Lights','2 Rotater Ball Lights','1 RGB Light','Amplifier','Mixer','Smoker','Smoker with Bubbles','DJ Player'] },
  { price:'₹30,000', name:'Honeycomb Celebration Combo', tag:'MOST POPULAR', color:'gold', popular:true, items:['Honeycomb Setup','Welcome Entry Setup','Low Fog Machine','3 Pairs of Pyros','Indoor Paper Blaster','One Big Toy','2 Top Speakers','2 Subwoofers','9 Bargan Lights','2 Rotater Ball Lights','2 RGB Lights','Amplifier','Mixer','Smoker','Smoker with Bubbles','DJ Player'] },
  { price:'₹35,000', name:'5D Ultimate Celebration Combo', tag:'THE FULL EXPERIENCE', color:'ultimate', ultimate:true, items:['Honeycomb Setup','Welcome Entry Setup','Low Fog Machine','3 Pairs of Pyros','Indoor Paper Blaster','One Big Toy','2 Top Speakers','2 Subwoofers','9 Bargan Lights','2 Rotater Ball Lights','2 RGB Lights','Amplifier','Mixer','Smoker','Smoker with Bubbles','DJ Player','5D Dance Floor'] },
]

const occasions = [
  ['Birthday Parties','photo-1464366400600-7168b8af9bc3'],['Marriage Receptions','photo-1519741497674-611481863552'],['Engagement Ceremonies','photo-1519225421980-715cb0215aed'],['Sangeet Functions','photo-1519741497674-611481863552'],['Movie Celebrations','photo-1489599849927-2ee91cede3ba'],['College Cultural Events','photo-1501386761578-eac5c94b800a'],['School Annual Days','photo-1470229722913-7c0e2dbbafd3'],['Corporate Events','photo-1492684223066-81342ee5ff30'],['College Farewells','photo-1514525253161-7a46d19cd819'],['Festivals','photo-1492684223066-81342ee5ff30'],['Temple Celebrations','photo-1511795409834-ef04bbd61622'],['Private Parties','photo-1530103862676-de8c9debad1d'],['Grand Openings','photo-1514525253161-7a46d19cd819'],['Product Launches','photo-1492684223066-81342ee5ff30'],['Success Parties','photo-1501386761578-eac5c94b800a'],['Live Shows & Public Events','photo-1470229722913-7c0e2dbbafd3']
]


const fade = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0,transition:{duration:.65,ease:[.22,1,.36,1] as const}} }
function SectionTitle({eyebrow,title,sub}:{eyebrow:string,title:string,sub?:string}) { return <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{once:true,amount:.25}} className="section-title"><span className="eyebrow"><i />{eyebrow}<i /></span><h2>{title}</h2>{sub&&<p>{sub}</p>}</motion.div> }

export default function App() {

  const [menu,setMenu] = useState(false)
  const [selected,setSelected] = useState('')
  const [copied,setCopied] = useState('')
  const [lightbox,setLightbox] = useState<string|null>(null)
  const [form,setForm] = useState({name:'',mobile:'',event:'',package:'',date:'',location:'',requirements:'',message:''})
  const [sent,setSent] = useState(false)
  const [reviews, setReviews] = useState<any[]>([])
const [reviewsLoading, setReviewsLoading] = useState(true)

useEffect(() => {
  const fetchReviews = async () => {
    const { data, error } = await supabase
      .from('reviews')
      .select('id, customer_name, rating, feedback, created_at')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Reviews loading error:', error)
    } else {
      setReviews(data || [])
    }

    setReviewsLoading(false)
  }

  fetchReviews()
}, [])
  const setField = (key:string,value:string) => setForm(prev=>({...prev,[key]:value}))
  const book = (name:string) => { setSelected(name); setField('package',name); document.getElementById('booking')?.scrollIntoView({behavior:'smooth'}) }
  const copyNumber = async (number:string) => { try { await navigator.clipboard.writeText(number); setCopied(number); window.setTimeout(()=>setCopied(''),1800) } catch { setCopied('Copy unavailable') } }
  const submit = (e:React.FormEvent) => {
    e.preventDefault()
    const msg = `*DJ MD EVENTS — BOOKING ENQUIRY*%0A%0A*Customer name:* ${encodeURIComponent(form.name)}%0A*Mobile:* ${encodeURIComponent(form.mobile)}%0A*Event type:* ${encodeURIComponent(form.event)}%0A*Selected package:* ${encodeURIComponent(form.package)}%0A*Event date:* ${encodeURIComponent(form.date)}%0A*Event location:* ${encodeURIComponent(form.location)}%0A*Requirements:* ${encodeURIComponent(form.requirements)}%0A*Additional message:* ${encodeURIComponent(form.message)}%0A%0A_WE PLAY, YOU CELEBRATE!_`
    setSent(true); window.open(`https://wa.me/${WA}?text=${msg}`,'_blank','noopener,noreferrer')
  }
  const nav = [['Home','#home'],['About','#about'],['Services','#services'],['Packages','#packages'],['Reviews','#customer-experience'],['Why Us','#why-us'],['Contact','#contact']]
  const moveGlow = (e: React.MouseEvent<HTMLDivElement>) => {
  document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
  document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
};
  return <div className="site-shell" onMouseMove={moveGlow}>
    <div className="mouse-neon-glow" />

{/* DJ MD EVENTS - LASER LIGHT SHOW */}
<div className="dj-laser-show" aria-hidden="true">
  <span className="laser laser-red" />
  <span className="laser laser-blue" />
  <span className="laser laser-purple" />
  <span className="laser laser-green" />
  <span className="laser laser-gold" />
  <span className="laser laser-pink" />
</div>

    {/* DJ LIVE AUDIO VISUALIZER */}
<div className="dj-audio-visualizer">
  {Array.from({ length: 45 }, (_, i) => (
    <span key={i} style={{ animationDelay: `${i * -0.13}s` }} />
  ))}
</div>

    {/* DJ MULTICOLOUR GLOWING PARTICLES */}
  <div className="dj-glow-shower">
    {Array.from({ length: 36 }, (_, i) => <span key={i} />)}
  </div>



    <div className="ambient ambient-one"/><div className="ambient ambient-two"/><div className="grain"/>
    <header className="header"><a href="#home" className="brand"><img src={logo} alt="DJ MD Events official logo"/><span>DJ MD <b>EVENTS</b></span></a>
      <nav className={menu?'nav open':'nav'}>{nav.map(([n,h])=><a key={h} href={h} onClick={()=>setMenu(false)}>{n}</a>)}<a className="nav-cta" href="#booking" onClick={()=>setMenu(false)}>Book an event <ArrowUpRight size={15}/></a></nav>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-image"/><div className="hero-vignette"/><div className="laser laser-a"/><div className="laser laser-b"/><div className="hero-orb orb-a"/><div className="hero-orb orb-b"/>
        <div className="hero-content"><motion.div initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.8}} className="hero-kicker"><span className="pulse-dot"/> PALLADAM · TIRUPPUR · TAMIL NADU</motion.div>
          <motion.img initial={{opacity:0,scale:.86}} animate={{opacity:1,scale:1}} transition={{duration:1}} className="hero-logo" src={logo} alt="DJ MD Events"/>
          <motion.h1 initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{delay:.2,duration:.8}}>TURN UP THE <em>NIGHT.</em></motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}} className="hero-tag">WE PLAY, YOU CELEBRATE!</motion.p>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.65}} className="hero-copy">MUSIC. LIGHTS. MAGIC. UNFORGETTABLE CELEBRATIONS.</motion.p>
          <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.8}} className="hero-actions"><a className="btn btn-gold" href="#packages">EXPLORE PACKAGES <ArrowRight size={17}/></a><a className="btn btn-outline" href="#booking">BOOK YOUR EVENT <Zap size={16}/></a></motion.div>
        </div>
        <div className="hero-bottom"><span><AudioLines size={16}/> SOUND THAT MOVES YOU</span><span>SCROLL TO EXPLORE <ArrowDown size={15}/></span><span>EST. FOR YOUR BIG MOMENTS</span></div>
        <div className="hero-side-note">LIVE THE MOMENT <b>✦</b> FEEL THE BEAT</div>
      </section>

      <section className="ticker" aria-label="Brand tagline"><div className="ticker-track">{Array.from({length:6},(_,i)=><span key={i}>WE PLAY, YOU CELEBRATE! <b>✦</b> MUSIC · LIGHTS · MAGIC <b>✦</b></span>)}</div></section>

      <section className="intro section-pad" id="about"><div className="intro-visual"><img src={photo('photo-1470229722913-7c0e2dbbafd3',1100)} alt="Live DJ concert lighting"/><div className="intro-stamp"><span>DJ MD</span><b>EVENTS</b><small>MAKE IT EPIC</small></div><div className="intro-caption"><AudioLines/> SOUND · LIGHT · CELEBRATION</div></div>
        <div className="intro-copy"><span className="eyebrow"><i/> ABOUT THE EXPERIENCE</span><h2>
  NOT JUST A PARTY.
  <span className="gold-shimmer">A WHOLE VIBE.</span>
</h2><p className="lead">We bring the energy, the atmosphere and the moments everyone remembers.</p><p>DJ MD EVENTS delivers energetic DJ entertainment, professional sound, creative lighting and special effects for celebrations big and small. From a powerful DJ setup to a dramatic welcome entry, we help make your event feel truly extraordinary.</p><div className="intro-points"><span><Check/> Professional sound & equipment</span><span><Check/> Creative lighting & special effects</span><span><Check/> Packages for your celebration</span></div><a href="#services" className="text-link">DISCOVER OUR SERVICES <ArrowRight size={16}/></a></div>
      </section>

      <section className="services section-pad" id="services"><SectionTitle eyebrow="BUILT FOR BIG MOMENTS" title="THE PARTY STARTS HERE" sub="Explore the setups and special touches that turn a gathering into a celebration."/><div className="service-grid">{services.map((s,i)=><motion.article className="service-card" key={s.title} variants={fade} initial="hidden" whileInView="show" viewport={{once:true,amount:.18}} whileHover={{y:-8}} transition={{delay:i*.04}}><div className="service-img"><img src={photo(s.img,700)} alt={s.title}/><span className="service-number">0{i+1}</span><span className="service-arrow"><ArrowUpRight/></span></div><div className="service-info"><h3>{s.title}</h3><p>{s.desc}</p></div></motion.article>)}</div></section>

      <section className="packages section-pad" id="packages"><SectionTitle eyebrow="FIND YOUR PERFECT COMBO" title="PACKAGES THAT HIT DIFFERENT" sub="Choose your celebration setup. Every detail is listed upfront — no hidden tabs, no guesswork."/><div className="package-grid">{packages.map((p,i)=><motion.article key={p.name} className={`package-card ${p.color} ${p.popular?'popular':''} ${p.ultimate?'ultimate':''}`} variants={fade} initial="hidden" whileInView="show" viewport={{once:true,amount:.12}} whileHover={{y:-7,scale:1.012}}><div className="package-top"><span className="package-tag">{p.tag}</span>{p.popular&&<span className="ribbon">MOST POPULAR</span>}{p.ultimate&&<span className="crown">✦ ULTIMATE ✦</span>}<div className="price">{p.price}</div><h3>{p.name}</h3></div><div className="package-list">{p.items.map(item=><span key={item}><Check size={14}/>{item}</span>)}</div>{p.note&&<p className="package-note">{p.note}</p>}<button className="package-button" onClick={()=>book(p.name)}>BOOK THIS PACKAGE <ArrowRight size={16}/></button></motion.article>)}</div><p className="package-footnote">Need a custom setup? <a href="#booking">Tell us what you have in mind <ArrowUpRight size={14}/></a></p></section>

      <section className="occasions section-pad"><SectionTitle eyebrow="WHATEVER THE OCCASION" title="YOUR MOMENT. OUR MAGIC." sub="From intimate celebrations to full-scale events, bring the energy to every occasion."/><div className="occasion-grid">{occasions.map(([name,img],i)=><motion.a href="#booking" onClick={()=>setField('event',name)} key={name} className="occasion-card" variants={fade} initial="hidden" whileInView="show" viewport={{once:true,amount:.15}} whileHover={{scale:1.035}}><img src={photo(img,500)} alt={name}/><div className="occasion-overlay"/><span className="occasion-index">{String(i+1).padStart(2,'0')}</span><h3>{name}</h3><ArrowUpRight className="occasion-arrow" size={19}/></motion.a>)}</div></section>

      <section className="why section-pad" id="why-us"><div className="why-photo"><img src={photo('photo-1506157786151-b8491531f063',1200)} alt="Crowd enjoying a live music event"/><div className="why-photo-label">FEEL THE ENERGY <b>✦</b> OWN THE NIGHT</div></div><div className="why-content"><span className="eyebrow"><i/> WHY DJ MD EVENTS</span><h2>
  WE BRING THE 
  <span className="gold-shimmer"> WOW FACTOR.</span>
</h2><p>Every celebration deserves its own spotlight. We combine the right sound, lighting and atmosphere to help create a night worth talking about.</p><div className="why-list"><div><span className="why-icon"><AudioLines/></span><span><b>Professional Equipment</b><small>Sound and lighting setups made for the moment.</small></span></div><div><span className="why-icon"><Sparkles/></span><span><b>Special Effects</b><small>Pyros, low fog and visual touches that elevate the experience.</small></span></div><div><span className="why-icon"><Music2/></span><span><b>Energetic Entertainment</b><small>Bring your guests together with music and atmosphere.</small></span></div><div><span className="why-icon"><Zap/></span><span><b>Flexible Packages</b><small>Choose a combo or enquire about your own requirements.</small></span></div></div></div></section>

     

{/* CUSTOMER RATINGS & FEEDBACK */}
<section className="customer-experience" id="customer-experience">
  <div className="customer-heading">
    <span className="customer-tag">YOUR HAPPINESS IS OUR SUCCESS</span>
    <h2>THE CROWD <span className="gold-shimmer">SPEAKS</span></h2>
    <p>Every celebration deserves a memorable experience.</p>
  </div>

  <div className="review-layout">
    <div className="review-showcase">
      <div className="review-big-star">★</div>
      <h3>YOUR EXPERIENCE<br/>MATTERS TO US</h3>
      <p>From the first beat to the final moment, tell us how we made your celebration special.</p>
      <div className="review-decoration">DJ MD EVENTS · WE PLAY, YOU CELEBRATE!</div>
    </div>
<div className="approved-reviews">
  <h3>CUSTOMER LOVE</h3>
  <p>REAL WORDS FROM OUR HAPPY CUSTOMERS</p>

  {reviewsLoading ? (
    <p>Loading reviews...</p>
  ) : reviews.length === 0 ? (
    <p>Be the first to share your experience!</p>
  ) : (
    <div className="approved-review-list">
      {reviews.map((review) => (
        <div className="approved-review-card" key={review.id}>
          <h4>{review.customer_name}</h4>

          <div className="approved-review-stars">
            {'★'.repeat(review.rating)}
            {'☆'.repeat(5 - review.rating)}
          </div>

          <p>{review.feedback}</p>
        </div>
      ))}
    </div>
  )}
</div>
    

<form
  className="feedback-form"
  onSubmit={async (e) => {
    e.preventDefault();

    const formElement = e.currentTarget;
    const data = new FormData(formElement);

    const name = String(data.get('customerName') || '').trim();
    const rating = Number(data.get('rating'));
    const feedback = String(data.get('feedback') || '').trim();

    if (!name || !rating || !feedback) {
      alert('Please complete all fields.');
      return;
    }

    const whatsappTab = window.open('about:blank', '_blank');

    try {
      const { error } = await supabase
        .from('reviews')
        .insert({
          customer_name: name,
          rating,
          feedback,
          status: 'pending'
        });

      if (error) {
        whatsappTab?.close();
        console.error('Supabase error:', error);
        alert('Review failed: ' + error.message);
        return;
      }

      const message =
        `Hi DJ MD EVENTS! Here is my event feedback:\n` +
        `Name: ${name}\n` +
        `Rating: ${rating}/5 stars\n` +
        `Feedback: ${feedback}`;

      if (whatsappTab) {
        whatsappTab.location.href =
          `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;
      }

      formElement.reset();
      alert('Thank you! Your feedback has been submitted.');

    } catch (err) {
      whatsappTab?.close();
      console.error(err);
      alert('Something went wrong. Please try again.');
    }
  }}
>
  <span className="feedback-label">SHARE YOUR EXPERIENCE</span>
  <h3>RATE YOUR <span>EVENT</span></h3>

  <label>Your name</label>
  <input name="customerName" placeholder="Enter your name" required />

  <label>How was your experience?</label>
  <div className="rating-options">
    {[1,2,3,4,5].map((star) => (
      <label key={star}>
        <input type="radio" name="rating" value={star} required />
        <span>★</span>
      </label>
    ))}
  </div>

  <label>Your feedback</label>
  <textarea
    name="feedback"
    placeholder="Tell us about your celebration..."
    rows={4}
    required
  />

  <button type="submit" className="feedback-submit">
    SUBMIT YOUR FEEDBACK ↗
  </button>

  <small>Your feedback will be sent directly to DJ MD EVENTS.</small>
</form>


  </div>
</section>

      <section className="booking section-pad" id="booking"><div className="booking-heading"><span className="eyebrow"><i/> LET'S MAKE IT HAPPEN</span><h2>
  YOUR EVENT.
  <span className="gold-shimmer"> OUR PLAYLIST.</span>
</h2><p>Share a few details and send your enquiry straight to our WhatsApp. Our team can take it from there.</p><div className="booking-callout"><span className="callout-icon"><Zap/></span><span><b>Ready to turn it up?</b><small>Tell us about your celebration.</small></span></div></div>
        <form className="booking-form" onSubmit={submit}><div className="form-top"><span>BOOKING ENQUIRY</span><span>01 — LET'S CONNECT</span></div><div className="form-grid"><label>YOUR NAME *<input required value={form.name} onChange={e=>setField('name',e.target.value)} placeholder="Enter your name"/></label><label>MOBILE NUMBER *<input required type="tel" pattern="[+0-9 ()-]{8,}" value={form.mobile} onChange={e=>setField('mobile',e.target.value)} placeholder="Your contact number"/></label><label>EVENT TYPE *<select required value={form.event} onChange={e=>setField('event',e.target.value)}><option value="">Select event type</option>{occasions.map(([name])=><option key={name}>{name}</option>)}</select></label><label>SELECTED PACKAGE *<select required value={form.package} onChange={e=>setField('package',e.target.value)}><option value="">Choose a package</option>{packages.map(p=><option key={p.name} value={p.name}>{p.name} — {p.price}</option>)}<option>Custom Package / Enquiry</option></select></label><label>EVENT DATE<input type="date" value={form.date} onChange={e=>setField('date',e.target.value)}/></label><label>EVENT LOCATION<input value={form.location} onChange={e=>setField('location',e.target.value)} placeholder="Venue / town / area"/></label><label className="full">EXPECTED EVENT REQUIREMENTS<textarea rows={3} value={form.requirements} onChange={e=>setField('requirements',e.target.value)} placeholder="Tell us about sound, lighting, welcome entry, special effects..."/></label><label className="full">ADDITIONAL MESSAGE<textarea rows={3} value={form.message} onChange={e=>setField('message',e.target.value)} placeholder="Anything else we should know?"/></label></div><button type="submit" className="send-button">SEND BOOKING ENQUIRY ON WHATSAPP <ArrowUpRight/></button><p className="form-privacy">Your details will be added to a WhatsApp message addressed to DJ MD EVENTS.</p>{sent&&<p className="sent-note"><Check size={15}/> WhatsApp should open in a new tab. If it didn't, please tap the button again.</p>}</form>
      </section>

      <section className="contact section-pad" id="contact"><SectionTitle eyebrow="LET'S GET THE PARTY STARTED" title="TALK TO THE TEAM" sub="Questions, bookings or a custom setup — reach out and let's plan your celebration."/><div className="contact-grid"><article className="contact-card"><span className="contact-icon"><Phone/></span><small>PRIMARY BOOKING & WHATSAPP</small><h3>{PHONE1}</h3><div className="contact-actions"><a href="tel:+917904654036">CALL NOW <Phone size={14}/></a><button onClick={()=>copyNumber(PHONE1)}>{copied===PHONE1?<><Check size={14}/> COPIED</>:<>COPY NUMBER <Copy size={14}/></>}</button></div></article><article className="contact-card"><span className="contact-icon"><Phone/></span><small>ALTERNATE CONTACT</small><h3>{PHONE2}</h3><div className="contact-actions"><a href="tel:+919894814086">CALL NOW <Phone size={14}/></a><button onClick={()=>copyNumber(PHONE2)}>{copied===PHONE2?<><Check size={14}/> COPIED</>:<>COPY NUMBER <Copy size={14}/></>}</button></div></article><a className="contact-card contact-link" href={INSTA} target="_blank" rel="noreferrer"><span className="contact-icon insta"><Instagram/></span><small>FOLLOW THE ENERGY</small><h3>@dj_md_vicky</h3><span className="contact-more">OPEN INSTAGRAM <ArrowUpRight size={15}/></span></a><a className="contact-card contact-link" href="mailto:Vickyvignesh81029@gmail.com"><span className="contact-icon"><Mail/></span><small>EMAIL ENQUIRIES</small><h3 className="email-text">Vickyvignesh81029@gmail.com</h3><span className="contact-more">SEND AN EMAIL <ArrowUpRight size={15}/></span></a><div className="location-card"><div><span className="contact-icon"><MapPin/></span><small>FIND US HERE</small><h3>Palladam, Tiruppur – 641601</h3><p>Tamil Nadu, India</p></div><a href={MAPS} target="_blank" rel="noreferrer" className="btn btn-gold">OPEN LOCATION <ArrowUpRight size={16}/></a></div></div></section>
    </main>

    <footer className="footer"><div className="footer-main"><div className="footer-brand"><img src={logo} alt="DJ MD Events logo"/><h3>DJ MD EVENTS</h3><p>WE PLAY, YOU CELEBRATE!</p><span>Music. Lights. Magic. Unforgettable celebrations.</span></div><div className="footer-nav"><b>EXPLORE</b>{nav.map(([n,h])=><a key={h} href={h}>{n}</a>)}</div><div className="footer-contact"><b>GET IN TOUCH</b><a href="tel:+917904654036">{PHONE1}</a><a href="tel:+919894814086">{PHONE2}</a><a href="mailto:Vickyvignesh81029@gmail.com">EMAIL US</a><a href={INSTA} target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={13}/></a></div><div className="footer-cta"><span>HAVE A DATE IN MIND?</span><h3>LET'S MAKE<br/><em>IT EPIC.</em></h3><a className="btn btn-gold" href="#booking">BOOK YOUR EVENT <ArrowRight size={16}/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} DJ MD EVENTS. ALL RIGHTS RESERVED.</span><span>MADE FOR THE MOMENTS THAT MATTER <b>✦</b></span><a href="#home">BACK TO TOP ↑</a></div></footer>
    <a className="floating-wa" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" aria-label="Chat with DJ MD Events on WhatsApp"><span className="wa-pulse"/> <span className="wa-symbol">◉</span><span>CHAT WITH US</span></a>
    <AnimatePresence>{lightbox&&<motion.div className="lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setLightbox(null)}><button className="lightbox-close" onClick={()=>setLightbox(null)} aria-label="Close image"><X/></button><motion.img initial={{scale:.92}} animate={{scale:1}} src={lightbox} alt="Gallery enlarged view" onClick={e=>e.stopPropagation()}/></motion.div>}</AnimatePresence>
  </div>
}
