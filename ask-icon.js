(()=>{const c=document.createElement('style');c.textContent=`
#askme{position:fixed;z-index:7;right:10px;top:calc(50% - 90px);width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font:28px serif;text-decoration:none;color:#241a00;background:radial-gradient(circle at 35% 30%,#fff3b0,#ffc62b 55%,#b87900);box-shadow:0 0 22px #ffc62b99;animation:askbob 2.4s ease-in-out infinite;pointer-events:auto}
#askme::before,#askme::after{content:"";position:absolute;inset:-2px;border-radius:50%;border:2px solid #ffc62b;animation:askring 2s ease-out infinite}#askme::after{animation-delay:1s}
#askme span{position:absolute;right:66px;white-space:nowrap;font:600 12px Poppins,sans-serif;background:#ffc62b;padding:6px 11px;border-radius:14px 14px 2px 14px;animation:asksay 7s infinite;pointer-events:none}
@keyframes askbob{50%{translate:0 -8px;rotate:8deg}}@keyframes askring{to{scale:1.8;opacity:0}}@keyframes asksay{0%,45%,100%{opacity:0;scale:.6}55%,90%{opacity:1;scale:1}}
@media(max-width:820px){#askme{top:330px;right:12px;width:46px;height:46px}}
@media(prefers-reduced-motion:reduce){#askme,#askme *,#askme::before,#askme::after{animation:none}}`;
const a=document.createElement('a');a.id='askme';a.href='ask.html';a.setAttribute('aria-label','Ask my portfolio');a.innerHTML='♞<span>Ask me anything</span>';document.head.append(c);document.body.append(a)})();
