import React, { useState } from 'react';
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Menu, X, Truck, Droplets, Waves, ShieldCheck, Sparkles, CalendarDays, Paintbrush, MapPin, Phone, Mail, CheckCircle2, Clock3, ChevronRight, Send, Building2, Fuel, Wrench, HardHat, Home as HomeIcon, Info, Briefcase, FolderOpen, ClipboardList, Sun, Moon } from 'lucide-react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const phone = '+971589765501';
const services = [
  {title:'Water Transportation',icon:Truck,desc:'Sweet, salt and TSE water supply, sewerage collection, urgent delivery and bulk tanker transport.',tag:'Core service'},
  {title:'Rainwater Dewatering',icon:Waves,desc:'Collection and removal of rainwater from construction, infrastructure and development sites.',tag:'Core service'},
  {title:'Heavy Vehicle Rental',icon:Fuel,desc:'Water tanker rental for short-term and ongoing project requirements.',tag:'Fleet solutions'},
  {title:'Security Services',icon:ShieldCheck,desc:'Residential, commercial and industrial security through specialist partners.',tag:'Partner service'},
  {title:'Cleaning Services',icon:Sparkles,desc:'Facility, deep and post-construction cleaning for commercial and residential spaces.',tag:'Partner service'},
  {title:'Event Management',icon:CalendarDays,desc:'Planning and coordination for corporate events, private functions and exhibitions.',tag:'Partner service'},
  {title:'Interior Design',icon:Paintbrush,desc:'Interior planning, consultancy, custom furniture and joinery through specialist partners.',tag:'Partner service'},
];
const projects = [
  {name:'International City',year:'2025–2026',type:'Rainwater dewatering',desc:'Rainwater collection and transportation support for active site operations.',image:'https://images.pexels.com/photos/17168925/pexels-photo-17168925/free-photo-of-tank-truck-watering-sand-heap-and-field.jpeg?auto=compress&cs=tinysrgb&w=1400',label:'Illustrative stock photo'},
  {name:'Satwa, Dubai',year:'2026',type:'Rainwater dewatering',desc:'Tanker deployment and coordinated water removal for accumulated rainwater.',image:'https://images.pexels.com/photos/25311203/pexels-photo-25311203/free-photo-of-man-working-with-tank-truck.jpeg?auto=compress&cs=tinysrgb&w=1400',label:'Illustrative stock photo'},
];
const fade={hidden:{opacity:0,y:22},show:{opacity:1,y:0,transition:{duration:.55}}};
function FRTLogo({small=false}){
  return <span className={`frt-logo${small?' frt-logo-small':''}`}>
    <img src="/images/frt-logo.jpg" alt="FRT Transport" />
  </span>
}
function Header({dark,setDark}){
  const [open,setOpen]=useState(false);
  const loc=useLocation();
  React.useEffect(()=>setOpen(false),[loc.pathname]);
  const navItems=[
    {to:'/',label:'Home',Icon:HomeIcon},
    {to:'/about',label:'About',Icon:Info},
    {to:'/services',label:'Services',Icon:Briefcase},
    {to:'/fleet',label:'Our Fleet',Icon:Truck},
    {to:'/projects',label:'Projects',Icon:FolderOpen},
  ];
  return <header className="header">
    <div className="container nav">
      <Link to="/" className="brand" aria-label="FRT Transport home">
        <FRTLogo/><span className="brand-copy"><strong>FRT</strong><small>WATER TRANSPORT</small></span>
      </Link>
      <nav className={open?'nav-links open':'nav-links'} aria-label="Main navigation">
        {navItems.map(({to,label,Icon})=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>`nav-item${isActive?' active':''}`}>
          <Icon size={17} strokeWidth={2}/><span>{label}</span>
        </NavLink>)}
        <NavLink to="/contact" className={({isActive})=>`nav-cta${isActive?' active':''}`}>
          <ClipboardList size={17}/><span>Request a Quote</span><ArrowUpRight size={16}/>
        </NavLink>
      </nav>
      <button className="theme-toggle" onClick={()=>setDark(v=>!v)} aria-label={dark?'Switch to light mode':'Switch to dark mode'} title={dark?'Switch to light mode':'Switch to dark mode'}>
        <span className="theme-toggle-icon">{dark?<Sun size={17}/>:<Moon size={17}/>}</span>
        <span>{dark?'Light mode':'Dark mode'}</span><i className={dark?'is-dark':''}/>
      </button>
      <button className="mobile-toggle" onClick={()=>setOpen(v=>!v)} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open}>
        {open?<X size={23}/>:<Menu size={23}/>}
      </button>
    </div>
  </header>
}
function Footer(){return <footer className="footer"><div className="container footer-grid"><div><Link to="/" className="brand brand-light"><FRTLogo/><span className="brand-copy"><strong>FRT</strong><small>WATER TRANSPORT</small></span></Link><p className="footer-copy">Water transportation, tanker deployment and site dewatering support in Dubai and across the UAE.</p></div><div><h4>Explore</h4><Link to="/about">About FRT</Link><Link to="/services">Our Services</Link><Link to="/fleet">Our Fleet</Link><Link to="/projects">Projects</Link></div><div><h4>Contact</h4><a href={`tel:${phone}`}><Phone size={15}/> +971 58 976 5501</a><a href="tel:+971589390427"><Phone size={15}/> +971 58 939 0427</a><a href="mailto:frtwatertransport@gmail.com"><Mail size={15}/> frtwatertransport@gmail.com</a><span><MapPin size={15}/> Dubai, United Arab Emirates</span></div><div className="footer-cta"><span className="eyebrow light">LET'S DISCUSS YOUR REQUIREMENT</span><h3>Plan your next water logistics operation with FRT.</h3><Link className="btn btn-white" to="/contact">Request a quote <ArrowUpRight size={17}/></Link></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} FRT Transport. All rights reserved.</span><span>Fast. Reliable. Technical.</span></div></footer>}
function WhatsApp(){
  return <a className="whatsapp" href={ 'https://wa.me/' + phone.replace(/\D/g,'') + '?text=' + encodeURIComponent('Hello, I would like to discuss a water transportation requirement with FRT.') } target="_blank" rel="noopener noreferrer" aria-label="Chat with FRT Transport on WhatsApp" title="Chat with FRT Transport on WhatsApp">
    <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.02 3.2A12.7 12.7 0 0 0 5.1 22.37L3.4 28.6l6.38-1.67A12.7 12.7 0 1 0 16.02 3.2Zm0 23.1c-1.95 0-3.86-.52-5.53-1.5l-.4-.23-3.78.99 1.01-3.68-.26-.42a10.35 10.35 0 1 1 8.96 4.84Zm5.68-7.75c-.31-.16-1.84-.91-2.12-1.01-.28-.1-.49-.16-.7.16-.2.31-.8 1.01-.98 1.22-.18.2-.36.23-.67.08-.31-.16-1.31-.48-2.5-1.53-.92-.82-1.54-1.84-1.72-2.15-.18-.31-.02-.48.14-.64.14-.14.31-.36.46-.54.15-.18.2-.31.31-.52.1-.2.05-.39-.03-.54-.08-.16-.7-1.69-.96-2.31-.25-.6-.51-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.31-1.08 1.06-1.08 2.59s1.1 3 1.25 3.21c.15.2 2.17 3.31 5.25 4.64.73.31 1.3.5 1.74.64.73.23 1.4.2 1.92.12.59-.09 1.84-.75 2.1-1.48.26-.72.26-1.35.18-1.48-.08-.13-.28-.2-.59-.36Z"/></svg>
    <i className="whatsapp-pulse"/>
  </a>
}
function SectionHead({eyebrow,title,copy,center=false}){return <div className={`section-head ${center?'center':''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy&&<p>{copy}</p>}</div>}
function Hero(){return <section className="hero"><div className="hero-bg"/><div className="container hero-inner"><motion.div className="hero-copy" initial="hidden" animate="show" variants={fade}><span className="eyebrow light"><i/> WATER TRANSPORTATION & DEWATERING</span><h1>Water logistics.<br/><em>Delivered with precision.</em></h1><p>Water supply, rainwater dewatering and tanker fleet support for projects across Dubai and the UAE.</p><div className="hero-actions"><Link className="btn btn-red" to="/contact">Request a quote <ArrowUpRight size={18}/></Link><Link className="text-link light-link" to="/services">Explore services <ArrowRight size={17}/></Link></div><div className="hero-proof"><div className="proof-icon"><Truck size={20}/></div><div><strong>22 company-owned tankers</strong><span>Fleet capacity for project requirements</span></div></div></motion.div><motion.div className="hero-visual" initial={{opacity:0,x:35}} animate={{opacity:1,x:0}} transition={{duration:.8,delay:.15}}><div className="hero-image-wrap"><img src="https://images.pexels.com/photos/25311203/pexels-photo-25311203/free-photo-of-man-working-with-tank-truck.jpeg?auto=compress&cs=tinysrgb&w=1800" alt="Illustrative stock photo of an emergency water supply tanker"/><div className="image-stamp"><span>FRT</span><small>TRANSPORT</small></div></div><div className="hero-note"><Droplets size={19}/><span>Water transportation<br/><b>Across the UAE</b></span></div></motion.div></div><div className="hero-bottom"><div className="container hero-bottom-inner"><span>FAST <b>·</b> RELIABLE <b>·</b> TECHNICAL</span><span>BUILT AROUND YOUR PROJECT REQUIREMENTS <ArrowRight size={16}/></span></div></div></section>}
function Stats(){return <section className="stats"><div className="container stats-grid"><div><strong>22</strong><span>Company-owned tankers</span></div><div><strong>Project-based</strong><span>Capacity confirmed per project</span></div><div><strong>UAE</strong><span>Multiple service locations</span></div><div><strong>3</strong><span>Core fleet and water services</span></div></div><p className="container stat-note">Tanker specifications are confirmed with FRT for each requirement.</p></section>}
function ServiceCards({limit}){return <div className="service-grid">{services.slice(0,limit||services.length).map((s,i)=>{const Icon=s.icon;return <motion.article className="service-card" key={s.title} variants={fade} initial="hidden" whileInView="show" viewport={{once:true}} transition={{delay:i*.06}}><div className="service-top"><span className="service-icon"><Icon size={23}/></span><span className="service-number">0{i+1}</span></div><span className="service-tag">{s.tag}</span><h3>{s.title}</h3><p>{s.desc}</p><Link to="/contact" className="card-link">Discuss this service <ArrowUpRight size={16}/></Link></motion.article>})}</div>}
function Home(){return <><Hero/><Stats/><section className="section"><div className="container"><SectionHead eyebrow="WHAT WE DO" title="Water supply and site support." copy="FRT's core work covers water transportation, rainwater dewatering and tanker rental, alongside partner-delivered services."/><ServiceCards limit={3}/><div className="section-foot"><Link to="/services" className="btn btn-outline">View all services <ArrowRight size={17}/></Link></div></div></section><section className="split-section"><div className="split-image"><img src="https://images.pexels.com/photos/17168925/pexels-photo-17168925/free-photo-of-tank-truck-watering-sand-heap-and-field.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="Illustrative stock photo of a water tanker spraying at a construction site"/><div className="vertical-label">ILLUSTRATIVE STOCK IMAGE</div></div><div className="split-copy"><span className="eyebrow">FLEET OVERVIEW</span><h2>Tanker capacity for site requirements.</h2><p>FRT Transport operates a dedicated fleet of 22 company-owned water tankers. Capacity details are confirmed with FRT for each project. The fleet supports bulk supply, scheduled requirements and emergency deliveries.</p><ul className="check-list"><li><CheckCircle2/> Dedicated tanker fleet</li><li><CheckCircle2/> Sweet, salt and TSE water categories</li><li><CheckCircle2/> Loading, unloading and discharge arrangements</li><li><CheckCircle2/> Experienced drivers and fleet maintenance</li></ul><Link to="/fleet" className="text-link">Explore the fleet <ArrowRight size={17}/></Link></div></section><section className="section projects-section"><div className="container"><SectionHead eyebrow="PROJECT EXPERIENCE" title="Delivering results where it matters." copy="From rainwater dewatering to essential water transportation, explore the operational capabilities described in FRT's company profile. Stock images are illustrative."/><div className="project-grid">{projects.map(p=><ProjectCard p={p} key={p.name}/>)}</div><div className="section-foot"><Link to="/projects" className="btn btn-outline">Explore project profiles <ArrowRight size={17}/></Link></div></div></section><CTA/></>}
function ProjectCard({p}){return <article className="project-card"><div className="project-img"><img src={p.image} alt={p.name === 'International City' ? 'Illustrative stock photo of a water tanker spraying at a worksite' : 'Illustrative stock photo of a water tanker at a worksite'} loading="lazy"/><span>{p.label}</span></div><div className="project-content"><div className="project-meta"><span>{p.type}</span><span>{p.year}</span></div><h3>{p.name}</h3><p>{p.desc}</p><Link to="/projects" className="card-link">Project details <ArrowUpRight size={16}/></Link></div></article>}
function CTA(){return <section className="cta-band"><div className="container cta-inner"><div><span className="eyebrow light">HAVE A REQUIREMENT?</span><h2>Discuss your water logistics needs.</h2><p>Tell our team about your water supply, dewatering or tanker requirements.</p></div><Link to="/contact" className="btn btn-white">Request a quote <ArrowUpRight size={18}/></Link></div></section>}
function PageHero({eyebrow,title,copy}){return <section className="page-hero"><div className="container"><span className="eyebrow light">{eyebrow}</span><h1>{title}</h1><p>{copy}</p><div className="breadcrumb"><Link to="/">Home</Link><ChevronRight size={14}/><span>{title}</span></div></div></section>}
function About(){return <><PageHero eyebrow="WHO WE ARE" title="A water logistics partner for essential operations." copy="FRT Transport is a UAE-based company focused on water transportation, supply, collection and rainwater dewatering."/><section className="section"><div className="container about-layout"><div><span className="eyebrow">ABOUT FRT TRANSPORT</span><h2>Water movement, planned around the site.</h2><p>FRT operates 22 company-owned tankers for water collection, supply and rainwater dewatering. The company profile describes support for major organisations and infrastructure projects, with attention to reliable, efficient and safety-conscious operations.</p><p>Alongside its core transport work, FRT coordinates heavy vehicle rental and selected partner-delivered services.</p><Link to="/contact" className="btn btn-red">Discuss a requirement <ArrowUpRight size={17}/></Link></div><div className="about-photo"><img src="https://images.pexels.com/photos/25311203/pexels-photo-25311203/free-photo-of-man-working-with-tank-truck.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="Illustrative stock photo of an emergency water supply tanker"/><div className="photo-caption"><strong>22</strong><span>Company-owned<br/>water tankers</span></div></div></div></section><section className="values"><div className="container values-grid"><div><span className="eyebrow light">HOW WE WORK</span><h2>Operational details, handled with care.</h2></div>{[{i:ShieldCheck,t:'Safety-minded',d:'Operational checks and suitable safety equipment.'},{i:Clock3,t:'Responsive delivery',d:'Scheduled deliveries and emergency requests.'},{i:Wrench,t:'Fleet readiness',d:'Maintenance and suitable tanker equipment.'}].map(v=>{const I=v.i;return <div className="value-card" key={v.t}><I/><h3>{v.t}</h3><p>{v.d}</p></div>})}</div></section><CTA/></>}
function Services(){return <><PageHero eyebrow="OUR SERVICES" title="Water logistics and site support." copy="Explore FRT's water transportation capabilities, fleet rental and partner-delivered services."/><section className="section"><div className="container"><ServiceCards/><div className="notice"><ShieldCheck/><p><b>Service delivery note:</b> Security, cleaning, event management and interior design are described in the company profile as services offered through strategic or execution partners. Please confirm scope and availability directly with FRT.</p></div></div></section><CTA/></>}
function Fleet(){
  const fleetFacts=[
    {Icon:Truck,value:'22',label:'Company-owned tankers'},
    {Icon:Building2,value:'Project-based',label:'Specifications confirmed per requirement'},
    {Icon:Droplets,value:'3',label:'Water categories'},
    {Icon:MapPin,value:'UAE',label:'Service coverage'},
  ];
  return <><PageHero eyebrow="OUR FLEET" title="Built for Demanding Water Operations" copy="A dedicated fleet designed to support water supply, transportation and project requirements across the UAE."/><section className="section"><div className="container fleet-layout"><div className="fleet-photo"><img src="https://images.pexels.com/photos/25311203/pexels-photo-25311203/free-photo-of-man-working-with-tank-truck.jpeg?auto=compress&cs=tinysrgb&w=1400" alt="Illustrative stock photo of an emergency water supply tanker" loading="lazy"/><span className="fleet-photo-label"><Droplets size={15}/> ILLUSTRATIVE STOCK IMAGE</span></div><div className="fleet-copy"><span className="eyebrow">FLEET OVERVIEW</span><h2>Deployment planned around the worksite.</h2><p>The fleet supports bulk water supply, scheduled requirements, emergency deliveries and construction-site operations. Availability and tanker specifications are confirmed for each requirement.</p><div className="fleet-facts">{fleetFacts.map(({Icon,value,label})=><div className="fleet-fact" key={label}><span className="fleet-fact-icon"><Icon size={18}/></span><strong>{value}</strong><span>{label}</span></div>)}</div><p className="small-note">Tanker specifications are confirmed with FRT for each requirement.</p></div></div></section><section className="section soft"><div className="container"><SectionHead eyebrow="FLEET CAPABILITIES" title="The operational details matter." copy="Fleet capabilities described in the FRT company profile."/><div className="capability-grid">{[{i:Truck,t:'Heavy-duty tankers',d:'Truck-mounted tankers for water transportation.'},{i:Droplets,t:'Water storage tanks',d:'Storage for different water requirements.'},{i:Waves,t:'Discharge systems',d:'Hoses and pumping arrangements for delivery.'},{i:Building2,t:'Loading & unloading',d:'Water transfer for site operations.'},{i:Wrench,t:'Fleet maintenance',d:'Regular inspection and maintenance.'},{i:HardHat,t:'Experienced drivers',d:'Drivers familiar with transport and site requirements.'}].map(c=>{const I=c.i;return <div className="capability" key={c.t}><span className="fleet-fact-icon"><I size={19}/></span><h3>{c.t}</h3><p>{c.d}</p></div>})}</div></div></section><CTA/></>
}function Projects(){return <><PageHero eyebrow="PROJECT EXPERIENCE" title="Delivering results where it matters." copy="From rainwater dewatering to essential water transportation, explore the operational capabilities described in FRT's company profile."/><section className="section"><div className="container"><div className="project-grid project-grid-large">{projects.map(p=><ProjectCard p={p} key={p.name}/>)}</div><div className="notice"><Building2/><p><b>Client attribution:</b> The company profile references Imdaad and Dubai Holding in connection with project work and explicitly flags the relationship for confirmation. Obtain client approval before publishing logos, testimonials or definitive client claims.</p></div></div></section><CTA/></>}
function Contact(){
  const [form,setForm]=useState({name:'',company:'',email:'',phone:'',service:'Water Transportation',message:''});
  const [state,setState]=useState({loading:false,success:'',error:''});
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  async function submit(e){
    e.preventDefault();
    const inquiry={...form};
    const details=[
      'FRT Transport website inquiry',
      '',
      'Name: '+inquiry.name,
      'Company: '+(inquiry.company||'Not provided'),
      'Email: '+inquiry.email,
      'Phone: '+inquiry.phone,
      'Service: '+inquiry.service,
      'Project details: '+inquiry.message
    ].join('\n');
    window.open('https://wa.me/971589765501?text='+encodeURIComponent(details),'_blank','noopener,noreferrer');
    setState({loading:true,success:'',error:''});
    try{
      await axios.post(API+'/inquiries',inquiry);
      setState({loading:false,success:'Your inquiry was saved. WhatsApp opened with the details ready; review them and tap Send to message FRT at +971 58 976 5501.'});
      setForm({name:'',company:'',email:'',phone:'',service:'Water Transportation',message:''});
    }catch(err){
      setState({loading:false,error:(err.response?.data?.message||'The website could not save your inquiry.')+' Your WhatsApp message is ready if you want to send it directly.'});
    }
  }
  return <>
    <PageHero eyebrow="CONTACT FRT" title="Tell us what your project needs." copy="Request a quote or speak with the team about water transportation and project support."/>
    <section className="section">
      <div className="container contact-layout">
        <div className="contact-info">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Let's plan your water logistics requirement.</h2>
          <p>Share your location, service and timing needs. The FRT team can follow up to discuss scope and availability.</p>
          <a className="contact-line" href={'tel:'+phone}><span><Phone/></span><div><small>CALL SHOAIB AKHTAR</small><strong>+971 58 976 5501</strong></div></a>
          <a className="contact-line" href="tel:+971589390427"><span><Phone/></span><div><small>CALL ARHAAN KHAN</small><strong>+971 58 939 0427</strong></div></a>
          <a className="contact-line" href="mailto:frtwatertransport@gmail.com"><span><Mail/></span><div><small>EMAIL</small><strong>frtwatertransport@gmail.com</strong></div></a>
          <div className="contact-location"><MapPin/><span>Dubai, United Arab Emirates<br/><small>Serving projects across the UAE</small></span></div>
        </div>
        <form className="inquiry-form" onSubmit={submit}>
          <h3>Request a quote</h3>
          <p>Fields marked * are required.</p>
          {state.success&&<div className="form-success">{state.success}</div>}
          {state.error&&<div className="form-error">{state.error}</div>}
          <div className="form-grid">
            <label>Full name *<input required name="name" value={form.name} onChange={change} placeholder="Your name" minLength="2"/></label>
            <label>Company<input name="company" value={form.company} onChange={change} placeholder="Company name"/></label>
            <label>Email address *<input required type="email" name="email" value={form.email} onChange={change} placeholder="you@company.com"/></label>
            <label>Phone number *<input required name="phone" value={form.phone} onChange={change} placeholder="+971 ..."/></label>
            <label className="full">Service required *<select name="service" value={form.service} onChange={change}>{services.map(s=><option key={s.title}>{s.title}</option>)}</select></label>
            <label className="full">Project details *<textarea required name="message" value={form.message} onChange={change} placeholder="Tell us about your location, volume, schedule and project requirements..." rows="5" minLength="10"/></label>
          </div>
          <button className="btn btn-red submit-btn" disabled={state.loading}>{state.loading?'Sending...':'Send inquiry'} <Send size={17}/></button>
          <small className="privacy-note">WhatsApp opens with your inquiry details ready. Review them and tap Send to message FRT.</small>
        </form>
      </div>
    </section>
  </>;
}function AdminLogin(){const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [msg,setMsg]=useState('');const [token,setToken]=useState(localStorage.getItem('frt_admin_token')||'');const [items,setItems]=useState([]);const [loading,setLoading]=useState(false);async function load(t=token){if(!t)return;setLoading(true);try{const r=await axios.get(`${API}/admin/inquiries`,{headers:{Authorization:`Bearer ${t}`}});setItems(r.data.inquiries||[]);setMsg('Inquiry inbox loaded.');}catch(e){setMsg(e.response?.data?.message||'Could not load inquiries');if(e.response?.status===401){localStorage.removeItem('frt_admin_token');setToken('');}}finally{setLoading(false);}}async function go(e){e.preventDefault();try{const r=await axios.post(`${API}/auth/login`,{email,password});localStorage.setItem('frt_admin_token',r.data.token);setToken(r.data.token);setMsg('Signed in successfully.');await load(r.data.token);}catch(e){setMsg(e.response?.data?.message||'Login failed');}}async function updateStatus(id,status){try{await axios.patch(`${API}/admin/inquiries/${id}`,{status},{headers:{Authorization:`Bearer ${token}`}});await load();}catch(e){setMsg(e.response?.data?.message||'Could not update inquiry');}}function logout(){localStorage.removeItem('frt_admin_token');setToken('');setItems([]);setMsg('Signed out.');}return <div className="admin-wrap">{!token?<form className="inquiry-form admin-form" onSubmit={go}><span className="eyebrow">FRT ADMIN</span><h2>Administrator sign in</h2><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><button className="btn btn-red">Sign in <ArrowRight size={16}/></button>{msg&&<p>{msg}</p>}<small>Initial credentials are configured in the backend environment. Keep this route private and use a strong password.</small></form>:<div className="admin-panel"><div className="admin-panel-head"><div><span className="eyebrow">FRT ADMIN</span><h2>Inquiry inbox</h2><p>Review and update incoming website inquiries.</p></div><div className="admin-actions"><button className="btn btn-outline" onClick={()=>load()}>{loading?'Loading...':'Refresh inbox'}</button><button className="btn btn-red" onClick={logout}>Sign out</button></div></div>{msg&&<p className="admin-message">{msg}</p>}<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Contact</th><th>Service / message</th><th>Received</th><th>Status</th></tr></thead><tbody>{items.map(item=><tr key={item._id}><td><b>{item.name}</b><span>{item.company||'â€”'}</span><a href={`mailto:${item.email}`}>{item.email}</a><a href={`tel:${item.phone}`}>{item.phone}</a></td><td><b>{item.service}</b><span>{item.message}</span></td><td>{new Date(item.createdAt).toLocaleDateString()}</td><td><select value={item.status} onChange={e=>updateStatus(item._id,e.target.value)}><option>New</option><option>Contacted</option><option>Qualified</option><option>Closed</option></select></td></tr>)}</tbody></table>{!items.length&&<p className="empty-inbox">No inquiries yet. New website submissions will appear here.</p>}</div></div>}</div>}
function ScrollToTop(){
  const {pathname}=useLocation();
  React.useEffect(()=>{window.scrollTo({top:0,left:0,behavior:'auto'});},[pathname]);
  return null;
}
function App(){
  const [dark,setDark]=useState(()=>localStorage.getItem('frt_theme')==='dark');
  React.useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';localStorage.setItem('frt_theme',dark?'dark':'light');},[dark]);
  return <div className="frt-app"><ScrollToTop/><Header dark={dark} setDark={setDark}/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/fleet" element={<Fleet/>}/><Route path="/projects" element={<Projects/>}/><Route path="/contact" element={<Contact/>}/><Route path="/admin" element={<AdminLogin/>}/><Route path="*" element={<PageHero eyebrow="404" title="Page not found" copy="The page you are looking for may have moved."/>}/></Routes></main><Footer/><WhatsApp/></div>}
export default App;
