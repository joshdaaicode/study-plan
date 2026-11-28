/* 我的房間（2026-11-28，他：「我要再多一個獎勵，我要可以設計自己的房間（有點類似 gogh，不過是上帝視角的那種正方形）」）。
   11-29 他看了研究後選「A 等角 2.5D」：斜上方往下看、菱形地板＋兩面牆的立體小房間。美術全部自己畫（等角方塊、圓柱、球組出來）。
   打開「獎勵 → 我的房間」（區塊 23）才載入（index.html 底部），畫在 #rm-app。

   ・房間：10×10 格。資料座標 x 往東、y 往南；北牆兩扇窗、西牆、東牆各一扇窗、南牆一扇門（門口那兩格不能放家具，地毯可以）。
     畫面是等角：看得到「後面兩面牆」，前面兩面不畫；視角可以 ⟲ ⟳ 轉四個方向（鍵盤 Q／E），只存在這台（localStorage plan-room-view，跟放大一起）。
     門在前面那面牆時，地板上標「門口」；轉到後面時畫在牆上。
   ・家具 50 件，每件有大小（幾格×幾格）、可以轉 90°（r）、價格；有的要累積番茄鐘才解鎖。家具的「正面」是沒轉之前的 +y（南）那一面。
     開局送單人床、書桌、椅子、小地毯（價格 0、永遠有，不記在 own，兩台不會各送一次）。
   ・地板 7 種、牆色 7 種，有的要點數。買到的記在 own（'f:代號'、'w:代號'）。
   ・買：錢包不夠、欠銀行錢、讀書時段（studyLock）都不能買；超過 1000 點先確認。點數用 window.__award(-價格, …, raw=true) 扣。
   ・擺：點「我的家具」的一件 → 點地板放下（綠框可以、紅框不行）；點已擺的家具選起來 → 轉向、移一格、收回；可以直接拖曳。
     鍵盤：Tab 到家具，方向鍵照畫面方向移（← 左上、→ 右下、↑ 右上、↓ 左下）、R 轉、Delete 收回、Esc 取消、Q／E 轉視角。
     地毯貼在地上、壓在家具下面；地毯跟地毯、家具跟家具不能重疊，都不能出界。
   ・前後遮擋：每件家具照地板上的範圍排深度（後面的先畫），同一件裡面的方塊也一樣排；地毯最先畫。
   ・寵物：有寵物床就待在寵物床，沒有就在地毯上，再沒有就在房間中間；22:00–6:00 睡覺；去旅行時門口留一句話。
   ・番茄鐘正在跑（專注）時，書桌前（有椅子就坐椅子上）多一個在讀書的「你」。19:00–6:00 房間變暗、燈會亮。
   ・手機太小不好點：「🔍 放大」讓房間變兩倍大，可以左右上下捲。
   ・資料 plan.room.v1 = {own:{代號:數量}, place:[{id, it, x, y, r}], floor, wall}（會同步：own 兩台買的相加、place 逐筆合併）。 */
(function(){
  if(window.__room) return;
  var U=window.__U, app=document.getElementById('rm-app');
  if(!U || !app) return;
  var K='plan.room.v1', VK='plan-room-view', N=10, S=40, OL='#5B4636';
  function esc(s){ return window.__esc?window.__esc(s):String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function onTab(){ return window.__tab===5 && window.__sub===23; }
  function f1(n){ return Math.round(n*10)/10; }

  /* ---------- 平面畫圖小工具（地毯、貼在面上的圖案用；一格 40） ---------- */
  function A(o){ var s=''; for(var k in o) if(o[k]!=null && o[k]!=='') s+=' '+k+'="'+o[k]+'"'; return s; }
  function R(x,y,w,h,f,rx,st,sw,ex){ return '<rect'+A({x:x,y:y,width:w,height:h,rx:rx||'',fill:f,stroke:st||'','stroke-width':st?(sw||1.2):''})+(ex||'')+'/>'; }
  function C(cx,cy,r,f,st,sw,ex){ return '<circle'+A({cx:cx,cy:cy,r:r,fill:f,stroke:st||'','stroke-width':st?(sw||1.2):''})+(ex||'')+'/>'; }
  function E(cx,cy,rx,ry,f,st,sw,ex){ return '<ellipse'+A({cx:f1(cx),cy:f1(cy),rx:f1(rx),ry:f1(ry),fill:f,stroke:st||'','stroke-width':st?(sw||1.2):''})+(ex||'')+'/>'; }
  function Ln(x1,y1,x2,y2,s,w,ex){ return '<line'+A({x1:x1,y1:y1,x2:x2,y2:y2,stroke:s,'stroke-width':w||1.2,'stroke-linecap':'round'})+(ex||'')+'/>'; }
  function Pa(d,f,st,sw,ex){ return '<path'+A({d:d,fill:f||'none',stroke:st||'','stroke-width':st?(sw||1.2):'','stroke-linejoin':'round','stroke-linecap':'round'})+(ex||'')+'/>'; }
  function Tx(x,y,t,sz,f,ex){ return '<text'+A({x:x,y:y,'font-size':sz,fill:f||OL,'text-anchor':'middle'})+(ex||'')+'>'+t+'</text>'; }
  function star(cx,cy,r,f){ var p=''; for(var i=0;i<10;i++){ var a=Math.PI/5*i-Math.PI/2, rr=i%2?r*.45:r; p+=(i?'L':'M')+f1(cx+rr*Math.cos(a))+' '+f1(cy+rr*Math.sin(a)); } return Pa(p+'Z',f); }
  function shade(hex,k){ var n=parseInt(hex.slice(1),16), c=[n>>16,(n>>8)&255,n&255].map(function(v){ return Math.max(0,Math.min(255,Math.round(k<1?v*k:v+(255-v)*(k-1)))); });
    return '#'+c.map(function(v){ return ('0'+v.toString(16)).slice(-2); }).join(''); }
  var BKC=['#C0504D','#4F81BD','#9BBB59','#F2C14E','#8064A2','#4BACC6','#E08A3C','#D46A9F'];
  // 貼在「正面」的書背：面的座標是 100×100（左上 0,0）
  function booksFace(rows,seed,bg){ var o=R(0,0,100,100,bg||'#6B4C33'), h=100/rows;
    for(var r=0;r<rows;r++){ var x=4, i=0, y0=r*h+5, y1=(r+1)*h-3; while(x<94){ var w=5+((seed*7+i*13+r*5)%5), tall=((i+seed+r)%4===0)?3:0; o+=R(f1(x),f1(y0+tall),w-1,f1(y1-y0-tall),BKC[(i+seed+r)%BKC.length],.6); x+=w; i++; }
      o+=R(0,f1(y1),100,3,shade(bg||'#6B4C33',.75)); }
    return o; }

  /* ---------- 等角投影 ----------
     view：0 從東南看（後面是北牆、西牆）、1 從東北（西、南）、2 從西北（南、東）、3 從西南（東、北）。⟳＝+1
     資料座標 (X,Y) → 這個視角的 (u,w) → 畫面 sx=(u−w)·TW/2、sy=(u+w)·TH/2 − z·HZ（z 用「格」當單位） */
  var TW=64, TH=32, HZ=30, WH=2.8, WT=.28, PAD=14;
  var OX0=N*TW/2+WT*TW/2+PAD, OY0=WH*HZ+WT*TH+PAD+20, VBW=Math.round(2*OX0), VBH=Math.round(OY0+N*TH+26);
  var CV=0, COX=OX0, COY=OY0;   // 目前用的視角、原點（縮圖時會暫時換掉）
  function vxy(X,Y){ return CV===1?[N-Y,X]:(CV===2?[N-X,N-Y]:(CV===3?[Y,N-X]:[X,Y])); }
  function dxy(u,w){ return CV===1?[w,N-u]:(CV===2?[N-u,N-w]:(CV===3?[N-w,u]:[u,w])); }   // 反過來：(u,w) → 資料
  function vdir(dx,dy){ return CV===1?[-dy,dx]:(CV===2?[-dx,-dy]:(CV===3?[dy,-dx]:[dx,dy])); }
  function udir(du,dw){ return CV===1?[dw,-du]:(CV===2?[-du,-dw]:(CV===3?[-dw,du]:[du,dw])); }   // 畫面方向 → 資料方向
  function pv(u,w,z){ return [COX+(u-w)*TW/2, COY+(u+w)*TH/2-z*HZ]; }
  function pj(X,Y,z){ var q=vxy(X,Y); return pv(q[0],q[1],z); }
  function pt(p){ return f1(p[0])+','+f1(p[1]); }
  function poly(ps,f,st,sw,ex){ return '<polygon points="'+ps.map(pt).join(' ')+'"'+A({fill:f,stroke:st||'','stroke-width':st?(sw||.6):'','stroke-linejoin':'round'})+(ex||'')+'/>'; }
  function mat(o,ax,ay){ return 'matrix('+[ax[0],ax[1],ay[0],ay[1],o[0],o[1]].map(function(v){ return Math.round(v*10000)/10000; }).join(' ')+')'; }
  function rotR(dx,dy,r){ return r===90?[-dy,dx]:(r===180?[-dx,-dy]:(r===270?[dy,-dx]:[dx,dy])); }
  // 家具自己的座標（格，沒轉之前）→ 房間資料座標
  function l2d(P,it,lx,ly){ var r=P.r||0; return r===90?[P.x+it.h-ly,P.y+lx]:(r===180?[P.x+it.w-lx,P.y+it.h-ly]:(r===270?[P.x+ly,P.y+it.w-lx]:[P.x+lx,P.y+ly])); }
  function lpj(P,it,lx,ly,z){ var q=l2d(P,it,lx,ly); return pj(q[0],q[1],z); }
  // 家具座標（px，一格 40）的平面 → 畫面的 matrix（貼地毯、頂面圖案用）
  function planeM(P,it,z){ var o=lpj(P,it,0,0,z), a=lpj(P,it,1,0,z), b=lpj(P,it,0,1,z); return mat(o,[(a[0]-o[0])/S,(a[1]-o[1])/S],[(b[0]-o[0])/S,(b[1]-o[1])/S]); }
  function vbox(P,it,x0,y0,x1,y1){ var a=vxy.apply(null,l2d(P,it,x0,y0)), b=vxy.apply(null,l2d(P,it,x1,y1)); return {u0:Math.min(a[0],b[0]),u1:Math.max(a[0],b[0]),w0:Math.min(a[1],b[1]),w1:Math.max(a[1],b[1])}; }

  /* ---------- 立體零件：方塊 B、圓柱 Y、球 O、貼地 F（家具座標：格；高度 z 也用格） ---------- */
  // B 的 o：c 顏色、t 頂面顏色、tp 頂面圖案（家具座標 px）、f／bk／l／rt 正面、背面、左、右的圖案（面的 100×100）、op 透明度
  function B(x0,y0,x1,y1,z0,z1,c,o){ o=o||{}; o.k='b'; o.x0=x0; o.y0=y0; o.x1=x1; o.y1=y1; o.z0=z0; o.z1=z1; o.c=c; return o; }
  function Y(cx,cy,r,z0,z1,c,t){ return {k:'y',cx:cx,cy:cy,r:r,z0:z0,z1:z1,c:c,t:t}; }
  function O(cx,cy,zc,r,c){ return {k:'o',cx:cx,cy:cy,r:r,z0:zc-r*.9,z1:zc+r*.9,zc:zc,c:c}; }
  function F(svg,z){ return {k:'f',svg:svg,z:z||.012}; }
  function legs(x0,y0,x1,y1,z,c,t){ t=t||.08; return [B(x0,y0,x0+t,y0+t,0,z,c),B(x1-t,y0,x1,y0+t,0,z,c),B(x0,y1-t,x0+t,y1,0,z,c),B(x1-t,y1-t,x1,y1,0,z,c)]; }
  var FACES=[['f',[0,1]],['bk',[0,-1]],['l',[-1,0]],['rt',[1,0]]];
  function boxSVG(P,it,s){
    var A0=[s.x0,s.y0], B0=[s.x1,s.y0], C0=[s.x1,s.y1], D0=[s.x0,s.y1], FC={f:[D0,C0],bk:[B0,A0],l:[A0,D0],rt:[C0,B0]}, o='';
    var op=s.op?' opacity="'+s.op+'"':'', stc=shade(s.c,.62);
    FACES.forEach(function(F2){ var n=vdir.apply(null,rotR(F2[1][0],F2[1][1],P.r||0)), kk;
      if(n[0]===1&&n[1]===0) kk=.78; else if(n[0]===0&&n[1]===1) kk=1; else return;
      var e=FC[F2[0]], tl=lpj(P,it,e[0][0],e[0][1],s.z1), tr=lpj(P,it,e[1][0],e[1][1],s.z1), br=lpj(P,it,e[1][0],e[1][1],s.z0), bl=lpj(P,it,e[0][0],e[0][1],s.z0);
      o+=poly([tl,tr,br,bl],shade(s.c,kk),stc,.6,op);
      var dec=s[F2[0]]; if(dec) o+='<g transform="'+mat(tl,[(tr[0]-tl[0])/100,(tr[1]-tl[1])/100],[(bl[0]-tl[0])/100,(bl[1]-tl[1])/100])+'"'+op+(kk<1?' filter="url(#rmDim)"':'')+'>'+dec+'</g>';
    });
    o+=poly([A0,B0,C0,D0].map(function(q){ return lpj(P,it,q[0],q[1],s.z1); }),s.t||shade(s.c,1.14),stc,.6,op);
    if(s.tp) o+='<g transform="'+planeM(P,it,s.z1)+'"'+op+'>'+s.tp+'</g>';
    return o;
  }
  function cylSVG(P,it,s){
    var q=l2d(P,it,s.cx,s.cy), b=pj(q[0],q[1],s.z0), t=pj(q[0],q[1],s.z1), rx=s.r*TW/Math.SQRT2, ry=s.r*TH/Math.SQRT2;
    return Pa('M'+f1(t[0]-rx)+' '+f1(t[1])+' L'+f1(b[0]-rx)+' '+f1(b[1])+' A'+f1(rx)+' '+f1(ry)+' 0 0 0 '+f1(b[0]+rx)+' '+f1(b[1])+' L'+f1(t[0]+rx)+' '+f1(t[1])+' Z',s.c,shade(s.c,.62),.6)
      +Pa('M'+f1(t[0]+rx*.35)+' '+f1(t[1]+ry*.94)+' L'+f1(b[0]+rx*.35)+' '+f1(b[1]+ry*.94)+' A'+f1(rx)+' '+f1(ry)+' 0 0 0 '+f1(b[0]+rx)+' '+f1(b[1])+' L'+f1(t[0]+rx)+' '+f1(t[1])+' Z','#000','','',' opacity=".14"')
      +E(t[0],t[1],rx,ry,s.t||shade(s.c,1.14),shade(s.c,.62),.6);
  }
  function sphSVG(P,it,s){ var q=l2d(P,it,s.cx,s.cy), c=pj(q[0],q[1],s.zc), rx=s.r*TW/Math.SQRT2, ry=rx*.88;
    return E(c[0],c[1],rx,ry,s.c,shade(s.c,.66),.6)+E(c[0]-rx*.3,c[1]-ry*.35,rx*.38,ry*.28,shade(s.c,1.3),'','',' opacity=".7"'); }
  function shapeBox(P,it,s){
    if(s.k==='b') return vbox(P,it,s.x0,s.y0,s.x1,s.y1);
    if(s.k==='f') return vbox(P,it,0,0,it.w,it.h);
    return vbox(P,it,s.cx-s.r,s.cy-s.r,s.cx+s.r,s.cy+s.r);
  }
  function shapeSVG(P,it,s){ return s.k==='b'?boxSVG(P,it,s):(s.k==='y'?cylSVG(P,it,s):(s.k==='o'?sphSVG(P,it,s):'<g transform="'+planeM(P,it,s.z)+'">'+s.svg+'</g>')); }

  /* ---------- 深度排序：照地板上的範圍，後面的先畫；範圍重疊（疊在上面的）低的先畫 ---------- */
  function before(a,b){
    var e=1e-6, aU=a.u1<=b.u0+e, bU=b.u1<=a.u0+e, aW=a.w1<=b.w0+e, bW=b.w1<=a.w0+e, ab=aU||aW, ba=bU||bW;
    if(ab&&!ba) return 1; if(ba&&!ab) return -1;
    if(!ab&&!ba){ if(Math.abs(a.z0-b.z0)>e) return a.z0<b.z0?1:-1; return (a.u0+a.u1+a.w0+a.w1)<=(b.u0+b.u1+b.w0+b.w1)?1:-1; }
    return 0;
  }
  function depthSort(L){
    var n=L.length, inc=new Array(n), out=[], done=new Array(n), i, j;
    for(i=0;i<n;i++){ inc[i]=0; L[i]._o=[]; }
    for(i=0;i<n;i++) for(j=i+1;j<n;j++){ var c=before(L[i],L[j]); if(c===1){ L[i]._o.push(j); inc[j]++; } else if(c===-1){ L[j]._o.push(i); inc[i]++; } }
    function key(x){ return x.u0+x.u1+x.w0+x.w1; }
    while(out.length<n){
      var best=-1; for(i=0;i<n;i++) if(!done[i] && !inc[i] && (best<0 || key(L[i])<key(L[best]))) best=i;
      if(best<0){ for(i=0;i<n;i++) if(!done[i] && (best<0 || key(L[i])<key(L[best]))) best=i; }   // 有環（理論上不會）：挑最後面的
      done[best]=1; out.push(L[best]); L[best]._o.forEach(function(k){ inc[k]--; });
    }
    return out;
  }

  /* ---------- 家具目錄：w×h 是沒轉之前的格數，正面在 +y ---------- */
  var CATS=['全部','床','桌椅','收納','沙發','地毯','植物','燈','電器','興趣','寵物','裝飾'];
  var WD='#8A6A4F', WD2='#C89B6D';
  function bed(w,h,frame,blanket,pillows,tp){ var s=[B(0,0,w,h,0,.24,frame),B(0,0,w,.2,.24,.9,shade(frame,.9)),B(.08,.2,w-.08,h-.06,.24,.44,'#F7F4EE')];
    pillows.forEach(function(p){ s.push(B(p[0],.32,p[1],.78,.44,.58,'#FFFFFF')); });
    s.push(B(.06,1.05,w-.06,h-.04,.44,.52,blanket,{tp:tp})); s.push(B(.06,1.05,w-.06,1.28,.52,.56,shade(blanket,1.25))); return s; }
  var ITEMS=[
    {id:'bed1',n:'單人床',cat:'床',w:2,h:3,c:0,free:1,m:function(){ return bed(2,3,WD,'#7FB1D9',[[.3,1.7]],Pa('M14 64 h52 M14 84 h52 M14 104 h52','', '#6E9FC8',1.6)); }},
    {id:'bed2',n:'雙人床',cat:'床',w:3,h:3,c:2400,m:function(){ return bed(3,3,'#6E5139','#D98F8F',[[.25,1.4],[1.6,2.75]],Pa('M20 66 l12 12 l-12 12 M54 66 l12 12 l-12 12 M88 66 l12 12 l-12 12','', '#C97474',1.6)); }},
    {id:'futon',n:'和室床墊',cat:'床',w:2,h:3,c:600,m:function(){ var d=''; for(var i=0;i<4;i++) for(var j=0;j<4;j++) d+=C(16+i*16,50+j*18,2.6,'#8FBF8B');
      return [B(.04,.04,1.96,2.96,0,.14,'#F6EFE0'),B(.3,.2,1.7,.66,.14,.26,'#FFFFFF'),B(.06,.9,1.94,2.94,.14,.2,'#B5D6B2',{tp:d})]; }},
    {id:'desk1',n:'書桌',cat:'桌椅',w:2,h:1,c:0,free:1,m:function(){ return legs(.06,.08,1.94,.92,.7,'#7A5A3D').concat([B(0,0,2,1,.7,.78,WD2,{tp:'<g transform="rotate(-8 30 22)">'+R(16,10,22,16,'#fff',1,'#C9C2B6',.8)+Ln(19,15,34,15,'#B7B0A3',.8)+Ln(19,19,32,19,'#B7B0A3',.8)+'</g>'+Ln(44,26,54,18,'#E8A33C',2)}),
      B(1.35,.14,1.7,.44,.78,.9,'#C0504D'),B(1.37,.16,1.68,.42,.9,.99,'#4F81BD'),Y(1.82,.24,.08,.78,.82,'#777'),B(1.8,.22,1.84,.26,.82,1.05,'#777'),Y(1.82,.24,.11,1.0,1.1,'#FFD76B')]); }},
    {id:'desk_l',n:'L 型書桌',cat:'桌椅',w:3,h:2,c:1800,m:function(){ var lg='#6E5139';
      return [B(.06,.08,.14,.16,0,.7,lg),B(2.86,.08,2.94,.16,0,.7,lg),B(2.86,.84,2.94,.92,0,.7,lg),B(.06,1.84,.14,1.92,0,.7,lg),B(.86,1.84,.94,1.92,0,.7,lg),
        B(0,0,3,1,.7,.78,'#B98A5E',{tp:R(62,22,32,10,'#E9E9E9',2,'#BDBDBD',.6)+E(102,27,3.4,4.4,'#ddd','#aaa',.6)}),B(0,1,1,2,.7,.78,'#B98A5E',{tp:R(9,46,22,16,'#fff',1,'#C9C2B6',.8)}),
        B(1.45,.1,2.45,.2,.95,1.4,'#2B2F36',{f:R(4,6,92,80,'#5BC0EB')+R(10,14,40,6,'#E8F7FF')+R(10,26,60,5,'#A9DCF2')+R(10,36,30,5,'#A9DCF2')}),B(1.9,.12,2.0,.22,.78,.95,'#333'),
        B(.12,1.2,.5,1.62,.78,.96,'#9BBB59'),B(.14,1.22,.48,1.6,.96,1.08,'#F2C14E')]; }},
    {id:'chair1',n:'椅子',cat:'桌椅',w:1,h:1,c:0,free:1,m:function(){ return legs(.2,.22,.8,.82,.42,'#3E5A86',.07).concat([B(.18,.2,.82,.84,.42,.5,'#6C8EBF'),B(.18,.12,.82,.2,.42,1.05,'#4D6E9E')]); }},
    {id:'gchair',n:'電競椅',cat:'桌椅',w:1,h:1,c:900,u:10,m:function(){ return [Y(.5,.55,.3,0,.06,'#333'),Y(.5,.55,.05,.06,.42,'#555'),B(.18,.24,.82,.86,.42,.52,'#2D2D33',{tp:R(12,14,16,18,'#D64545',3)}),
      B(.12,.3,.2,.84,.52,.68,'#444'),B(.8,.3,.88,.84,.52,.68,'#444'),B(.2,.1,.8,.22,.42,1.38,'#2D2D33',{f:R(38,6,24,88,'#D64545',3)+R(20,8,60,10,'#2D2D33',3)})]; }},
    {id:'stool',n:'圓凳',cat:'桌椅',w:1,h:1,c:150,m:function(){ return [Y(.5,.5,.27,0,.44,'#D9A066','#E8BC8A')]; }},
    {id:'table',n:'茶几',cat:'桌椅',w:2,h:1,c:400,m:function(){ return legs(.12,.16,1.88,.84,.34,'#6E5139').concat([B(.05,.1,1.95,.9,.34,.42,WD,{t:'#BFDCEB',tp:R(4,4,72,32,'#D7EAF4',4,'','',' opacity=".8"')}),
      Y(.55,.5,.08,.42,.54,'#FFFFFF'),B(1.1,.34,1.5,.66,.42,.47,'#F2C14E')]); }},
    {id:'dtable',n:'圓餐桌',cat:'桌椅',w:2,h:2,c:900,m:function(){ var s=[], ch=function(x0,y0,x1,y1,bx){ s.push(B(x0,y0,x1,y1,.4,.46,'#8DB8E0')); s.push(B(bx[0],bx[1],bx[2],bx[3],.46,.85,'#6E9FC8')); };
      ch(.72,.04,1.28,.34,[.72,.02,1.28,.06]); ch(.72,1.66,1.28,1.96,[.72,1.94,1.28,1.98]); ch(.04,.72,.34,1.28,[.02,.72,.06,1.28]); ch(1.66,.72,1.96,1.28,[1.94,.72,1.98,1.28]);
      return s.concat([Y(1,1,.12,0,.7,WD),Y(1,1,.62,.7,.78,'#C8A074'),Y(1,1,.2,.78,.8,'#FFFFFF'),O(.82,.9,.84,.05,'#E05D5D'),O(1.12,1.08,.84,.05,'#F2C14E')]); }},
    {id:'kotatsu',n:'暖桌',cat:'桌椅',w:2,h:2,c:1500,u:20,m:function(){ return [B(.02,.02,1.98,1.98,0,.32,'#E87B5C',{tp:Pa('M6 6 l10 10 M74 6 l-10 10 M6 74 l10 -10 M74 74 l-10 -10','', '#C55A3E',1.4)}),B(.2,.2,1.8,1.8,.32,.38,'#C8955F'),
      O(.8,.9,.46,.09,'#F28C28'),O(1.12,.82,.46,.09,'#F28C28'),O(1.0,1.12,.46,.09,'#F28C28')]; }},
    {id:'shelf',n:'書櫃',cat:'收納',w:2,h:1,c:700,m:function(){ return [B(0,.25,2,1,0,1.8,'#9B7350',{f:booksFace(3,1)})]; }},
    {id:'shelf_big',n:'大書牆',cat:'收納',w:3,h:1,c:1500,u:30,m:function(){ return [B(0,.25,3,1,0,2.2,'#7E5B3D',{f:booksFace(4,3,'#5E4330')}),O(1.5,.6,2.32,.1,'#F2C14E')]; }},
    {id:'wardrobe',n:'衣櫃',cat:'收納',w:2,h:1,c:800,m:function(){ return [B(0,.15,2,1,0,2.1,'#A8825F',{f:R(4,4,44,92,'none',2,'#8E6B4B',1.4)+R(52,4,44,92,'none',2,'#8E6B4B',1.4)+C(45,50,1.8,'#E7C37A')+C(55,50,1.8,'#E7C37A')})]; }},
    {id:'drawer',n:'抽屜櫃',cat:'收納',w:1,h:1,c:300,m:function(){ return [B(.1,.2,.9,.9,0,.8,'#B98F68',{f:R(6,6,88,26,'none',2,'#8E6B4B',1.6)+R(6,37,88,26,'none',2,'#8E6B4B',1.6)+R(6,68,88,26,'none',2,'#8E6B4B',1.6)+C(50,19,3,'#E7C37A')+C(50,50,3,'#E7C37A')+C(50,81,3,'#E7C37A')}),
      Y(.5,.56,.13,.8,.93,'#C8693D'),O(.5,.56,1.05,.15,'#6DBE5A')]; }},
    {id:'trophy',n:'獎盃櫃',cat:'收納',w:2,h:1,c:2000,u:100,m:function(){ var cup=function(x,c){ return Pa('M'+(x-6)+' 18 h12 q0 12 -6 14 q-6 -2 -6 -14 Z',c)+R(x-1.5,32,3,8,c)+R(x-6,40,12,3,c); };
      return [B(0,.25,2,1,0,1.6,'#DCE3EA',{f:R(3,3,94,94,'#EAF4FA',2,'#8E9AA6',1.2)+Ln(3,50,97,50,'#8E9AA6',1.2)+cup(22,'#E8B931')+cup(50,'#C9CED6')+cup(78,'#C98A4B')+star(30,72,7,'#F2C14E')+star(70,72,7,'#F2C14E')})]; }},
    {id:'sofa',n:'雙人沙發',cat:'沙發',w:2,h:1,c:1000,m:function(){ var c='#E07A5F', d='#C9634A';
      return [B(0,.05,2,1,0,.36,d),B(0,.05,2,.32,.36,.86,d),B(0,.32,.24,1,.36,.6,d),B(1.76,.32,2,1,.36,.6,d),B(.26,.34,.99,.98,.36,.5,'#EE9478'),B(1.01,.34,1.74,.98,.36,.5,'#EE9478')]; }},
    {id:'sofa_l',n:'L 型沙發',cat:'沙發',w:3,h:2,c:2600,u:40,m:function(){ var d='#5E8C7A', c='#7FAE9A';
      return [B(0,0,3,1,0,.36,d),B(0,1,1,2,0,.36,d),B(0,0,3,.3,.36,.86,d),B(0,.3,.3,2,.36,.86,d),B(2.76,.3,3,1,.36,.6,d),B(.3,1.76,1,2,.36,.6,d),
        B(.32,.32,1.14,.98,.36,.5,c),B(1.16,.32,1.98,.98,.36,.5,c),B(2,.32,2.74,.98,.36,.5,c),B(.32,1,1,1.74,.36,.5,c),O(2.3,.6,.62,.1,'#F2D17C')]; }},
    {id:'beanbag',n:'懶骨頭',cat:'沙發',w:1,h:1,c:450,m:function(){ return [Y(.5,.52,.36,0,.2,'#E0A63E'),O(.5,.5,.32,.32,'#F2B950')]; }},
    {id:'rug_s',n:'小地毯',cat:'地毯',w:2,h:2,c:0,free:1,rug:1,m:function(){ return [F(R(2,2,76,76,'#E7C6A5',6,'#C9A27C',1)+R(8,8,64,64,'none',4,'#D4AE86',2,' stroke-dasharray="4 3"'))]; }},
    {id:'rug_round',n:'圓地毯',cat:'地毯',w:3,h:3,c:600,rug:1,m:function(){ return [F(C(60,60,57,'#C9B6E4','#A893CC',1.2)+C(60,60,44,'none','#B7A1DA',3)+C(60,60,28,'none','#DCCDF1',4)+C(60,60,10,'#B7A1DA'))]; }},
    {id:'rug_stripe',n:'條紋地毯',cat:'地毯',w:3,h:2,c:500,rug:1,m:function(){ var o=R(2,2,116,76,'#F4EBDD',4,'#C9B79A'), cs=['#8DB8E0','#F4EBDD','#F2C14E','#F4EBDD','#E58C8A'];
      for(var i=0;i<10;i++) o+=R(f1(6+i*10.8),6,10.8,68,cs[i%5]); return [F(o)]; }},
    {id:'rug_star',n:'星星地毯',cat:'地毯',w:2,h:2,c:800,rug:1,u:20,m:function(){ return [F(R(2,2,76,76,'#2F3C66',8,'#1F2A4D',1.2)+star(26,26,8,'#F2C14E')+star(56,22,5,'#FFE9A8')+star(50,54,9,'#F2C14E')+star(20,58,4,'#FFE9A8')+C(64,64,2,'#fff')+C(36,40,1.6,'#fff'))]; }},
    {id:'rug_big',n:'大花地毯',cat:'地毯',w:4,h:3,c:1200,rug:1,m:function(){ var W=160, H=120;
      return [F(R(2,2,W-4,H-4,'#9E3B3B',6,'#7A2828',1.2)+R(10,10,W-20,H-20,'none',3,'#E2B96B',2.4)+E(W/2,H/2,30,22,'#E2B96B')+E(W/2,H/2,18,12,'#2F5E7A')+C(W/2,H/2,5,'#E2B96B')
        +C(24,24,6,'#2F5E7A')+C(W-24,24,6,'#2F5E7A')+C(24,H-24,6,'#2F5E7A')+C(W-24,H-24,6,'#2F5E7A'))]; }},
    {id:'tatami',n:'榻榻米墊',cat:'地毯',w:2,h:2,c:700,rug:1,m:function(){ return [F(R(2,2,76,38,'#D8D7A0',1,'#3E6B3A',2)+R(2,40,38,38,'#D3D29A',1,'#3E6B3A',2)+R(40,40,38,38,'#D8D7A0',1,'#3E6B3A',2)+Pa('M8 12 h64 M8 22 h64 M8 32 h64','', '#C6C58A',.8))]; }},
    {id:'plant_s',n:'小盆栽',cat:'植物',w:1,h:1,c:120,m:function(){ return [Y(.5,.5,.2,0,.28,'#C8693D','#6B4A2E'),O(.5,.5,.44,.2,'#6DBE5A'),O(.36,.44,.52,.12,'#7FCB69'),O(.62,.6,.5,.12,'#5EAE4D')]; }},
    {id:'plant_m',n:'龜背芋',cat:'植物',w:1,h:1,c:350,m:function(){ return [Y(.5,.5,.22,0,.32,'#E7E2D8','#6B4A2E'),Y(.5,.5,.03,.32,.6,'#2E6E38'),O(.3,.42,.62,.17,'#3E8E4A'),O(.7,.36,.7,.17,'#3E8E4A'),O(.52,.72,.56,.17,'#2E7E3A'),O(.56,.46,.86,.17,'#4CA058')]; }},
    {id:'cactus',n:'仙人掌',cat:'植物',w:1,h:1,c:200,m:function(){ return [Y(.5,.5,.2,0,.25,'#E0A36B','#6B4A2E'),Y(.5,.5,.11,.25,.82,'#5DA05A'),O(.5,.5,.82,.11,'#5DA05A'),Y(.66,.5,.05,.42,.66,'#5DA05A'),O(.66,.5,.66,.05,'#5DA05A'),O(.5,.5,.95,.05,'#F28CB1')]; }},
    {id:'tree_in',n:'室內小樹',cat:'植物',w:1,h:1,c:800,u:50,m:function(){ return [Y(.5,.5,.22,0,.3,WD,'#5A3E26'),Y(.5,.5,.05,.3,.95,'#7A5A3D'),O(.36,.42,1.12,.22,'#5DAE52'),O(.64,.6,1.16,.22,'#478C3F'),O(.5,.5,1.32,.32,'#4E9A45'),O(.62,.38,1.42,.05,'#E05D5D'),O(.38,.6,1.28,.05,'#E05D5D')]; }},
    {id:'lamp_f',n:'立燈',cat:'燈',w:1,h:1,c:300,lamp:1,m:function(){ return [Y(.5,.5,.18,0,.05,'#666'),Y(.5,.5,.025,.05,1.4,'#888'),Y(.5,.5,.22,1.32,1.68,'#FFF4D6','#FFE7A0')]; }},
    {id:'starlamp',n:'星空燈',cat:'燈',w:1,h:1,c:900,u:15,lamp:1,m:function(){ return [F(star(8,8,3,'#FFE9A8')+star(33,10,2.4,'#FFE9A8')+star(31,33,3,'#FFE9A8')+star(7,31,2,'#FFE9A8')),Y(.5,.5,.2,0,.12,'#3B4A8A'),O(.5,.5,.24,.18,'#9FB4FF')]; }},
    {id:'tv',n:'電視櫃',cat:'電器',w:2,h:1,c:1600,m:function(){ return [B(0,.35,2,1,0,.48,WD,{f:R(4,10,44,80,'none',2,'#6B4C33',1.6)+R(52,10,44,80,'none',2,'#6B4C33',1.6)}),B(.9,.55,1.1,.65,.48,.56,'#333'),
      B(.12,.5,1.88,.6,.56,1.42,'#1E2229',{f:R(4,6,92,86,'#2F6FB5')+Pa('M8 70 L30 40 L48 58 L64 30 L92 66 L92 88 L8 88 Z','#5DA05A')+C(78,22,7,'#FFE9A8')})]; }},
    {id:'pc',n:'電腦桌',cat:'電器',w:2,h:1,c:2200,u:40,m:function(){ return legs(.06,.08,1.6,.92,.7,'#2A2E35').concat([B(0,0,1.66,1,.7,.78,'#3A3F47',{f:R(0,30,100,40,'#E05DD8')+R(50,30,50,40,'#5BC0EB'),tp:R(16,22,30,9,'#2A2E35',2,'#555',.6)+E(52,26,3,4,'#2A2E35','#555',.6)}),
      B(.35,.1,1.35,.2,.95,1.4,'#111',{f:R(4,6,92,80,'#1B2B3A')+R(10,14,30,5,'#5BC0EB')+R(10,24,50,5,'#9BE07A')+R(16,34,40,5,'#F2C14E')+R(16,44,24,5,'#E05DD8')}),B(.8,.12,.9,.22,.78,.95,'#333'),
      B(1.7,.2,1.98,.86,0,.66,'#222',{f:R(40,8,20,84,'#5BC0EB')+R(40,8,20,40,'#E05DD8')})]); }},
    {id:'speaker',n:'音響',cat:'電器',w:1,h:1,c:600,m:function(){ return [B(.22,.3,.78,.8,0,1.0,'#2A2E35',{f:C(50,30,18,'#555')+C(50,30,8,'#888')+C(50,72,22,'#555')+C(50,72,10,'#888')})]; }},
    {id:'fridge',n:'小冰箱',cat:'電器',w:1,h:1,c:900,m:function(){ return [B(.1,.2,.9,.92,0,1.3,'#EEF2F6',{f:Ln(2,32,98,32,'#9AA6B2',1.6)+R(80,8,5,18,'#9AA6B2',2)+R(80,42,5,30,'#9AA6B2',2)+C(24,52,5,'#F28CB1')+R(36,50,10,8,'#8DB8E0',1)})]; }},
    {id:'fan',n:'電風扇',cat:'電器',w:1,h:1,c:250,m:function(){ return [Y(.5,.5,.2,0,.05,'#DDDDDD'),Y(.5,.5,.03,.05,.78,'#BBBBBB'),O(.5,.5,.98,.22,'#8DB8E0'),O(.5,.5,.98,.06,'#4D6E9E')]; }},
    {id:'piano',n:'鋼琴',cat:'興趣',w:2,h:1,c:3000,u:60,m:function(){ var k=''; for(var i=0;i<14;i++) k+=Ln(f1(i*80/14),0,f1(i*80/14),12,'#BBB',.6);
      [1,2,4,5,6,8,9,11,12,13].forEach(function(i){ k+=R(f1(i*80/14-1.6),0,3.2,7,'#1E1F24'); });
      return [B(.04,.74,.14,.86,0,.62,'#1E1F24'),B(1.86,.74,1.96,.86,0,.62,'#1E1F24'),B(0,0,2,.56,0,1.06,'#1E1F24',{f:R(36,16,28,22,'#FFFFFF',1)+Ln(40,22,60,22,'#999',.8)+Ln(40,28,60,28,'#999',.8)}),
        B(0,.56,2,.86,.62,.7,'#FAFAFA',{tp:'<g transform="translate(0 23)">'+k+'</g>'})]; }},
    {id:'guitar',n:'吉他',cat:'興趣',w:1,h:1,c:800,m:function(){ return [B(.3,.6,.7,.7,0,.06,'#555'),O(.5,.6,.3,.19,'#C8693D'),O(.5,.6,.58,.14,'#C8693D'),B(.46,.56,.54,.64,.66,1.18,'#6B4A2E'),B(.43,.54,.57,.66,1.18,1.3,'#4A2E1A')]; }},
    {id:'telescope',n:'望遠鏡',cat:'興趣',w:1,h:1,c:1500,u:80,m:function(){ return [B(.18,.44,.24,.5,0,.76,'#555'),B(.76,.44,.82,.5,0,.76,'#555'),B(.47,.78,.53,.84,0,.76,'#555'),Y(.5,.55,.08,.72,.8,'#444'),
      B(.14,.46,.94,.62,.8,.98,'#F4F7FA',{l:R(0,0,100,100,'#4D6E9E')}),B(.06,.49,.14,.59,.84,.95,'#4D6E9E')]; }},
    {id:'globe',n:'地球儀',cat:'興趣',w:1,h:1,c:500,m:function(){ return [Y(.5,.5,.18,0,.06,'#B08559'),Y(.5,.5,.03,.06,.33,'#B08559'),O(.5,.5,.56,.22,'#6FB7E8'),O(.42,.46,.62,.07,'#7CB86A'),O(.6,.58,.5,.06,'#7CB86A')]; }},
    {id:'board',n:'白板',cat:'興趣',w:2,h:1,c:600,m:function(){ return [B(.12,.4,.2,.6,0,.4,'#8E9AA6'),B(1.8,.4,1.88,.6,0,.4,'#8E9AA6'),B(.04,.45,1.96,.55,.38,1.5,'#FAFAFA',{f:R(2,3,96,94,'none',2,'#8E9AA6',2.4)
      +Tx(46,46,'x²+6x+9','22','#2F5E9E',' font-style="italic"')+Tx(50,76,'=(x+3)²','20','#C0504D',' font-style="italic"')})]; }},
    {id:'tank',n:'魚缸',cat:'興趣',w:2,h:1,c:1800,u:25,m:function(){ return [B(0,.2,2,1,0,.45,'#3A3F47'),B(.05,.25,1.95,.95,.45,1.15,'#8ED2F0',{op:.85,t:'#B9E5F7',f:R(0,0,100,100,'#9EDBF4')
      +E(30,40,8,5,'#F28C28')+Pa('M38 40 l6 -4 v8 Z','#F28C28')+E(66,62,7,4,'#F2C14E')+Pa('M59 62 l-5 -4 v8 Z','#F2C14E')+Pa('M10 100 q-4 -20 4 -40 M20 100 q4 -16 0 -32 M86 100 q5 -18 0 -34','', '#3E9E52',2.4)+C(50,20,2,'#fff')+C(54,12,1.6,'#fff')})]; }},
    {id:'easel',n:'畫架',cat:'興趣',w:1,h:1,c:700,m:function(){ return [B(.2,.56,.26,.62,0,1.12,'#8A6A4F'),B(.74,.56,.8,.62,0,1.12,'#8A6A4F'),B(.47,.3,.53,.36,0,1.0,'#8A6A4F'),
      B(.14,.5,.86,.56,.42,1.22,'#FFFFFF',{f:C(28,40,12,'#E05D5D')+C(58,58,15,'#4F81BD')+C(70,28,9,'#F2C14E')+Pa('M10 86 q30 -20 80 -6','', '#9BBB59',4)})]; }},
    {id:'petbed',n:'寵物床',cat:'寵物',w:1,h:1,c:500,m:function(){ return [Y(.5,.5,.4,0,.16,'#F3A5B0','#F7C3CA'),Y(.5,.5,.28,.1,.17,'#FDE3E5')]; }},
    {id:'cattree',n:'貓跳台',cat:'寵物',w:1,h:1,c:1200,u:20,m:function(){ return [B(.05,.05,.95,.95,0,.12,'#E7D3B5'),Y(.32,.32,.08,.12,1.22,'#C4A27A'),Y(.68,.68,.08,.12,.72,'#C4A27A'),Y(.68,.68,.3,.72,.8,'#E7D3B5'),Y(.32,.32,.3,1.22,1.3,'#E7D3B5'),O(.82,.28,.22,.06,'#F28C28')]; }},
    {id:'petbowl',n:'寵物碗',cat:'寵物',w:1,h:1,c:100,m:function(){ return [Y(.3,.6,.16,0,.1,'#B5473F','#A0682F'),Y(.7,.4,.16,0,.1,'#4F81BD','#8ED2F0')]; }},
    {id:'clock',n:'落地鐘',cat:'裝飾',w:1,h:1,c:1000,m:function(){ return [B(.26,.36,.74,.74,0,1.95,'#7E5B3D',{f:C(50,18,15,'#FBF4E4','#C49A6C',1.6)+Ln(50,18,50,9,'#333',1.6)+Ln(50,18,57,21,'#333',1.6)+R(30,40,40,52,'#5E4330',3)+Ln(50,40,50,74,'#C49A6C',1.4)+C(50,78,6,'#E7C37A')})]; }},
    {id:'books',n:'書堆',cat:'裝飾',w:1,h:1,c:150,m:function(){ return [B(.18,.26,.84,.62,0,.1,'#4F81BD'),B(.14,.36,.8,.76,.1,.2,'#C0504D'),B(.24,.3,.74,.64,.2,.3,'#9BBB59')]; }},
    {id:'trash',n:'垃圾桶',cat:'裝飾',w:1,h:1,c:50,m:function(){ return [Y(.5,.5,.18,0,.36,'#B8C2CC','#7E8A96')]; }},
    {id:'poster',n:'海報架',cat:'裝飾',w:1,h:1,c:400,m:function(){ return [B(.22,.48,.28,.56,0,.3,'#8A6A4F'),B(.72,.48,.78,.56,0,.3,'#8A6A4F'),B(.18,.44,.82,.52,.28,1.4,'#FFF6E6',{f:Tx(50,50,'科班','30','#C0504D',' font-weight="700"')+star(76,16,8,'#F2C14E')+R(14,66,72,6,'#4F81BD',2)+R(14,78,50,6,'#9BBB59',2)})]; }}
  ];
  var ITEM={}; ITEMS.forEach(function(it){ ITEM[it.id]=it; it.sh=it.m(); it.zt=it.sh.reduce(function(m,s){ return Math.max(m,s.k==='o'?s.zc+s.r*.9:(s.z1||s.z||0)); },.02); });
  var FLOORS=[{id:'wood',n:'木地板',c:0},{id:'oak',n:'淺色木地板',c:300},{id:'tile',n:'白磁磚',c:500},{id:'carpet',n:'灰色地毯',c:600},{id:'tatami',n:'榻榻米',c:800},{id:'check',n:'黑白格',c:900},{id:'herring',n:'人字拼木地板',c:1200,u:30}];
  var WALLS=[{id:'cream',n:'奶油白',c:0,col:'#EFE6D6'},{id:'mint',n:'薄荷綠',c:200,col:'#CFE8DA'},{id:'sky',n:'天空藍',c:200,col:'#CFE0F2'},{id:'peach',n:'蜜桃粉',c:200,col:'#F6D6CF'},
    {id:'lilac',n:'薰衣草紫',c:300,col:'#DDD3F0'},{id:'navy',n:'深夜藍',c:400,col:'#3B4A6B'},{id:'brick',n:'紅磚牆',c:700,col:'#B5654A'}];
  function fl(id){ return FLOORS.filter(function(f){ return f.id===id; })[0]||FLOORS[0]; }
  function wl(id){ return WALLS.filter(function(f){ return f.id===id; })[0]||WALLS[0]; }
  var DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>'
    +'<pattern id="rmF-wood" patternUnits="userSpaceOnUse" width="80" height="20">'+R(0,0,80,20,'#C99A6B')+Ln(0,19.5,80,19.5,'#AD7F52',1)+Ln(30,0,30,20,'#AD7F52',.8)+'</pattern>'
    +'<pattern id="rmF-oak" patternUnits="userSpaceOnUse" width="80" height="20">'+R(0,0,80,20,'#E2C49A')+Ln(0,19.5,80,19.5,'#CBA97C',1)+Ln(54,0,54,20,'#CBA97C',.8)+'</pattern>'
    +'<pattern id="rmF-tile" patternUnits="userSpaceOnUse" width="40" height="40">'+R(0,0,40,40,'#F2F2EE')+Pa('M0 .5 H40 M.5 0 V40','', '#D6D6CE',1)+'</pattern>'
    +'<pattern id="rmF-carpet" patternUnits="userSpaceOnUse" width="12" height="12">'+R(0,0,12,12,'#9AA3AD')+C(3,3,1,'#8D96A0')+C(9,8,1,'#A7AFB8')+'</pattern>'
    +'<pattern id="rmF-tatami" patternUnits="userSpaceOnUse" width="80" height="80">'+R(0,0,80,40,'#D8D7A0','', '#7C8B4A',1.4)+R(0,40,40,40,'#D3D29A','', '#7C8B4A',1.4)+R(40,40,40,40,'#D8D7A0','', '#7C8B4A',1.4)+'</pattern>'
    +'<pattern id="rmF-check" patternUnits="userSpaceOnUse" width="80" height="80">'+R(0,0,80,80,'#F4F4F0')+R(0,0,40,40,'#3A3D44')+R(40,40,40,40,'#3A3D44')+'</pattern>'
    +'<pattern id="rmF-herring" patternUnits="userSpaceOnUse" width="40" height="40">'+R(0,0,40,40,'#B98858')+Pa('M0 20 L20 0 L40 20 L20 40 Z','', '#9C6E42',1)+Pa('M10 10 L30 30 M30 10 L10 30','', '#A57A4C',.7)+'</pattern>'
    +'<pattern id="rmBrick" patternUnits="userSpaceOnUse" width="24" height="12">'+R(0,0,24,12,'#B5654A')+Ln(0,11.5,24,11.5,'#9E5540',1)+Ln(6,0,6,6,'#9E5540',1)+Ln(18,6,18,12,'#9E5540',1)+Ln(0,5.8,24,5.8,'#9E5540',1)+'</pattern>'
    +'<radialGradient id="rmGlow"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".7"/><stop offset="1" stop-color="#FFE7A0" stop-opacity="0"/></radialGradient>'
    +'<filter id="rmDim"><feColorMatrix type="matrix" values=".82 0 0 0 0 0 .82 0 0 0 0 0 .82 0 0 0 0 0 1 0"/></filter>'
    +'</defs></svg>';

  /* ---------- 資料 ---------- */
  function st(){ var r=U.ls(K,null); if(!r||typeof r!=='object') r={}; if(!r.own||typeof r.own!=='object') r.own={}; if(!Array.isArray(r.place)) r.place=[];
    r.place=r.place.filter(function(p){ return p && ITEM[p.it]; }); r.floor=r.floor||'wood'; r.wall=r.wall||'cream'; return r; }
  function save(r){ U.sv(K,r); }
  function pomoN(){ var P=U.ls('plan.pomo.v1',{})||{}; return Math.max(+P.total||0, Array.isArray(P.log)?P.log.length:0); }
  function focusing(){ var P=U.ls('plan.pomo.v1',{})||{}, r=P.run; return !!(r && r.running && (r.mode||'work')==='work' && (!r.endAt || r.endAt>Date.now())); }
  function pts(){ return window.__pts?window.__pts():0; }
  function hasLoan(){ try{ var b=window.__petApi&&window.__petApi.bankState(); return !!(b&&b.loan); }catch(e){ return false; } }
  // 讀書時段不能買（跟扭蛋機、夾娃娃機一樣）；擺家具、換位置可以
  function studyLock(){ try{ var a=window.__petApi||{}, b=a.studyBlockNow?a.studyBlockNow():null; return b?'現在是讀書時段（'+b.n+'），下課再買；擺家具、換位置可以。':''; }catch(e){ return ''; } }
  function owns(r,id){ var it=ITEM[id]; return (it&&it.free?1:0)+(+r.own[id]||0); }
  function used(r,id){ return r.place.filter(function(p){ return p.it===id; }).length; }
  function avail(r,id){ return Math.max(0,owns(r,id)-used(r,id)); }
  function hasDeco(r,kind,id){ var L=kind==='f'?FLOORS:WALLS, d=L.filter(function(x){ return x.id===id; })[0]; return !!d && (!d.c || (+r.own[kind+':'+id]||0)>0); }
  function dims(it,rot){ return (rot%180)?[it.h,it.w]:[it.w,it.h]; }
  function overDoor(x,y,d){ return y+d[1]>N-1 && x<6 && x+d[0]>4; }   // 門口：南牆前那一列的第 5、6 格
  function hitP(r,cand,skip){
    var it=ITEM[cand.it], d=dims(it,cand.r);
    return r.place.filter(function(p){ if(p.id===skip) return false; var q=ITEM[p.it]; if(!q || !!q.rug!==!!it.rug) return false; var e=dims(q,p.r);
      return cand.x<p.x+e[0] && p.x<cand.x+d[0] && cand.y<p.y+e[1] && p.y<cand.y+d[1]; })[0]||null;
  }
  function why(r,cand,skip){   // 放不下的原因（放得下回空字串）
    var it=ITEM[cand.it]; if(!it) return '沒有這件家具';
    var d=dims(it,cand.r);
    if(cand.x<0||cand.y<0||cand.x+d[0]>N||cand.y+d[1]>N) return '超出房間了';
    if(!it.rug && overDoor(cand.x,cand.y,d)) return '門口要留著走路';
    var h=hitP(r,cand,skip); if(h) return '會壓到'+ITEM[h.it].n;
    return '';
  }
  function pid(){ return 'p'+Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36); }
  function firstFit(r,it,rot){
    var d=dims(it,rot), cx=Math.floor((N-d[0])/2), cy=Math.floor((N-d[1])/2), best=null, bd=1e9;
    for(var y=0;y<=N-d[1];y++) for(var x=0;x<=N-d[0];x++){ if(!why(r,{it:it.id,x:x,y:y,r:rot})){ var dd=Math.abs(x-cx)+Math.abs(y-cy); if(dd<bd){ bd=dd; best={x:x,y:y}; } } }
    return best;
  }
  function posTxt(x,y){ return '第 '+(y+1)+' 列、第 '+(x+1)+' 行'; }
  // 本機的視角、放大（不同步）
  var VIEWN=['從東南角看','從東北角看','從西北角看','從西南角看'], view=0, zoom=false;
  try{ var vs=JSON.parse(localStorage.getItem(VK)||'null'); if(vs){ view=((+vs.v||0)%4+4)%4; zoom=!!vs.z; } }catch(e){}
  function saveView(){ try{ localStorage.setItem(VK,JSON.stringify({v:view,z:zoom?1:0})); }catch(e){} }

  /* ---------- 畫房間 ---------- */
  function night(){ var h=new Date().getHours(); return h>=19||h<6; }
  var WALLD={N:{a:[0,0],b:[N,0],out:[0,-1]},S:{a:[0,N],b:[N,N],out:[0,1]},W:{a:[0,0],b:[0,N],out:[-1,0]},E:{a:[N,0],b:[N,N],out:[1,0]}};
  var WIN={N:[[2,4],[6,8]],W:[[2,4]],E:[[4,6]]};   // 每面牆的窗戶（沿著牆的格數範圍）
  function backWalls(){ return Object.keys(WALLD).filter(function(k){ var o=vdir(WALLD[k].out[0],WALLD[k].out[1]); return (o[0]===0&&o[1]===-1)||(o[0]===-1&&o[1]===0); }); }
  function along(k,t,off){ var W=WALLD[k], x=W.a[0]+(W.b[0]-W.a[0])*t/N+W.out[0]*(off||0), y=W.a[1]+(W.b[1]-W.a[1])*t/N+W.out[1]*(off||0); return [x,y]; }
  function wallsSVG(r){
    var Wc=wl(r.wall), bw=backWalls(), o='', nt=night();
    var corner=null; if(bw.length===2){ var a=WALLD[bw[0]], b=WALLD[bw[1]]; [a.a,a.b].forEach(function(p){ [b.a,b.b].forEach(function(q){ if(p[0]===q[0]&&p[1]===q[1]) corner=p; }); }); }
    bw.forEach(function(k){
      var W=WALLD[k], ov=vdir(W.out[0],W.out[1]), kk=ov[1]===-1?1:.86, col=shade(Wc.col,kk);
      var a=W.a, b=W.b, tl=pj(a[0],a[1],WH), tr=pj(b[0],b[1],WH), bl=pj(a[0],a[1],0), br=pj(b[0],b[1],0);
      var face=[tl,tr,br,bl], fm=mat(tl,[(tr[0]-tl[0])/(N*S),(tr[1]-tl[1])/(N*S)],[(bl[0]-tl[0])/(WH*S),(bl[1]-tl[1])/(WH*S)]);
      o+=poly(face,col,shade(Wc.col,.7),.8);
      var g='';
      if(Wc.id==='brick') g+=R(0,0,N*S,WH*S,'url(#rmBrick)','','','',' opacity="'+(kk<1?.85:1)+'"');
      g+=R(0,WH*S-6,N*S,6,shade(Wc.col,.72));   // 踢腳板
      (WIN[k]||[]).forEach(function(w){ var x0=w[0]*S+6, x1=w[1]*S-6, y0=(WH-2.15)*S, y1=(WH-1.0)*S;
        g+=R(x0-4,y0-4,x1-x0+8,y1-y0+8,'#FFFFFF',2,'#C9B79A',1)+R(x0,y0,x1-x0,y1-y0,nt?'#33406E':'#BFE6F8')+(nt?C(x0+12,y0+12,1.6,'#FFF6C8')+C(x1-16,y0+20,1.2,'#FFF6C8'):R(x0+4,y0+4,(x1-x0)*.35,6,'#E6F7FF'))
          +Ln((x0+x1)/2,y0,(x0+x1)/2,y1,'#FFFFFF',3)+Ln(x0,(y0+y1)/2,x1,(y0+y1)/2,'#FFFFFF',3)+R(x0-8,y1+2,x1-x0+16,5,'#EDE3D3',1,'#C9B79A',.6); });
      if(k==='S'){ var dx0=4*S+4, dx1=6*S-4, dy0=(WH-1.95)*S; g+=R(dx0,dy0,dx1-dx0,WH*S-dy0,'#A9784E',2,OL,1.2)+R(dx0+8,dy0+8,dx1-dx0-16,30,'none',2,'#8A5E38',1.4)+R(dx0+8,dy0+44,dx1-dx0-16,24,'none',2,'#8A5E38',1.4)+C(dx1-12,dy0+42,2.6,'#E7C37A'); }
      o+='<g transform="'+fm+'">'+g+'</g>';
      // 牆的厚度：頂邊、沒接到另一面牆的那一頭
      var ea=(corner&&corner[0]===a[0]&&corner[1]===a[1])?WT:0, eb=(corner&&corner[0]===b[0]&&corner[1]===b[1])?WT:0;
      var dir=[(b[0]-a[0])/N,(b[1]-a[1])/N], A2=[a[0]-dir[0]*ea,a[1]-dir[1]*ea], B2=[b[0]+dir[0]*eb,b[1]+dir[1]*eb];
      o+=poly([pj(A2[0],A2[1],WH),pj(B2[0],B2[1],WH),pj(B2[0]+W.out[0]*WT,B2[1]+W.out[1]*WT,WH),pj(A2[0]+W.out[0]*WT,A2[1]+W.out[1]*WT,WH)],shade(Wc.col,1.12),shade(Wc.col,.7),.6);
      [[a,ea],[b,eb]].forEach(function(E2){ if(E2[1]) return; var p=E2[0];
        o+=poly([pj(p[0],p[1],0),pj(p[0]+W.out[0]*WT,p[1]+W.out[1]*WT,0),pj(p[0]+W.out[0]*WT,p[1]+W.out[1]*WT,WH),pj(p[0],p[1],WH)],shade(Wc.col,.8),shade(Wc.col,.62),.6); });
    });
    return o;
  }
  function floorSVG(r){
    var F2=fl(r.floor), o0=pj(0,0,0), ax=pj(1,0,0), ay=pj(0,1,0);
    var m=mat(o0,[(ax[0]-o0[0])/S,(ax[1]-o0[1])/S],[(ay[0]-o0[0])/S,(ay[1]-o0[1])/S]);
    var o='<g class="rm-floor" transform="'+m+'">'+R(0,0,N*S,N*S,'url(#rmF-'+F2.id+')');
    if(!night()) Object.keys(WIN).forEach(function(k){ (WIN[k]||[]).forEach(function(w){   // 窗戶照進來的光
      var p1=along(k,w[0],0), p2=along(k,w[1],0), q1=along(k,w[0],-1.7), q2=along(k,w[1],-1.7);
      o+=Pa('M'+p1[0]*S+' '+p1[1]*S+' L'+p2[0]*S+' '+p2[1]*S+' L'+q2[0]*S+' '+q2[1]*S+' L'+q1[0]*S+' '+q1[1]*S+' Z','#FFF3B8','','',' opacity=".28" pointer-events="none"'); }); });
    // 門口：門在前面時標在地板上
    var front=backWalls().indexOf('S')<0;
    o+=R(4*S+3,(N-1)*S+3,2*S-6,S-6,'#7FA3B8',6,'','',' opacity="'+(front?.7:.35)+'"')+(front?Tx(5*S,(N-.38)*S,'門口','13','#FFFFFF',' font-weight="700"'):'');
    return o+'</g>';
  }
  function gridSVG(){ var g=''; for(var i=1;i<N;i++){ var a=pj(i,0,0), b=pj(i,N,0), c=pj(0,i,0), d=pj(N,i,0); g+='M'+pt(a)+'L'+pt(b)+'M'+pt(c)+'L'+pt(d); }
    return Pa(g,'','#000',.7,' opacity="'+(pick||sel||drag?'.18':'.07')+'" pointer-events="none"'); }
  function itemShapes(P,it,op){
    var L=it.sh.map(function(s){ var b=shapeBox(P,it,s); b.z0=s.z0!=null?s.z0:(s.z||0); b.s=s; return b; });
    var flats=L.filter(function(b){ return b.s.k==='f'; }), rest=depthSort(L.filter(function(b){ return b.s.k!=='f'; }));
    return flats.concat(rest).map(function(b){ return shapeSVG(P,it,b.s); }).join('');
  }
  function footPoly(x,y,d,z){ return [pj(x,y,z),pj(x+d[0],y,z),pj(x+d[0],y+d[1],z),pj(x,y+d[1],z)]; }
  function cageSVG(x,y,d,zt,cls){
    var b=footPoly(x,y,d,0), t=footPoly(x,y,d,zt), p='';
    for(var i=0;i<4;i++){ p+='M'+pt(b[i])+'L'+pt(t[i]); }
    return '<g class="rm-cage '+(cls||'')+'" pointer-events="none">'+poly(b,'currentColor','','',' class="rm-cf"')+Pa('M'+b.map(pt).join('L')+'Z M'+t.map(pt).join('L')+'Z '+p,'','currentColor',2.2,' class="rm-cl"')+'</g>';
  }
  function itemEnt(P,it,extra){
    var d=dims(it,P.r), vb=(function(){ var a=vxy(P.x,P.y), b=vxy(P.x+d[0],P.y+d[1]); return {u0:Math.min(a[0],b[0]),u1:Math.max(a[0],b[0]),w0:Math.min(a[1],b[1]),w1:Math.max(a[1],b[1])}; })();
    vb.z0=0; vb.P=P; vb.it=it; vb.extra=extra||''; return vb;
  }
  function itemSVG(e){
    var P=e.P, it=e.it, d=dims(it,P.r), id=P.id;
    var lbl=esc(it.n)+'，'+posTxt(P.x,P.y)+(P.r?'，轉了 '+P.r+' 度':'')+'。方向鍵移動、R 轉向、Delete 收回';
    return '<g class="rm-it'+(id===sel?' sel':'')+(e.extra?' '+e.extra:'')+'" data-pid="'+id+'" data-id="'+id+'" tabindex="0" role="button" aria-label="'+lbl+'" aria-pressed="'+(id===sel)+'">'
      +poly(footPoly(P.x,P.y,d,0),'transparent','','',' class="rm-hit"')+itemShapes(P,it)+cageSVG(P.x,P.y,d,it.zt,'foc')+'</g>';
  }
  function petSpot(r){
    var bed=r.place.filter(function(p){ return p.it==='petbed'; })[0];
    if(bed){ var d=dims(ITEM.petbed,bed.r); return {x:bed.x+d[0]/2, y:bed.y+d[1]/2, z:.16, bed:1}; }
    var rug=r.place.filter(function(p){ return ITEM[p.it].rug; }).sort(function(a,b){ var A2=dims(ITEM[a.it],a.r), B2=dims(ITEM[b.it],b.r); return B2[0]*B2[1]-A2[0]*A2[1]; });
    var objs=r.place.filter(function(p){ return !ITEM[p.it].rug; });
    function free(x,y){ return !objs.some(function(p){ var e=dims(ITEM[p.it],p.r); return x>=p.x && x<p.x+e[0] && y>=p.y && y<p.y+e[1]; }); }
    for(var i=0;i<rug.length;i++){ var g=rug[i], e=dims(ITEM[g.it],g.r);
      for(var yy=g.y;yy<g.y+e[1];yy++) for(var xx=g.x;xx<g.x+e[0];xx++) if(free(xx,yy)) return {x:xx+.5, y:yy+.5, z:0}; }
    for(var y=4;y<N;y++) for(var x=4;x<N;x++) if(free(x,y)) return {x:x+.5, y:y+.5, z:0};
    return {x:5, y:5, z:0};
  }
  function petEnt(r){
    var api=window.__petApi, s=null; try{ s=api&&api.petState(); }catch(e){}
    var p=s&&s.pet; if(!p || !api || !api.rig) return null;
    if(p.trip){ var q=pj(5,N-.5,.2); return {top:'<g transform="translate('+pt(q)+')" aria-hidden="true"><rect x="-96" y="-34" width="192" height="24" rx="12" fill="#fff" opacity=".95" stroke="#E5D3BB"/>'
      +Tx(0,-17,'🧳 '+esc(p.name)+' 去'+esc(p.trip.dest||'旅行')+'旅行了','12','#6b4a32')+'</g>'}; }
    var sp=petSpot(r), h=new Date().getHours(), sleep=(h>=22||h<6), c=pj(sp.x,sp.y,sp.z), rig='';
    try{ rig=api.rig(p.sp,{mood:80, acc:p.wear||'', pose:sleep?'sleep':'stand'}); }catch(e){ return null; }
    var q2=vxy(sp.x,sp.y);
    return {u0:q2[0]-.3,u1:q2[0]+.3,w0:q2[1]-.3,w1:q2[1]+.3,z0:sp.z,
      svg:'<g class="rm-pet" transform="translate('+pt(c)+')" aria-hidden="true" pointer-events="none"><ellipse cx="0" cy="1" rx="15" ry="5" fill="#000" opacity=".16"/><g class="rm-bob"><g transform="scale(.95)">'+rig+'</g></g>'
        +(sleep?'<text class="rm-zz" x="14" y="-36" font-size="12" fill="#5B6B9E">z z</text>':'')+'</g>'};
  }
  function meEnt(r){
    if(!focusing()) return null;
    var desk=r.place.filter(function(p){ return p.it==='desk1'||p.it==='desk_l'||p.it==='pc'; })[0]; if(!desk) return null;
    var it=ITEM[desk.it], d=dims(it,desk.r), fv=rotR(0,1,desk.r), depth=(desk.r%180?d[0]:d[1]);
    var x=desk.x+d[0]/2+fv[0]*(depth/2+.45), y=desk.y+d[1]/2+fv[1]*(depth/2+.45), z=0;
    if(desk.it==='desk_l'){ x=desk.x+d[0]/2+fv[0]*(depth/2-.4); y=desk.y+d[1]/2+fv[1]*(depth/2-.4); }
    var best=null, bd=1e9;   // 書桌前面有椅子就坐在椅子上
    r.place.forEach(function(p){ if(p.it!=='chair1'&&p.it!=='gchair'&&p.it!=='stool') return; var e=dims(ITEM[p.it],p.r), qx=p.x+e[0]/2, qy=p.y+e[1]/2, dd=Math.hypot(qx-x,qy-y);
      if(dd<1.1 && dd<bd){ bd=dd; best=[qx,qy]; } });
    if(best){ x=best[0]; y=best[1]; z=.5; }
    var q=vxy(x,y), b=pj(x,y,z), hd=pj(x,y,z+.66), rx=.17*TW/Math.SQRT2, ry=.17*TH/Math.SQRT2, bt=pj(x,y,z+.42), bub=pj(x,y,z+1.25);
    var svg='<g aria-hidden="true" pointer-events="none">'+E(b[0],b[1]+2,rx*1.1,ry*1.1,'#000','','',' opacity=".15"')
      +Pa('M'+f1(bt[0]-rx)+' '+f1(bt[1])+' L'+f1(b[0]-rx)+' '+f1(b[1])+' A'+f1(rx)+' '+f1(ry)+' 0 0 0 '+f1(b[0]+rx)+' '+f1(b[1])+' L'+f1(bt[0]+rx)+' '+f1(bt[1])+' Z','#5B7DB1',OL,.8)
      +E(bt[0],bt[1],rx,ry,'#6E8FC4',OL,.8)+E(hd[0],hd[1],10,10,'#F1C9A5',OL,.8)+Pa('M'+f1(hd[0]-10)+' '+f1(hd[1]+1)+' A10 10 0 0 1 '+f1(hd[0]+10)+' '+f1(hd[1]+1)+' Q'+f1(hd[0]+4)+' '+f1(hd[1]-3)+' '+f1(hd[0])+' '+f1(hd[1]-2)+' Q'+f1(hd[0]-6)+' '+f1(hd[1]-3)+' '+f1(hd[0]-10)+' '+f1(hd[1]+1)+' Z','#3A2A1E')
      +'<g transform="translate('+pt(bub)+')"><rect x="-32" y="-12" width="64" height="19" rx="9.5" fill="#fff" opacity=".96" stroke="#C9D2DA"/>'+Tx(0,2,'✏️ 讀書中','11','#2F5E9E')+'</g></g>';
    return {u0:q[0]-.22,u1:q[0]+.22,w0:q[1]-.22,w1:q[1]+.22,z0:z+.01,svg:svg};
  }
  function roomSVG(r){
    var o='<svg viewBox="0 0 '+VBW+' '+VBH+'" role="group" aria-label="我的房間（等角視角，'+VIEWN[view]+'）" tabindex="'+(pick?0:-1)+'" class="rm-svg'+(pick?' picking':'')+'">';
    CV=view; COX=OX0; COY=OY0;
    o+=wallsSVG(r)+floorSVG(r)+gridSVG();
    var ents=[], rugs=[], dragP=null;
    r.place.forEach(function(p){ var it=ITEM[p.it], P=p, ex='';
      if(drag && drag.moved && drag.id===p.id){ P={id:p.id,it:p.it,x:drag.x,y:drag.y,r:p.r}; ex='drag '+(why(r,{it:p.it,x:drag.x,y:drag.y,r:p.r},p.id)?'no':'ok'); dragP=P; }
      var e=itemEnt(P,it,ex); (it.rug?rugs:ents).push(e); });
    var pe=petEnt(r), me=meEnt(r), top='';
    if(pe){ if(pe.svg) ents.push(pe); if(pe.top) top+=pe.top; }
    if(me) ents.push(me);
    rugs.forEach(function(e){ o+=itemSVG(e); });
    depthSort(ents).forEach(function(e){ o+=e.svg||itemSVG(e); });
    if(night()){ var fp=footPoly(0,0,[N,N],0);
      o+=poly(fp,'#141A38','','',' opacity=".3" pointer-events="none"');
      backWalls().forEach(function(k){ var W=WALLD[k]; o+=poly([pj(W.a[0],W.a[1],0),pj(W.b[0],W.b[1],0),pj(W.b[0],W.b[1],WH),pj(W.a[0],W.a[1],WH)],'#141A38','','',' opacity=".3" pointer-events="none"'); });
      r.place.forEach(function(p){ if(!ITEM[p.it].lamp) return; var d=dims(ITEM[p.it],p.r), c=pj(p.x+d[0]/2,p.y+d[1]/2,.9); o+=E(c[0],c[1],130,72,'url(#rmGlow)','','',' pointer-events="none"'); }); }
    o+=top;
    // 選起來的、拖曳中的：最上面再描一次外框
    var sp2=dragP||r.place.filter(function(p){ return p.id===sel; })[0];
    if(sp2){ var it2=ITEM[sp2.it]; o+=cageSVG(sp2.x,sp2.y,dims(it2,sp2.r),it2.zt,dragP?(why(r,{it:sp2.it,x:sp2.x,y:sp2.y,r:sp2.r},sp2.id)?'no':'ok'):'sel'); }
    if(pick && ghost){ var gi=ITEM[pick], gd=dims(gi,pickR), gok=!why(r,{it:pick,x:ghost.x,y:ghost.y,r:pickR});
      o+='<g class="rm-ghost" pointer-events="none" opacity=".62">'+itemShapes({x:ghost.x,y:ghost.y,r:pickR},gi)+'</g>'+cageSVG(ghost.x,ghost.y,gd,gi.zt,gok?'ok':'no'); }
    return o+'</svg>';
  }

  /* ---------- 畫面 ---------- */
  var CSS=''
    +'.rm-head{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline;justify-content:space-between;margin:0 0 8px;font-size:13px;color:var(--ink-soft)}'
    +'.rm-head b{color:var(--ink);font-family:var(--mono,monospace)}'
    +'.rm-vbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;margin:0 auto 6px;max-width:560px;font-size:12.5px;color:var(--ink-soft)}'
    +'.rm-vbar button{font:inherit;font-size:13px;padding:5px 12px;border-radius:999px;border:1px solid var(--rule);background:var(--card2,var(--card));color:var(--ink);cursor:pointer;min-width:40px;transition:scale .12s ease-out}'
    +'.rm-vbar button[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--card)}'
    +'.rm-stage{max-width:560px;margin:0 auto;border-radius:14px}'
    +'.rm-stage.zoom{overflow:auto;max-height:72vh;overscroll-behavior:contain;border:1px solid var(--rule2,var(--rule))}'
    +'.rm-stage.zoom .rm-svg{width:200%;max-width:none}'
    +'.rm-svg{display:block;width:100%;height:auto;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}'
    +'.rm-svg.picking{cursor:crosshair}'
    +'.rm-svg:focus-visible{outline:3px solid var(--warn,#B5620D);outline-offset:-3px}'
    +'.rm-it{cursor:grab;touch-action:none;outline:none}'
    +'.rm-it.drag{cursor:grabbing}'
    +'.rm-cage{color:var(--sci,#4A3DB8)}.rm-cage .rm-cf{opacity:.12}.rm-cage .rm-cl{stroke-dasharray:7 4}'
    +'.rm-it .rm-cage.foc{display:none}.rm-it:focus-visible .rm-cage.foc{display:inline}'
    +'.rm-cage.ok{color:#2E9E5A}.rm-cage.ok .rm-cf{opacity:.28}.rm-cage.ok .rm-cl,.rm-cage.no .rm-cl{stroke-dasharray:none}'
    +'.rm-cage.no{color:#C0392B}.rm-cage.no .rm-cf{opacity:.28}'
    +'.rm-cage.sel .rm-cl{stroke-width:2.6}'
    +'.rm-bob{animation:rmBob 2.6s ease-in-out infinite}'
    +'.rm-zz{animation:rmZz 2.4s ease-in-out infinite}'
    +'@keyframes rmBob{50%{translate:0 -2.5px}}@keyframes rmZz{0%,100%{opacity:.25}50%{opacity:1}}'
    +'@media (prefers-reduced-motion:reduce){.rm-bob,.rm-zz{animation:none}}.no-motion .rm-bob,.no-motion .rm-zz{animation:none}'
    +'.rm-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;max-width:560px;margin:10px auto 0;min-height:40px}'
    +'.rm-bar .lbl{flex:1 1 100%;text-align:center;font-size:13px;color:var(--ink)}'
    +'.rm-bar button,.rm-chips button,.rm-tile{font:inherit;color:var(--ink);background:var(--card2,var(--card));border:1px solid var(--rule);cursor:pointer;transition:scale .12s ease-out,box-shadow .12s ease-out}'
    +'.rm-bar button{font-size:13px;padding:7px 13px;border-radius:999px;min-width:44px}'
    +'.rm-bar button.go{background:var(--sci,#4A3DB8);border-color:var(--sci,#4A3DB8);color:#fff}'
    +'.rm-bar button:active,.rm-vbar button:active,.rm-tile:active,.rm-chips button:active{scale:.96}'
    +'.rm-bar button:focus-visible,.rm-vbar button:focus-visible,.rm-tile:focus-visible,.rm-chips button:focus-visible{outline:2px solid var(--warn,#B5620D);outline-offset:2px}'
    +'.rm-msg{min-height:1.4em;margin:8px auto 0;max-width:560px;text-align:center;font-size:13px;color:var(--ink-soft)}'
    +'.rm-msg.bad{color:var(--rest,#B03A2E)}'
    +'.rm-panel{margin-top:12px;border:1px solid var(--rule2,var(--rule));border-radius:14px;overflow:hidden}'
    +'.rm-panel .fp-tabs{border-bottom:1px solid var(--rule2,var(--rule))}'
    +'.rm-body{padding:12px}'
    +'.rm-chips{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 10px}'
    +'.rm-chips button{font-size:12px;padding:4px 10px;border-radius:999px;color:var(--ink-soft)}'
    +'.rm-chips button[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--card)}'
    +'.rm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px}'
    +'.rm-tile{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px 7px;border-radius:12px;font-size:12.5px;text-align:center;line-height:1.3}'
    +'.rm-tile svg{width:60px;height:56px;margin-bottom:2px}'
    +'.rm-tile small{color:var(--ink-faint);font-size:11px}'
    +'.rm-tile b{font-weight:700}'
    +'.rm-tile.lock{opacity:.6}'
    +'.rm-tile.own small.c{color:var(--sci,#4A3DB8)}'
    +'.rm-tile[aria-pressed="true"]{border-color:var(--sci,#4A3DB8);box-shadow:inset 0 0 0 2px var(--sci,#4A3DB8)}'
    +'.rm-h{font-size:13px;margin:2px 0 8px;color:var(--ink)}.rm-h+.rm-grid{margin-bottom:14px}'
    +'.rm-note{font-size:12px;color:var(--ink-faint);margin:10px 0 0;line-height:1.6}'
    +'@media (pointer:coarse){.rm-bar button,.rm-vbar button{min-height:44px;padding:8px 14px}.rm-chips button{min-height:36px}}';
  function injectCss(){ var s=document.getElementById('rm-css'); if(!s){ s=document.createElement('style'); s.id='rm-css'; document.head.appendChild(s); } s.textContent=CSS; }

  var tab='inv', cat='全部', sel=null, pick=null, pickR=0, ghost=null, msg='', msgBad=false, drag=null, tap=null;
  var elHead, elVbar, elStage, elBar, elPanel, elMsg;
  (window.__busyFns=window.__busyFns||[]).push(function(){ return (drag&&drag.moved)?'布置房間':''; });
  function say(t,bad){ msg=t; msgBad=!!bad; if(elMsg){ elMsg.textContent=t; elMsg.className='rm-msg'+(bad?' bad':''); } }
  function thumb(it){
    var sv=[CV,COX,COY]; CV=0; COX=0; COY=0;
    var P={x:0,y:0,r:0}, ps=[[0,0],[it.w,0],[0,it.h],[it.w,it.h]], xs=[], ys=[];
    ps.forEach(function(q){ [0,it.zt].forEach(function(z){ var p=pj(q[0],q[1],z); xs.push(p[0]); ys.push(p[1]); }); });
    var x0=Math.min.apply(null,xs)-4, y0=Math.min.apply(null,ys)-4, w=Math.max.apply(null,xs)-x0+4, h=Math.max.apply(null,ys)-y0+4;
    var o='<svg viewBox="'+[x0,y0,w,h].map(f1).join(' ')+'" aria-hidden="true" focusable="false">'+itemShapes(P,it)+'</svg>';
    CV=sv[0]; COX=sv[1]; COY=sv[2]; return o;
  }
  function floorThumb(id){
    var sv=[CV,COX,COY]; CV=0; COX=0; COY=0;
    var o0=pj(0,0,0), ax=pj(1,0,0), ay=pj(0,1,0), m=mat(o0,[(ax[0]-o0[0])/S,(ax[1]-o0[1])/S],[(ay[0]-o0[0])/S,(ay[1]-o0[1])/S]);
    var o='<svg viewBox="'+[-2*TW/2-3,-3,2*TW+6,2*TH+6].map(f1).join(' ')+'" aria-hidden="true"><g transform="'+m+'">'+R(0,0,80,80,'url(#rmF-'+id+')')+'</g></svg>';
    CV=sv[0]; COX=sv[1]; COY=sv[2]; return o;
  }
  function shell(){
    app.innerHTML=DEFS+'<div class="rm-head" id="rm-head"></div><div class="rm-vbar" id="rm-vbar"></div><div class="rm-stage" id="rm-stage"></div><div class="rm-bar" id="rm-bar"></div>'
      +'<p class="rm-msg" id="rm-msg" role="status" aria-live="polite"></p><div class="rm-panel" id="rm-panel"></div>';
    elHead=document.getElementById('rm-head'); elVbar=document.getElementById('rm-vbar'); elStage=document.getElementById('rm-stage'); elBar=document.getElementById('rm-bar'); elPanel=document.getElementById('rm-panel'); elMsg=document.getElementById('rm-msg');
    bindStage();
  }
  function paintHead(r){
    var kinds=ITEMS.filter(function(it){ return owns(r,it.id)>0; }).length;
    elHead.innerHTML='<span>錢包 <b>'+pts()+'</b> 點・番茄鐘 <b>'+pomoN()+'</b> 顆</span><span>擺了 <b>'+r.place.length+'</b> 件・家具 <b>'+kinds+'</b>／'+ITEMS.length+' 種</span>';
  }
  function paintVbar(){
    elVbar.innerHTML='<button type="button" data-rm="vl" aria-label="視角往左轉（Q）">⟲</button><span>'+VIEWN[view]+'</span><button type="button" data-rm="vr" aria-label="視角往右轉（E）">⟳</button>'
      +'<button type="button" data-rm="zoom" aria-pressed="'+zoom+'">🔍 放大</button>';
    elStage.classList.toggle('zoom',zoom);
  }
  var MV={nw:[-1,0,'左上'],se:[1,0,'右下'],ne:[0,-1,'右上'],sw:[0,1,'左下']};   // 畫面方向 → (du,dw)
  function paintBar(r){
    var o='';
    if(pick){ var it=ITEM[pick];
      o='<span class="lbl">要放 <b>'+esc(it.n)+'</b>：點地板放下（綠框可以放）。也可以用方向鍵移、Enter 放下。</span>'
        +'<button type="button" data-rm="prot">↻ 轉向</button>'+(ghost?'<button type="button" class="go" data-rm="pput">放這裡</button>':'')+'<button type="button" data-rm="pcancel">取消</button>';
    } else if(sel){ var p=r.place.filter(function(q){ return q.id===sel; })[0];
      if(!p){ sel=null; } else { var it2=ITEM[p.it];
        o='<span class="lbl">選了 <b>'+esc(it2.n)+'</b>（'+posTxt(p.x,p.y)+'）：可以拖曳，或用下面的按鈕</span>'
          +'<button type="button" data-rm="mv" data-d="nw" aria-label="往左上移">↖</button><button type="button" data-rm="mv" data-d="ne" aria-label="往右上移">↗</button>'
          +'<button type="button" data-rm="mv" data-d="sw" aria-label="往左下移">↙</button><button type="button" data-rm="mv" data-d="se" aria-label="往右下移">↘</button>'
          +'<button type="button" data-rm="rot">↻ 轉向</button><button type="button" data-rm="back">收回</button><button type="button" class="go" data-rm="done">好了</button>'; } }
    if(!o && !r.place.length) o='<span class="lbl">房間還是空的：免費的床、書桌、椅子、小地毯已經在「我的家具」裡。</span><button type="button" class="go" data-rm="starter">一鍵擺好新手家具</button>';
    if(!o) o='<span class="lbl">點家具可以選起來、拖曳移動；從下面「我的家具」挑一件擺進房間。⟲ ⟳ 可以換個角度看。</span>';
    elBar.innerHTML=o;
  }
  function tile(r,it,mode){
    var own=owns(r,it.id), av=avail(r,it.id), lock=it.u && pomoN()<it.u && !own;
    var sz=it.w+'×'+it.h+' 格'+(it.rug?'・地毯':'');
    if(mode==='inv') return '<button type="button" class="rm-tile own" data-rm="pick" data-id="'+it.id+'" aria-pressed="'+(pick===it.id)+'"'+(av?'':' disabled')+'>'+thumb(it)+'<b>'+esc(it.n)+'</b><small class="c">'+(av?'可以放 '+av+' 件':'都擺出去了')+'</small><small>'+sz+'</small></button>';
    return '<button type="button" class="rm-tile'+(lock?' lock':'')+'" data-rm="buy" data-id="'+it.id+'"'+(lock?' aria-disabled="true"':'')+'>'+thumb(it)+'<b>'+esc(it.n)+'</b>'
      +'<small class="c">'+(lock?'🔒 番茄鐘 '+it.u+' 顆解鎖':(it.free?'免費（已經有了）':it.c+' 點'))+'</small><small>'+sz+(own?'・有 '+own+' 件':'')+'</small></button>';
  }
  function paintPanel(r){
    var o='<div class="fp-tabs" role="tablist" aria-label="房間分頁">'+[['inv','🪑 我的家具'],['shop','🛒 家具店'],['deco','🎨 地板牆壁']].map(function(t){ return '<button type="button" role="tab" data-rm="tab" data-v="'+t[0]+'" aria-pressed="'+(tab===t[0])+'" aria-selected="'+(tab===t[0])+'">'+t[1]+'</button>'; }).join('')+'</div><div class="rm-body">';
    if(tab==='inv'){
      var mine=ITEMS.filter(function(it){ return owns(r,it.id)>0; });
      o+='<div class="rm-grid">'+mine.map(function(it){ return tile(r,it,'inv'); }).join('')+'</div>'
        +'<p class="rm-note">已經擺進房間的不會出現在這裡；選房間裡的家具按「收回」就會回來。想要更多家具到「家具店」買。</p>';
    } else if(tab==='shop'){
      o+='<div class="rm-chips" role="group" aria-label="家具分類">'+CATS.map(function(c){ return '<button type="button" data-rm="cat" data-v="'+c+'" aria-pressed="'+(cat===c)+'">'+c+'</button>'; }).join('')+'</div>';
      var list=ITEMS.filter(function(it){ return !it.free && (cat==='全部'||it.cat===cat); });
      o+='<div class="rm-grid">'+list.map(function(it){ return tile(r,it,'shop'); }).join('')+'</div>'
        +'<p class="rm-note">用錢包的點數買；買到的可以一直擺、收回再擺。🔒 的要累積番茄鐘才開放（現在 '+pomoN()+' 顆）。欠銀行錢、讀書時段不能買。超過 1000 點會先問一次。</p>';
    } else {
      o+='<h4 class="rm-h">地板</h4><div class="rm-grid">'+FLOORS.map(function(f){ var have=hasDeco(r,'f',f.id), lock=f.u&&pomoN()<f.u&&!have;
        return '<button type="button" class="rm-tile'+(lock?' lock':'')+'" data-rm="floor" data-id="'+f.id+'" aria-pressed="'+(r.floor===f.id)+'">'+floorThumb(f.id)+'<b>'+esc(f.n)+'</b><small class="c">'+(r.floor===f.id?'使用中':(have?'點一下換上':(lock?'🔒 番茄鐘 '+f.u+' 顆':f.c+' 點')))+'</small></button>'; }).join('')+'</div>'
        +'<h4 class="rm-h">牆壁</h4><div class="rm-grid">'+WALLS.map(function(w){ var have=hasDeco(r,'w',w.id);
        return '<button type="button" class="rm-tile" data-rm="wall" data-id="'+w.id+'" aria-pressed="'+(r.wall===w.id)+'"><svg viewBox="0 0 80 80" aria-hidden="true">'+R(0,0,80,80,w.id==='brick'?'url(#rmBrick)':w.col,8)+'</svg><b>'+esc(w.n)+'</b><small class="c">'+(r.wall===w.id?'使用中':(have?'點一下換上':w.c+' 點'))+'</small></button>'; }).join('')+'</div>';
    }
    elPanel.innerHTML=o+'</div>';
  }
  var focusPid=null;
  function paintRoom(r){
    var ae=document.activeElement, hadFocus=ae && elStage.contains(ae) ? (ae.getAttribute('data-pid')||'svg') : null;
    var sx=elStage.scrollLeft, sy=elStage.scrollTop;
    elStage.innerHTML=roomSVG(r||st());
    elStage.scrollLeft=sx; elStage.scrollTop=sy;
    var want=focusPid||hadFocus; focusPid=null;
    if(want==='svg'){ var sv=elStage.querySelector('svg'); if(sv && pick) try{ sv.focus({preventScroll:true}); }catch(e){ sv.focus(); } }
    else if(want){ var g=elStage.querySelector('[data-pid="'+want+'"]'); if(g) try{ g.focus({preventScroll:true}); }catch(e){ g.focus(); } }
  }
  function paint(){ if(!elStage) return; var r=st(); paintHead(r); paintVbar(); paintRoom(r); paintBar(r); paintPanel(r); say(msg,msgBad); }
  function setView(v){ view=((v%4)+4)%4; saveView(); say('視角：'+VIEWN[view]+'。'); paintVbar(); paintRoom(); }

  /* ---------- 畫面座標 → 地板格子（考慮目前視角） ---------- */
  function floorAt(e){
    var sv=elStage.querySelector('svg'); if(!sv || !sv.getScreenCTM) return null; var m=sv.getScreenCTM(); if(!m) return null;
    var p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    CV=view; COX=OX0; COY=OY0;
    var a=(p.x-COX)/(TW/2), b=(p.y-COY)/(TH/2), u=(a+b)/2, w=(b-a)/2, d=dxy(u,w);
    return {fx:d[0], fy:d[1]};
  }
  function ghostAt(e){ var c=floorAt(e); if(!c) return null; var d=dims(ITEM[pick],pickR);
    return {x:Math.max(0,Math.min(N-d[0],Math.round(c.fx-d[0]/2))), y:Math.max(0,Math.min(N-d[1],Math.round(c.fy-d[1]/2)))}; }

  /* ---------- 動作 ---------- */
  function commit(r,t,bad){ save(r); say(t,bad); paint(); }
  function placeAt(x,y){
    var r=st(), it=ITEM[pick]; if(!it) return;
    if(avail(r,pick)<1){ pick=null; ghost=null; say('這件家具都擺出去了。',true); paint(); return; }
    var c={it:pick,x:x,y:y,r:pickR}, w=why(r,c);
    if(w){ ghost={x:x,y:y}; say('這裡放不下：'+w+'。',true); paintRoom(r); paintBar(r); return; }
    var id=pid(); r.place.push({id:id,it:pick,x:x,y:y,r:pickR});
    var nm=it.n, left=avail(r,pick); if(!left){ pick=null; ghost=null; }
    sel=null; focusPid=id; commit(r,'放好了：'+nm+'（'+posTxt(x,y)+'）。'+(left?'還可以再放 '+left+' 件。':''));
  }
  function startPick(id,m){
    var r=st(), it=ITEM[id]; if(!it || avail(r,id)<1) return;
    pick=id; pickR=0; sel=null; var f=firstFit(r,it,0);
    if(!f){ var f2=firstFit(r,it,90); if(f2){ pickR=90; f=f2; } }
    ghost=f||{x:0,y:0}; say(f?(m||'挑了'+it.n+'，綠框是建議的位置。'):(m?m+' ':'')+'房間裡已經沒有空位放'+it.n+'，先收回一些家具。',!f);
    focusPid='svg'; paint();
    var sv=elStage.querySelector('svg'); if(sv){ try{ sv.focus({preventScroll:true}); }catch(e){ sv.focus(); } }
  }
  function tryMove(id,dx,dy,lbl){
    var r=st(), p=r.place.filter(function(q){ return q.id===id; })[0]; if(!p) return false;
    var c={it:p.it,x:p.x+dx,y:p.y+dy,r:p.r}, w=why(r,c,id);
    if(w){ say(ITEM[p.it].n+'移不過去：'+w+'。',true); return false; }
    p.x=c.x; p.y=c.y; focusPid=id; commit(r,ITEM[p.it].n+'往'+(lbl||'旁邊')+'移了一格。');
    return true;
  }
  function moveScreen(id,k){ var m=MV[k], d=udir(m[0],m[1]); return tryMove(id,d[0],d[1],m[2]); }
  function rotate(id){
    var r=st(), p=r.place.filter(function(q){ return q.id===id; })[0]; if(!p) return;
    var it=ITEM[p.it], nr=(p.r+90)%360, d0=dims(it,p.r), d1=dims(it,nr), cx=p.x+d0[0]/2, cy=p.y+d0[1]/2;
    var tries=[[p.x,p.y],[Math.round(cx-d1[0]/2),Math.round(cy-d1[1]/2)],[Math.floor(cx-d1[0]/2),Math.floor(cy-d1[1]/2)],[p.x-1,p.y],[p.x,p.y-1],[p.x-1,p.y-1],[p.x-2,p.y],[p.x,p.y-2]];
    for(var i=0;i<tries.length;i++){ var c={it:p.it,x:tries[i][0],y:tries[i][1],r:nr}; if(!why(r,c,id)){ p.x=c.x; p.y=c.y; p.r=nr; focusPid=id; commit(r,it.n+'轉了 90 度。'); return; } }
    say(it.n+'轉不過來：'+why(r,{it:p.it,x:p.x,y:p.y,r:nr},id)+'。先移到空一點的地方。',true);
  }
  function recall(id){
    var r=st(), p=r.place.filter(function(q){ return q.id===id; })[0]; if(!p) return;
    r.place=r.place.filter(function(q){ return q.id!==id; }); if(sel===id) sel=null;
    commit(r,ITEM[p.it].n+'收回「我的家具」了。');
    var sv=elStage.querySelector('svg'); if(sv) sv.focus();
  }
  function buy(id){
    var r=st(), it=ITEM[id]; if(!it || it.free) return;
    if(it.u && pomoN()<it.u && !owns(r,id)){ say(it.n+'要累積 '+it.u+' 顆番茄鐘才開放（現在 '+pomoN()+' 顆）。',true); return; }
    if(hasLoan()){ say('欠銀行的錢還清之前不能買家具。',true); return; }
    var lk=studyLock(); if(lk){ say(lk,true); return; }
    var have=pts(); if(have<it.c){ say(it.n+'要 '+it.c+' 點，錢包只有 '+have+' 點。',true); return; }
    if(it.c>1000 && !window.confirm('買「'+it.n+'」要 '+it.c+' 點，確定嗎？')) return;
    window.__award(-it.c,'我的房間：買 '+it.n,true);
    r=st(); r.own[id]=(+r.own[id]||0)+1; save(r);
    tab='inv'; startPick(id,'買了'+it.n+'（−'+it.c+' 點）。綠框是建議的位置，點地板就放下。');
  }
  function starter(){   // 他自己按的才擺（不會兩台各自擺一次）
    var r=st(); if(r.place.length) return;
    [['bed1',0,0,0],['desk1',6,0,0],['chair1',6,1,0],['rug_s',4,4,0]].forEach(function(a){
      if(avail(r,a[0])<1) return; var c={it:a[0],x:a[1],y:a[2],r:a[3]};
      if(why(r,c)){ var f=firstFit(r,ITEM[a[0]],0); if(!f) return; c.x=f.x; c.y=f.y; }
      r.place.push({id:pid(),it:c.it,x:c.x,y:c.y,r:c.r}); });
    commit(r,'新手家具擺好了。點家具可以選起來、拖曳換位置；⟲ ⟳ 換個角度看。');
  }
  function deco(kind,id){
    var r=st(), L=kind==='f'?FLOORS:WALLS, d=L.filter(function(x){ return x.id===id; })[0]; if(!d) return;
    var field=kind==='f'?'floor':'wall';
    if(!hasDeco(r,kind,id)){
      if(d.u && pomoN()<d.u){ say(d.n+'要累積 '+d.u+' 顆番茄鐘才開放。',true); return; }
      if(hasLoan()){ say('欠銀行的錢還清之前不能買。',true); return; }
      var lk=studyLock(); if(lk){ say(lk,true); return; }
      var have=pts(); if(have<d.c){ say(d.n+'要 '+d.c+' 點，錢包只有 '+have+' 點。',true); return; }
      if(d.c>1000 && !window.confirm('買「'+d.n+'」要 '+d.c+' 點，確定嗎？')) return;
      window.__award(-d.c,'我的房間：買'+(kind==='f'?'地板':'牆色')+' '+d.n,true);
      r=st(); r.own[kind+':'+id]=1; r[field]=id; commit(r,'買了'+d.n+'（−'+d.c+' 點），已經換上。'); return;
    }
    if(r[field]===id) return;
    r[field]=id; commit(r,'換成'+d.n+'了。');
  }

  function bindStage(){
    app.addEventListener('click',function(e){
      var b=e.target.closest('button[data-rm]'); if(!b || !app.contains(b)) return;
      var k=b.dataset.rm, id=b.dataset.id;
      if(k==='vl'){ setView(view-1); return; }
      if(k==='vr'){ setView(view+1); return; }
      if(k==='zoom'){ zoom=!zoom; saveView(); paintVbar(); say(zoom?'放大了：房間可以左右上下捲。':'恢復原本大小。'); return; }
      if(k==='tab'){ tab=b.dataset.v; paint(); return; }
      if(k==='cat'){ cat=b.dataset.v; paint(); return; }
      if(k==='pick'){ if(pick===id){ pick=null; ghost=null; say(''); paint(); } else startPick(id); return; }
      if(k==='buy'){ buy(id); return; }
      if(k==='floor'){ deco('f',id); return; }
      if(k==='wall'){ deco('w',id); return; }
      if(k==='starter'){ starter(); return; }
      if(k==='prot'){ pickR=(pickR+90)%360; var r=st(); if(ghost){ var d=dims(ITEM[pick],pickR); ghost={x:Math.min(ghost.x,N-d[0]),y:Math.min(ghost.y,N-d[1])}; } say(ITEM[pick].n+'轉向了。'); paintRoom(r); paintBar(r); return; }
      if(k==='pput'){ if(ghost) placeAt(ghost.x,ghost.y); return; }
      if(k==='pcancel'){ pick=null; ghost=null; say('取消了。'); paint(); return; }
      if(!sel) return;
      if(k==='mv'){ moveScreen(sel,b.dataset.d); focusPid=null; return; }
      if(k==='rot'){ rotate(sel); return; }
      if(k==='back'){ recall(sel); return; }
      if(k==='done'){ sel=null; say(''); paint(); }
    });
    elStage.addEventListener('pointermove',function(e){
      if(drag){ dragMove(e); return; }
      if(tap && Math.abs(e.clientX-tap.sx)+Math.abs(e.clientY-tap.sy)>8) tap.moved=true;
      if(pick && e.pointerType==='mouse'){ var g=ghostAt(e); if(g && (!ghost || g.x!==ghost.x || g.y!==ghost.y)){ ghost=g; paintRoom(); } }
    });
    elStage.addEventListener('pointerdown',function(e){
      if(e.button!==0) return;
      var g=e.target.closest('[data-pid]');
      if(pick || !g){ tap={sx:e.clientX, sy:e.clientY, moved:false}; return; }   // 點地板（擺放、取消選取）等放開再算，中間可以捲畫面
      var r=st(), p=r.place.filter(function(q){ return q.id===g.dataset.pid; })[0]; if(!p) return;
      var c2=floorAt(e); if(!c2) return;
      drag={id:p.id, sx:e.clientX, sy:e.clientY, ox:c2.fx-p.x, oy:c2.fy-p.y, x:p.x, y:p.y, moved:false, pointer:e.pointerId};
      try{ elStage.setPointerCapture(e.pointerId); }catch(er){}
    });
    function end(e,cancel){
      if(tap){ var T0=tap; tap=null; if(cancel || T0.moved) return;
        if(pick){ var gg=ghostAt(e); if(gg) placeAt(gg.x,gg.y); return; }
        if(sel){ sel=null; say(''); paint(); } return; }
      if(!drag) return; var D=drag; drag=null;
      try{ if(elStage.hasPointerCapture && elStage.hasPointerCapture(D.pointer)) elStage.releasePointerCapture(D.pointer); }catch(er){}
      if(!D.moved){ if(cancel) return; sel=(sel===D.id)?null:D.id; focusPid=D.id; var it=ITEM[(st().place.filter(function(q){ return q.id===D.id; })[0]||{}).it]; say(sel&&it?'選了'+it.n+'。':''); paint(); return; }
      var r=st(), p=r.place.filter(function(q){ return q.id===D.id; })[0];
      if(!p){ paint(); return; }
      var w=cancel?'取消':why(r,{it:p.it,x:D.x,y:D.y,r:p.r},D.id);
      if(!w && (D.x!==p.x||D.y!==p.y)){ p.x=D.x; p.y=D.y; sel=D.id; focusPid=D.id; commit(r,ITEM[p.it].n+'移到'+posTxt(p.x,p.y)+'。'); }
      else { sel=D.id; focusPid=D.id; say(w&&w!=='取消'?'放不下：'+w+'，回到原位。':'',!!w&&w!=='取消'); paint(); }
    }
    elStage.addEventListener('pointerup',function(e){ end(e,false); });
    elStage.addEventListener('pointercancel',function(e){ end(e,true); });
    elStage.addEventListener('lostpointercapture',function(e){ if(drag && drag.moved) end(e,false); });
    elStage.addEventListener('keydown',function(e){
      var key=e.key, AK={ArrowLeft:'nw',ArrowRight:'se',ArrowUp:'ne',ArrowDown:'sw'};
      if(key==='q'||key==='Q'){ e.preventDefault(); setView(view-1); return; }
      if(key==='e'||key==='E'){ e.preventDefault(); setView(view+1); return; }
      if(pick){
        var r=st(), g=ghost||{x:0,y:0};
        if(AK[key]){ e.preventDefault(); var m=MV[AK[key]], dd=udir(m[0],m[1]), d=dims(ITEM[pick],pickR);
          ghost={x:Math.max(0,Math.min(N-d[0],g.x+dd[0])), y:Math.max(0,Math.min(N-d[1],g.y+dd[1]))};
          say(ITEM[pick].n+'的位置：'+posTxt(ghost.x,ghost.y)+(why(r,{it:pick,x:ghost.x,y:ghost.y,r:pickR})?'（放不下）':'')); focusPid='svg'; paintRoom(r); paintBar(r); return; }
        if(key==='r'||key==='R'){ e.preventDefault(); pickR=(pickR+90)%360; var d2=dims(ITEM[pick],pickR); ghost={x:Math.min(g.x,N-d2[0]),y:Math.min(g.y,N-d2[1])}; say(ITEM[pick].n+'轉向了。'); focusPid='svg'; paintRoom(r); return; }
        if(key==='Enter'||key===' '){ e.preventDefault(); placeAt(g.x,g.y); return; }
        if(key==='Escape'){ e.preventDefault(); pick=null; ghost=null; say('取消了。'); paint(); return; }
        return;
      }
      var t=e.target.closest&&e.target.closest('[data-pid]'); if(!t) return;
      var id=t.dataset.pid;
      if(AK[key]){ e.preventDefault(); sel=id; moveScreen(id,AK[key]); return; }
      if(key==='r'||key==='R'){ e.preventDefault(); sel=id; rotate(id); return; }
      if(key==='Delete'||key==='Backspace'){ e.preventDefault(); recall(id); return; }
      if(key==='Enter'||key===' '){ e.preventDefault(); sel=(sel===id)?null:id; focusPid=id; paint(); return; }
      if(key==='Escape'){ e.preventDefault(); sel=null; focusPid=id; say(''); paint(); }
    });
  }
  function dragMove(e){
    var D=drag; if(!D) return;
    if(!D.moved){ if(Math.abs(e.clientX-D.sx)+Math.abs(e.clientY-D.sy)<4) return; D.moved=true; }
    var c=floorAt(e); if(!c) return;
    var r=st(), p=r.place.filter(function(q){ return q.id===D.id; })[0]; if(!p) return;
    var d=dims(ITEM[p.it],p.r), x=Math.max(0,Math.min(N-d[0],Math.round(c.fx-D.ox))), y=Math.max(0,Math.min(N-d[1],Math.round(c.fy-D.oy)));
    if(x===D.x && y===D.y && D.drawn) return;
    D.x=x; D.y=y; D.drawn=1; paintRoom(r);
  }

  function show(){ if(!onTab()) return; if(drag) return; injectCss(); if(!elStage || !document.getElementById('rm-stage')) shell(); paint(); }
  document.addEventListener('plan:points',function(){ if(onTab() && !drag && elHead) paintHead(st()); });
  document.addEventListener('plan:tab',function(){ if(onTab()) U.later(show); });
  // 番茄鐘開始／結束、天黑：一分鐘看一次要不要重畫（只在看得到這頁時）
  var lastSig='';
  setInterval(function(){ if(!onTab() || drag || document.hidden || !elStage) return; var s=focusing()+'|'+night()+'|'+new Date().getHours(); if(s!==lastSig){ lastSig=s; paintRoom(st()); } },60000);
  window.__room={show:show, _test:{st:st, why:why, avail:avail, buy:buy, startPick:startPick, placeAt:placeAt, tryMove:tryMove, moveScreen:moveScreen, rotate:rotate, recall:recall, deco:deco, items:ITEMS, pomoN:pomoN,
    setView:setView, studyLock:studyLock, floorAt:floorAt, pj:function(X,Y,z){ CV=view; COX=OX0; COY=OY0; return pj(X,Y,z); }, vb:[VBW,VBH],
    state:function(){ return {sel:sel, pick:pick, pickR:pickR, ghost:ghost, msg:msg, tab:tab, view:view, zoom:zoom}; }}};
  injectCss(); show();
})();
