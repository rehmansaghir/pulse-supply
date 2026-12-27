import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter, Routes, Route, Link, NavLink, useParams, useNavigate} from 'react-router-dom';
import {categories, fallback, classify, money} from './catalog';
import Artwork from './Artwork';
import './style.css';

const Store = createContext(null);
const useStore = () => useContext(Store);
function Icon({name,size=20}) {
 const paths = {
  bag:<><path d="M4 8h16l-1 13H5z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></>,
  search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  arrow:<><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  wave:<><path d="M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4"/></>,
  star:<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>
 };
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function StoreProvider({children}) {
 const [products,setProducts]=useState(fallback);
 const [status,setStatus]=useState('loading');
 const [attempt,setAttempt]=useState(0);
 const [cart,setCart]=useState(()=>{try{return JSON.parse(localStorage.getItem('pulse-cart')||'[]')}catch{return []}});
 useEffect(()=>{
  const controller=new AbortController();
  let active=true;
  const timeout=setTimeout(()=>controller.abort(),15000);
  setStatus('loading');
  fetch('https://dummyjson.com/products?limit=0',{signal:controller.signal})
   .then(res=>{if(!res.ok) throw Error('Unable to load'); return res.json()})
   .then(data=>{
    const items=data.products.map(p=>({...p,category:classify(p.title)})).filter(p=>p.category);
    if(!items.length) throw Error('No matching products');
    const featured=categories.slice(1).map(c=>items.find(p=>p.category===c)).filter(Boolean);
    const featuredIds=new Set(featured.map(p=>p.id));
    setProducts([...featured,...items.filter(p=>!featuredIds.has(p.id)),...fallback]);setStatus('ready');
   }).catch(()=>{if(active){setProducts(fallback);setStatus('error')}}).finally(()=>clearTimeout(timeout));
  return ()=>{active=false;clearTimeout(timeout);controller.abort()};
 },[attempt]);
 useEffect(()=>{try{localStorage.setItem('pulse-cart',JSON.stringify(cart))}catch{}},[cart]);
 function add(product) {setCart(old=>{const existing=old.find(p=>p.id===product.id);return existing?old.map(p=>p.id===product.id?{...p,quantity:p.quantity+1}:p):[...old,{...product,quantity:1}]})}
 function change(id,delta) {setCart(old=>old.map(p=>p.id===id?{...p,quantity:p.quantity+delta}:p).filter(p=>p.quantity>0))}
 function remove(id) {setCart(old=>old.filter(p=>p.id!==id))}
 const count=cart.reduce((n,p)=>n+p.quantity,0);
 return <Store.Provider value={{products,status,retry:()=>setAttempt(a=>a+1),cart,add,change,remove,count}}>{children}</Store.Provider>;
}
function Header() {
 const {count}=useStore();
 return <header><div className="nav wrap"><Link className="brand" to="/"><span className="brandmark"><Icon name="wave" size={25}/></span>Pulse<span className="brandlight">Supply</span><span className="branddot">.</span></Link>
 <nav aria-label="Main navigation"><NavLink to="/" end>Shop</NavLink><NavLink to="/cart" className="cartlink"><Icon name="bag" size={19}/> Cart <span className="count">{count}</span></NavLink></nav></div></header>;
}
function ProductCard({product}) {
 const {add}=useStore(); const [added,setAdded]=useState(false);
 useEffect(()=>{if(!added)return;const t=setTimeout(()=>setAdded(false),1600);return()=>clearTimeout(t)},[added]);
 return <article className="card"><Link className={'art art-'+product.category.toLowerCase()} to={'/product/'+product.id}><Artwork type={product.category}/></Link>
 <div className="cardbody"><div className="meta"><span>{product.category}</span><span className="rating"><Icon name="star" size={13}/> {Number(product.rating||0).toFixed(1)}</span></div>
 <Link className="productname" to={'/product/'+product.id}>{product.title}</Link>
 <div className="cardbottom"><strong>{money(product.price)}</strong><button className="smallbtn" onClick={()=>{add(product);setAdded(true)}}>{added?'Added ✓':'+ Add'}</button></div></div></article>;
}
function Shop() {
 const {products,status,retry}=useStore();
 const [query,setQuery]=useState(''); const [category,setCategory]=useState('All products'); const [sort,setSort]=useState('featured');
 const filtered=useMemo(()=>{
  const list=products.filter(p=>(category==='All products'||p.category===category)&&p.title.toLowerCase().includes(query.trim().toLowerCase()));
  if(sort==='low') return [...list].sort((a,b)=>a.price-b.price);
  if(sort==='high') return [...list].sort((a,b)=>b.price-a.price);
  if(sort==='rating') return [...list].sort((a,b)=>b.rating-a.rating);
  return list;
 },[products,query,category,sort]);
 function browse(cat='All products'){setCategory(cat);document.getElementById('collection')?.scrollIntoView({behavior:'smooth'});}
 return <main className="wrap"><section className="hero"><div className="heroCopy"><div className="eyebrow"><span className="spark"/> THE ELECTRONICS EDIT</div>
 <h1>Sound in your<br/><em>own space.</em></h1><p>Discover headphones, earbuds and smart wearables for your everyday rhythm.</p>
 <button className="heroButton" onClick={()=>browse()}>Explore collection <Icon name="arrow" size={18}/></button></div>
 <div className="heroArt"><div className="orbit orbit1"/><div className="orbit orbit2"/><div className="orbit orbit3"/><Artwork hero type="Headphones" className="heroHeadphones"/></div>
 <span className="heroIndex">PULSE / 01</span></section>
 <section id="collection" className="collection"><div className="sectiontop"><div><div className="kicker">SHOP THE COLLECTION</div><h2>Explore products</h2></div>
 <label className="searchbox"><Icon name="search" size={19}/><input placeholder="Search products..." value={query} onChange={e=>setQuery(e.target.value)} aria-label="Search products"/></label></div>
 <div className="filters"><div className="chips">{categories.map(c=><button key={c} className={category===c?'chip active':'chip'} onClick={()=>setCategory(c)}>{c}</button>)}</div>
 <select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></div>
 {status==='loading'&&<p className="notice" role="status">Loading the latest catalog…</p>}
 {status==='error'&&<p className="notice" role="status">Live catalog unavailable. Showing the demo collection. <button className="textbtn" onClick={retry}>Retry</button></p>}
 <p className="results">{filtered.length} products</p>
 {filtered.length?<div className="grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty">No matching products. <button className="textbtn" onClick={()=>{setQuery('');setCategory('All products')}}>Clear filters</button></div>}
 </section></main>;
}
function Detail(){
 const {id}=useParams(); const {products,cart,add,status}=useStore(); const [added,setAdded]=useState(false);
 const p=products.find(x=>String(x.id)===id)||cart.find(x=>String(x.id)===id);
 if(!p)return <main className="wrap page"><p>{status==='loading'?'Loading product…':'Product not found.'}</p><Link to="/">Back to shop</Link></main>;
 return <main className="wrap page"><Link className="back" to="/">← Back to shop</Link><div className="detail"><div className={'art detailArt art-'+p.category.toLowerCase()}><Artwork type={p.category}/></div>
 <div><div className="kicker">{p.category}{p.id>=900 ? ' · Demo series' : ' · API catalog'}</div><h1>{p.title}</h1><p className="rating"><Icon name="star" size={16}/> {Number(p.rating||0).toFixed(1)} / 5</p><p>{p.description}</p><h2>{money(p.price)}</h2><button className="primary" onClick={()=>{add(p);setAdded(true)}}>{added?'Added to cart ✓':'Add to cart'}</button> {added&&<Link to="/cart">View cart</Link>}</div></div></main>;
}
function Cart(){
 const {cart,change,remove}=useStore(); const total=cart.reduce((n,p)=>n+p.price*p.quantity,0);
 return <main className="wrap page"><Link className="back" to="/">← Continue shopping</Link><div className="kicker">YOUR SELECTION</div><h1>Shopping cart</h1>
 {!cart.length?<div className="empty">Your cart is empty. <Link to="/">Explore products →</Link></div>:<div className="cartlayout"><div>{cart.map(p=><article className="cartrow" key={p.id}><div className="cartart"><Artwork type={p.category}/></div><div className="cartinfo"><Link to={'/product/'+p.id}>{p.title}</Link><p>{money(p.price)} each</p><div className="quantity"><button onClick={()=>change(p.id,-1)} aria-label="Decrease quantity">−</button><span>{p.quantity}</span><button onClick={()=>change(p.id,1)} aria-label="Increase quantity">+</button></div></div><div><strong>{money(p.price*p.quantity)}</strong><button className="textbtn remove" onClick={()=>remove(p.id)}>Remove</button></div></article>)}</div>
 <aside className="summary"><h2>Order summary</h2><div><span>Subtotal</span><strong>{money(total)}</strong></div><p>Demo storefront. No payment or checkout is collected.</p></aside></div>}
 </main>;
}
function App(){return <BrowserRouter><StoreProvider><Header/><Routes><Route path="/" element={<Shop/>}/><Route path="/product/:id" element={<Detail/>}/><Route path="/cart" element={<Cart/>}/><Route path="*" element={<main className="wrap page"><h1>Page not found</h1><Link to="/">Return to shop</Link></main>}/></Routes><footer className="wrap">Pulse Supply <span>Electronics storefront · Student project</span></footer></StoreProvider></BrowserRouter>}
createRoot(document.getElementById('root')).render(<App/>);
