(()=>{const N='v1d4bd53c397292d5';
if(!/github\.io$/.test(location.hostname)||navigator.webdriver)return;
try{
if(localStorage.getItem('own')||sessionStorage.getItem('seen'))return;
sessionStorage.setItem('seen','1');
const hit=k=>fetch('https://abacus.jasoncameron.dev/hit/'+N+'/'+k,{mode:'no-cors',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});
const day=new Date(Date.now()+108e5).toISOString().slice(0,10);
hit('visits');hit('day-'+day);
hit(matchMedia('(pointer:coarse)').matches?'phone':'desktop');
hit(document.documentElement.lang==='en'?'lang-en':'lang-ar');
if(/linkedin|lnkd\.in/i.test(document.referrer+navigator.userAgent))hit('linkedin');
if(!localStorage.getItem('been')){localStorage.setItem('been','1');hit('people')}
}catch(e){}})();
