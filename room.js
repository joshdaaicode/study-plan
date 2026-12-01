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
   ・11-29 他：「那就設計多一點」「房子也可以換，或是有一樓、二樓、庭院、店面（有讀書就可以賺錢）」：
     家具一百多件（新的標 nw，家具店有「🆕 新到貨」）、季節限定（mo：那幾個月才買得到，買到的一直能擺）；地板、牆壁變多（牆可以是壁紙 pat）。
     四個地方（SPACES）：一樓（原本的房間）、二樓、庭院、店面，後三個要買（own 'h:代號'）。擺出去的家具記 rm（沒有＝一樓），各地方的地板牆壁記在 sp[地方]。
     庭院：後面看得到房子正面（北邊）和店面（西邊，買了才有），其他邊是白柵欄、南邊有門；房子外觀可以換（HOUSES，買到的記 own 'H:代號'），有二樓就變兩層。
     店面：擺收銀台（counter）才開門；有 inc 的家具擺在店面，每顆番茄鐘多賺 inc 點（合計最多 RATE_CAP）。
       錢是 index.html 的 __shopEarn 在番茄鐘做完時加的（room.js 沒載入也會算），用存在資料裡的 rate（room.js 每次存檔重算），記在累計賺的 earn（COUNT），收銀機裡＝earn − 收走的 outMax（取大）；按「收錢」才進錢包（編號 T|日期，兩台同時收只算一次）。
   ・12-01 他：「繼續做家具，要做成可以點一下互動的，然後我要有各個不同的房間…要跟讀書相關」（12/3 起倒數 100 天，網站定版）：
     👆 互動／🛠 擺設兩種模式（plan-room-view 的 m）；互動模式點家具＝動一下＋冒表情＋下面一列說話＋按鈕（程式在「點家具互動」那段）。
     新地方：書房（總番茄鐘 20 顆）、圖書館（國英社番茄鐘 15 顆）、數學教室（數學＋科班資數 15 顆）、實驗室（自然＋科班自然 15 顆），都要點數買。
     新類別「讀書」家具 23 件（新到貨只剩這批）。燈開關、澆水只記在這台 plan-room-fx。
   ・12-01 他：「擴充到400件」：四組分身各畫 52 件（a_ 臥室客廳、b_ 廚房浴室電器燈、c_ 讀書興趣裝飾、d_ 植物戶外店面寵物季節），新類別「浴室」、反應 wash／sport、家具可以自己帶 act。
     家具店一次先畫 48 件（再多看）、縮圖畫一次就記住、清單內容沒變不重畫。工作檔在 Claude工作資料61201_家具400\。
   ・12-01 他：「做詳細房間，像臥室、客廳、廚房等，每解鎖一個新區域至少都要10000」：新地方 臥室 10000／u30、客廳 12000／u40、廚房 12000／u50、餐廳 10000／u50、浴室 10000／u60；
     書房改 10000、圖書館／數學教室／實驗室改 12000（庭院 8000 是之前就上線的，沒動）。每間的牆面裝潢在 RDET＋rdet()（磁磚、護牆板、窗簾、掛畫、吊櫃、鏡櫃、掛鐘、壁燈），
     布置目標在 GOALS（上面一行顯示進度，擺齊了地方按鈕打 ✅，沒有獎勵、只是目標）。
   ・資料 plan.room.v1 = {own:{代號:數量}, place:[{id, it, x, y, r, rm}], floor, wall, sp:{f2:{floor,wall}, yard:{floor}, shop:{floor,wall,kind,name}}, house, rate, earn, outMax, sales:{日期:點}, shopAt}
     （會同步：own、earn、sales 兩台的相加，outMax 取大；place 逐筆合併；其他比較晚改的那邊）。 */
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
  function shade(hex,k){ if(hex.length===4) hex='#'+hex[1]+hex[1]+hex[2]+hex[2]+hex[3]+hex[3]; var n=parseInt(hex.slice(1),16), c=[n>>16,(n>>8)&255,n&255].map(function(v){ return Math.max(0,Math.min(255,Math.round(k<1?v*k:v+(255-v)*(k-1)))); });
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
  // 11-29 三角柱 W：屋脊沿 ax（'x' 或 'y'）在正中間，z0 底、z1 屋脊（屋頂、帳篷、溜滑梯）
  function W(x0,y0,x1,y1,z0,z1,c,ax){ return {k:'w',x0:x0,y0:y0,x1:x1,y1:y1,z0:z0,z1:z1,c:c,ax:ax||'x'}; }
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
  function wedgeSVG(P,it,s){
    var x0=s.x0,y0=s.y0,x1=s.x1,y1=s.y1,z0=s.z0,z1=s.z1,h=z1-z0,xm=(x0+x1)/2,ym=(y0+y1)/2,L,o='',stc=shade(s.c,.62);
    if(s.ax==='y') L=[[[[x0,y0,z0],[x0,y1,z0],[xm,y1,z1],[xm,y0,z1]],[-h,0,(x1-x0)/2]],[[[x1,y0,z0],[x1,y1,z0],[xm,y1,z1],[xm,y0,z1]],[h,0,(x1-x0)/2]],
      [[[x0,y0,z0],[x1,y0,z0],[xm,y0,z1]],[0,-1,0]],[[[x0,y1,z0],[x1,y1,z0],[xm,y1,z1]],[0,1,0]]];
    else L=[[[[x0,y0,z0],[x1,y0,z0],[x1,ym,z1],[x0,ym,z1]],[0,-h,(y1-y0)/2]],[[[x0,y1,z0],[x1,y1,z0],[x1,ym,z1],[x0,ym,z1]],[0,h,(y1-y0)/2]],
      [[[x0,y0,z0],[x0,y1,z0],[x0,ym,z1]],[-1,0,0]],[[[x1,y0,z0],[x1,y1,z0],[x1,ym,z1]],[1,0,0]]];
    L.forEach(function(f){ var n=vdir.apply(null,rotR(f[1][0],f[1][1],P.r||0)), nz=f[1][2], len=Math.hypot(n[0],n[1],nz)||1;
      if((n[0]+n[1]+nz*1.07)/len<=.001) return;   // 背對我們的面不畫（凸的，看得到的面不會互相擋）
      var kk=(n[0]+n[1]<-.001)?1.12:(n[1]>=n[0]?1:.8);
      o+=poly(f[0].map(function(q){ return lpj(P,it,q[0],q[1],q[2]); }),shade(s.c,kk),stc,.6); });
    return o;
  }
  function shapeBox(P,it,s){
    if(s.k==='b'||s.k==='w') return vbox(P,it,s.x0,s.y0,s.x1,s.y1);
    if(s.k==='f') return vbox(P,it,0,0,it.w,it.h);
    return vbox(P,it,s.cx-s.r,s.cy-s.r,s.cx+s.r,s.cy+s.r);
  }
  function shapeSVG(P,it,s){ return s.k==='b'?boxSVG(P,it,s):s.k==='w'?wedgeSVG(P,it,s):(s.k==='y'?cylSVG(P,it,s):(s.k==='o'?sphSVG(P,it,s):'<g transform="'+planeM(P,it,s.z)+'">'+s.svg+'</g>')); }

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
  var CATS=['全部','🆕 新到貨','讀書','床','桌椅','收納','沙發','地毯','植物','燈','電器','廚房','浴室','興趣','寵物','裝飾','店面','戶外','季節'];
  var WD='#8A6A4F', WD2='#C89B6D';
  function bed(w,h,frame,blanket,pillows,tp){ var s=[B(0,0,w,h,0,.24,frame),B(0,0,w,.2,.24,.9,shade(frame,.9)),B(.08,.2,w-.08,h-.06,.24,.44,'#F7F4EE')];
    pillows.forEach(function(p){ s.push(B(p[0],.32,p[1],.78,.44,.58,'#FFFFFF')); });
    s.push(B(.06,1.05,w-.06,h-.04,.44,.52,blanket,{tp:tp})); s.push(B(.06,1.05,w-.06,1.28,.52,.56,shade(blanket,1.25))); return s; }
  // ==== 11-29 新家具用的小工具 ====
  /* ---------- 11-29 新家具用的小工具 ----------
     面的圖案座標是 100×100，可是面本身常常不是正方形（2 格寬、.6 格高的面畫圓會變扁）。
     nW(fw,fh)：fw 格寬、fh 格高的面，等比例時的寬度；圖畫在 nW×100 的座標裡，再用 nU 壓回 100×100，圓就是圓的。 */
  function nW(fw,fh){ return 100*fw*35.78/(fh*30); }
  function nU(fw,fh,svg){ return '<g transform="scale('+Math.round(100/nW(fw,fh)*1000)/1000+' 1)">'+svg+'</g>'; }
  function nDrawer(n,c,k){ var o='', h=92/n; for(var i=0;i<n;i++){ var y=4+i*h; o+=R(6,f1(y),88,f1(h-4),'none',2,c,1.6)+C(50,f1(y+h/2-2),2.6,k||'#E7C37A'); } return o; }
  function nDoors(n,c,k){ var o='', w=96/n; for(var i=0;i<n;i++){ var x=2+i*w; o+=R(f1(x+1.5),6,f1(w-3),88,'none',2,c,1.4)+C(f1(i%2?x+5:x+w-5),50,2,k||'#E7C37A'); } return o; }
  function nCheck(x,y,s,n,a,b){ var o=''; for(var i=0;i<n;i++) for(var j=0;j<n;j++) o+=R(f1(x+i*s),f1(y+j*s),f1(s),f1(s),(i+j)%2?b:a); return o; }
  function nPosts(w,h,z,c,t){ t=t||.1; return [B(0,0,t,t,0,z,c),B(w-t,0,w,t,0,z,c),B(0,h-t,t,h,0,z,c),B(w-t,h-t,w,h,0,z,c)]; }
  function nHeart(cx,cy,s,c){ return Pa('M'+f1(cx)+' '+f1(cy+s*.9)+' C'+f1(cx-s*1.25)+' '+f1(cy+s*.15)+' '+f1(cx-s*1.05)+' '+f1(cy-s*.95)+' '+f1(cx)+' '+f1(cy-s*.35)
    +' C'+f1(cx+s*1.05)+' '+f1(cy-s*.95)+' '+f1(cx+s*1.25)+' '+f1(cy+s*.15)+' '+f1(cx)+' '+f1(cy+s*.9)+' Z',c); }
  function nFish(x,y,s,c,flip){ var d=flip?-1:1; return E(x,y,7*s,4*s,c)+Pa('M'+f1(x-d*6*s)+' '+y+' l'+f1(-d*5*s)+' '+f1(-4*s)+' v'+f1(8*s)+' Z',c)+C(f1(x+d*3.5*s),f1(y-s),f1(.9*s),'#222'); }
  function nDots(w,h,n,seed,cs,r){ var o='', s=seed; for(var i=0;i<n;i++){ s=(s*9301+49297)%233280; var x=s/233280*w; s=(s*9301+49297)%233280; var y=s/233280*h; o+=C(f1(x),f1(y),r||2.4,cs[i%cs.length]); } return o; }
  function nBricks(w,h,c,rows){ var d='', rh=h/rows; for(var r=1;r<rows;r++) d+='M0 '+f1(r*rh)+' H'+f1(w)+' ';
    for(r=0;r<rows;r++) for(var x=(r%2?12:24);x<w;x+=24) d+='M'+f1(x)+' '+f1(r*rh)+' V'+f1((r+1)*rh)+' '; return Pa(d,'',c,1.1); }
  // ==== 12-01 家具擴充到 400 件用的小工具（四組分身畫的，函式名稱用組字母開頭） ====
  // ---- A 組的小工具 ----
  // ---- A 組（臥室＋客廳）12-01 精修用的小工具 ----
  function a_sh(cx,cy,rx,ry,op){ return F(E(cx*40,cy*40,rx*40,ry*40,'#000000','','',' opacity="'+(op||.09)+'"')); }   // 地上的淡影子（單位：格）
  function a_tp(x0,y0,svg){ return '<g transform="translate('+f1(x0*40)+' '+f1(y0*40)+')">'+svg+'</g>'; }   // 頂面圖案搬到方塊的位置
  function a_fu(fw,fh,fn){ return nU(fw,fh,fn(nW(fw,fh))); }   // 不是正方形的面：fn(寬) 畫在 寬×100 裡
  function a_dec(cx,cy,z,svg){ return B(cx-.005,cy-.005,cx+.005,cy+.005,z,z,'#FFFFFF',{tp:svg}); }   // 圓柱頂面的貼花（svg 用整件的座標）
  function a_grain(W,H,c,n,sw){ var d=''; for(var i=0;i<n;i++){ var y=H*(i+.5)/n; d+='M'+f1(W*.03)+' '+f1(y)+' C'+f1(W*.3)+' '+f1(y-H*.05)+' '+f1(W*.62)+' '+f1(y+H*.06)+' '+f1(W*.97)+' '+f1(y+H*.01)+' '; } return Pa(d,'',c,sw||1.4,' opacity=".55"'); }
  function a_glint(x,y,w,h,sw){ sw=sw||2.4; return Ln(f1(x+w*.18),f1(y+h*.72),f1(x+w*.5),f1(y+h*.14),'#FFFFFF',sw,' opacity=".8"')+Ln(f1(x+w*.4),f1(y+h*.84),f1(x+w*.64),f1(y+h*.42),'#FFFFFF',f1(sw*.6),' opacity=".65"'); }
  function a_dots(x0,x1,y,n,r,c){ var o='', s=(x1-x0)/n; for(var i=0;i<n;i++) o+=C(f1(x0+s*(i+.5)),f1(y),r,c); return o; }
  function a_pil(x0,y0,x1,y1,z,c,h){ h=h||.11; return [B(x0,y0,x1,y1,z,z+h,c),B(x0+.04,y0+.04,x1-.04,y1-.04,z+h,z+h+.035,shade(c,1.06))]; }   // 枕頭：兩層做出圓邊
  function a_book(x0,y0,x1,y1,z,c,h){ h=h||.05; return B(x0,y0,x1,y1,z,z+h,c,{f:R(0,28,97,46,'#FFFDF5'),rt:R(0,28,100,46,'#FFFDF5')}); }
  function a_mug(cx,cy,z,c){ return [Y(cx,cy,.045,z,z+.09,c,'#7A4E2E'),B(cx+.04,cy-.012,cx+.072,cy+.012,z+.02,z+.07,c)]; }
  function a_plant(cx,cy,z,s,pot,lf){ pot=pot||'#C9784E'; lf=lf||'#6FAE5A'; return [Y(cx,cy,.075*s,z,z+.11*s,pot,shade(pot,.7)),O(cx,cy,z+.19*s,.1*s,lf),O(cx+.05*s,cy+.04*s,z+.27*s,.065*s,shade(lf,1.15)),O(cx-.05*s,cy+.03*s,z+.25*s,.055*s,shade(lf,.88))]; }
  function a_tuft(W,H,nx,ny,lc,bc,r,lw){ var P=[], d='', o='', dx=W/nx, dy=H/ny;   // 菱形拉扣：扣子＋斜線
    for(var j=0;j<ny;j++) for(var i=0;i<=nx;i++){ var x=(j%2?i:i+.5)*dx; if(x>dx*.4 && x<W-dx*.4) P.push([x,(j+.5)*dy,j]); }
    P.forEach(function(p){ P.forEach(function(q){ if(q[2]===p[2]+1 && Math.abs(q[0]-p[0])<dx*.6) d+='M'+f1(p[0])+' '+f1(p[1])+'L'+f1(q[0])+' '+f1(q[1]); }); o+=C(f1(p[0]),f1(p[1]),r||2.4,bc); });
    return Pa(d,'',lc,lw||1.4)+o; }
  function a_weave(W,H,s,lc,sw){ var d=''; for(var y=0;y<H-.1;y+=s) for(var x=0;x<W-.1;x+=s){ if((Math.round(x/s)+Math.round(y/s))%2) d+='M'+f1(x+s*.18)+' '+f1(y+s*.36)+'H'+f1(x+s*.82)+'M'+f1(x+s*.18)+' '+f1(y+s*.66)+'H'+f1(x+s*.82); else d+='M'+f1(x+s*.36)+' '+f1(y+s*.18)+'V'+f1(y+s*.82)+'M'+f1(x+s*.66)+' '+f1(y+s*.18)+'V'+f1(y+s*.82); } return Pa(d,'',lc,sw||1.2); }   // 藤編
  function a_ging(x,y,w,h,s,bg,c){ var o=R(x,y,w,h,bg); for(var i=0;i*s<w-.1;i+=2) o+=R(f1(x+i*s),y,f1(Math.min(s,w-i*s)),h,c,'','','',' opacity=".5"'); for(var j=0;j*s<h-.1;j+=2) o+=R(x,f1(y+j*s),w,f1(Math.min(s,h-j*s)),c,'','','',' opacity=".5"'); return o; }   // 格紋布
  function a_boucle(W,H,n,seed,c,r){ var o='', s=seed; for(var i=0;i<n;i++){ s=(s*9301+49297)%233280; var x=s/233280*W; s=(s*9301+49297)%233280; var y=s/233280*H; o+=C(f1(Math.max(r,Math.min(W-r,x))),f1(Math.max(r,Math.min(H-r,y))),r,'none',c,f1(r*.55)); } return o; }   // 絨毛小圈圈
  function a_fish(x,y,s,c,flip){ return nFish(x,y,s,c,flip).replace(/#222"/g,'#222222"'); }   // nFish 的眼睛是 3 碼色，換成 6 碼
  function a_grid(y0,y1,extra){ var o=R(4,y0,72,y1-y0,'#F3F8FF'); for(var x=4;x<=76;x+=6) o+=Ln(x,y0,x,y1,'#B9D3EE',.6); for(var y=y0;y<=y1+.01;y+=6) o+=Ln(4,y,76,y,'#B9D3EE',.6); return o+(extra||''); }
  function a_chk(x,y,w,h,nx,ny,a,b){ var o='', sw=w/nx, sh=h/ny; for(var i=0;i<nx;i++) for(var j=0;j<ny;j++) o+=R(f1(x+i*sw),f1(y+j*sh),f1(sw),f1(sh),(i+j)%2?b:a); return o; }
  // ---- B 組的小工具 ----
  // 12-01 精修（B 組）小工具：b_tp 頂面位移（tp 的座標是整件家具的）、b_sh 地上影子、b_fc 等比例面、b_gl 玻璃反光、b_grain 木紋、b_sub 磁磚、b_mug 杯子、b_plant 小盆栽
  function b_tp(x0,y0,s){ return '<g transform="translate('+f1(x0*40)+' '+f1(y0*40)+')">'+s+'</g>'; }
  function b_sh(cx,cy,rx,ry,op){ return F(E(cx*40,cy*40,rx,ry,'#000000','','',' opacity="'+(op||.08)+'"')); }
  function b_fc(fw,fh,fn){ return nU(fw,fh,fn(nW(fw,fh))); }
  function b_gl(x,y,w,h,s){ s=s||1; return Ln(f1(x+w*.18),f1(y+h*.72),f1(x+w*.5),f1(y+h*.14),'#FFFFFF',f1(2.6*s),' opacity=".75"')+Ln(f1(x+w*.42),f1(y+h*.84),f1(x+w*.66),f1(y+h*.42),'#FFFFFF',f1(1.4*s),' opacity=".6"'); }
  function b_grain(k,c,n,y0,y1,sw){ y0=y0==null?0:y0; y1=y1==null?100:y1; var d=''; for(var i=1;i<=n;i++){ var y=f1(y0+(y1-y0)*i/(n+1)); d+='M0 '+y+' Q'+f1(k*.25)+' '+f1(y-2.5)+' '+f1(k*.5)+' '+y+' T'+f1(k)+' '+y+' '; } return Pa(d,'',c,sw||1.1,' opacity=".6"'); }
  function b_sub(k,c,rows,bw,sw){ var d='', rh=100/rows, r, x; for(r=1;r<rows;r++) d+='M0 '+f1(r*rh)+' H'+f1(k)+' '; for(r=0;r<rows;r++) for(x=(r%2?bw/2:bw);x<k;x+=bw) d+='M'+f1(x)+' '+f1(r*rh)+' V'+f1((r+1)*rh)+' '; return Pa(d,'',c,sw||1.2); }
  function b_mug(cx,cy,z,c,t){ return [Y(cx,cy,.055,z,z+.1,c,t||'#6B4226'),B(cx+.05,cy-.012,cx+.085,cy+.012,z+.025,z+.075,c)]; }
  function b_plant(cx,cy,z,s,pc){ s=s||1; return [Y(cx,cy,.07*s,z,z+.1*s,pc||'#D9825B','#7A5A3D'),O(cx-.03*s,cy+.01*s,z+.15*s,.06*s,'#6DAE5B'),O(cx+.035*s,cy+.025*s,z+.17*s,.055*s,'#5D9E4F'),O(cx,cy-.02*s,z+.22*s,.05*s,'#7DBE6B')]; }
  // ---- C 組的小工具 ----
  // ---- C 組小工具（12-01 精修） ----
  function c_face(fw,fh,fn){ return nU(fw,fh,fn(nW(fw,fh))); }   // 不是正方形的面：fn(w) 畫在 w×100 裡，圓不會變扁
  function c_board(x0,x1,z0,z1,bg,fw,fh,fn,y){ y=y||.45; return [B(x0+.08,y,x0+.14,y+.1,0,z0,'#7A5A3D'),B(x1-.14,y,x1-.08,y+.1,0,z0,'#7A5A3D'),B(x0,y-.02,x1,y+.1,z0,z1,bg,{f:c_face(fw,fh,fn)})]; }
  function c_sh(cx,cy,rx,ry,op){ return F(E(cx*40,cy*40,rx,ry,'#000000','','',' opacity="'+(op||.08)+'"')); }   // 地上的淡影子：中心用格、半徑用 px
  function c_tp(x0,y0,svg){ return '<g transform="translate('+f1(x0*40)+' '+f1(y0*40)+')">'+svg+'</g>'; }   // 頂面圖案：從方塊自己的角開始畫
  function c_grain(w,h,c,n){ var d=''; for(var i=1;i<=n;i++){ var y=f1(h*i/(n+1)); d+='M0 '+y+' Q'+f1(w*.3)+' '+f1(y+(i%2?-2.5:2.5))+' '+f1(w*.55)+' '+y+' T'+f1(w)+' '+y+' '; } return Pa(d,'',c||'#000000',1,' opacity=".25"'); }   // 木紋
  function c_glint(x,y,s){ return Ln(x,y+s,x+s,y,'#FFFFFF',2.2,' opacity=".7"')+Ln(x+s*.45,y+s*1.25,x+s*1.15,y+s*.55,'#FFFFFF',1.3,' opacity=".55"'); }   // 玻璃反光
  function c_mesh(w,h,s,c){ var d='', x, y; for(x=s;x<w;x+=s) d+='M'+f1(x)+' 0 V'+f1(h)+' '; for(y=s;y<h;y+=s) d+='M0 '+f1(y)+' H'+f1(w)+' '; return Pa(d,'',c||'#9AA3AD',.9); }   // 網子
  function c_hex(w,col,t){ var m=w/2; return Pa('M'+f1(m-30)+' 8 H'+f1(m+30)+' L'+f1(m+48)+' 50 L'+f1(m+30)+' 92 H'+f1(m-30)+' L'+f1(m-48)+' 50 Z','#2E3034','#1A1B1E',2)+C(m,50,20,col)+C(m,50,13,'#C9CED6')+Tx(m,56,t,'16','#2B2F36',' font-weight="800"'); }   // 六角啞鈴頭
  var c_K=35.78, c_Z=30;
  // 用好幾片方塊疊出圓的輪廓時，整張正面圖只畫一次（座標 x*35.78、(3-z)*30），每片只露出自己那一塊
  // 往下多畫半個像素，蓋掉下面那片的接縫線
  function c_win(x0,x1,z0,z1,art){ var r=function(v){ return Math.round(v*100)/100; }, hz=(z1-z0)*c_Z;
    return '<svg x="0" y="0" width="100" height="'+r(100+50/hz)+'" viewBox="'+r(x0*c_K)+' '+r((3-z1)*c_Z)+' '+r((x1-x0)*c_K)+' '+r(hz+.5)+'" preserveAspectRatio="none">'+art+'</svg>'; }
  function c_gx(x){ return f1(x*c_K); }
  function c_gy(z){ return f1((3-z)*c_Z); }
  function c_slices(xc,y0,y1,P,c,art){ return P.map(function(p){ var a=Math.round((xc-p[2])*1000)/1000, b=Math.round((xc+p[2])*1000)/1000; return B(a,y0,b,y1,p[0],p[1],p[3]||c,{f:c_win(a,b,p[0],p[1],art)}); }); }
  function c_slab(y0,y1,P,c,art){ return P.map(function(p){ return B(p[2],y0,p[3],y1,p[0],p[1],p[4]||c,{f:c_win(p[2],p[3],p[0],p[1],art)}); }); }   // 同上，每片直接給 [z0,z1,x0,x1]
  function c_drum(cx,cy,s,h,c1,c2){   // 康加鼓（照主控的精修樣本）：腳圈＋分段鼓身＋金色鼓框（頂面是鼓皮）＋金色螺絲
    var L=[Y(cx,cy,.12*s,0,.05*h,'#5B4636'),Y(cx,cy,.15*s,.05*h,.2*h,c2)], seg=[[.2,.4,.175],[.4,.62,.19],[.62,.8,.185],[.8,.92,.175]];
    seg.forEach(function(g,i){ L.push(Y(cx,cy,g[2]*s,g[0]*h,g[1]*h,i%2?c2:c1)); });
    L.push(Y(cx,cy,.185*s,.92*h,.99*h,'#C9A227','#F6E7C8'));
    [[0,1],[1,0]].forEach(function(d){ var r=.205*s, px=cx+d[0]*r, py=cy+d[1]*r; L.push(B(px-.012,py-.012,px+.012,py+.012,.7*h,.95*h,'#E2C25A')); });
    return L; }
  // ---- D 組的小工具 ----
  // 12-01 精修（D 組）小工具
  function d_sh(cx,cy,rx,ry,o){ return F(E(cx*40,cy*40,rx*40,ry*40,'#000000','','',' opacity="'+(o||.08)+'"')); }   // 地上的淡影子（單位：格）
  function d_pot(cx,cy,r,h,c,soil,band){   // 圓花盆：底圈＋下窄上寬兩段＋盆口＋土；band＝中間一圈點綴色
    var L=[Y(cx,cy,r*.74,0,h*.1,shade(c,.75)),Y(cx,cy,r*.82,h*.1,h*.48,c),Y(cx,cy,r*.9,h*.48,h*.82,shade(c,1.04)),Y(cx,cy,r,h*.82,h,shade(c,1.1),shade(c,1.2)),Y(cx,cy,r*.84,h-.005,h+.004,soil||'#6B4A2E',soil||'#6B4A2E')];
    if(band) L.push(Y(cx,cy,r*.93,h*.52,h*.64,band));
    return L; }
  function d_ring(cx,cy,R0,z,n,r,cs,ph){ var L=[]; for(var i=0;i<n;i++){ var a=(ph||0)+i/n*6.2832; L.push(O(cx+Math.cos(a)*R0,cy+Math.sin(a)*R0,z,r,cs[i%cs.length])); } return L; }   // 一圈球（葉子、花）
  function d_chain(x0,y0,z0,x1,y1,z1,n,r,c){ var L=[]; for(var i=0;i<=n;i++){ var t=i/n; L.push(O(x0+(x1-x0)*t,y0+(y1-y0)*t,z0+(z1-z0)*t,r,c)); } return L; }   // 斜的枝條、繩子：一串小球
  function d_spike(cx,cy,dx,dy,z,len,r,c,n){ n=n||3; var L=[]; for(var k=0;k<n;k++){ var t=k/n; L.push(Y(cx+dx*t,cy+dy*t,r*(1-t*.7),z+len*t,z+len*(t+1/n)+.01,c,shade(c,1.06))); } return L; }   // 往外斜的尖葉：一段段變細的圓柱
  function d_frond(sx,sy,sz,dx,dy,n,r,c){ var L=[]; for(var k=1;k<=n;k++){ var t=k/n; L.push(O(sx+dx*t,sy+dy*t,sz+.1*t-.3*t*t,r*(1-.5*t),c)); } return L; }   // 拱起來再垂下的羽狀葉：(dx,dy) 是整片伸出去多遠
  function d_tag(x,y,z,c,t){ return [B(x-.008,y-.008,x+.008,y+.008,z,z+.13,'#8A6A4F'),B(x-.06,y-.012,x+.06,y+.012,z+.1,z+.19,c||'#F4ECD8',{f:nU(.12,.09,Tx(80,68,t,'56','#5B4636',' font-weight="700"'))})]; }   // 插在土裡的小名牌
  function d_bal(fw,fh,c){ var k=nW(fw,fh), s=R(0,0,k,13,shade(c,1.08))+R(0,85,k,15,shade(c,.92)); for(var x=9;x<k-12;x+=24) s+=R(f1(x),13,12,72,shade(c,.78)); return nU(fw,fh,s); }   // 欄杆面：上下橫木＋一根根直條
  function d_glint(x,y,s){ return Ln(x,y+s,x+s*.7,y,'#FFFFFF',2.4,' opacity=".85"')+Ln(x+s*.35,y+s*1.15,x+s*.9,y+s*.35,'#FFFFFF',1.4,' opacity=".7"'); }   // 玻璃反光（白色細斜線）
  function d_horn(cx,cy,ux,uy,r0,r1,z0,rise,n,rad,c){ var L=[]; for(var k=0;k<n;k++){ var t=k/(n-1), d=r0+(r1-r0)*t*t; L.push(O(cx+ux*d,cy+uy*d,z0+rise*Math.sqrt(t),rad*(1-.6*t),c)); } return L; }   // 先往上再往外彎的肥厚尖葉（一串變小的球）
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
    {id:'poster',n:'海報架',cat:'裝飾',w:1,h:1,c:400,m:function(){ return [B(.22,.48,.28,.56,0,.3,'#8A6A4F'),B(.72,.48,.78,.56,0,.3,'#8A6A4F'),B(.18,.44,.82,.52,.28,1.4,'#FFF6E6',{f:Tx(50,50,'科班','30','#C0504D',' font-weight="700"')+star(76,16,8,'#F2C14E')+R(14,66,72,6,'#4F81BD',2)+R(14,78,50,6,'#9BBB59',2)})]; }},
    // ==== 11-29 新家具（他：「那就設計多一點」） ====
    /* ===== 11-29 新家具（nw:1 都是這次加的） ===== */
    // ---- 床 ----
    {id:'bunk',n:'雙層床',cat:'床',w:2,h:3,c:3200,u:50,m:function(){ var p='#7A5A3D', s=nPosts(2,3,1.95,p);   // 柱子在四角 .1×.1，床框縮進去，不會跟柱子重疊
      [[.16,'#8DB8E0'],[1.16,'#E58C8A']].forEach(function(L){ var z=L[0], c=L[1];
        s.push(B(.1,.1,1.9,.14,z+.1,z+.55,p),B(.1,.14,1.9,2.9,z,z+.1,WD),B(.14,.18,1.86,2.86,z+.1,z+.24,'#F7F4EE'),B(.4,.24,1.6,.64,z+.24,z+.36,'#FFFFFF'),
          B(.14,1.05,1.86,2.86,z+.24,z+.3,c,{tp:Pa('M10 60 h60 M10 78 h60 M10 96 h60','',shade(c,.85),1.6)}),B(.14,1.05,1.86,1.25,z+.3,z+.34,shade(c,1.25))); });
      s.push(B(.1,.18,.14,2.86,1.4,1.62,p),B(1.86,.18,1.9,2.1,1.4,1.62,p));   // 上鋪的護欄
      s.push(B(1.15,2.9,1.21,3,0,1.62,p),B(1.69,2.9,1.75,3,0,1.62,p)); [.45,.8,1.15].forEach(function(z){ s.push(B(1.21,2.92,1.69,2.98,z,z+.05,p)); });   // 梯子在正面
      return s; }},
    {id:'canopy',n:'公主床',cat:'床',w:3,h:3,c:4500,u:80,m:function(){ var pk='#E8C9D6', s=nPosts(3,3,2.3,'#F4F1EA');
      s.push(B(.1,.1,2.9,2.9,0,.24,pk),B(.1,.1,2.9,.3,.24,1.5,pk,{f:nU(2.8,1.26,nHeart(132,46,22,'#F4A9C2')+nHeart(132,46,12,'#FBE6EF'))}),B(.18,.3,2.82,2.84,.24,.44,'#F7F4EE'),
        B(.35,.42,1.4,.88,.44,.58,'#FFFFFF'),B(1.6,.42,2.65,.88,.44,.58,'#FFFFFF'),
        B(.16,1.1,2.84,2.86,.44,.52,'#F4A9C2',{tp:nHeart(30,72,5,'#FBD3E0')+nHeart(60,92,5,'#FBD3E0')+nHeart(90,72,5,'#FBD3E0')+nHeart(45,104,4,'#FBD3E0')+nHeart(78,104,4,'#FBD3E0')}),
        B(.16,1.1,2.84,1.32,.52,.56,'#F7C3D4'));
      s.push(B(0,0,3,.1,2.3,2.36,'#F4F1EA'),B(0,2.9,3,3,2.3,2.36,'#F4F1EA'),B(0,.1,.1,2.9,2.3,2.36,'#F4F1EA'),B(2.9,.1,3,2.9,2.3,2.36,'#F4F1EA'));   // 頂篷的框
      s.push(B(.1,0,2.9,.08,1.7,2.3,'#F6D6E4',{op:.85}),B(0,.1,.06,1.3,.55,2.3,'#FBE6EF',{op:.7}),B(2.94,.1,3,1.3,.55,2.3,'#FBE6EF',{op:.7}),B(.1,2.92,2.9,3,2.05,2.3,'#F6D6E4',{op:.8}));   // 床簾（半透明）
      return s; }},
    {id:'loft',n:'閣樓床',cat:'床',w:2,h:3,c:5200,u:120,m:function(){ var p='#7A5A3D', s=nPosts(2,3,2.2,p);
      s=s.concat(legs(.15,.15,1.85,.9,.7,'#7A5A3D'));   // 下面：書桌、椅子
      s.push(B(.15,.15,1.85,.9,.7,.78,WD2,{tp:R(40,14,18,12,'#FFFFFF',1,'#C9C2B6',.8)+Ln(46,30,56,24,'#4F81BD',1.6)}),B(.3,.2,.85,.4,.78,1.05,'#6B4C33',{f:booksFace(1,2)}),
        Y(1.6,.3,.08,.78,.82,'#777'),B(1.58,.28,1.62,.32,.82,1.1,'#777'),O(1.6,.4,1.15,.08,'#FFD76B'));
      s=s.concat(legs(.65,1.2,1.25,1.8,.42,'#3E5A86',.07)); s.push(B(.63,1.18,1.27,1.82,.42,.5,'#6C8EBF'),B(.63,1.74,1.27,1.82,.5,1.0,'#4D6E9E'));
      s.push(B(.1,.1,1.9,2.9,1.45,1.57,WD),B(.2,.2,1.8,2.8,1.57,1.72,'#F7F4EE'),B(.4,.26,1.6,.66,1.72,1.84,'#FFFFFF'),B(.2,1.1,1.8,2.8,1.72,1.78,'#9BBB59'),   // 上面：床
        B(.1,.1,1.9,.2,1.57,1.95,p),B(.1,.2,.2,2.8,1.57,1.9,p),B(1.8,.2,1.9,2.0,1.57,1.9,p),B(.2,2.8,1.8,2.9,1.57,1.9,p));
      s.push(B(1.9,2.0,2,2.06,0,1.9,p),B(1.9,2.74,2,2.8,0,1.9,p)); [.35,.7,1.05,1.4].forEach(function(z){ s.push(B(1.92,2.06,1.98,2.74,z,z+.05,p)); });   // 右邊的梯子
      return s; }},
    {id:'bed_cloud',n:'雲朵床',cat:'床',w:2,h:3,c:2800,m:function(){ return bed(2,3,'#BFD8F2','#FFFFFF',[[.3,1.7]],C(18,60,3,'#BFD8F2')+C(40,72,3,'#BFD8F2')+C(62,60,3,'#BFD8F2')+C(28,92,3,'#BFD8F2')+C(54,94,3,'#BFD8F2')+star(40,104,5,'#F2C14E'))
      .concat([O(.38,.08,1.0,.2,'#FFFFFF'),O(1,.08,1.1,.24,'#FFFFFF'),O(1.62,.08,1.0,.2,'#FFFFFF')]); }},
    {id:'hammock',n:'吊床',cat:'床',w:3,h:1,c:1400,m:function(){ var p='#8A6A4F', c='#E58C8A';
      return [B(0,.2,.1,.45,0,.06,p),B(0,.55,.1,.8,0,.06,p),B(2.9,.2,3,.45,0,.06,p),B(2.9,.55,3,.8,0,.06,p),B(0,.45,.1,.55,0,1.25,p),B(2.9,.45,3,.55,0,1.25,p),
        B(.1,.48,.14,.52,.76,1.2,'#C9B79A'),B(.14,.48,.3,.52,.74,.78,'#C9B79A'),B(2.86,.48,2.9,.52,.76,1.2,'#C9B79A'),B(2.7,.48,2.86,.52,.74,.78,'#C9B79A'),
        B(.3,.25,.8,.75,.7,.76,c),B(.8,.22,2.2,.78,.52,.58,c,{tp:Pa('M40 9 V31 M52 9 V31 M64 9 V31 M76 9 V31','','#FFFFFF',2.4)}),B(2.2,.25,2.7,.75,.7,.76,c),B(.4,.32,.75,.68,.76,.86,'#FFFFFF')]; }},
    // ---- 桌椅 ----
    {id:'desk_wood',n:'實木大書桌',cat:'桌椅',w:3,h:1,c:2600,desk:1,m:function(){ var d='#8A5E3C';
      return [B(.06,.1,.8,.92,0,.7,d,{f:nDrawer(3,'#6E4A2E')}),B(2.2,.1,2.94,.92,0,.7,d,{f:nDrawer(3,'#6E4A2E')}),B(.8,.1,2.2,.2,.2,.7,'#7A5232'),
        B(0,0,3,1,.7,.8,'#A0704A',{tp:R(46,14,20,14,'#FFFFFF',1,'#C9C2B6',.8)+Ln(49,19,62,19,'#B7B0A3',.8)+Ln(49,23,60,23,'#B7B0A3',.8)+Ln(70,26,80,18,'#4F81BD',2)+R(32,18,12,15,'#F2C14E',1)}),
        B(.14,.1,.7,.3,.8,1.1,'#6B4C33',{f:booksFace(1,2)}),Y(1.85,.3,.06,.8,.92,'#4F81BD'),Y(2.1,.35,.08,.8,.83,'#B08559'),O(2.1,.35,.95,.11,'#6FB7E8'),
        Y(2.65,.25,.13,.8,.84,'#444'),B(2.63,.23,2.67,.27,.84,1.2,'#444'),O(2.62,.4,1.22,.1,'#FFD76B')]; }},
    {id:'desk_stand',n:'升降桌',cat:'桌椅',w:2,h:1,c:2000,u:30,desk:1,m:function(){
      return [B(.12,.1,.3,.9,0,.05,'#444'),B(1.7,.1,1.88,.9,0,.05,'#444'),B(.16,.42,.26,.58,.05,.98,'#666'),B(1.74,.42,1.84,.58,.05,.98,'#666'),
        B(0,0,2,1,.98,1.06,'#F4F1EA',{tp:R(26,24,28,8,'#E9E9E9',1.5,'#BDBDBD',.6)+E(60,28,2.6,3.6,'#E9E9E9','#BDBDBD',.6)}),
        B(.95,.14,1.05,.22,1.06,1.18,'#333'),B(.55,.1,1.45,.16,1.18,1.62,'#222',{f:nU(.9,.44,R(5,5,234,88,'#1B2B3A')+R(16,16,60,8,'#5BC0EB')+R(16,32,110,8,'#9BE07A')+R(30,48,80,8,'#F2C14E')+R(30,64,50,8,'#E05DD8'))}),
        Y(1.72,.28,.1,1.06,1.18,'#FFFFFF'),O(1.72,.28,1.27,.11,'#6DBE5A')]; }},
    {id:'chair_arm',n:'扶手椅',cat:'桌椅',w:1,h:1,c:700,seat:1,m:function(){ var c='#B5654A';
      return legs(.12,.14,.88,.9,.08,'#5E4330',.07).concat([B(.1,.12,.9,.92,.08,.36,c),B(.24,.28,.76,.9,.36,.48,'#D98B6E'),B(.1,.12,.9,.28,.36,1.0,c,{f:R(10,10,80,70,'none',8,shade(c,.8),1.6)}),
        B(.1,.28,.24,.92,.36,.62,'#A85A40'),B(.76,.28,.9,.92,.36,.62,'#A85A40')]); }},
    {id:'chair_rock',n:'搖椅',cat:'桌椅',w:1,h:1,c:900,seat:1,m:function(){ var w='#7A5A3D', c='#C89B6D';
      return [B(.16,.04,.24,.96,0,.07,w),B(.76,.04,.84,.96,0,.07,w),B(.16,.24,.24,.32,.07,.42,w),B(.76,.24,.84,.32,.07,.42,w),B(.16,.74,.24,.82,.07,.42,w),B(.76,.74,.84,.82,.07,.42,w),
        B(.14,.2,.86,.86,.42,.5,c),B(.2,.26,.8,.82,.5,.56,'#E58C8A'),B(.14,.12,.86,.2,.5,1.2,c,{f:Ln(25,6,25,100,'#A47A50',4)+Ln(50,6,50,100,'#A47A50',4)+Ln(75,6,75,100,'#A47A50',4)+R(0,0,100,10,'#A47A50')})]; }},
    {id:'bench',n:'長板凳',cat:'桌椅',w:2,h:1,c:350,m:function(){ var w='#7A5A3D';
      return [B(.15,.3,.27,.7,0,.36,w),B(1.73,.3,1.85,.7,0,.36,w),B(.27,.46,1.73,.54,.12,.18,w),B(0,.25,2,.75,.36,.44,WD2,{tp:Ln(2,20,78,20,'#B98A5E',.8)})]; }},
    {id:'bar',n:'吧台',cat:'桌椅',w:2,h:2,c:1600,m:function(){ var s=[B(0,0,2,.75,0,1.0,'#5E4330',{f:Pa('M12 0 V100 M25 0 V100 M37 0 V100 M50 0 V100 M62 0 V100 M75 0 V100 M87 0 V100','','#4A3424',1.4)}),B(0,0,2,.88,1.0,1.06,'#E9E4DA'),
        Y(.4,.4,.06,1.06,1.16,'#FFFFFF'),Y(1.55,.3,.06,1.06,1.34,'#4E9A45'),Y(1.0,.45,.14,1.06,1.12,'#E7D3B5'),O(.96,.42,1.15,.05,'#F28C28'),O(1.05,.48,1.15,.05,'#E05D5D')];
      [.5,1.5].forEach(function(x){ s.push(Y(x,1.4,.17,0,.04,'#888'),Y(x,1.4,.04,.04,.72,'#999'),Y(x,1.4,.2,.72,.8,'#C0504D','#D96A66')); });   // 兩張高腳椅
      return s; }},
    {id:'sidetable',n:'邊桌',cat:'桌椅',w:1,h:1,c:250,m:function(){ return [Y(.5,.5,.18,0,.03,'#8A6A4F'),Y(.5,.5,.04,.03,.5,'#8A6A4F'),Y(.5,.5,.32,.5,.55,'#C89B6D','#D9B184'),
      Y(.38,.45,.06,.55,.65,'#FFFFFF','#8A5E3C'),B(.5,.5,.72,.68,.55,.59,'#4F81BD')]; }},
    {id:'vanity',n:'化妝台',cat:'桌椅',w:2,h:1,c:1300,m:function(){ var c='#F3E3EA';
      return [B(0,.2,.7,1,0,.75,c,{f:nDrawer(3,'#D9A5B8')}),B(1.3,.2,2,1,0,.75,c,{f:nDrawer(3,'#D9A5B8')}),B(.7,.2,1.3,.3,.3,.75,'#E8C9D6'),B(0,.2,2,1,.75,.82,'#FBF1F5'),
        B(.55,.22,1.45,.32,.82,1.75,'#E7C37A',{f:nU(.9,.93,E(58,50,46,42,'#DCEFF7','#C9A24B',3)+Pa('M30 36 L48 16 M32 54 L62 22','','#FFFFFF',3,' opacity=".8"'))}),
        Y(.3,.62,.05,.82,.97,'#F28CB1'),Y(.42,.68,.045,.82,.92,'#8DB8E0'),B(1.55,.5,1.85,.75,.82,.92,'#C0504D'),O(1.7,.62,.97,.05,'#FFD76B')]; }},
    {id:'study_table',n:'讀書會長桌',cat:'桌椅',w:3,h:2,c:1800,m:function(){
      var s=legs(.15,.5,2.85,1.5,.7,'#6E5139').concat([B(.1,.45,2.9,1.55,.7,.78,'#C89B6D',{tp:R(20,26,20,14,'#FFFFFF',1,'#C9C2B6',.8)+Ln(30,26,30,40,'#C9C2B6',.8)+R(70,40,20,14,'#FFFFFF',1,'#C9C2B6',.8)
        +Ln(80,40,80,54,'#C9C2B6',.8)+Ln(50,30,60,36,'#F2C14E',1.8)+R(94,26,10,14,'#3A3F47',1.5)+R(40,44,14,10,'#F2C14E',1)})]);
      [.25,1.25,2.25].forEach(function(x){   // 前後各三張椅子，椅背朝外
        s.push(B(x+.04,1.64,x+.1,1.96,0,.42,'#3E5A86'),B(x+.4,1.64,x+.46,1.96,0,.42,'#3E5A86'),B(x,1.62,x+.5,1.98,.42,.48,'#8DB8E0'),B(x,1.92,x+.5,1.98,.48,.95,'#6E9FC8'),
          B(x+.04,.04,x+.1,.36,0,.42,'#3E5A86'),B(x+.4,.04,x+.46,.36,0,.42,'#3E5A86'),B(x,.02,x+.5,.38,.42,.48,'#8DB8E0'),B(x,.02,x+.5,.08,.48,.95,'#6E9FC8')); });
      return s; }},
    // ---- 收納 ----
    {id:'shelf_low',n:'矮櫃',cat:'收納',w:2,h:1,c:500,m:function(){ var W2=nW(2,.62);
      return [B(0,.3,2,1,0,.62,'#C89B6D',{f:nU(2,.62,R(10,12,W2/2-18,78,'#8A6A4F',4)+R(20,40,W2/2-38,50,'#E7D3B5',6,'#C9A27C',1.5)+Pa('M30 56 H'+f1(W2/2-28)+' M30 72 H'+f1(W2/2-28),'','#C9A27C',1.2)
        +R(W2/2+8,12,W2/2-18,78,'#8A6A4F',4)+[0,1,2,3,4,5,6].map(function(i){ return R(f1(W2/2+18+i*17),f1(30+(i%3)*6),13,f1(60-(i%3)*6),BKC[i],1); }).join(''))}),
        Y(.3,.65,.12,.62,.8,'#E7E2D8','#6B4A2E'),O(.3,.65,.9,.14,'#5EAE4D'),B(1.25,.55,1.65,.6,.62,.94,'#FFFFFF',{f:nU(.4,.32,R(12,12,125,76,'#BFE6F8')+Pa('M12 88 L50 50 L76 72 L100 46 L137 82 V88 Z','#7CB86A')+C(110,32,9,'#FFE9A8'))})]; }},
    {id:'cube',n:'九宮格收納櫃',cat:'收納',w:2,h:1,c:900,m:function(){ var o=R(0,0,184,100,'#EDE6D8'), cs=['#E05D5D',0,'#4F81BD','#F2C14E','#9BBB59','#8064A2',0,'#4BACC6','#E08A3C',0,'#D46A9F','#9BBB59'];
      for(var j=0;j<3;j++) for(var i=0;i<4;i++){ var x=4+i*45, y=4+j*32, c=cs[j*4+i]; o+=R(x,y,41,29,'#D9CFBD',2);
        o+=c?R(x+3,y+9,35,20,c,3)+R(x+14,y+13,13,5,'#FFFFFF',1):R(x+5,y+6,6,23,'#C0504D',1)+R(x+12,y+9,6,20,'#4F81BD',1)+R(x+19,y+5,6,24,'#9BBB59',1); }
      return [B(0,.3,2,1,0,1.3,'#F4F1EA',{f:nU(2,1.3,o)}),Y(.4,.65,.1,1.3,1.42,'#9BBB59'),B(1.3,.5,1.8,.8,1.3,1.38,'#4F81BD')]; }},
    {id:'coatrack',n:'衣帽架',cat:'收納',w:1,h:1,c:300,m:function(){ var w='#8A5E3C';
      return [Y(.5,.5,.22,0,.04,'#6B4A2E'),Y(.5,.5,.035,.04,1.75,w),O(.5,.5,1.78,.045,w),B(.3,.48,.465,.52,1.55,1.59,w),B(.535,.48,.7,.52,1.55,1.59,w),
        Y(.3,.5,.13,1.4,1.44,'#4F81BD'),Y(.3,.5,.08,1.44,1.56,'#4F81BD'),B(.58,.46,.66,.54,.85,1.55,'#C0504D'),B(.4,.54,.6,.64,.7,1.0,'#E2B53B')]; }},
    {id:'chest',n:'寶箱',cat:'收納',w:1,h:1,c:1200,u:30,m:function(){ var g='#E2B53B';
      return [B(.12,.25,.88,.8,0,.4,'#8A5E3C',{f:nU(.76,.4,R(0,0,227,100,'#8A5E3C')+Ln(0,50,227,50,'#6E4A2E',1.2)+R(30,0,14,100,g)+R(183,0,14,100,g)+R(98,10,32,38,g,3)+C(114,27,4.5,'#5E4330')),
        rt:nU(.55,.4,R(30,0,12,100,g)+R(122,0,12,100,g))}),W(.12,.25,.88,.8,.4,.58,'#7A4E2E','x'),
        O(.22,.9,.04,.04,'#F2C14E'),O(.34,.93,.04,.04,'#F2C14E'),O(.74,.9,.05,.05,'#5BC0EB')]; }},
    {id:'cabinet_glass',n:'玻璃展示櫃',cat:'收納',w:1,h:1,c:1500,m:function(){   // 裡面的東西畫在正面圖案上（真的放東西進去會被玻璃蓋住）
      var f=Ln(0,33,57,33,'#8E9AA6',1.5)+Ln(0,66,57,66,'#8E9AA6',1.5)+Pa('M22 12 h12 q0 8 -6 10 q-6 -2 -6 -10 Z','#E8B931')+R(26.5,22,3,5,'#E8B931')+R(23,27,10,2.5,'#E8B931')
        +E(17,56,9,8,'#F4F1EA','#4F81BD',1.2)+R(36,52,8,12,'#E05D5D',2)+C(40,48,4,'#F1C9A5')+R(8,86,26,8,'#4F81BD',3)+C(14,95,3,'#333')+C(28,95,3,'#333')+Pa('M46 84 l5 6 l-5 8 l-5 -8 Z','#8E7CC3')
        +Pa('M6 4 L20 30','','#FFFFFF',2,' opacity=".7"');
      return [B(.1,.25,.9,.9,0,.12,'#5E4330'),B(.12,.27,.88,.88,.12,1.7,'#DCEFF7',{t:'#EAF6FB',f:nU(.76,1.58,f),rt:Ln(0,33,100,33,'#8E9AA6',1.5)+Ln(0,66,100,66,'#8E9AA6',1.5)}),B(.1,.25,.9,.9,1.7,1.8,'#5E4330')]; }},
    {id:'shoe',n:'鞋櫃',cat:'收納',w:1,h:1,c:400,m:function(){ var sh=function(x,y,c){ return Pa('M'+x+' '+y+' h18 q6 0 6 -6 l-8 -2 l-4 -8 h-12 Z',c)+Ln(x+2,y-1.5,x+22,y-1.5,'#FFFFFF',1.2); };
      var f=R(0,0,132,100,'#D9C3A1')+Ln(4,50,128,50,'#B08559',2.4)+sh(10,44,'#E05D5D')+sh(40,44,'#4F81BD')+sh(72,44,'#F2C14E')+sh(100,44,'#3A3D44')+sh(12,92,'#9BBB59')+sh(46,92,'#F28CB1')+sh(82,92,'#8064A2');
      return [B(.1,.45,.9,.95,0,.72,'#E7D3B5',{f:nU(.8,.72,f)}),Y(.25,.7,.07,.72,.82,'#FFFFFF'),O(.25,.7,.88,.08,'#6DBE5A'),B(.5,.6,.8,.8,.72,.75,'#C9B79A'),O(.62,.7,.77,.025,'#E2B53B')]; }},
    {id:'ladder',n:'梯子書架',cat:'收納',w:1,h:1,c:600,m:function(){ var w='#8A6A4F';   // 架子越上面越淺，看起來像斜靠的梯子
      return [B(.12,.2,.17,.3,0,1.75,w),B(.83,.2,.88,.3,0,1.75,w),B(.17,.2,.83,.9,.25,.31,WD2),B(.17,.2,.83,.72,.7,.76,WD2),B(.17,.2,.83,.54,1.15,1.21,WD2),B(.17,.2,.83,.4,1.6,1.66,WD2),
        B(.22,.34,.52,.66,.31,.56,'#C0504D',{f:booksFace(1,4,'#C0504D')}),Y(.66,.5,.08,.31,.42,'#E7E2D8'),O(.66,.5,.5,.09,'#5EAE4D'),
        B(.25,.26,.6,.5,.76,.98,'#4F81BD',{f:booksFace(1,5,'#4F81BD')}),Y(.7,.4,.06,.76,.86,'#F2C14E'),
        Y(.55,.35,.08,1.21,1.29,'#C89B6D'),O(.55,.35,1.36,.07,'#6FB7E8'),O(.5,.3,1.7,.05,'#F28CB1')]; }},
    // ---- 沙發 ----
    {id:'sofa3',n:'三人沙發',cat:'沙發',w:3,h:1,c:1800,m:function(){ var d='#4D6E9E', c='#6C8EBF';
      return [B(0,.05,3,1,0,.36,d),B(0,.05,3,.32,.36,.86,d),B(0,.32,.24,1,.36,.6,d),B(2.76,.32,3,1,.36,.6,d),B(.26,.34,1.06,.98,.36,.5,c),B(1.1,.34,1.9,.98,.36,.5,c),B(1.94,.34,2.74,.98,.36,.5,c),
        B(.35,.34,.72,.48,.5,.8,'#F2C14E'),B(2.3,.34,2.67,.48,.5,.8,'#E58C8A')]; }},
    {id:'sofa_cloud',n:'雲朵沙發',cat:'沙發',w:2,h:1,c:1500,m:function(){ var w='#F1ECFA';   // 椅背、椅墊的球前後分開（y 不重疊），才不會後面的蓋到前面
      return [B(.05,.1,1.95,.95,0,.28,'#D9CFEE'),O(.35,.22,.62,.22,w),O(1,.2,.7,.26,w),O(1.65,.22,.62,.22,w),O(.55,.7,.38,.22,w),O(1.45,.7,.38,.22,w)]; }},
    {id:'egg',n:'蛋椅',cat:'沙發',w:1,h:1,c:1300,seat:1,m:function(){ var m='#C9CED6';
      return [Y(.5,.5,.28,0,.04,m),B(.47,.12,.53,.18,.04,1.95,m),B(.47,.12,.53,.5,1.9,1.96,m),B(.485,.43,.515,.46,1.3,1.9,'#999'),O(.5,.6,.85,.36,'#F4F1EA'),O(.54,.7,.82,.25,'#E58C8A')]; }},
    {id:'pouf',n:'小坐墊',cat:'沙發',w:1,h:1,c:200,seat:1,m:function(){ return [Y(.5,.5,.3,0,.32,'#F2C14E','#F7D77A'),Y(.5,.5,.04,.32,.33,'#D9A93A')]; }},
    {id:'swing',n:'鞦韆椅',cat:'沙發',w:2,h:1,c:2400,u:40,m:function(){ var p='#8A6A4F', c='#F4F1EA';
      return [B(0,.2,.1,.3,0,1.8,p),B(0,.7,.1,.8,0,1.8,p),B(1.9,.2,2,.3,0,1.8,p),B(1.9,.7,2,.8,0,1.8,p),B(0,.3,.1,.7,1.0,1.05,p),B(1.9,.3,2,.7,1.0,1.05,p),B(0,.45,2,.55,1.8,1.9,'#7A5A3D'),
        B(.4,.3,1.6,.75,.45,.53,c),B(.4,.3,1.6,.38,.53,.95,c),B(.45,.48,.49,.52,.53,1.8,'#C9B79A'),B(1.51,.48,1.55,.52,.53,1.8,'#C9B79A'),
        B(.55,.4,1.0,.72,.53,.6,'#8DB8E0'),B(1.0,.4,1.45,.72,.53,.6,'#F2C14E')]; }},
    // ---- 地毯 ----
    {id:'rug_rainbow',n:'彩虹地毯',cat:'地毯',w:3,h:2,c:900,rug:1,m:function(){ var o=R(2,2,116,76,'#FFF8EC',8,'#E5D3BB',1.2), cs=['#E05D5D','#F28C28','#F2C14E','#9BBB59','#4F81BD','#8064A2'];
      cs.forEach(function(c,i){ var r=44-i*6; o+=Pa('M'+(60-r)+' 68 A'+r+' '+r+' 0 0 1 '+(60+r)+' 68','',c,6); });
      return [F(o+C(14,68,6,'#FFFFFF','#E5D3BB',.8)+C(22,70,5,'#FFFFFF','#E5D3BB',.8)+C(98,68,6,'#FFFFFF','#E5D3BB',.8)+C(106,70,5,'#FFFFFF','#E5D3BB',.8))]; }},
    {id:'rug_cat',n:'貓咪地毯',cat:'地毯',w:2,h:2,c:700,rug:1,m:function(){ var c='#F2B950', d='#D9993A';
      return [F(Pa('M14 30 L18 4 L36 18 Z',c,d,1.2)+Pa('M66 30 L62 4 L44 18 Z',c,d,1.2)+Pa('M19 24 L21 10 L30 18 Z','#F7C3CA')+Pa('M61 24 L59 10 L50 18 Z','#F7C3CA')+C(40,44,32,c,d,1.2)
        +Pa('M34 16 l2 8 M40 14 v9 M46 16 l-2 8','',d,2)+E(28,42,4,5,'#3A2A1E')+E(52,42,4,5,'#3A2A1E')+Pa('M37 52 h6 l-3 4 Z','#E58C8A')+Pa('M40 56 q-5 6 -10 2 M40 56 q5 6 10 2','','#3A2A1E',1.2)
        +Pa('M14 50 L28 52 M14 58 L28 56 M66 50 L52 52 M66 58 L52 56','','#8A5E2E',1))]; }},
    {id:'rug_grass',n:'草皮地毯',cat:'地毯',w:2,h:2,c:500,rug:1,m:function(){ var o=R(2,2,76,76,'#8CC66A',10,'#6FAE52',1.2), d='';
      for(var i=0;i<14;i++){ var x=8+(i*23)%64, y=10+(i*37)%60; d+='M'+x+' '+y+' l2 -6 l2 6 l2 -5 l2 5 '; }
      return [F(o+Pa(d,'','#5E9E46',1.2)+C(20,60,2.4,'#FFFFFF')+C(56,26,2.4,'#F2C14E')+C(64,60,2.4,'#F28CB1')+C(30,30,2.2,'#FFFFFF'))]; }},
    {id:'rug_map',n:'世界地圖地毯',cat:'地毯',w:4,h:3,c:1800,u:30,rug:1,m:function(){ var g='#9BCB7A', s='#7FB062';
      return [F(R(2,2,156,116,'#7FB8DE',6,'#5A95BF',1.2)+Pa('M2 40 H158 M2 80 H158 M40 2 V118 M80 2 V118 M120 2 V118','','#9CCBE8',.8)
        +Pa('M18 22 C30 12 52 14 58 26 C60 36 50 40 46 48 C40 54 34 50 30 44 C24 40 16 34 18 22 Z',g,s,1)+Pa('M44 60 C52 58 58 64 56 74 C54 86 48 98 44 104 C40 96 40 82 38 72 C38 66 40 62 44 60 Z',g,s,1)
        +Pa('M74 20 C82 14 92 16 94 24 C92 30 84 32 78 30 C74 28 72 24 74 20 Z',g,s,1)+Pa('M76 38 C88 34 98 40 98 52 C98 64 92 76 86 84 C80 80 78 70 76 62 C72 54 70 44 76 38 Z','#D9C27E','#BFA762',1)
        +Pa('M98 18 C116 10 140 14 148 26 C150 36 140 44 130 48 C122 52 112 50 106 44 C100 38 94 28 98 18 Z',g,s,1)+Pa('M126 78 C134 74 146 76 148 84 C148 92 138 96 130 94 C124 92 122 82 126 78 Z','#D9C27E','#BFA762',1)
        +C(134,56,2.4,'#E05D5D')+star(146,104,8,'#F2C14E')+C(146,104,1.6,'#FFFFFF'))]; }},
    {id:'rug_chess',n:'棋盤地毯',cat:'地毯',w:3,h:3,c:1100,rug:1,m:function(){ return [F(R(2,2,116,116,'#5E4330',5,'#3A2A1E',1.2)+nCheck(8,8,13,8,'#F4EBDD','#3A2A1E'))]; }},
    {id:'rug_math',n:'數學地毯',cat:'地毯',w:3,h:2,c:1000,rug:1,m:function(){ var it=' font-style="italic"';
      return [F(R(2,2,116,76,'#2F5E4E',6,'#1F4436',1.2)+R(6,6,108,68,'none',4,'#6E9E8A',1)+Tx(22,32,'π','20','#FFFFFF',it)+Tx(58,28,'√2','14','#F2C14E')+Tx(98,32,'Σ','20','#8ED2F0')
        +Tx(26,64,'x²','16','#F7C3D4',it)+Pa('M64 70 L92 70 L64 46 Z','','#FFFFFF',1.6)+Pa('M64 64 h6 v6','','#FFFFFF',1)+C(104,58,9,'none','#9BE07A',1.4)+Ln(104,58,113,58,'#9BE07A',1))]; }},
    {id:'rug_heart',n:'愛心地毯',cat:'地毯',w:2,h:2,c:600,rug:1,m:function(){ return [F(nHeart(40,40,34,'#F4A9C2')+nHeart(40,40,22,'#F7C3D4')+nHeart(40,40,10,'#FBE3E8'))]; }},
    {id:'yoga',n:'瑜伽墊',cat:'地毯',w:1,h:2,c:300,rug:1,m:function(){ return [F(R(5,3,30,74,'#8E7CC3',5,'#7462A8',1)+R(5,3,30,9,'#7462A8',4)+Pa('M9 20 H31 M9 70 H31','','#A898D6',1))]; }},
    // ---- 植物 ----
    {id:'sunflower',n:'向日葵',cat:'植物',w:1,h:1,c:300,m:function(){ return [Y(.5,.5,.18,0,.26,'#C8693D','#6B4A2E'),B(.48,.48,.52,.52,.26,1.06,'#5DA05A'),O(.36,.5,.62,.08,'#5DA05A'),O(.64,.5,.8,.08,'#5DA05A'),
      O(.5,.55,1.2,.17,'#F2C14E'),O(.5,.62,1.2,.09,'#7A4E2E')]; }},
    {id:'bonsai',n:'盆景松',cat:'植物',w:1,h:1,c:1200,u:40,m:function(){ var w='#7A5A3D';
      return [B(.12,.3,.88,.75,0,.16,'#3B4A6B'),O(.22,.62,.18,.03,'#BBBBBB'),B(.44,.46,.54,.56,.16,.5,w),B(.24,.48,.44,.54,.44,.49,w),B(.54,.48,.72,.54,.46,.51,w),
        Y(.26,.51,.14,.49,.58,'#3E7E4A','#4E9A55'),Y(.72,.51,.15,.51,.6,'#3E7E4A','#4E9A55'),Y(.49,.51,.16,.5,.66,'#3E7E4A','#5AA860')]; }},
    {id:'planter',n:'長花槽',cat:'植物',w:2,h:1,c:600,m:function(){ var s=[B(.05,.3,1.95,.8,0,.32,'#C8693D',{tp:R(4,14,72,16,'#6B4A2E',3)})], cs=['#F28CB1','#F2C14E','#E05D5D','#8E7CC3','#FFFFFF','#F28C28'];
      cs.forEach(function(c,i){ var x=.22+i*.31; s.push(O(x,.55,.38,.1,'#5DA05A'),O(x,.55,.5,.08,c)); }); return s; }},
    {id:'palm',n:'椰子樹',cat:'植物',w:1,h:1,c:1500,u:60,m:function(){   // 六片葉子，每片三顆小球往外往下垂（同一片的球互相分開）
      var s=[Y(.5,.5,.24,0,.32,'#E7E2D8','#6B4A2E'),Y(.5,.5,.07,.32,.8,'#A0784F'),Y(.5,.5,.065,.8,1.25,'#8F6A43'),Y(.5,.5,.06,1.25,1.62,'#A0784F')];
      for(var k=0;k<6;k++){ var a=k*Math.PI/3+.3; for(var j=1;j<=3;j++){ var d=.15*j; s.push(O(f1((.5+d*Math.cos(a))*100)/100,f1((.5+d*Math.sin(a))*100)/100,[0,1.66,1.58,1.45][j],.07,j%2?'#4E9A45':'#5DAE52')); } }
      s.push(O(.5,.5,1.7,.09,'#5DAE52'),O(.5,.59,1.55,.045,'#7A4E2E'),O(.58,.52,1.55,.045,'#7A4E2E'));
      return s; }},
    {id:'succ',n:'多肉植物架',cat:'植物',w:1,h:1,c:450,m:function(){ var c='#F4F1EA';
      return [B(.15,.3,.85,.85,0,.4,c,{f:R(8,10,84,80,'none',3,'#D6CFC2',1.4)}),B(.15,.3,.85,.55,.4,.7,c),Y(.3,.7,.1,.4,.52,'#C8693D','#6B4A2E'),O(.3,.7,.56,.08,'#8FC9A5'),
        Y(.68,.7,.1,.4,.52,'#4F81BD','#6B4A2E'),Y(.68,.7,.09,.52,.58,'#7FB8A0','#A9D8C4'),Y(.32,.42,.09,.7,.8,'#E7E2D8','#6B4A2E'),O(.32,.42,.85,.07,'#A9D18E'),
        Y(.66,.42,.09,.7,.8,'#F28CB1','#6B4A2E'),Y(.66,.42,.04,.8,.98,'#5DA05A'),O(.66,.42,.99,.03,'#F28CB1')]; }},
    {id:'bamboo',n:'竹子',cat:'植物',w:1,h:1,c:500,m:function(){
      return [B(.2,.3,.8,.8,0,.3,'#3A3D44',{tp:C(14,16,1.6,'#CFCFCF')+C(22,22,1.6,'#E2E2E2')+C(28,15,1.6,'#BDBDBD')}),Y(.35,.5,.04,.3,1.6,'#7DB85A'),Y(.55,.42,.04,.3,1.95,'#6FA84E'),Y(.62,.65,.04,.3,1.35,'#7DB85A'),
        O(.3,.48,1.55,.09,'#5DA05A'),O(.58,.4,1.9,.1,'#4E9A45'),O(.66,.66,1.3,.08,'#5DA05A')]; }},
    // ---- 燈 ----
    {id:'lamp_lava',n:'熔岩燈',cat:'燈',w:1,h:1,c:400,lamp:1,m:function(){ return [Y(.5,.5,.15,0,.22,'#8064A2','#6B5290'),Y(.5,.5,.1,.22,.78,'#F7A8C8','#F9C0D6'),
      O(.5,.52,.36,.06,'#F2C14E'),O(.48,.54,.6,.05,'#F2C14E'),Y(.5,.5,.11,.78,.88,'#8064A2')]; }},
    {id:'lamp_paper',n:'和紙燈籠',cat:'燈',w:1,h:1,c:500,lamp:1,m:function(){ var f=nU(.36,.8,R(1,1,52,98,'none','','#8A6A4F',3)+Ln(2,33,52,33,'#C9B79A',1.2)+Ln(2,66,52,66,'#C9B79A',1.2)+Ln(27,2,27,98,'#C9B79A',1.2));
      return [B(.3,.3,.7,.7,0,.06,'#5E4330'),B(.32,.32,.68,.68,.06,.86,'#FFF4D6',{f:f,rt:f}),B(.3,.3,.7,.7,.86,.92,'#5E4330')]; }},
    {id:'lamp_moon',n:'月亮燈',cat:'燈',w:1,h:1,c:800,u:20,lamp:1,m:function(){ return [Y(.5,.5,.16,0,.04,'#DDDDDD'),B(.48,.48,.52,.52,.04,.28,'#CCCCCC'),O(.5,.5,.55,.26,'#FFF3C4'),
      O(.42,.64,.58,.05,'#EADBA0'),O(.62,.64,.48,.04,'#EADBA0'),O(.58,.6,.7,.035,'#EADBA0')]; }},
    {id:'lamp_arc',n:'弧形落地燈',cat:'燈',w:2,h:1,c:1200,lamp:1,m:function(){ var m='#C9CED6';
      return [F(C(60,20,18,'#FFF3B8','','',' opacity=".45"')),Y(.3,.5,.2,0,.06,'#3A3D44'),B(.27,.47,.33,.53,.06,1.76,m),B(.33,.47,1.55,.53,1.7,1.76,m),B(1.48,.48,1.52,.52,1.58,1.7,'#888'),
        Y(1.5,.5,.22,1.36,1.58,'#F4F1EA','#FFE7A0')]; }},
    {id:'candles',n:'燭台',cat:'燈',w:1,h:1,c:300,lamp:1,m:function(){ var c='#FFF6E6', fl='#FFB547';
      return [Y(.5,.5,.3,0,.04,'#C9B79A','#E2D3B5'),Y(.38,.42,.06,.04,.38,c),Y(.6,.45,.06,.04,.28,c),Y(.48,.64,.06,.04,.32,c),O(.38,.42,.43,.03,fl),O(.6,.45,.33,.03,fl),O(.48,.64,.37,.03,fl)]; }},
    {id:'lamp_mush',n:'蘑菇燈',cat:'燈',w:1,h:1,c:450,lamp:1,m:function(){ return [Y(.5,.5,.3,0,.03,'#8CC66A','#9BD079'),Y(.5,.5,.08,.03,.42,'#FFF4D6'),O(.5,.5,.5,.27,'#E05D5D'),
      O(.38,.62,.6,.04,'#FFFFFF'),O(.62,.6,.66,.04,'#FFFFFF'),O(.5,.5,.74,.04,'#FFFFFF'),O(.66,.42,.6,.035,'#FFFFFF')]; }},
    // ---- 電器 ----
    {id:'arcade',n:'街機',cat:'電器',w:1,h:1,c:3500,u:60,m:function(){ var c='#3B2F7A', inv='';
      [[2,0],[6,0],[3,1],[4,1],[5,1],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[0,3],[1,3],[3,3],[4,3],[5,3],[7,3],[8,3],[0,4],[8,4],[2,5],[6,5]].forEach(function(q){ inv+=R(30+q[0]*4.4,30+q[1]*5,4.4,5,'#9BE07A'); });
      return [B(.15,.2,.85,.95,0,.85,c,{f:R(32,24,36,36,'#2A2266',3)+R(44,34,12,4,'#F2C14E',1)+star(50,80,8,'#F2C14E'),rt:R(0,40,100,10,'#E05DD8')+R(0,56,100,10,'#5BC0EB')}),
        B(.15,.2,.85,.95,.85,.95,'#2A2266'),B(.15,.2,.85,.6,.95,1.75,c,{f:R(6,6,88,76,'#111111',4)+inv+Tx(50,22,'HI 9999','9','#F2C14E'),rt:R(0,30,100,8,'#E05DD8')}),
        B(.15,.2,.85,.66,1.75,1.92,'#F2C14E',{f:nU(.7,.17,R(0,0,490,100,'#F2C14E')+Tx(245,74,'ARCADE','64','#D64545',' font-weight="800"'))}),
        Y(.32,.78,.025,.95,1.1,'#333'),O(.32,.78,1.12,.045,'#E05D5D'),Y(.55,.76,.04,.95,.98,'#F2C14E'),Y(.68,.72,.04,.95,.98,'#5BC0EB'),Y(.68,.86,.04,.95,.98,'#E05D5D')]; }},
    {id:'washer',n:'洗衣機',cat:'電器',w:1,h:1,c:1200,m:function(){ return [B(.1,.2,.9,.9,0,1.0,'#F4F7FA',{f:R(6,6,88,16,'#DCE3EA',2)+C(80,14,4,'#5BC0EB')+R(12,11,30,6,'#8E9AA6',2)
      +C(50,60,28,'#C9D6E2','#8E9AA6',3)+C(50,60,19,'#8ED2F0')+Pa('M36 64 q14 8 28 0','','#FFFFFF',2)}),B(.2,.3,.4,.5,1.0,1.18,'#4F81BD'),B(.5,.3,.85,.6,1.0,1.05,'#F28CB1')]; }},
    {id:'heater',n:'電暖爐',cat:'電器',w:1,h:1,c:400,lamp:1,m:function(){ return [B(.15,.3,.85,.4,0,.04,'#BBBBBB'),B(.15,.7,.85,.8,0,.04,'#BBBBBB'),
      B(.2,.4,.8,.7,0,.75,'#EFE6D6',{f:R(10,12,80,62,'#5E4330',4)+R(16,20,68,8,'#F28C28',3)+R(16,36,68,8,'#F28C28',3)+R(16,52,68,8,'#F28C28',3)+C(80,86,4,'#E05D5D')+C(66,86,4,'#BBBBBB')})]; }},
    {id:'record',n:'黑膠唱機',cat:'電器',w:1,h:1,c:1500,m:function(){ var sl=''; for(var i=0;i<8;i++) sl+=R(14+i*16,18,13,66,BKC[i],1);
      return [B(.1,.2,.9,.9,0,.6,'#7A4E2E',{f:nU(.8,.6,R(8,10,143,80,'#5E3A22',3)+sl)}),B(.12,.22,.88,.88,.6,.7,'#3A3F47'),Y(.45,.56,.27,.7,.72,'#111111','#222222'),Y(.45,.56,.08,.72,.73,'#E05D5D'),
        Y(.77,.3,.05,.7,.76,'#C9CED6'),B(.75,.35,.79,.62,.72,.76,'#C9CED6')]; }},
    {id:'vending',n:'自動販賣機',cat:'電器',w:1,h:1,c:2800,u:50,lamp:1,inc:2,m:function(){ var f=R(4,4,32,60,'#E6F4FA',2), cs=['#E05D5D','#F2C14E','#4F81BD','#9BBB59','#F28CB1','#F28C28'];
      for(var j=0;j<4;j++) for(var i=0;i<3;i++) f+=R(7+i*10,8+j*14,6,10,cs[(i+j*2)%6],2);
      f+=R(38,8,9,30,'#FFFFFF',2)+C(42.5,14,1.6,'#E05D5D')+C(42.5,22,1.6,'#9BE07A')+C(42.5,30,1.6,'#5BC0EB')+R(6,72,30,8,'#2A2E35',2)+R(39,70,6,10,'#2A2E35',1)+R(4,86,42,8,'#FFFFFF',2);
      return [B(.1,.3,.9,.9,0,1.9,'#D64545',{f:nU(.8,1.9,f)})]; }},
    {id:'robot',n:'掃地機器人',cat:'電器',w:1,h:1,c:900,m:function(){ return [F(Pa('M6 8 q8 6 14 2','','#D6D0C4',1.4,' stroke-dasharray="2 2"')),Y(.5,.5,.3,0,.09,'#3A3D44','#4A4F57'),Y(.5,.5,.07,.09,.11,'#5BC0EB'),O(.5,.78,.05,.03,'#9BE07A')]; }},
    {id:'screen_m',n:'投影布幕',cat:'電器',w:2,h:1,c:2600,u:40,m:function(){ var mv=nU(1.64,1.38,R(4,4,134,92,'#1B2B3A')+Pa('M4 80 L30 46 L52 66 L80 36 L112 70 L138 50 V96 H4 Z','#4E9A45')+C(110,26,9,'#FFE9A8')+R(36,84,70,5,'#FFFFFF',2.5)+R(50,91,42,3.5,'#FFFFFF',1.7));
      return [B(.04,.2,.24,.3,0,.04,'#444'),B(1.76,.2,1.96,.3,0,.04,'#444'),B(.1,.1,.18,.2,0,1.95,'#555'),B(1.82,.1,1.9,.2,0,1.95,'#555'),B(.1,.11,1.9,.19,1.88,1.98,'#666'),
        B(.18,.13,1.82,.16,.5,1.88,'#FAFAFA',{f:mv}),B(.85,.72,1.15,.95,0,.22,'#E9E9E9',{f:C(50,50,26,'#3A3D44')+C(50,50,14,'#8ED2F0')}),Y(1.45,.82,.07,0,.16,'#E05D5D'),O(1.45,.82,.19,.06,'#FFF6C8')]; }},
    // ---- 廚房 ----
    {id:'kitchen',n:'流理台',cat:'廚房',w:3,h:1,c:2400,m:function(){ var tl='';
      for(var y=0;y<=42;y+=10.5) tl+='M0 '+y+' H224 '; for(var x=0;x<=224;x+=14) tl+='M'+x+' 0 V42 ';
      var bs=nU(3,1.6,R(0,0,224,42,'#EEF2F6')+Pa(tl,'','#C9D3DD',.8)+Ln(20,4,20,26,'#8E9AA6',1.6)+E(20,30,5,3,'#8E9AA6')+Ln(32,4,32,24,'#8E9AA6',1.6)+R(28,24,8,8,'#8E9AA6',1)+C(26,4,2,'#8E9AA6'));
      var cb=nU(3,.85,[0,1,2,3].map(function(i){ var x=6+i*68; return R(x,10,62,84,'none',3,'#C9C2B6',2)+C(i%2?x+8:x+54,30,3,'#9AA6B2'); }).join('')+R(284,12,124,78,'#3A3F47',4)+R(296,30,100,44,'#5B6B7A',3)+Ln(296,20,396,20,'#9AA6B2',3));
      var cu=nU(1.6,.6,[0,1,2,3].map(function(i){ var x=4+i*78; return R(x,6,72,88,'none',3,'#C9C2B6',2)+C(x+36,82,3,'#9AA6B2'); }).join(''));
      return [B(0,0,3,.1,0,1.6,'#DCE3EA',{f:bs}),B(0,.1,3,1,0,.85,'#F4F1EA',{f:cb}),
        B(0,.1,3,1,.85,.92,'#8E9AA6',{tp:R(18,10,26,18,'#C9D6E2',3,'#7E8A96',.8)+R(22,13,18,12,'#B4C4D3',2)+C(104,16,6,'#2A2E35')+C(104,16,3,'#555555')+C(84,32,5,'#2A2E35')+C(104,32,5,'#2A2E35')+R(54,20,16,12,'#E7C37A',2)+E(62,26,5,1.8,'#F28C28')}),
        B(.68,.12,.74,.22,.92,1.15,'#C9CED6'),B(.68,.22,.74,.38,1.11,1.15,'#C9CED6'),Y(2.1,.45,.12,.92,1.1,'#E05D5D','#C94A4A'),Y(2.1,.45,.04,1.1,1.14,'#333333'),Y(2.6,.45,.15,.92,1.04,'#555555','#777777'),
        B(1.4,.1,3,.45,1.7,2.3,'#F4F1EA',{f:cu})]; }},
    {id:'microwave',n:'微波爐櫃',cat:'廚房',w:1,h:1,c:600,m:function(){ return [B(.1,.3,.9,.9,0,.8,'#C89B6D',{f:nDrawer(2,'#8E6B4B')}),
      B(.15,.35,.85,.85,.8,1.15,'#E9E9E9',{f:nU(.7,.35,R(10,12,150,76,'#3A3F47',5)+R(20,22,130,56,'#5B6B7A',3)+R(175,14,50,20,'#9BE07A',3)+C(190,52,6,'#888')+C(210,52,6,'#888')+C(190,74,6,'#888')+C(210,74,6,'#888'))})]; }},
    {id:'coffee',n:'咖啡機吧台',cat:'廚房',w:1,h:1,c:900,inc:2,m:function(){ return [B(.1,.3,.9,.9,0,.8,'#5E4330',{f:nDoors(2,'#4A3424')}),
      B(.18,.36,.62,.76,.8,1.28,'#3A3F47',{f:R(10,8,80,28,'#2A2E35',3)+C(30,22,4,'#E05D5D')+C(48,22,4,'#9BE07A')+R(40,42,20,12,'#888888',2)+R(34,70,32,24,'#FFFFFF',3)+R(38,74,24,6,'#7A4E2E',2)}),
      Y(.76,.66,.06,.8,.9,'#FFFFFF','#7A4E2E'),Y(.76,.42,.07,.8,.98,'#E6F4FA','#7A4E2E')]; }},
    {id:'cake',n:'甜點櫃',cat:'廚房',w:2,h:1,c:1800,inc:3,m:function(){ var g='', k=nW(1.9,.65);
      [10,64,118].forEach(function(x,i){ var c=['#F7C3D4','#8A5E3C','#FFF1C9'][i]; g+=R(x,26,40,20,c,4)+R(x,21,40,7,'#FFFFFF',3)+C(x+20,18,3.4,'#E05D5D'); });
      g+=Pa('M176 46 L210 46 L210 22 Z','#F2C14E')+Pa('M176 46 L210 46 L210 38 L176 44 Z','#FFFFFF')+Pa('M220 46 L254 46 L254 22 Z','#8A5E3C')+Pa('M264 46 L298 46 L298 22 Z','#F7C3D4');
      ['#F28CB1','#9BE07A','#F2C14E','#8E7CC3','#8ED2F0','#F28C28','#F28CB1','#9BE07A','#F2C14E'].forEach(function(c,i){ var x=24+i*36; g+=E(x,72,11,6,c)+E(x,80,11,6,c)+R(x-11,74,22,4,'#FFFFFF',2); });
      return [B(0,.2,2,1,0,.6,'#F6D6CF',{f:nU(2,.6,R(8,10,382,80,'none',4,'#E0A9A0',2)+nHeart(100,50,16,'#F4A9C2')+nHeart(200,50,16,'#F4A9C2')+nHeart(300,50,16,'#F4A9C2'))}),
        B(.05,.25,1.95,.95,.6,1.25,'#E6F4FA',{t:'#F2FAFD',f:nU(1.9,.65,R(0,0,k,100,'#EEF8FC')+Ln(0,52,k,52,'#C9D6E2',2.4)+g+Pa('M8 8 L30 40','','#FFFFFF',3,' opacity=".8"'))}),
        Y(1.5,.6,.16,1.25,1.37,'#FFFFFF','#F7C3D4'),O(1.5,.6,1.41,.04,'#E05D5D')]; }},
    {id:'cooler',n:'飲水機',cat:'廚房',w:1,h:1,c:350,m:function(){ return [B(.25,.35,.75,.8,0,.95,'#F4F7FA',{f:R(18,30,24,12,'#E05D5D',3)+R(58,30,24,12,'#4F81BD',3)+R(14,60,72,10,'#C9D6E2',2)+R(30,82,40,10,'#8E9AA6',2)}),
      Y(.5,.57,.18,.95,1.42,'#8ED2F0','#B9E5F7'),Y(.5,.57,.05,1.42,1.47,'#4F81BD'),Y(.14,.6,.05,0,.3,'#FFFFFF')]; }},
    // ---- 興趣 ----
    {id:'drum',n:'爵士鼓',cat:'興趣',w:2,h:2,c:2800,u:50,m:function(){ var r='#C0504D', st='#999999', g='#E2B53B';
      return [B(.6,.9,1.4,1.2,0,.72,r,{t:'#A94440',f:nU(.8,.72,C(66,50,42,'#F4F1EA','#C9B79A',3)+Tx(66,64,'♪','40','#C0504D'))}),
        B(.68,.66,.72,.7,0,.72,st),B(1.28,.66,1.32,.7,0,.72,st),Y(.7,.68,.17,.72,.92,r,'#F4F1EA'),Y(1.3,.68,.17,.72,.92,r,'#F4F1EA'),
        B(1.56,1.38,1.6,1.42,0,.48,st),Y(1.58,1.4,.2,.48,.62,'#D9DDE2','#F4F1EA'),B(1.45,1.35,1.75,1.38,.62,.64,'#E7C37A'),
        B(.3,1.28,.34,1.32,0,.88,st),Y(.32,1.3,.2,.88,.92,g,'#F2C94E'),B(1.68,.38,1.72,.42,0,1.18,st),Y(1.7,.4,.26,1.18,1.21,g,'#F2C94E'),Y(1,1.75,.18,0,.45,'#3A3D44','#555555')]; }},
    {id:'chess',n:'棋桌',cat:'興趣',w:1,h:1,c:800,m:function(){ return [Y(.5,.5,.22,0,.04,'#5E4330'),Y(.5,.5,.06,.04,.6,'#5E4330'),B(.1,.1,.9,.9,.6,.67,'#C89B6D',{tp:nCheck(6,6,3.5,8,'#F4EBDD','#5E4330')}),
      Y(.3,.28,.035,.67,.8,'#FFFFFF'),O(.3,.28,.82,.035,'#FFFFFF'),Y(.66,.7,.035,.67,.8,'#2A2A2A'),O(.66,.7,.82,.035,'#2A2A2A'),Y(.55,.35,.03,.67,.76,'#FFFFFF'),Y(.42,.62,.03,.67,.76,'#2A2A2A')]; }},
    {id:'micro',n:'顯微鏡桌',cat:'興趣',w:1,h:1,c:1600,u:60,m:function(){ var k='#3A3F47';
      return legs(.08,.12,.92,.88,.7,'#8E9AA6',.07).concat([B(.05,.1,.95,.9,.7,.76,'#F4F7FA'),B(.32,.36,.62,.7,.76,.8,k),B(.42,.36,.52,.46,.8,1.18,k),B(.36,.48,.6,.66,.9,.93,'#2A2E35'),
        Y(.48,.57,.05,.96,1.25,'#C9CED6'),Y(.48,.57,.035,1.25,1.33,k),B(.7,.55,.88,.62,.76,.77,'#BFE6F8'),B(.1,.2,.28,.45,.76,.79,'#F2C14E'),Y(.78,.3,.06,.76,.9,'#E6F4FA','#9BE07A')]); }},
    {id:'lab',n:'化學實驗桌',cat:'興趣',w:2,h:1,c:2400,u:80,m:function(){ return [B(0,.1,2,1,0,.8,'#3A3F47',{f:nDoors(4,'#555B66','#C9CED6')}),B(0,.1,2,1,.8,.86,'#2A2E35'),
      Y(.25,.5,.1,.86,1.08,'#E6F4FA','#9BE07A'),O(.65,.5,.98,.12,'#F28CB1'),Y(.65,.5,.035,1.06,1.22,'#E6F4FA'),O(.62,.5,1.28,.025,'#FFFFFF'),
      B(1.05,.38,1.55,.62,.86,.94,'#C89B6D'),Y(1.15,.5,.03,.94,1.16,'#5BC0EB'),Y(1.3,.5,.03,.94,1.16,'#F2C14E'),Y(1.45,.5,.03,.94,1.16,'#E05D5D'),Y(1.8,.55,.07,.86,1.0,'#888888'),O(1.8,.55,1.06,.045,'#5BC0EB')]; }},
    {id:'hoop',n:'籃球框',cat:'興趣',w:1,h:1,c:1200,m:function(){ return [B(.3,.05,.7,.35,0,.12,'#555555'),B(.46,.14,.54,.22,.12,2.2,'#666666'),
      B(.12,.22,.88,.27,1.7,2.3,'#FAFAFA',{f:nU(.76,.6,R(6,6,139,88,'none',3,'#D64545',4)+R(52,46,47,40,'none',2,'#D64545',4))}),Y(.5,.45,.15,1.8,1.83,'#E87B5C','none'),
      O(.3,.75,.12,.12,'#E87B5C')]; }},
    {id:'bike',n:'健身腳踏車',cat:'興趣',w:1,h:1,c:1500,m:function(){ var r='#D64545', wh=nU(.28,.44,C(38,50,40,'#555555','#333333',4)+C(38,50,8,'#BBBBBB'));
      return [B(.42,.08,.58,.92,0,.06,'#555555'),B(.43,.62,.57,.9,.06,.5,'#888888',{rt:wh,l:wh}),B(.45,.3,.55,.4,.06,.72,r),B(.38,.24,.62,.46,.72,.8,'#222222'),
        B(.45,.74,.55,.82,.5,1.0,r),B(.28,.74,.72,.82,1.0,1.05,'#222222'),B(.32,.48,.42,.56,.25,.28,'#333333'),B(.58,.48,.68,.56,.3,.33,'#333333')]; }},
    {id:'violin',n:'小提琴架',cat:'興趣',w:1,h:1,c:1200,m:function(){ var b='#B5651D', k='#222222';   // 琴身兩顆球；指板、拉弦板的 z0 比球高，才會畫在琴身前面
      return [Y(.5,.5,.24,0,.04,'#555555'),Y(.5,.5,.05,.04,.27,'#555555'),O(.5,.5,.45,.2,b),O(.5,.5,.76,.16,b),B(.47,.66,.53,.69,.62,1.12,k),B(.47,.69,.53,.71,.3,.45,k),
        B(.39,.66,.41,.68,.42,.54,'#3A2A1E'),B(.59,.66,.61,.68,.42,.54,'#3A2A1E'),B(.47,.47,.53,.53,.9,1.18,'#3A2A1E'),O(.5,.52,1.22,.045,'#3A2A1E'),
        B(.8,.55,.82,.57,0,1.05,'#7A4E2E'),B(.78,.53,.84,.59,0,.03,'#555555')]; }},
    {id:'lego',n:'積木城堡',cat:'興趣',w:1,h:1,c:900,m:function(){ return [B(.12,.15,.88,.85,0,.28,'#4F81BD'),B(.15,.2,.45,.5,.28,.75,'#F2C14E'),B(.5,.2,.85,.5,.28,.52,'#E05D5D',{tp:C(24,12,1.8,'#C94A4A')+C(30,12,1.8,'#C94A4A')}),
      B(.15,.5,.85,.82,.28,.4,'#9BBB59',{tp:C(12,26,1.8,'#7E9E44')+C(20,26,1.8,'#7E9E44')+C(28,26,1.8,'#7E9E44')}),B(.15,.2,.45,.5,.75,.85,'#E05D5D'),B(.29,.33,.31,.35,.85,1.1,'#555555'),B(.31,.33,.42,.35,1.0,1.08,'#E05D5D')]; }},
    {id:'periodic',n:'元素週期表',cat:'興趣',w:2,h:1,c:900,m:function(){ var g='', col=function(c){ return c===0?'#F28C8C':(c===1?'#F2C14E':(c<12?'#8DB8E0':(c<17?'#9BE07A':'#C9B6E4'))); };
      for(var r=0;r<7;r++) for(var c=0;c<18;c++){ if(r===0 && c>0 && c<17) continue; if((r===1||r===2) && c>1 && c<12) continue; g+=R(f1(8+c*10.5),f1(8+r*11),9.5,10,col(c),1); }
      return [B(.12,.4,.2,.6,0,.4,'#8E9AA6'),B(1.8,.4,1.88,.6,0,.4,'#8E9AA6'),B(.04,.45,1.96,.55,.38,1.5,'#FAFAFA',{f:nU(1.92,1.12,g+Tx(13,15.5,'H','6','#333')+Tx(191,15.5,'He','5.5','#333')+Tx(102,95,'元素週期表','9','#3A3F47'))})]; }},
    {id:'rocket',n:'火箭模型',cat:'興趣',w:1,h:1,c:2500,u:100,m:function(){ var r='#D64545';
      return [B(.25,.25,.75,.75,0,.08,'#555555'),Y(.5,.5,.14,.08,1.3,'#F4F7FA','#FFFFFF'),Y(.5,.5,.145,.7,.8,r),Y(.5,.5,.1,1.3,1.42,r),Y(.5,.5,.06,1.42,1.52,r),Y(.5,.5,.025,1.52,1.6,r),
        B(.28,.47,.36,.53,.08,.45,r),B(.64,.47,.72,.53,.08,.45,r),B(.47,.64,.53,.72,.08,.45,r),B(.47,.28,.53,.36,.08,.45,r),O(.5,.6,.98,.05,'#5BC0EB')]; }},
    // ---- 寵物 ----
    {id:'pethouse',n:'狗屋',cat:'寵物',w:2,h:2,c:1500,m:function(){ var k=nW(1.45,.85);
      var f=nU(1.45,.85,R(0,0,k,100,'#C0504D')+Pa('M0 25 H'+f1(k)+' M0 50 H'+f1(k)+' M0 75 H'+f1(k),'','#A94440',1.2)+Pa('M'+f1(k/2-25)+' 100 V56 A25 25 0 0 1 '+f1(k/2+25)+' 56 V100 Z','#3A2A1E')
        +R(f1(k/2-20),16,40,16,'#F4F1EA',3)+nHeart(k/2,24,5,'#C0504D'));
      return [B(.15,.15,1.6,1.6,0,.85,'#C0504D',{f:f,rt:nU(1.45,.85,R(0,0,k,100,'#C0504D')+Pa('M0 25 H'+f1(k)+' M0 50 H'+f1(k)+' M0 75 H'+f1(k),'','#A94440',1.2)+C(k/2,48,14,'#FFF3C4','#8A5E3C',2))}),
        W(.05,.05,1.7,1.7,.85,1.45,'#5E4330','y'),Y(1.82,1.82,.12,0,.08,'#4F81BD','#E7C37A'),B(1.72,.3,1.92,.36,0,.05,'#FFFFFF')]; }},
    {id:'hamster',n:'倉鼠籠',cat:'寵物',w:1,h:1,c:800,m:function(){ var bars='', k=nW(.76,.6); for(var x=6;x<k;x+=12) bars+=Ln(f1(x),0,f1(x),100,'#9AA6B2',1.2);
      var f=nU(.76,.6,bars+C(40,58,30,'none','#F28C28',4)+Ln(40,28,40,88,'#F28C28',1.5)+Ln(10,58,70,58,'#F28C28',1.5)+E(105,84,15,10,'#E7C37A')+C(116,78,8,'#E7C37A')+C(119,76,1.4,'#333')+C(112,71,3,'#F7C3D4')+R(136,8,8,34,'#8ED2F0',3));
      return [B(.1,.2,.9,.85,0,.12,'#5BC0EB'),B(.12,.22,.88,.83,.12,.72,'#EAF6FB',{f:f,rt:nU(.61,.6,bars)}),B(.1,.2,.9,.85,.72,.78,'#5BC0EB')]; }},
    {id:'birdcage',n:'鳥籠',cat:'寵物',w:1,h:1,c:900,m:function(){ var bars=Pa('M12 0 V100 M25 0 V100 M37 0 V100 M50 0 V100 M62 0 V100 M75 0 V100 M87 0 V100','','#C9A24B',1.4);
      return [Y(.5,.5,.2,0,.04,'#7A5A3D'),Y(.5,.5,.03,.04,.8,'#7A5A3D'),B(.25,.25,.75,.75,.8,1.45,'#F7EBC9',{f:Ln(10,68,90,68,'#8A5E3C',2.4)+E(48,58,13,9,'#F2C14E')+C(60,46,7,'#F2C14E')+Pa('M66 46 l6 2 l-6 2 Z','#F28C28')
        +C(62,45,1.2,'#333')+E(44,58,6,5,'#E2B53B')+bars,rt:bars}),W(.25,.25,.75,.75,1.45,1.65,'#E2B53B','x'),O(.5,.5,1.68,.04,'#E2B53B')]; }},
    {id:'fishbowl',n:'金魚缸',cat:'寵物',w:1,h:1,c:400,m:function(){ return [B(.22,.28,.78,.82,0,.5,'#8A6A4F',{f:R(10,10,80,80,'none',3,'#6B4C33',2)}),O(.5,.55,.76,.24,'#9EDBF4'),
      O(.56,.66,.72,.06,'#F28C28'),O(.44,.62,.88,.025,'#FFFFFF'),Y(.5,.55,.16,.92,.95,'#CFEAF5','#8ED2F0')]; }},
    {id:'pettoy',n:'寵物玩具箱',cat:'寵物',w:1,h:1,c:250,m:function(){ return [B(.12,.3,.82,.85,0,.4,'#F2C14E',{f:nU(.7,.4,C(104,62,18,'#E0A63E')+C(78,32,7,'#E0A63E')+C(96,22,7,'#E0A63E')+C(114,22,7,'#E0A63E')+C(132,32,7,'#E0A63E'))}),
      O(.32,.5,.46,.09,'#E05D5D'),B(.45,.42,.75,.5,.4,.47,'#FFFFFF'),O(.88,.2,.07,.07,'#8064A2')]; }},
    {id:'scratch',n:'貓抓板',cat:'寵物',w:1,h:1,c:200,m:function(){ return [B(.15,.35,.85,.75,0,.22,'#C9A27C',{tp:Pa('M7 16 H33 M7 19 H33 M7 22 H33 M7 25 H33 M7 28 H33','','#A57A4C',.8)}),O(.72,.88,.06,.06,'#F28CB1')]; }},
    // ---- 裝飾 ----
    {id:'vase',n:'花瓶',cat:'裝飾',w:1,h:1,c:300,m:function(){ var b='#4F81BD';
      return [O(.5,.5,.22,.2,b),Y(.5,.5,.08,.36,.55,b),B(.49,.49,.51,.51,.55,.8,'#5DA05A'),O(.38,.56,.62,.06,'#5DA05A'),O(.62,.44,.64,.06,'#5DA05A'),
        O(.42,.46,.78,.08,'#F28CB1'),O(.58,.5,.84,.08,'#F2C14E'),O(.5,.62,.72,.08,'#E05D5D')]; }},
    {id:'statue',n:'石膏像',cat:'裝飾',w:1,h:1,c:1400,u:30,m:function(){ var w='#ECE8E0';
      return [B(.2,.25,.8,.85,0,.75,'#F4F1EA',{f:R(12,30,76,16,'#E2DED4',2)+Tx(50,42,'SCIENTIA','9','#9A9488')}),B(.15,.2,.85,.9,.75,.8,'#E8E4DB'),B(.3,.42,.7,.66,.8,.98,w),
        Y(.5,.54,.06,.98,1.04,w),O(.5,.55,1.16,.14,'#EFEBE3'),Y(.5,.55,.15,1.2,1.24,'#B5C99A')]; }},
    {id:'mirror',n:'立鏡',cat:'裝飾',w:1,h:1,c:600,m:function(){ return [B(.18,.4,.3,.68,0,.08,'#C9A24B'),B(.7,.4,.82,.68,0,.08,'#C9A24B'),
      B(.2,.5,.8,.58,.08,1.8,'#E7C37A',{f:nU(.6,1.72,R(4,3,34,94,'#DCEFF7',8)+Pa('M10 20 L24 8 M10 34 L32 12','','#FFFFFF',2.4,' opacity=".8"'))})]; }},
    {id:'screen',n:'屏風',cat:'裝飾',w:2,h:1,c:900,m:function(){ var fr=R(1,1,50,98,'none','','#7A4E2E',3), c='#F4E9D8', u=function(s){ return nU(.66,1.5,fr+s); };   // 三片錯開成 Z 字
      return [B(0,.3,.66,.38,0,1.5,c,{f:u(Pa('M4 74 Q20 62 30 42 T48 22','','#5E4330',2)+C(30,42,3.5,'#F4A9C2')+C(40,28,3,'#F7C3D4')+C(18,60,3,'#F4A9C2')+C(44,22,2.4,'#F4A9C2'))}),
        B(.66,.5,1.34,.58,0,1.5,c,{f:u(Pa('M0 32 Q20 38 30 52 T52 72','','#5E4330',2)+C(24,40,3.2,'#F7C3D4')+C(34,56,3.5,'#F4A9C2')+C(44,66,3,'#F7C3D4'))}),
        B(1.34,.3,2,.38,0,1.5,c,{f:u(C(30,24,8,'#F6E7B5')+Pa('M12 52 q3 -3 6 0 q3 -3 6 0 M28 62 q2 -2 4 0 q2 -2 4 0','','#5E4330',1.2)+Pa('M0 88 Q26 80 52 88','','#9BBB59',2))})]; }},
    {id:'fireplace',n:'壁爐',cat:'裝飾',w:2,h:1,c:3800,u:80,lamp:1,m:function(){ var k=nW(2,1.2), k2=nW(1.4,1.3);
      var f=nU(2,1.2,R(0,0,k,100,'#B5654A')+nBricks(k,100,'#9E5540',8)+Pa('M50 100 V52 A50 40 0 0 1 150 52 V100 Z','#2A1E18')+R(62,86,76,8,'#7A4E2E',3)
        +Pa('M80 88 C76 70 90 66 88 52 C98 62 104 70 100 88 Z','#F28C28')+Pa('M98 88 C96 74 108 70 110 60 C118 72 120 80 116 88 Z','#F2C14E')+Pa('M88 88 C88 78 96 76 96 68 C102 76 104 82 102 88 Z','#FFE9A8'));
      return [B(0,.3,2,1,0,1.2,'#B5654A',{f:f}),B(0,.25,2,1,1.2,1.3,'#F4F1EA'),
        B(.3,.3,1.7,.6,1.3,2.6,'#B5654A',{f:nU(1.4,1.3,R(0,0,k2,100,'#B5654A')+nBricks(k2,100,'#9E5540',8)+C(k2/2,46,15,'#FBF4E4','#C49A6C',2.4)+Ln(k2/2,46,k2/2,36,'#333',2)+Ln(k2/2,46,k2/2+7,49,'#333',2))}),
        Y(.15,.75,.05,1.3,1.5,'#FFF6E6'),O(.15,.75,1.53,.025,'#FFB547'),Y(.3,.8,.05,1.3,1.44,'#FFF6E6'),O(.3,.8,1.47,.025,'#FFB547'),B(1.78,.65,1.95,.7,1.3,1.55,'#E7C37A',{f:R(14,14,72,72,'#BFE6F8')})]; }},
    {id:'fountain',n:'小噴泉',cat:'裝飾',w:2,h:2,c:4200,u:100,m:function(){ var s='#C9CED6';
      return [Y(1,1,.88,0,.34,s,'#7FC4E8'),Y(1,1,.12,.34,.9,s),Y(1,1,.4,.9,1.0,s,'#8ED2F0'),Y(1,1,.05,1.0,1.2,s),O(1,1,1.25,.07,'#B9E5F7'),
        O(.52,1,.5,.04,'#B9E5F7'),O(1.48,1,.5,.04,'#B9E5F7'),O(1,1.48,.5,.04,'#B9E5F7'),O(1,.52,.5,.04,'#B9E5F7'),Y(1.45,1.4,.1,.34,.35,'#5DA05A'),O(.55,1.3,.36,.025,'#F2C14E'),O(.62,1.42,.36,.025,'#F2C14E')]; }},
    {id:'tank_big',n:'大水族箱',cat:'裝飾',w:3,h:1,c:4800,u:120,m:function(){ var k=nW(2.9,.95);
      var f=nU(2.9,.95,R(0,0,k,100,'#9EDBF4')+Pa('M0 86 Q60 78 120 86 T240 84 T'+f1(k)+' 86 V100 H0 Z','#E6CC8E')+Pa('M30 100 q-6 -20 4 -40 q8 -16 0 -30 M46 100 q6 -16 0 -32 M300 100 q-6 -22 4 -44','','#3E9E52',3.4)
        +Pa('M150 92 q-4 -14 4 -20 q2 8 6 0 q4 10 0 20 Z','#F28CB1')+R(250,76,26,16,'#8A5E3C',2)+R(250,71,26,7,'#7A4E2E',2)+R(261,78,4,6,'#E2B53B')
        +nFish(80,36,1.6,'#F28C28')+nFish(200,50,1.4,'#F2C14E',1)+nFish(130,64,1.1,'#E05D5D')+nFish(260,28,1.2,'#5BC0EB',1)+nFish(60,62,.9,'#8E7CC3',1)+C(100,22,2.4,'#FFFFFF')+C(104,12,1.8,'#FFFFFF')+C(232,18,2,'#FFFFFF'));
      return [B(0,.15,3,1,0,.55,'#2A2E35',{f:nDoors(4,'#3A3F47','#8E9AA6')}),B(.05,.2,2.95,.95,.55,1.5,'#8ED2F0',{op:.9,t:'#B9E5F7',f:f}),B(0,.15,3,1,1.5,1.57,'#2A2E35')]; }},
    {id:'gifts',n:'禮物堆',cat:'裝飾',w:1,h:1,c:300,m:function(){ return [B(.1,.15,.55,.6,0,.36,'#E05D5D',{f:R(44,0,12,100,'#F2C14E'),rt:R(44,0,12,100,'#F2C14E')}),
      B(.55,.45,.92,.88,0,.26,'#4F81BD',{f:R(42,0,16,100,'#FFFFFF'),rt:R(42,0,16,100,'#FFFFFF'),tp:R(28.2,18,3,17.2,'#FFFFFF')+R(22,25,14.8,3,'#FFFFFF')}),
      B(.16,.22,.48,.53,.36,.56,'#9BBB59',{f:R(42,0,16,100,'#E05D5D'),rt:R(42,0,16,100,'#E05D5D')}),O(.32,.38,.6,.05,'#E05D5D')]; }},
    {id:'trophy_big',n:'科班金盃',cat:'裝飾',w:1,h:1,c:6000,u:200,m:function(){ var g='#E2B53B';
      return [B(.18,.18,.82,.82,0,.28,'#3A3D44',{f:nU(.64,.28,R(60,16,153,68,g,4)+Tx(136,68,'科班','46','#3A3D44',' font-weight="800"'))}),B(.26,.26,.74,.74,.28,.36,'#2A2E35'),
        Y(.5,.5,.06,.36,.62,g),Y(.5,.5,.24,.62,1.02,'#F2C14E','#C99A2E'),O(.22,.5,.88,.07,g),O(.78,.5,.88,.07,g),O(.5,.5,1.12,.07,'#FFF6C8')]; }},
    {id:'balloons',n:'氣球',cat:'裝飾',w:1,h:1,c:250,m:function(){ return [Y(.5,.5,.07,0,.08,'#888888'),B(.49,.49,.51,.51,.08,1.25,'#999999'),   // 三顆球的範圍互相分開
      O(.3,.35,1.4,.12,'#E05D5D'),O(.66,.4,1.52,.12,'#4F81BD'),O(.48,.68,1.32,.12,'#F2C14E')]; }},
    {id:'teddy',n:'大熊玩偶',cat:'裝飾',w:1,h:1,c:700,m:function(){ var c='#C89B6D', m='#EED9C0';
      return [O(.5,.58,.3,.26,c),O(.28,.62,.32,.08,c),O(.72,.62,.32,.08,c),O(.38,.9,.07,.06,m),O(.62,.9,.07,.06,m),O(.44,.74,.5,.04,'#E05D5D'),O(.56,.74,.5,.04,'#E05D5D'),
        O(.5,.52,.72,.2,c),O(.36,.48,.88,.07,c),O(.64,.48,.88,.07,c),O(.5,.66,.68,.08,m),O(.5,.73,.72,.025,'#3A2A1E'),O(.43,.66,.78,.022,'#222222'),O(.57,.66,.78,.022,'#222222')]; }},
    // ---- 季節限定 ----
    {id:'xmastree',n:'聖誕樹',cat:'季節',w:1,h:1,c:1200,mo:[12],lamp:1,m:function(){ return [B(.3,.3,.7,.7,0,.2,'#C0504D',{f:R(0,40,100,14,'#F2C14E')}),Y(.5,.5,.05,.2,.36,'#7A5A3D'),
      O(.5,.5,.58,.36,'#2E7E3A'),O(.5,.5,1.0,.27,'#3E8E4A'),O(.5,.5,1.34,.18,'#4E9A55'),O(.5,.5,1.56,.06,'#F2C14E'),
      O(.36,.78,.6,.045,'#E05D5D'),O(.66,.74,.66,.045,'#F2C14E'),O(.5,.84,.48,.04,'#5BC0EB'),O(.6,.7,.98,.04,'#E05D5D'),O(.4,.68,1.04,.04,'#5BC0EB'),O(.55,.64,1.32,.035,'#F28CB1'),
      B(.06,.88,.28,1,0,.16,'#4F81BD'),B(.7,.88,.94,1,0,.2,'#E05D5D')]; }},
    {id:'snowman',n:'雪人',cat:'季節',w:1,h:1,c:600,mo:[12,1,2],m:function(){ var w='#FAFAFA', k='#222222';
      return [O(.5,.5,.26,.26,w),O(.5,.75,.3,.025,k),O(.5,.5,.64,.19,w),O(.5,.68,.6,.022,k),B(.15,.48,.31,.52,.66,.7,'#7A5A3D'),B(.69,.48,.85,.52,.66,.7,'#7A5A3D'),
        Y(.5,.5,.15,.76,.82,'#D64545','#D64545'),B(.58,.6,.64,.66,.6,.8,'#D64545'),O(.5,.5,.94,.14,w),O(.5,.64,.94,.03,'#F28C28'),O(.44,.62,.99,.018,k),O(.56,.62,.99,.018,k),
        Y(.5,.5,.13,1.04,1.07,k),Y(.5,.5,.085,1.07,1.22,k)]; }},
    {id:'lantern',n:'紅燈籠',cat:'季節',w:1,h:1,c:500,mo:[1,2],lamp:1,m:function(){ var g='#E2B53B';
      return [Y(.5,.5,.2,0,.04,'#5E4330'),B(.47,.47,.53,.53,.04,.62,'#5E4330'),Y(.5,.5,.1,.62,.68,g),O(.5,.5,.9,.24,'#D64545'),Y(.5,.5,.1,1.1,1.16,g),
        B(.42,.73,.58,.75,.82,.98,g,{f:Tx(50,72,'福','64','#D64545',' font-weight="700"')})]; }},
    {id:'tangerine',n:'年桔',cat:'季節',w:1,h:1,c:600,mo:[1,2],m:function(){ var o='#F28C28';
      return [Y(.5,.5,.22,0,.3,'#C0504D','#5E4330'),Y(.5,.5,.225,.18,.22,'#E2B53B'),O(.5,.5,.62,.3,'#3E8E4A'),O(.34,.68,.6,.055,o),O(.6,.72,.68,.055,o),O(.5,.76,.5,.05,o),
        O(.72,.56,.82,.05,o),O(.4,.58,.86,.05,o),O(.56,.5,.92,.05,o),B(.62,.74,.7,.76,.38,.5,'#D64545')]; }},
    {id:'pumpkin',n:'南瓜燈',cat:'季節',w:1,h:1,c:500,mo:[10],lamp:1,m:function(){ var y='#FFD23F';   // 三瓣：兩邊的瓣低一點先畫，中間那瓣蓋在上面
      return [O(.3,.5,.22,.2,'#E87B1E'),O(.7,.5,.22,.2,'#E87B1E'),O(.5,.56,.3,.27,'#F28C28'),O(.42,.79,.34,.045,y),O(.58,.79,.34,.045,y),B(.38,.8,.62,.82,.18,.23,y),
        Y(.5,.52,.04,.52,.66,'#5DA05A'),O(.6,.5,.62,.04,'#5DA05A')]; }},
    {id:'sakura',n:'櫻花樹',cat:'季節',w:1,h:1,c:1500,mo:[3,4],m:function(){ return [F(C(8,30,1.8,'#F7C3D4')+C(32,8,1.6,'#F4A9C2')+C(34,34,1.8,'#F7C3D4')+C(6,10,1.5,'#F4A9C2')+C(20,36,1.4,'#F7C3D4')),
      Y(.5,.5,.22,0,.3,'#E7E2D8','#6B4A2E'),Y(.5,.5,.06,.3,1.0,'#7A5A3D'),B(.5,.46,.78,.52,.8,.85,'#7A5A3D'),
      O(.36,.4,1.08,.22,'#F7C3D4'),O(.68,.58,1.2,.2,'#F4A9C2'),O(.5,.5,1.38,.26,'#F9D3E0')]; }},
    {id:'pool',n:'充氣泳池',cat:'季節',w:2,h:2,c:1200,mo:[6,7,8],m:function(){ return [Y(1,1,.9,0,.3,'#F28CB1','#8ED2F0'),Y(1,1,.9,.3,.36,'#F7C3D4','none'),
      Y(.7,.8,.2,.3,.35,'#F2C14E','#F7D77A'),Y(.7,.8,.09,.35,.351,'#8ED2F0','#8ED2F0'),O(1.3,1.25,.38,.07,'#F2C14E'),O(1.36,1.3,.47,.045,'#F2C14E'),O(1.4,1.34,.47,.018,'#F28C28'),
      O(1.85,1.85,.1,.1,'#E05D5D')]; }},
    {id:'moonlamp',n:'月兔燈',cat:'季節',w:1,h:1,c:700,mo:[9],lamp:1,m:function(){ var w='#FFFFFF';
      return [Y(.5,.42,.2,0,.04,'#5E4330'),O(.5,.42,.4,.26,'#FFE9A8'),O(.42,.56,.44,.05,'#EADBA0'),O(.6,.58,.36,.04,'#EADBA0'),
        O(.5,.86,.09,.08,w),O(.5,.88,.21,.06,w),B(.46,.87,.48,.89,.26,.36,w),B(.52,.87,.54,.89,.26,.36,w),O(.48,.93,.22,.012,'#E05D5D'),Y(.2,.82,.1,0,.06,'#C98A4B','#E0A66B')]; }},
    // ---- 店面（擺在店面時，每顆番茄鐘多賺 inc 點） ----
    {id:'counter',n:'收銀台',cat:'店面',w:2,h:1,c:1500,inc:2,m:function(){ var k=nW(2,.95), pl='';
      for(var x=20;x<k;x+=20) pl+='M'+x+' 0 V100 ';
      return [B(0,.3,2,1,0,.95,'#8A5E3C',{f:nU(2,.95,Pa(pl,'','#7A4E2E',1.4)+R(70,22,111,40,'#F4F1EA',6)+Tx(125,50,'歡迎光臨','22','#8A5E3C',' font-weight="700"'))}),B(0,.25,2,1,.95,1.02,'#E9E4DA'),
        B(.2,.4,.75,.85,1.02,1.18,'#3A3F47',{tp:C(14,22,1.4,'#CCC')+C(18,22,1.4,'#CCC')+C(22,22,1.4,'#CCC')+C(14,27,1.4,'#CCC')+C(18,27,1.4,'#CCC')+C(22,27,1.4,'#CCC')}),
        B(.28,.42,.68,.48,1.18,1.4,'#2A2E35',{f:nU(.4,.22,R(10,10,197,80,'#9BE07A',4)+Tx(108,72,'$ 120','50','#2A5E2A',' font-weight="700"'))}),
        Y(1.4,.6,.08,1.02,1.06,'#C9CED6'),O(1.4,.6,1.08,.05,'#E2B53B'),B(1.6,.4,1.9,.7,1.02,1.08,'#F4E9D8')]; }},
    {id:'shelf_shop',n:'商品架',cat:'店面',w:2,h:1,c:1200,inc:2,m:function(){ var k=nW(2,1.6), g=R(0,0,k,100,'#F4F1EA')+Ln(0,33,k,33,'#C9C2B6',3)+Ln(0,66,k,66,'#C9C2B6',3), cs=['#E05D5D','#4F81BD','#F2C14E','#9BBB59','#8064A2','#F28C28','#4BACC6','#D46A9F'];
      for(var i=0;i<8;i++){ var x=6+i*17.6; g+=R(f1(x),f1(12+(i%3)*3),14,f1(19-(i%3)*3),cs[i],1.5)+R(f1(x+3),f1(18+(i%3)*2),8,3,'#FFFFFF',1);
        g+=R(f1(x+2),44,9,20,cs[(i+3)%8],3)+R(f1(x+4),40,5,5,cs[(i+3)%8],1); g+=R(f1(x),76,15,20,cs[(i+5)%8],2)+R(f1(x+1),70,13,6,shade(cs[(i+5)%8],1.3),1); }
      return [B(0,.2,2,1,0,1.6,'#F4F1EA',{f:nU(2,1.6,g)}),B(.3,.5,1.7,.56,1.6,1.85,'#E05D5D',{f:nU(1.4,.25,R(0,0,670,100,'#E05D5D')+Tx(335,76,'今日特價','72','#FFFFFF',' font-weight="800"'))})]; }},
    {id:'showcase',n:'玻璃展示櫃',cat:'店面',w:2,h:1,c:2000,inc:3,m:function(){ var k=nW(1.92,.65), g=R(0,0,k,100,'#EEF8FC')+Ln(0,54,k,54,'#C9D6E2',2.4);
      g+=C(34,36,11,'none','#E2B53B',3)+Pa('M30 24 l4 -6 l4 6 Z','#5BC0EB')+C(90,34,13,'#FFFFFF','#C9CED6',3)+Ln(90,34,90,26,'#333',1.6)+Ln(90,34,96,36,'#333',1.6)
        +Pa('M130 18 Q150 48 170 18','','#E2B53B',2)+Pa('M150 38 l5 6 l-5 7 l-5 -7 Z','#E05D5D')+Pa('M204 46 l10 -14 l10 14 l-10 6 Z','#8E7CC3')+Pa('M250 46 l8 -12 l8 12 l-8 5 Z','#9BE07A')+C(300,34,10,'#F2C14E')+C(300,34,5,'#FFF6C8');
      ['#E05D5D','#5BC0EB','#F2C14E','#8E7CC3','#9BE07A','#F28CB1'].forEach(function(c,i){ g+=Pa('M'+(26+i*52)+' 90 l8 -12 l8 12 l-8 5 Z',c)+R(16+i*52,94,30,4,'#FFFFFF',1); });
      return [B(0,.25,2,1,0,.55,'#5E4330',{f:[0,1,2].map(function(i){ return R(4+i*32.5,12,29,76,'none',2,'#4A3424',1.6)+C(18.5+i*32.5,50,2.4,'#E7C37A'); }).join('')}),
        B(.04,.29,1.96,.96,.55,1.2,'#DCEFF7',{t:'#EEF8FC',f:nU(1.92,.65,g+Pa('M8 6 L28 40','','#FFFFFF',3,' opacity=".8"'))})]; }},
    {id:'bookrack',n:'書報架',cat:'店面',w:1,h:1,c:600,inc:1,m:function(){ var g='', cs=['#E05D5D','#4F81BD','#F2C14E','#9BBB59','#8064A2','#F28C28','#4BACC6','#D46A9F','#E05D5D'];
      for(var r=0;r<3;r++) for(var i=0;i<3;i++){ var x=4+i*19.5, y=r*33.3, c=cs[r*3+i]; g+=R(f1(x),f1(y+4+(i%2)*2),17,f1(27-(i%2)*2),c,1)+Ln(f1(x+3),f1(y+10),f1(x+14),f1(y+10),'#FFFFFF',1.4)+Ln(f1(x+3),f1(y+14),f1(x+11),f1(y+14),'#FFFFFF',1); }
      return [B(.15,.3,.85,.8,0,1.3,'#8A6A4F',{f:nU(.7,1.3,g+Ln(0,33.3,64,33.3,'#6B4C33',2)+Ln(0,66.6,64,66.6,'#6B4C33',2))})]; }},
    {id:'cafe_set',n:'咖啡桌椅',cat:'店面',w:2,h:2,c:900,inc:1,m:function(){ var r='#E05D5D', k='#3A3D44';
      return [Y(1,1,.24,0,.04,k),Y(1,1,.05,.04,.68,k),Y(1,1,.42,.68,.73,'#F4F1EA','#FFFFFF'),Y(.9,.92,.06,.73,.83,'#FFFFFF','#7A4E2E'),B(1.08,1.0,1.22,1.12,.73,.8,'#F7C3D4'),
        B(.12,.75,.18,.81,0,.42,k),B(.44,.75,.5,.81,0,.42,k),B(.12,1.19,.18,1.25,0,.42,k),B(.44,1.19,.5,1.25,0,.42,k),B(.1,.72,.52,1.28,.42,.48,r),B(.1,.72,.16,1.28,.48,.95,r),
        B(1.5,.75,1.56,.81,0,.42,k),B(1.82,.75,1.88,.81,0,.42,k),B(1.5,1.19,1.56,1.25,0,.42,k),B(1.82,1.19,1.88,1.25,0,.42,k),B(1.48,.72,1.9,1.28,.42,.48,r),B(1.84,.72,1.9,1.28,.48,.95,r)]; }},
    {id:'signboard',n:'立牌',cat:'店面',w:1,h:1,c:300,inc:1,m:function(){ return [B(.2,.35,.3,.65,0,.1,'#5E4330'),B(.7,.35,.8,.65,0,.1,'#5E4330'),
      B(.2,.46,.8,.54,.1,1.1,'#5E4330',{f:nU(.6,1.0,R(4,4,64,92,'#2F4F3E',3)+Tx(36,26,'今日','12','#FFFFFF')+Tx(36,50,'讀書','15','#F2C14E',' font-weight="700"')+Tx(36,72,'九折','15','#F28CB1',' font-weight="700"')+star(56,86,4,'#F2C14E'))})]; }},
    {id:'flower_stand',n:'花架',cat:'店面',w:1,h:1,c:700,inc:1,m:function(){ var w='#C89B6D', b='#8E9AA6';
      return [B(.1,.2,.9,.9,0,.35,w,{f:R(8,14,84,72,'none',3,'#A0784F',1.4)}),B(.1,.2,.9,.55,.35,.75,w),Y(.3,.72,.12,.35,.5,b),O(.3,.72,.6,.12,'#F28CB1'),Y(.7,.72,.12,.35,.5,b),O(.7,.72,.6,.12,'#F2C14E'),
        Y(.3,.38,.11,.75,.9,b),O(.3,.38,1.0,.12,'#E05D5D'),Y(.7,.38,.11,.75,.9,b),O(.7,.38,1.0,.12,'#8E7CC3')]; }},
    {id:'gacha',n:'扭蛋機',cat:'店面',w:1,h:1,c:1800,inc:2,m:function(){ var r='#E05D5D';
      return [B(.2,.3,.8,.85,0,.7,r,{f:R(30,16,40,32,'#F4F1EA',3)+C(50,32,10,'#C9CED6','#888',1.5)+Ln(42,32,58,32,'#888',2)+R(35,60,30,24,'#3A2A1E',3)}),O(.5,.58,1.0,.27,'#DCEFF7'),
        O(.42,.68,.92,.06,'#F2C14E'),O(.58,.7,.95,.06,'#5BC0EB'),O(.5,.64,1.08,.06,'#9BE07A'),O(.62,.6,1.12,.06,'#F28CB1'),Y(.5,.58,.08,1.24,1.3,r)]; }},
    {id:'fridge_drink',n:'飲料冰櫃',cat:'店面',w:1,h:1,c:1600,inc:2,lamp:1,m:function(){ var g=R(4,4,42,78,'#E6F4FA',2)+Ln(4,22,46,22,'#9AA6B2',1.4)+Ln(4,40,46,40,'#9AA6B2',1.4)+Ln(4,58,46,58,'#9AA6B2',1.4), cs=['#E05D5D','#F2C14E','#9BE07A','#F28C28','#5BC0EB'];
      for(var r=0;r<4;r++) for(var i=0;i<4;i++) g+=R(7+i*9.6,f1(8+r*18),5,12,cs[(i+r)%5],2);
      return [B(.1,.3,.9,.9,0,1.9,'#3A6FB0',{f:nU(.8,1.9,g+R(40,30,3,24,'#C9CED6',1.5)+R(4,86,42,9,'#FFFFFF',2)+Tx(25,93,'COLD','7','#3A6FB0',' font-weight="700"'))})]; }},
    {id:'menu_board',n:'菜單黑板',cat:'店面',w:1,h:1,c:500,inc:1,m:function(){ var w='#8A6A4F';
      return [B(.2,.56,.26,.62,0,1.3,w),B(.74,.56,.8,.62,0,1.3,w),B(.47,.3,.53,.36,0,1.15,w),B(.16,.5,.84,.56,.45,1.35,'#2F3A33',{f:R(4,4,92,92,'none','',w,5)+Tx(50,22,'MENU','15','#F2C14E',' font-weight="700"')
        +Tx(50,42,'咖啡 40','11','#FFFFFF')+Tx(50,58,'奶茶 35','11','#FFFFFF')+Tx(50,74,'蛋糕 60','11','#FFFFFF')+C(16,88,3,'#F28CB1')+C(84,88,3,'#9BE07A')})]; }},
    // ---- 戶外（給庭院，哪裡都能擺） ----
    {id:'tree_big',n:'大樹',cat:'戶外',w:2,h:2,c:2000,m:function(){ return [F(E(40,40,34,30,'#000000','','',' opacity=".12"')),Y(1,1,.13,0,1.1,'#7A5A3D'),
      O(1,1,1.3,.55,'#478C3F'),O(.62,1.35,1.15,.28,'#5DAE52'),O(1.38,1.3,1.2,.28,'#4E9A45'),O(1,.9,1.75,.35,'#5DAE52'),O(.7,1.52,1.1,.045,'#E05D5D'),O(1.42,1.52,1.25,.045,'#E05D5D'),O(1.1,1.2,1.9,.045,'#E05D5D')]; }},
    {id:'flowerbed',n:'花圃',cat:'戶外',w:2,h:1,c:500,m:function(){ var s=[B(0,.1,2,.9,0,.22,'#B08559',{tp:R(3,6,74,28,'#6B4A2E',3)})], cs=['#F28CB1','#F2C14E','#E05D5D','#8E7CC3','#FFFFFF','#F28C28','#F28CB1'];
      [[.25,.35],[.75,.35],[1.25,.35],[1.75,.35],[.5,.68],[1,.68],[1.5,.68]].forEach(function(q,i){ s.push(O(q[0],q[1],.3,.11,'#5DA05A'),O(q[0],q[1],.42,.08,cs[i])); }); return s; }},
    {id:'pond',n:'池塘',cat:'戶外',w:3,h:2,c:1800,m:function(){   // 水是貼地的 F（先畫），石頭圍一圈
      var s=[F(Pa('M14 40 C10 20 34 10 60 12 C88 12 110 18 108 40 C106 62 84 70 60 68 C34 68 16 60 14 40 Z','#6FB7DE','#5A9EC8',1.4)+Pa('M40 34 q8 -3 16 0 M70 50 q8 -3 16 0 M30 52 q6 -2 12 0','','#B9E5F7',1.4)
        +C(78,30,7,'#5DA05A')+Pa('M78 30 L85 27 L84 32 Z','#6FB7DE')+C(44,50,6,'#5DA05A')+C(46,48,2.4,'#F7C3D4')+C(92,46,5,'#5DA05A'))];
      for(var i=0;i<12;i++){ var a=i/12*Math.PI*2; s.push(O(f1((1.5+1.28*Math.cos(a))*100)/100,f1((1+.8*Math.sin(a))*100)/100,.07,i%2?.13:.16,i%3?'#A9A49A':'#BDB6AC')); }
      s.push(Y(2.75,.22,.02,0,.7,'#5DA05A'),Y(2.75,.22,.04,.52,.68,'#7A4E2E'),Y(2.6,.32,.02,0,.58,'#5DA05A'),Y(2.6,.32,.04,.42,.56,'#7A4E2E'),O(1.95,1.15,.05,.05,'#7FB85F'));
      return s; }},
    {id:'bbq',n:'烤肉架',cat:'戶外',w:1,h:1,c:900,m:function(){ var k='#3A3D44';
      return [B(.25,.3,.3,.35,0,.6,k),B(.7,.3,.75,.35,0,.6,k),B(.25,.7,.3,.75,0,.6,k),B(.7,.7,.75,.75,0,.6,k),
        B(.2,.25,.8,.8,.6,.82,'#2A2E35',{tp:Pa('M10 12 V30 M13 12 V30 M16 12 V30 M19 12 V30 M22 12 V30 M25 12 V30 M28 12 V30','','#555',.8)+R(11,15,9,3,'#C0504D',1.5)+R(11,21,9,3,'#C0504D',1.5)+E(26,22,2.6,5,'#F2C14E')}),
        B(.2,.18,.8,.25,.82,1.25,'#2A2E35'),B(.8,.4,.98,.65,.7,.74,'#8A6A4F'),O(.5,.5,1.25,.07,'#E2E2E2'),O(.56,.44,1.42,.06,'#EEEEEE')]; }},
    {id:'seesaw',n:'蹺蹺板',cat:'戶外',w:3,h:1,c:2200,u:40,m:function(){ var k='#3A3D44';   // 支點是三角柱 W
      return [W(1.3,.3,1.7,.7,0,.35,'#E05D5D','y'),B(.05,.38,2.95,.62,.35,.42,'#F2C14E'),B(.08,.4,.25,.6,.42,.46,'#E05D5D'),B(2.75,.4,2.92,.6,.42,.46,'#E05D5D'),
        B(.28,.4,.34,.6,.42,.66,k),B(2.66,.4,2.72,.6,.42,.66,k)]; }},
    {id:'mailbox',n:'信箱',cat:'戶外',w:1,h:1,c:300,m:function(){ return [B(.45,.45,.55,.55,0,.85,'#7A5A3D'),B(.3,.35,.7,.75,.85,1.12,'#D64545',{f:R(25,30,50,10,'#3A2A1E',2)+Tx(50,80,'12','22','#FFFFFF',' font-weight="700"')}),
      W(.3,.35,.7,.75,1.12,1.25,'#B83A3A','y'),B(.7,.5,.74,.54,.95,1.25,'#F2C14E'),B(.7,.54,.74,.66,1.15,1.25,'#F2C14E'),B(.38,.75,.62,.79,1.0,1.08,'#FFFFFF')]; }},
    {id:'streetlamp',n:'路燈',cat:'戶外',w:1,h:1,c:800,lamp:1,m:function(){ var k='#2A2E35';
      return [Y(.5,.5,.16,0,.12,k),Y(.5,.5,.04,.12,2.2,k),B(.36,.36,.64,.64,2.2,2.5,'#FFF3B8',{f:R(0,0,100,100,'none','',k,6)+Ln(50,0,50,100,k,3),rt:R(0,0,100,100,'none','',k,6)+Ln(50,0,50,100,k,3)}),
        W(.32,.32,.68,.68,2.5,2.65,k,'x'),O(.5,.5,2.68,.03,k)]; }},
    {id:'veggie',n:'菜園',cat:'戶外',w:2,h:2,c:700,m:function(){ var s=[B(.05,.05,1.95,1.95,0,.18,'#8A5E3C',{tp:R(5,5,70,70,'#6B4A2E',3)+Pa('M8 28 H72 M8 50 H72','','#5A3E26',1.2)})];
      [.45,1,1.55].forEach(function(x){ s.push(O(x,.45,.3,.16,'#A8D08D'),O(x,.45,.4,.08,'#C6E2B0'));
        s.push(O(x-.08,1.0,.26,.07,'#5DA05A'),O(x+.08,1.0,.27,.07,'#4E9A45'));
        s.push(B(x-.02,1.48,x+.02,1.52,.18,.75,'#C9A27C'),O(x,1.5,.5,.14,'#4E9A45'),O(x+.06,1.62,.5,.04,'#E05D5D'),O(x-.07,1.6,.62,.035,'#E05D5D')); });
      return s; }},
    {id:'tent',n:'帳篷',cat:'戶外',w:2,h:2,c:1600,m:function(){ return [W(.1,.1,1.9,1.9,0,1.3,'#F28C28','y'),W(.6,1.88,1.4,1.92,0,.8,'#3A2A1E','y'),O(1.95,.1,.04,.03,'#888888'),O(.05,1.95,.04,.03,'#888888')]; }},
    {id:'sandbox',n:'沙坑',cat:'戶外',w:2,h:2,c:600,m:function(){ return [B(.05,.05,1.95,1.95,0,.22,'#B08559',{t:'#F1DFAE',tp:R(2,2,76,76,'none',3,'#B08559',4)+nDots(70,70,18,7,['#E2CC90','#FBF0CC'],1.3)}),
      Y(.6,.6,.1,.22,.4,'#E05D5D','#C94A4A'),B(1.2,.6,1.6,.66,.22,.25,'#4F81BD'),B(1.0,1.1,1.5,1.5,.22,.45,'#E6CC8E'),B(1.05,1.15,1.2,1.3,.45,.6,'#E6CC8E'),B(1.3,1.15,1.45,1.3,.45,.6,'#E6CC8E'),
      B(1.36,1.21,1.38,1.23,.6,.78,'#555555'),B(1.38,1.21,1.48,1.23,.7,.77,'#E05D5D')]; }},
    {id:'parkbench',n:'公園長椅',cat:'戶外',w:2,h:1,c:700,m:function(){ var k='#2A2E35', w='#A0704A';
      return [B(.12,.3,.2,.8,0,.42,k),B(1.8,.3,1.88,.8,0,.42,k),B(.05,.35,1.95,.8,.42,.48,w,{tp:Pa('M2 19 H78 M2 25 H78','','#7A5232',1)}),B(.05,.25,1.95,.33,.5,1.0,w,{f:Pa('M0 33 H100 M0 66 H100','','#7A5232',2)}),
        B(.12,.25,.2,.33,.42,.5,k),B(1.8,.25,1.88,.33,.42,.5,k),B(.05,.4,.15,.8,.6,.65,k),B(1.85,.4,1.95,.8,.6,.65,k)]; }},
    {id:'hedge',n:'樹籬',cat:'戶外',w:1,h:1,c:150,m:function(){ var d=nDots(100,100,26,3,['#3E7E3A','#6FB85F'],3);
      return [B(.05,.05,.95,.95,0,.75,'#4E8A45',{t:'#5DA05A',f:d,rt:d,tp:nDots(36,36,12,5,['#4E8A45','#7FC46A'],1.6)})]; }},
    {id:'stones',n:'踏腳石',cat:'戶外',w:1,h:1,c:100,rug:1,m:function(){ return [F(E(12,13,8,6,'#BDB6AC','#9E978D',1)+E(28,23,9,6.5,'#C6C0B7','#9E978D',1)+E(14,32,7,5,'#B5AEA4','#9E978D',1))]; }},
    {id:'birdbath',n:'鳥浴盆',cat:'戶外',w:1,h:1,c:500,m:function(){ var s='#C9CED6';
      return [Y(.5,.5,.22,0,.08,s),Y(.5,.5,.08,.08,.6,s),Y(.5,.5,.32,.6,.72,s,'#8ED2F0'),O(.72,.55,.78,.06,'#8D6E63'),O(.76,.6,.85,.04,'#8D6E63'),O(.79,.63,.85,.015,'#F28C28')]; }},
    {id:'woodpile',n:'柴堆',cat:'戶外',w:1,h:1,c:400,m:function(){ var g='';
      [22,50,78].forEach(function(y,r){ for(var c=0;c<5;c++){ var x=18+c*30+(r%2?15:0); if(x>150) continue; g+=C(x,y,13,'#C89B6D','#7A4E2E',2)+C(x,y,7,'none','#A0784F',1.2)+C(x,y,2,'#A0784F'); } });
      return [B(.1,.3,.9,.9,0,.6,'#8A5E3C',{t:'#A0704A',f:nU(.8,.6,R(0,0,159,100,'#6B4A2E')+g)}),B(.2,.4,.8,.55,.6,.72,'#8A5E3C')]; }},
    {id:'scarecrow',n:'稻草人',cat:'戶外',w:1,h:1,c:600,m:function(){ var b='#4F81BD', st='#E6CC8E';
      return [B(.47,.47,.53,.53,0,1.4,'#8A6A4F'),B(.32,.44,.68,.58,.75,1.15,b,{f:R(20,30,22,20,'#F2C14E',1)+Pa('M20 30 l22 20 M42 30 l-22 20','','#C9A27C',1)+C(70,30,3,'#FFFFFF')+C(70,56,3,'#FFFFFF')}),
        B(.15,.45,.32,.57,.95,1.1,b),B(.68,.45,.85,.57,.95,1.1,b),O(.13,.51,1.02,.04,st),O(.87,.51,1.02,.04,st),O(.78,.51,1.16,.05,'#2A2A2A'),
        O(.5,.51,1.3,.13,'#F1DFAE'),O(.45,.62,1.33,.015,'#3A2A1E'),O(.55,.62,1.33,.015,'#3A2A1E'),Y(.5,.51,.2,1.4,1.43,'#C9A27C'),Y(.5,.51,.11,1.43,1.58,'#C9A27C')]; }}
  ];
  /* ===== 12-01 讀書家具 23 件（類別「讀書」，nw:1＝新到貨；11-29 那批的 nw 拿掉了）。書房、圖書館、數學教室、實驗室用，擺哪裡都可以。
     點一下的反應寫在下面「點家具互動」的 ACTL。 ===== */
  ITEMS=ITEMS.concat([
    {id:'pomo_big',n:'大番茄鐘',cat:'讀書',w:1,h:1,c:600,nw:1,m:function(){ return [Y(.5,.5,.3,0,.12,'#8A6A4F'),O(.5,.5,.5,.34,'#E2553F'),Y(.5,.5,.05,.82,.95,'#3F8A3A'),B(.36,.46,.64,.54,.84,.88,'#5FAE4E'),B(.46,.36,.54,.64,.84,.88,'#5FAE4E')]; }},
    {id:'cal_count',n:'倒數日曆',cat:'讀書',w:1,h:1,c:400,nw:1,m:function(){ return [B(.44,.44,.56,.56,0,.6,'#7A5A3D'),Y(.5,.5,.24,0,.05,'#7A5A3D'),
      B(.12,.4,.88,.5,.6,1.45,'#FFFFFF',{f:nU(.76,.85,R(0,0,nW(.76,.85),26,'#C0504D')+Tx(nW(.76,.85)/2,19,'倒數','15','#fff',' font-weight="700"')+Tx(nW(.76,.85)/2,72,'D-100','24','#333',' font-weight="700"'))})]; }},
    {id:'notewall',n:'便利貼板',cat:'讀書',w:2,h:1,c:500,nw:1,m:function(){ var w=nW(1.9,1.1), o=R(0,0,w,100,'#D8B07A'), cs=['#F6EB6B','#F6B6C6','#9FD6F0','#B6E39B'];
      for(var i=0;i<8;i++) o+=R(f1(8+(i%4)*(w-16)/4),f1(10+Math.floor(i/4)*46+(i%3)*3),f1((w-16)/4-8),30,cs[(i*3)%4],1);
      return legs(.15,.42,1.85,.5,.5,'#7A5A3D',.06).concat([B(.05,.38,1.95,.48,.5,1.6,'#C89B6D',{f:nU(1.9,1.1,o)})]); }},
    {id:'lamp_desk',n:'閱讀燈',cat:'讀書',w:1,h:1,c:250,lamp:1,nw:1,m:function(){ return [Y(.5,.5,.22,0,.06,'#3B4A6B'),B(.47,.47,.53,.53,.06,1.3,'#3B4A6B'),Y(.5,.5,.26,1.25,1.45,'#F2C14E')]; }},
    {id:'bookcart',n:'書車',cat:'讀書',w:2,h:1,c:700,nw:1,m:function(){ return [O(.2,.2,.07,.07,'#333'),O(1.8,.2,.07,.07,'#333'),O(.2,.8,.07,.07,'#333'),O(1.8,.8,.07,.07,'#333')]
      .concat(nPosts(2,1,1,'#6B4C33',.08)).concat([B(.04,.1,1.96,.9,.12,.2,'#8A6A4F'),B(.15,.25,1.85,.75,.2,.5,'#4F81BD',{f:booksFace(1,3)}),B(.04,.1,1.96,.9,.55,.62,'#8A6A4F'),B(.15,.25,1.85,.75,.62,.92,'#C0504D',{f:booksFace(1,5)})]); }},
    {id:'certif',n:'獎狀牆',cat:'讀書',w:2,h:1,c:900,u:50,nw:1,m:function(){ var w=nW(1.9,1.4), fr=function(x,y,ww,hh){ return R(f1(x),y,f1(ww),hh,'#fff',1,'#C9A227',2.4); }, o=R(0,0,w,100,'#EFE6D6');
      [0,1,2].forEach(function(i){ var x=8+i*(w-16)/3; o+=fr(x,8,(w-16)/3-8,38)+star(f1(x+((w-16)/3-8)/2),27,9,'#E2553F'); });
      o+=fr(w*.25,56,w*.5,34)+Ln(f1(w*.3),66,f1(w*.7),66,'#999',1.6)+Ln(f1(w*.3),76,f1(w*.62),76,'#999',1.6);
      return [B(.1,.44,.2,.54,0,.4,'#7A5A3D'),B(1.8,.44,1.9,.54,0,.4,'#7A5A3D'),B(.05,.4,1.95,.5,.4,1.8,'#C89B6D',{f:nU(1.9,1.4,o)})]; }},
    {id:'lib_shelf',n:'圖書館書架',cat:'讀書',w:3,h:1,c:1500,u:20,nw:1,m:function(){ return [B(0,.1,3,.9,0,2.2,'#6B4C33',{f:booksFace(5,7,'#6B4C33')}),B(0,.05,3,.95,2.2,2.28,'#5A3F2A')]; }},
    {id:'lib_desk',n:'閱覽長桌',cat:'讀書',w:3,h:2,c:1600,nw:1,m:function(){ var tp=R(14,34,24,16,'#fff',1,'#C9C2B6',.8)+Ln(26,34,26,50,'#C9C2B6',.8)+R(82,30,24,16,'#fff',1,'#C9C2B6',.8)+Ln(94,30,94,46,'#C9C2B6',.8);
      return legs(.1,.1,2.9,1.9,.72,'#5A3F2A',.1).concat([B(0,0,3,2,.72,.8,'#8A6A4F',{tp:tp}),Y(.8,.5,.05,.8,1.12,'#C9A227'),B(.55,.4,1.05,.6,1.1,1.24,'#2E7D4F'),Y(2.2,.5,.05,.8,1.12,'#C9A227'),B(1.95,.4,2.45,.6,1.1,1.24,'#2E7D4F')]); }},
    {id:'dict',n:'字典架',cat:'讀書',w:1,h:1,c:500,nw:1,m:function(){ return [B(.22,.22,.78,.78,0,.9,'#7A5A3D',{f:nDrawer(2,'#5A3F2A')}),B(.14,.14,.86,.86,.9,1.06,'#C0504D',{tp:R(3,3,34,34,'#F7F4EE')+Ln(20,4,20,36,'#999',1)+Ln(6,12,17,12,'#bbb',.8)+Ln(23,12,34,12,'#bbb',.8)+Ln(6,20,17,20,'#bbb',.8)+Ln(23,20,34,20,'#bbb',.8)})]; }},
    {id:'readnook',n:'閱讀角坐墊',cat:'讀書',w:2,h:2,c:800,nw:1,m:function(){ return [B(.1,.1,1.9,1.9,0,.25,'#8E7CC3'),B(.1,.1,1.9,.45,.25,.8,'#7B68B5'),O(1.45,1.25,.38,.14,'#F2C14E'),B(.5,1.1,.95,1.5,.25,.3,'#4F81BD')]; }},
    {id:'newspaper',n:'報紙架',cat:'讀書',w:1,h:1,c:350,nw:1,m:function(){ return [B(.2,.3,.8,.7,0,1.0,'#8A6A4F',{f:R(8,8,84,36,'#EEE')+Ln(14,18,86,18,'#999',2)+Ln(14,28,70,28,'#999',2)+Ln(14,36,80,36,'#999',2)+R(8,54,84,36,'#EEE')+Ln(14,64,86,64,'#999',2)+Ln(14,74,62,74,'#999',2)})]; }},
    {id:'blackboard',n:'大黑板',cat:'讀書',w:3,h:1,c:1800,u:30,nw:1,m:function(){ var w=nW(2.9,1.3), o=R(0,0,w,100,'#2F4F3A')+Tx(w*.27,32,'(a+b)²','16','#F7F4EE')+Tx(w*.72,32,'△∼△','16','#F7F4EE')+Tx(w*.5,66,'a²+b²=c²','17','#F2E8A0')+R(0,90,w,10,'#8A6A4F')+R(w*.12,84,14,5,'#fff',1);
      return [B(.1,.45,.2,.55,0,1.9,'#8A6A4F'),B(2.8,.45,2.9,.55,0,1.9,'#8A6A4F'),B(.05,.4,2.95,.5,.6,1.9,'#2F4F3A',{f:nU(2.9,1.3,o)})]; }},
    {id:'mdesk',n:'課桌椅',cat:'讀書',w:1,h:1,c:500,nw:1,m:function(){ return legs(.1,.05,.9,.5,.62,'#777',.05).concat([B(.05,0,.95,.55,.62,.68,'#C89B6D',{tp:R(8,4,14,10,'#fff',1)})]).concat(legs(.22,.62,.78,.93,.38,'#777',.05)).concat([B(.2,.6,.8,.95,.38,.44,'#C89B6D'),B(.2,.9,.8,.95,.44,.85,'#C89B6D')]); }},
    {id:'geo_set',n:'幾何模型',cat:'讀書',w:1,h:1,c:450,nw:1,m:function(){ return [B(.1,.1,.9,.9,0,.5,'#C89B6D',{f:nDoors(1,'#9C7550')}),B(.16,.18,.46,.48,.5,.8,'#4F81BD'),Y(.68,.34,.14,.5,.86,'#F2C14E'),O(.45,.7,.62,.12,'#E2553F')]; }},
    {id:'abacus',n:'大算盤',cat:'讀書',w:2,h:1,c:700,nw:1,m:function(){ var w=nW(1.8,.9), o=R(0,0,w,100,'#E9D9B8')+R(0,34,w,5,'#6B4C33');
      for(var i=0;i<11;i++){ var x=f1(10+i*(w-20)/10); o+=Ln(x,4,x,96,'#6B4C33',1.4)+E(x,20,6,5,'#C0504D')+E(x,50+(i%3)*10,6,5,'#8A6A4F')+E(x,72+(i%2)*6,6,5,'#8A6A4F'); }
      return [B(.1,.45,.2,.55,0,1.25,'#6B4C33'),B(1.8,.45,1.9,.55,0,1.25,'#6B4C33'),B(.1,.43,1.9,.57,.35,1.25,'#8A6A4F',{f:nU(1.8,.9,o)})]; }},
    {id:'ruler_set',n:'量角器展示板',cat:'讀書',w:1,h:1,c:400,nw:1,m:function(){ var w=nW(.8,.85), cx=w/2, o=R(0,0,w,100,'#FFFFFF')+Pa('M'+f1(cx-38)+' 82 A38 38 0 0 1 '+f1(cx+38)+' 82 Z','#F6EBB5','#B8912E',2);
      for(var i=0;i<=6;i++){ var a=Math.PI*i/6; o+=Ln(f1(cx-38*Math.cos(a)),f1(82-38*Math.sin(a)),f1(cx-30*Math.cos(a)),f1(82-30*Math.sin(a)),'#8A6A2E',1.4); }
      return [B(.44,.44,.56,.56,0,.6,'#8A6A4F'),Y(.5,.5,.24,0,.05,'#8A6A4F'),B(.1,.42,.9,.52,.6,1.45,'#FFFFFF',{f:nU(.8,.85,o)})]; }},
    {id:'mathposter',n:'公式海報',cat:'讀書',w:2,h:1,c:500,nw:1,m:function(){ var w=nW(1.9,1.2), o=R(0,0,w,100,'#F7F4EE')+R(0,0,w,18,'#4F81BD')+Tx(w/2,13,'公式','12','#fff',' font-weight="700"')
      +Tx(w/2,40,'y = a(x − h)² + k','13','#333')+Tx(w/2,62,'圓周角 = ½ 圓心角','12','#333')+Tx(w/2,84,'面積比 = 相似比²','12','#333');
      return [B(.1,.44,.2,.54,0,.7,'#7A5A3D'),B(1.8,.44,1.9,.54,0,.7,'#7A5A3D'),B(.05,.4,1.95,.5,.7,1.9,'#F7F4EE',{f:nU(1.9,1.2,o)})]; }},
    {id:'labbench',n:'實驗台',cat:'讀書',w:3,h:1,c:1800,u:30,nw:1,m:function(){ return [B(0,0,3,1,0,.85,'#D9DCE0',{f:nDoors(3,'#9AA3AD')}),B(0,0,3,1,.85,.92,'#2B2F36'),
      Y(.45,.5,.12,.92,1.2,'#9FD6F0'),Y(.9,.4,.09,.92,1.25,'#F6B6C6'),O(1.55,.5,1.05,.13,'#B6E39B'),Y(1.55,.5,.04,1.12,1.36,'#DDEEF5'),Y(2.25,.5,.05,.92,1.15,'#777'),Y(2.25,.5,.03,1.15,1.22,'#F2A93B'),B(2.62,.42,2.67,.47,.92,1.55,'#555'),B(2.45,.4,2.85,.52,1.4,1.44,'#555')]; }},
    {id:'fumehood',n:'抽風櫥',cat:'讀書',w:2,h:1,c:2200,u:40,nw:1,m:function(){ return [B(0,0,2,1,0,.9,'#D9DCE0',{f:nDoors(2,'#9AA3AD')}),B(0,0,2,1,.9,2.2,'#EEF2F5',{f:R(8,8,84,72,'#BFE3F2',2,'#7FA8BA',2)+R(8,84,84,8,'#9AA3AD')+Ln(14,20,40,50,'#fff',2)}),B(0,0,2,1,2.2,2.5,'#C5CCD3')]; }},
    {id:'skeleton',n:'骨骼模型',cat:'讀書',w:1,h:1,c:900,nw:1,m:function(){ var bn='#F4F0E4';
      return [Y(.5,.5,.25,0,.05,'#555'),B(.48,.48,.52,.52,.05,.5,'#555'),B(.38,.47,.44,.53,.5,1.0,bn),B(.56,.47,.62,.53,.5,1.0,bn),B(.34,.44,.66,.56,1.0,1.1,bn),B(.47,.47,.53,.53,1.1,1.62,bn),
        B(.33,.42,.67,.58,1.25,1.55,bn,{f:Ln(10,20,90,20,'#B8B0A0',3)+Ln(10,45,90,45,'#B8B0A0',3)+Ln(10,70,90,70,'#B8B0A0',3)}),B(.24,.47,.29,.53,1.0,1.55,bn),B(.71,.47,.76,.53,1.0,1.55,bn),O(.5,.5,1.76,.13,bn)]; }},
    {id:'eyewash',n:'緊急沖眼器',cat:'讀書',w:1,h:1,c:300,nw:1,m:function(){ return [Y(.5,.5,.18,0,.05,'#2E9E5B'),Y(.5,.5,.05,.05,1.1,'#2E9E5B'),Y(.5,.5,.22,1.1,1.2,'#2E9E5B'),B(.28,.72,.72,.78,.2,.75,'#2E9E5B',{f:Tx(50,62,'沖眼','30','#fff',' font-weight="700"')})]; }},
    {id:'planet',n:'太陽系模型',cat:'讀書',w:2,h:2,c:1500,u:20,nw:1,m:function(){ return [Y(1,1,.5,0,.1,'#3B4A6B'),B(.97,.97,1.03,1.03,.1,1.0,'#888'),O(1,1,1.12,.22,'#F6B23C'),O(.4,1,1.1,.07,'#B5654A'),O(1.62,1,1.1,.09,'#4F81BD'),O(1,.38,1.1,.13,'#E0B87A'),O(1,1.66,1.1,.08,'#C0504D')]; }},
    {id:'magnet',n:'電磁實驗架',cat:'讀書',w:1,h:1,c:600,nw:1,m:function(){ return [B(.1,.2,.9,.8,0,.12,'#8A6A4F'),Y(.34,.5,.12,.12,.5,'#C97A2C'),B(.32,.48,.36,.52,.5,.66,'#999'),Y(.7,.5,.1,.12,.42,'#2B2F36'),Y(.7,.5,.05,.42,.46,'#C9A227'),B(.45,.47,.6,.53,.12,.16,'#C0504D')]; }},
    // ==== 12-01 家具擴充到 400 件（他：「擴充到400件」）：A 臥室客廳、B 廚房浴室電器燈、C 讀書興趣裝飾、D 植物戶外店面寵物季節 ====
    // ---- A 組 ----
{id:'a_bed_canopy',n:'四柱床',cat:'床',w:2,h:3,c:3600,u:60,nw:1,m:function(){ var wd='#7A5538', wl='#B98B5E', pk='#E9B8C8', pk2='#F4A9C2', fb='#F7E3EA', gd='#E2C25A', s=[a_sh(1.03,1.53,.98,1.46)];
      var head=a_fu(1.7,1.15,function(W){ var a=W*.1, b=W*.9; return Pa('M'+f1(a)+' 96 V40 Q'+f1(W/2)+' -2 '+f1(b)+' 40 V96 Z',shade(wl,1.12),wd,3)+Pa('M'+f1(a+12)+' 88 V44 Q'+f1(W/2)+' 12 '+f1(b-12)+' 44 V88 Z','none',wd,1.8)+nHeart(W/2,46,12,pk2)+nHeart(W/2,46,6,'#FBE6EF')+C(f1(a+24),66,3,gd)+C(f1(b-24),66,3,gd); });
      var foot=a_fu(1.7,.52,function(W){ return R(W*.05,14,W*.9,72,shade(wl,1.1),5,wd,5)+R(W*.11,30,W*.78,40,'none',4,wd,3)+nHeart(W/2,50,14,pk2)+C(W*.22,50,5,gd)+C(W*.78,50,5,gd); });
      var val=function(L){ return a_fu(L,.28,function(W){ return R(0,0,W,30,wd)+R(0,30,W,40,fb)+R(0,70,W,30,'#FFFFFF')+a_dots(0,W,72,Math.round(L*9),11,'#FFFFFF')+R(0,40,W,5,pk2); }); };
      s.push(B(.15,.15,1.85,2.85,.1,.32,wl,{rt:a_fu(2.7,.22,function(W){ return R(W*.015,14,W*.97,44,'none',6,wd,8)+R(0,68,W,32,wd); }),f:a_fu(1.7,.22,function(W){ return R(0,68,W,32,wd); })}),
        B(.15,0,1.85,.15,.1,1.25,wl,{f:head}),B(.15,0,1.85,.15,1.25,1.31,wd),
        B(.15,0,1.85,.13,1.31,1.92,fb,{f:a_fu(1.7,.61,function(W){ var o=''; for(var x=W/10;x<W;x+=W/10) o+=Ln(f1(x),0,f1(x),100,shade(fb,.86),2.4); return o+Pa('M'+f1(W/2-22)+' 30 L'+f1(W/2)+' 40 L'+f1(W/2-22)+' 50 Z M'+f1(W/2+22)+' 30 L'+f1(W/2)+' 40 L'+f1(W/2+22)+' 50 Z',pk2)+C(W/2,40,5,shade(pk2,.85))+Pa('M'+f1(W/2-3)+' 44 l-8 26 M'+f1(W/2+3)+' 44 l8 26','',pk2,3); })}),
        B(.15,0,1.85,.13,1.92,2.2,fb,{f:val(1.7)}),
        B(.15,.15,1.85,2.85,.32,.48,'#F7F4EE'),
        B(.15,1.1,1.85,2.85,.36,.57,pk,{tp:[[20,64],[42,72],[62,62],[30,86],[54,94],[16,104],[40,110],[64,104]].map(function(p,i){ return nHeart(p[0],p[1],4.4,i%2?'#F7D3DF':'#FFFFFF'); }).join('')+Pa('M8 78 q32 -5 64 0 M8 98 q32 -5 64 0','','#F7D3DF',1.2),rt:a_fu(1.75,.21,function(W){ return R(0,58,W,42,pk2); })}),
        B(.15,1.1,1.85,1.34,.57,.61,'#FFFFFF',{tp:a_dots(6,74,52.6,9,1.6,pk2)}),
        B(.15,2.86,1.85,2.98,.1,.62,wl,{f:foot}),B(.15,2.86,1.85,2.98,.62,.67,wd),B(.15,2.87,1.85,2.98,1.92,2.2,fb,{f:val(1.7)}),
        B(1.87,.13,1.99,2.87,1.92,2.2,fb,{rt:val(2.74)}),B(.01,.13,.13,2.87,1.92,2.2,fb));
      s=s.concat(a_pil(.26,.22,.96,.62,.48,'#FFFFFF'),a_pil(1.04,.22,1.74,.62,.48,'#FFFFFF'),[B(.78,.64,1.22,.76,.48,.74,pk2,{f:a_fu(.44,.26,function(W){ return nHeart(W/2,52,30,'#FFFFFF'); })}),a_book(1.18,1.85,1.58,2.2,.57,'#7FA5C9')]);
      [[.07,.07],[1.93,.07],[.07,2.93],[1.93,2.93]].forEach(function(p){ s.push(B(p[0]-.06,p[1]-.06,p[0]+.06,p[1]+.06,0,.36,wd),Y(p[0],p[1],.045,.36,2.2,wl),Y(p[0],p[1],.045,1.0,1.07,gd),O(p[0],p[1],2.25,.045,gd)); });
      return s; }},
    {id:'a_bed_car',n:'賽車床',cat:'床',w:2,h:3,c:3200,u:50,nw:1,m:function(){ var r='#D9453A', k='#2B2F36', yl='#F2C14E', ck='';
      for(var i=0;i<8;i++) for(var j=0;j<5;j++) ck+=R(f1(6.4+i*8.4),f1(44+j*8.8),8.4,8.8,(i+j)%2?k:'#FFFFFF');
      var side=a_fu(3,.34,function(W){ return [.18,.8].map(function(p){ var x=W*p; return C(f1(x),56,46,shade(r,.7))+C(f1(x),58,40,k)+C(f1(x),58,22,'#C9CED6')+C(f1(x),58,8,'#7A808A'); }).join('')+R(W*.3,14,W*.4,14,'#FFFFFF',5)+C(W*.49,56,28,'#FFFFFF',k,4)+Tx(W*.49,72,'7','44',r,' font-weight="800"')+R(W*.3,84,W*.4,8,yl,3); });
      var front=a_fu(2,.34,function(W){ var o=R(W*.32,20,W*.36,50,k,8); for(var i=1;i<6;i++) o+=Ln(f1(W*.32+i*W*.06),26,f1(W*.32+i*W*.06),64,'#5A606B',5); return o+C(W*.13,42,20,'#FFF3C4',k,5)+C(W*.87,42,20,'#FFF3C4',k,5)+R(W*.4,76,W*.2,20,'#FFFFFF',3,k,2)+Tx(W/2,93,'A-07','17',k,' font-weight="700"'); });
      return [a_sh(1.03,1.53,.98,1.46),B(.06,.06,1.94,2.94,0,.06,k),
        B(0,0,2,3,.06,.4,r,{rt:side,f:front}),
        B(0,0,2,.4,.4,.84,r,{f:a_fu(2,.44,function(W){ var o=R(0,26,W,48,k); for(var i=0;i<6;i++) o+=R(f1(W*.04+i*14),f1(26+(i%2)*24),14,24,'#FFFFFF')+R(f1(W*.96-14-i*14),f1(26+(i%2)*24),14,24,'#FFFFFF'); return o+Tx(W/2,61,'RACING','30','#FFFFFF',' font-weight="800" letter-spacing="3"'); }),rt:R(18,34,64,22,yl,3),tp:R(30,0,6,16,'#FFFFFF')+R(44,0,6,16,'#FFFFFF')}),
        B(.3,.1,.42,.22,.84,1.04,k),B(1.58,.1,1.7,.22,.84,1.04,k),B(.04,0,1.96,.34,1.04,1.12,k,{tp:R(2,1,76,3,r)+R(30,0,6,13.6,'#FFFFFF')+R(44,0,6,13.6,'#FFFFFF'),f:R(0,0,100,40,r)}),
        B(0,.4,.16,2.2,.4,.6,r),B(1.84,.4,2,2.2,.4,.6,r,{rt:a_fu(1.8,.2,function(W){ return R(0,34,W,28,'#FFFFFF'); })}),
        B(0,2.2,2,3,.4,.6,r,{tp:R(30,88,6,32,'#FFFFFF')+R(44,88,6,32,'#FFFFFF')+R(8,96,14,3,'#8E2A22',1.5)+R(8,102,14,3,'#8E2A22',1.5)+R(58,96,14,3,'#8E2A22',1.5)+R(58,102,14,3,'#8E2A22',1.5)+C(40,113,4.5,yl),f:a_fu(2,.2,function(W){ return R(0,66,W,34,shade(r,.72)); }),rt:a_fu(.8,.2,function(W){ return R(0,34,W,28,'#FFFFFF'); })}),
        B(.32,2.2,1.68,2.25,.6,.8,'#9CD0DF',{op:.75,f:a_glint(4,8,92,80,6)}),
        B(.16,.4,1.84,2.2,.4,.52,'#F7F4EE'),
        B(.16,1.1,1.84,2.2,.43,.58,'#FFFFFF',{tp:ck}),B(.16,1.1,1.84,1.3,.58,.62,r),
        B(.36,.46,1.64,.86,.52,.63,'#FFFFFF'),B(.4,.5,1.6,.82,.63,.66,'#F4F6F8',{tp:Tx(40,28,'★','9',yl)}),
        O(1.4,1.78,.73,.13,yl),B(1.31,1.88,1.52,1.92,.68,.78,k),B(1.38,1.7,1.42,1.9,.84,.86,r)]; }},
    {id:'a_bed_hut',n:'小木屋床',cat:'床',w:2,h:3,c:3800,u:70,nw:1,m:function(){ var lg='#B88A5A', dk='#7A5A3D', rf='#C0583F', s=[a_sh(1.03,1.53,.98,1.46)], plaid=a_ging(6,44,68,70,7,'#5E8C5A','#C0583F');
      var logs=function(L,H){ return a_fu(L,H,function(W){ var o=''; for(var y=100/3;y<99;y+=100/3) o+=Ln(0,f1(y),W,f1(y),dk,5); return o+C(12,16,11,'#D9B07A',dk,3)+C(12,50,11,'#D9B07A',dk,3)+C(12,84,11,'#D9B07A',dk,3)+C(W-12,16,11,'#D9B07A',dk,3)+C(W-12,50,11,'#D9B07A',dk,3)+C(W-12,84,11,'#D9B07A',dk,3); }); };
      s.push(B(.15,.15,1.85,2.85,0,.3,lg,{f:logs(1.7,.3),rt:a_fu(2.7,.3,function(W){ return Ln(0,50,W,50,dk,6)+E(W*.3,28,16,8,'none',dk,3)+E(W*.7,72,14,7,'none',dk,3); })}),
        B(.15,0,1.85,.14,0,1.62,lg,{f:a_fu(1.7,1.62,function(W){ var o=''; for(var y=8;y<99;y+=10) o+=Ln(0,y,W,y,dk,2); return o+C(W/2,34,17,'#BFE3F2',dk,3.4)+Ln(W/2,17,W/2,51,dk,2.6)+Ln(W/2-17,34,W/2+17,34,dk,2.6)+Pa('M'+f1(W/2-17)+' 34 Q'+f1(W/2-8)+' 26 '+f1(W/2-3)+' 17','#F4E3B5')+Pa('M'+f1(W/2+17)+' 34 Q'+f1(W/2+8)+' 26 '+f1(W/2+3)+' 17','#F4E3B5')+R(W/2-22,52,44,5,dk,2); })}));
      [[.08,.08],[1.92,.08],[.08,2.92],[1.92,2.92]].forEach(function(p){ s.push(Y(p[0],p[1],.06,0,1.75,lg,'#D9B07A')); });
      s.push(B(0,1.2,.16,2.86,1.65,1.75,dk),B(1.84,1.2,2,2.86,1.65,1.75,dk),
        B(.14,2.87,1.86,2.97,1.45,1.65,'#F4E9D2',{f:a_fu(1.72,.2,function(W){ var o='', cs=['#E05D5D','#F2C14E','#4F9AC8','#7FBF7A']; for(var i=0;i<11;i++){ var x=W*(i+.5)/11; o+=Pa('M'+f1(x-34)+' 4 L'+f1(x+34)+' 4 L'+f1(x)+' 96 Z',cs[i%4]); } return R(0,0,W,8,dk)+o; })}),
        B(.14,2.87,1.86,2.97,1.65,1.75,dk),B(.97,2.88,1.03,2.96,1.75,2.3,dk),O(1,2.92,2.34,.03,'#F2C14E'),
        W(0,0,2,1.2,1.75,2.5,rf,'y'),
        B(.15,.15,1.85,2.85,.3,.46,'#FFFDF5'),
        B(.15,1.1,1.85,2.85,.33,.56,'#5E8C5A',{tp:plaid,rt:a_fu(1.75,.23,function(W){ return R(0,20,W,14,'#C0583F',0,'','',' opacity=".6"')+R(0,62,W,14,'#C0583F',0,'','',' opacity=".6"'); })}),
        B(.15,1.1,1.85,1.32,.56,.6,'#F4E9D2'));
      s=s.concat(a_pil(.26,.22,.96,.62,.46,'#FFFFFF'),a_pil(1.04,.22,1.74,.62,.46,'#F4E9D2'));
      s.push(O(1.44,2.3,.69,.12,'#C98E5A'),O(1.46,2.32,.88,.085,'#C98E5A'),O(1.405,2.29,.95,.03,'#A9714A'),O(1.515,2.29,.95,.03,'#A9714A'),O(1.47,2.37,.86,.03,'#EBCDA4'),
        Y(1.6,1.75,.05,.6,.68,'#F2C14E','#FFE9A8'),Y(1.6,1.75,.03,.68,.72,'#7A5A3D'));
      return s; }},
    {id:'a_bed_boat',n:'帆船床',cat:'床',w:2,h:3,c:3400,u:60,nw:1,m:function(){ var nv='#2F4C7A', wd='#C9A27A', rd='#D9453A', s=[a_sh(1.03,1.5,.98,1.46)];
      var anchor=function(cx,cy,sc,c){ return Pa('M'+f1(cx)+' '+f1(cy-30*sc)+' V'+f1(cy+28*sc)+' M'+f1(cx-26*sc)+' '+f1(cy+6*sc)+' Q'+f1(cx-24*sc)+' '+f1(cy+30*sc)+' '+f1(cx)+' '+f1(cy+30*sc)+' Q'+f1(cx+24*sc)+' '+f1(cy+30*sc)+' '+f1(cx+26*sc)+' '+f1(cy+6*sc)+' M'+f1(cx-14*sc)+' '+f1(cy-16*sc)+' H'+f1(cx+14*sc),'',c,f1(6*sc))+C(f1(cx),f1(cy-36*sc),f1(7*sc),'none',c,f1(4*sc)); };
      s.push(B(0,0,2,2.3,0,.36,nv,{rt:a_fu(2.3,.36,function(W){ return R(0,14,W,13,'#FFFFFF')+R(0,78,W,22,rd)+[.2,.45,.7].map(function(p){ return C(f1(W*p),52,15,'#BFE3F2','#E2C25A',6); }).join(''); })}),
        B(.15,2.3,1.85,2.7,0,.5,nv,{t:wd,tp:Pa('M6 96 H74 M6 100 H74 M6 104 H74','','#A27D4E',.8),f:a_fu(1.7,.5,function(W){ return R(0,10,W,10,'#FFFFFF')+R(0,84,W,16,rd)+anchor(W/2,48,1,'#E2C25A'); }),rt:a_fu(.4,.5,function(W){ return R(0,10,W,10,'#FFFFFF')+R(0,84,W,16,rd); })}),
        B(.45,2.7,1.55,2.96,0,.62,nv,{t:wd,tp:Pa('M18 110 H62 M18 114 H62','','#A27D4E',.8),f:a_fu(1.1,.62,function(W){ return R(0,8,W,9,'#FFFFFF')+R(0,86,W,14,rd)+star(W/2,46,20,'#F2C14E')+Tx(W/2,76,'SEA','18','#FFFFFF',' font-weight="800" letter-spacing="2"'); }),rt:a_fu(.26,.62,function(W){ return R(0,8,W,9,'#FFFFFF')+R(0,86,W,14,rd); })}),
        B(0,.1,.12,2.3,.36,.6,wd),B(1.88,.1,2,2.3,.36,.6,wd,{rt:a_fu(2.2,.24,function(W){ return C(W*.55,50,46,rd)+C(W*.55,50,24,wd)+Pa('M'+f1(W*.55-46)+' 50 H'+f1(W*.55-24)+' M'+f1(W*.55+24)+' 50 H'+f1(W*.55+46),'','#FFFFFF',14)+Ln(W*.04,26,W*.4,26,'#8A6A4F',4)+Ln(W*.7,26,W*.96,26,'#8A6A4F',4); })}),
        B(0,0,2,.1,.36,.78,nv,{f:a_fu(2,.42,function(W){ return R(0,14,W,12,'#FFFFFF')+C(W/2,58,24,'none','#E2C25A',7)+[0,1,2,3,4,5,6,7].map(function(i){ var a=i*Math.PI/4; return Ln(f1(W/2),58,f1(W/2+Math.cos(a)*36),f1(58+Math.sin(a)*36),'#E2C25A',6); }).join(''); })}),
        B(.12,.1,1.88,2.3,.36,.5,'#FFFDF5'),
        B(.12,1.05,1.88,2.3,.4,.58,'#7FB8DB',{tp:Pa('M8 56 q8 -6 16 0 t16 0 t16 0 t16 0 M8 70 q8 -6 16 0 t16 0 t16 0 t16 0 M8 84 q8 -6 16 0 t16 0 t16 0 t16 0','','#E6F4FA',1.6)+a_fish(30,77,.9,'#F2A65A')+a_fish(56,63,.8,'#F2C14E',1),rt:a_fu(1.25,.22,function(W){ return R(0,60,W,40,'#5C9CC4'); })}),
        B(.12,1.05,1.88,1.27,.58,.62,'#FFFFFF',{tp:R(4.8,44,70.4,2.2,nv)+R(4.8,48.4,70.4,2.2,nv)}));
      s=s.concat(a_pil(.22,.18,.9,.58,.5,'#FFFFFF'),a_pil(1.1,.18,1.78,.58,.5,'#FFFFFF'));
      s.push(Y(1,.56,.045,.5,2.48,'#8A6A4F'),W(.97,.12,1.03,1.0,1.0,2.36,'#FFFDF5','x'),B(1.0,.56,1.04,.84,2.26,2.4,rd),
        B(1.25,1.7,1.6,2.0,.58,.6,'#F2DFB4',{tp:Pa('M54 72 l6 6 M60 72 l-6 6','',rd,1.2)+Pa('M52 70 q4 2 8 0','','#A27D4E',.8,' stroke-dasharray="1.5 1.5"')}));
      return s; }},
    {id:'a_bed_drawer',n:'抽屜收納床',cat:'床',w:2,h:3,c:2800,u:40,nw:1,m:function(){ var wl='#D9B98A', wd='#A27D4E', hd='#5B4636', s=[a_sh(1.03,1.53,.98,1.46)];
      var drw=function(L,H,n){ return a_fu(L,H,function(W){ var o='', w=W/n; for(var i=0;i<n;i++){ var x=i*w; o+=R(f1(x+10),12,f1(w-20),76,shade(wl,1.07),6,wd,4)+R(f1(x+w/2-34),40,68,12,hd,6); } return o; }); };
      var cub=a_fu(2,.78,function(W){ var o=R(10,12,W/2-20,74,'#6B4C33',4)+R(W/2+10,12,W/2-20,74,'#6B4C33',4)+R(W/2-6,6,12,88,wd), x=16, cs=['#C0504D','#4F81BD','#9BBB59','#F2C14E','#8064A2','#4BACC6'];
        for(var i=0;i<9;i++){ var bw=8+(i*7)%5, bh=50+(i*13)%22; o+=R(x,86-bh,bw,bh,cs[i%6],1); x+=bw+1; } o+=Pa('M'+f1(x+2)+' 86 L'+f1(x+20)+' 40 L'+f1(x+28)+' 44 L'+f1(x+12)+' 86 Z','#E07A5F');
        return o+R(W/2+22,58,44,28,'#F4E9D2',2)+R(W/2+70,46,28,40,'#E8A33C',2)+C(W*.86,62,14,'#7FAE5A')+R(W*.86-7,70,14,16,'#C9784E',2); });
      s.push(B(.04,.04,1.96,2.96,0,.05,'#8A6A4F'),
        B(0,0,2,3,.05,.42,wl,{f:drw(2,.37,2),rt:drw(3,.37,3)}),
        B(0,0,2,.32,.42,1.2,wl,{f:cub,rt:a_fu(.32,.78,function(W){ return a_grain(W,100,wd,4,2); })}),B(0,0,2,.32,1.2,1.25,wd),
        B(.06,.32,1.94,2.94,.42,.58,'#FFFDF5'),
        B(.06,1.1,1.94,2.94,.46,.66,'#8AB6A0',{tp:a_tp(.06,1.1,nDots(72,72,22,3,['#FFFFFF','#E6F2EA'],1.8)),rt:a_fu(1.84,.2,function(W){ return R(0,62,W,38,'#6E9C86'); })}),
        B(.06,1.1,1.94,1.32,.66,.7,'#FFFFFF'));
      s=s.concat(a_pil(.2,.38,.94,.78,.58,'#FFFFFF'),a_pil(1.06,.38,1.8,.78,.58,'#F2C14E'),
        [B(.25,.08,.45,.22,1.25,1.42,'#E05D5D',{f:C(50,52,34,'#FFFFFF')+Ln(50,52,50,30,hd,6)+Ln(50,52,66,58,hd,6)}),O(.29,.15,1.45,.035,'#E2C25A'),O(.41,.15,1.45,.035,'#E2C25A')],
        a_plant(1.6,.16,1.25,1.1,'#FFFFFF','#6FAE5A'),[a_book(1.0,.06,1.35,.26,1.25,'#4F81BD',.06),a_book(1.03,.07,1.32,.25,1.31,'#F2C14E',.05)]);
      return s; }},
    {id:'a_bed_iron',n:'鐵藝床',cat:'床',w:2,h:3,c:2600,nw:1,m:function(){ var k='#3B3F4A', br='#D9B24A', rs='#D99A8C', s=[a_sh(1.03,1.53,.98,1.46)];
      s.push(B(.105,.11,1.895,2.89,.22,.32,k),
        Y(.06,.06,.045,0,1.4,k),Y(1.94,.06,.045,0,1.4,k),O(.06,.06,1.45,.045,br),O(1.94,.06,1.45,.045,br),
        B(.105,.04,1.895,.08,.62,.68,k),B(.105,.04,1.895,.08,1.24,1.31,k),B(.975,.08,1.025,.11,.62,1.24,br),
        Y(.06,2.94,.045,0,.86,k),Y(1.94,2.94,.045,0,.86,k),O(.06,2.94,.91,.045,br),O(1.94,2.94,.91,.045,br),
        B(.105,2.92,1.895,2.96,.32,.37,k),B(.105,2.92,1.895,2.96,.74,.8,k));
      [.3,.55,.78].forEach(function(x){ s.push(B(x-.015,.08,x+.015,.11,.62,1.24,k),B(2-x-.015,.08,2-x+.015,.11,.62,1.24,k)); });
      [.4,.73,1.0,1.27,1.6].forEach(function(x){ s.push(B(x-.015,2.89,x+.015,2.92,.37,.74,k)); });
      s.push(B(.105,.11,1.895,2.89,.32,.5,'#F4F0E8'),
        B(.105,1.0,1.895,2.89,.36,.59,rs,{tp:a_tp(.1,1.0,Pa('M0 0 L36 36 L72 0 M0 36 L36 72 L72 36 M36 0 L72 36 M0 36 L36 0','','#C47E70',1.1,' stroke-dasharray="2 1.6"'))+a_dots(10,70,58,5,1.6,'#F4F0E8')+a_dots(10,70,94,5,1.6,'#F4F0E8'),rt:a_fu(1.89,.23,function(W){ return R(0,56,W,44,'#FFFFFF')+a_dots(0,W,58,24,16,'#FFFFFF'); })}),
        B(.105,1.0,1.895,1.24,.59,.63,'#FFFFFF',{tp:a_dots(6,74,49.6,10,1.4,rs)}));
      s=s.concat(a_pil(.2,.16,.94,.56,.5,'#FFFFFF'),a_pil(1.06,.16,1.8,.56,.5,'#FFFFFF'),[B(.7,.58,1.3,.7,.5,.76,'#F4F0E8',{f:a_fu(.6,.26,function(W){ return R(4,4,W-8,92,'none',6,rs,5)+C(W/2,50,16,rs); })})]);
      s.push(O(1.35,2.2,.68,.13,'#A3A3AD'),O(1.38,2.25,.72,.08,'#A3A3AD'),B(1.33,2.2,1.36,2.23,.77,.81,'#8A8A94'),B(1.4,2.2,1.43,2.23,.77,.81,'#8A8A94'),B(1.1,2.25,1.22,2.29,.59,.63,'#8A8A94'),a_book(.4,2.2,.8,2.55,.59,'#5E8C7A'));
      return s; }},
    {id:'a_bed_baby',n:'嬰兒床',cat:'床',w:1,h:2,c:1800,nw:1,m:function(){ var wh='#F4EFE6', mt='#BFE3D4', yl='#FFE9A8', pk='#F4A9C2', s=[a_sh(.52,1.03,.48,.98)];
      [[.06,.06],[.94,.06],[.06,1.94],[.94,1.94]].forEach(function(p,i){ s.push(Y(p[0],p[1],.04,0,i===1?1.62:1.05,wh,'#FFFFFF')); });
      s.push(O(.06,1.94,1.09,.04,yl),O(.94,1.94,1.09,.04,yl),
        B(.1,.1,.9,1.9,.06,.3,wh,{f:a_fu(.8,.24,function(W){ return R(10,14,W-20,72,'none',6,'#C9BFA8',5)+C(W/2,50,12,pk); }),rt:a_fu(1.8,.24,function(W){ return R(10,14,W/2-16,72,'none',6,'#C9BFA8',5)+R(W/2+6,14,W/2-16,72,'none',6,'#C9BFA8',5)+C(W/4,50,12,pk)+C(W*.75,50,12,pk); })}),
        B(.1,.02,.9,.1,.06,1.0,wh,{f:a_fu(.8,.94,function(W){ var y=50; return Pa('M'+f1(W*.18)+' '+y+' A'+f1(W*.32)+' '+f1(W*.32)+' 0 0 1 '+f1(W*.82)+' '+y,'',pk,7)+Pa('M'+f1(W*.26)+' '+y+' A'+f1(W*.24)+' '+f1(W*.24)+' 0 0 1 '+f1(W*.74)+' '+y,'',yl,7)+Pa('M'+f1(W*.34)+' '+y+' A'+f1(W*.16)+' '+f1(W*.16)+' 0 0 1 '+f1(W*.66)+' '+y,'',mt,7)+E(W*.22,53,10,6,'#FFFFFF','#DDD6C8',1.4)+E(W*.78,53,10,6,'#FFFFFF','#DDD6C8',1.4); })}),
        B(.1,.1,.9,1.9,.3,.42,'#FFFFFF'),
        B(.1,.86,.9,1.9,.33,.48,mt,{tp:[[12,44],[28,52],[18,64],[30,72]].map(function(p){ return star(p[0],p[1],3.4,'#FFFFFF'); }).join('')+Pa('M6 58 q14 -4 28 0','','#9FD0BC',1)}),
        B(.1,.86,.9,1.04,.48,.51,'#FFFFFF'),
        B(.25,.16,.75,.44,.42,.52,'#FFFFFF'),B(.28,.19,.72,.41,.52,.54,'#FFF8EC'),
        B(.1,1.9,.9,1.98,.3,.42,wh),B(.1,1.96,.9,1.98,.9,.98,wh),
        B(.92,.1,.98,1.9,.3,.42,wh),B(.955,.1,.98,1.9,.9,.98,wh),B(.02,.1,.08,1.9,.9,.98,wh));
      [.3,.5,.7].forEach(function(x){ s.push(B(x-.02,1.92,x+.02,1.96,.42,.9,wh)); });
      [.32,.6,.88,1.16,1.44,1.72].forEach(function(y){ s.push(B(.925,y-.02,.955,y+.02,.42,.9,wh)); });
      s.push(B(.5,.04,.9,.08,1.56,1.6,wh),B(.575,.055,.585,.065,1.38,1.56,'#C9BFA8'),B(.715,.055,.725,.065,1.44,1.56,'#C9BFA8'),B(.835,.055,.845,.065,1.34,1.56,'#C9BFA8'),
        O(.58,.06,1.34,.04,'#F2A65A'),O(.72,.06,1.4,.04,'#8FC1E3'),O(.84,.06,1.3,.04,pk),
        O(.62,1.42,.59,.1,'#E8C9A0'),O(.62,1.44,.74,.075,'#E8C9A0'),O(.575,1.42,.81,.028,'#D9AE80'),O(.665,1.42,.81,.028,'#D9AE80'));
      return s; }},
    {id:'a_bed_camp',n:'行軍床',cat:'床',w:1,h:3,c:900,nw:1,m:function(){ var cv='#6F8F5E', dk='#4F6B42', wd='#8A6A4F', mt='#5E5A52', s=[a_sh(.52,1.52,.46,1.44)];
      [.3,1.5,2.7].forEach(function(y){ s.push(B(.07,y-.03,.13,y+.03,0,.36,mt),B(.87,y-.03,.93,y+.03,0,.36,mt)); });
      s.push(B(.06,.12,.14,2.88,.36,.44,wd),B(.86,.12,.94,2.88,.36,.44,wd,{rt:a_fu(2.76,.08,function(W){ return a_grain(W,100,'#5B4636',1,12); })}),
        B(.06,.06,.94,.12,.36,.44,wd),B(.06,2.88,.94,2.94,.36,.44,wd),
        B(.14,.12,.86,2.88,.34,.42,cv,{tp:R(8,7,24,101,'none',1,dk,1,' stroke-dasharray="2.4 1.6"')+R(6,40,28,3,dk)+R(6,80,28,3,dk)+a_dots(8,32,6,4,.9,'#C9B48A')}),
        B(.2,.18,.8,.5,.42,.72,'#D9773A',{f:a_fu(.6,.3,function(W){ return C(W/2,50,46,'#E8925A','#A9542A',5)+Pa('M'+f1(W/2)+' 50 m0 -8 a8 8 0 1 1 -8 8 a16 16 0 1 1 16 -16 a26 26 0 1 1 -26 26','','#A9542A',4)+R(W*.12,0,10,100,dk)+R(W*.84,0,10,100,dk); }),tp:R(11,7,3,13,dk)+R(26,7,3,13,dk)}),
        B(.2,2.25,.8,2.75,.42,.52,'#C9B48A',{tp:R(8,92,24,2.4,'#A3442E')+R(8,104,24,2.4,'#A3442E'),f:a_fu(.6,.1,function(W){ return R(0,40,W,22,'#A3442E'); })}),
        Y(.66,1.5,.075,.42,.58,'#5F7A4A','#4F6B42'),Y(.66,1.5,.03,.58,.62,'#3A3F47'),
        B(.28,1.12,.36,1.4,.42,.47,'#3A3F47',{f:C(50,50,30,'#FFF3C4')}),
        a_book(.24,1.72,.56,2.02,.42,'#B5654A'));
      return s; }},
    {id:'a_bed_soft',n:'軟包皮床',cat:'床',w:2,h:3,c:4200,u:80,nw:1,m:function(){ var up='#BFA58A', ud=shade(up,.78), lv='#8C7A9E', mu='#D9B45A', s=[a_sh(1.03,1.53,.98,1.46)];
      [[0,.2],[1.92,.2],[0,2.82],[1.92,2.82]].forEach(function(p){ s.push(B(p[0],p[1],p[0]+.08,p[1]+.1,0,.12,'#5B4636')); });
      s.push(B(.08,.15,1.92,2.94,.1,.34,up,{f:a_fu(1.84,.24,function(W){ return R(W*.015,14,W*.97,72,'none',10,ud,4,' stroke-dasharray="10 7"'); }),rt:a_fu(2.79,.24,function(W){ return R(W*.01,14,W*.98,72,'none',10,ud,4,' stroke-dasharray="10 7"'); })}),
        B(0,0,2,.15,.1,1.4,up,{f:a_fu(2,1.3,function(W){ return '<g transform="translate(8 6)">'+a_tuft(W-16,62,9,4,ud,shade(up,.62),3.2,1.8)+'</g>'+R(4,3,W-8,70,'none',6,ud,2.4); }),rt:a_fu(.15,1.3,function(W){ return Ln(W/2,4,W/2,96,ud,3,' stroke-dasharray="6 4"'); })}),
        B(0,0,2,.15,1.4,1.46,shade(up,1.08)),B(.05,.02,1.95,.13,1.46,1.5,shade(up,1.14)),
        B(.08,.15,1.92,2.92,.34,.52,'#F7F4EE'),
        B(.08,1.0,1.92,2.92,.38,.6,lv,{tp:a_tp(.08,1.0,Pa('M0 12 L68 12 M0 30 L68 30 M0 48 L68 48 M0 66 L68 66','','#7A6A8C',1,' stroke-dasharray="3 2"')),rt:a_fu(1.92,.22,function(W){ return R(0,64,W,36,shade(lv,.82)); })}),
        B(.08,1.0,1.92,1.24,.6,.64,'#FFFFFF'),
        B(.08,2.2,1.92,2.62,.6,.63,mu,{tp:a_tp(.08,2.2,R(0,2,68,2,'#FFFFFF')+R(0,12.8,68,2,'#FFFFFF')+a_dots(2,66,8.4,8,1.4,'#B08A2E'))}),
        B(1.92,2.2,1.96,2.62,.36,.63,mu,{rt:a_fu(.42,.27,function(W){ return R(0,8,W,10,'#FFFFFF')+R(0,78,W,10,'#FFFFFF'); })}));
      s=s.concat(a_pil(.16,.2,.96,.64,.52,'#FFFFFF',.13),a_pil(1.04,.2,1.84,.64,.52,'#FFFFFF',.13),
        [B(.32,.66,.84,.78,.52,.8,lv,{f:a_fu(.52,.28,function(W){ return C(W/2,50,10,shade(lv,.7))+R(4,4,W-8,92,'none',4,'#FFFFFF',3); })}),B(1.16,.66,1.68,.78,.52,.8,mu,{f:a_fu(.52,.28,function(W){ return R(0,30,W,10,'#FFFFFF')+R(0,60,W,10,'#FFFFFF'); })}),
        a_book(.38,2.28,.76,2.54,.63,'#4F81BD')],a_mug(1.36,2.42,.63,'#E8A0B4'));
      return s; }},
    {id:'a_bed_round',n:'圓形床',cat:'床',w:3,h:3,c:4800,u:90,nw:1,m:function(){ var cr='#EADBC8', gd='#D9B24A', bl='#E8B4C0', bd=shade(bl,.8), pk='#E8A0B4', s=[a_sh(1.53,1.53,1.46,1.46)];
      var tf=function(L,H,nx,ny){ return a_fu(L,H,function(W){ return a_tuft(W,96,nx,ny,bd,bd,Math.max(2.4,1.2/H),Math.max(1.4,.8/H))+R(0,94,W,6,gd); }); };
      s.push(Y(1.5,1.5,1.46,0,.06,'#7A5A3D'),Y(1.5,1.5,1.46,.06,.18,cr),Y(1.5,1.5,1.46,.18,.22,gd),Y(1.5,1.5,1.46,.22,.34,cr,'#F3E9DC'),
        B(.7,.12,2.3,.32,.34,.82,bl,{f:tf(1.6,.48,8,3),rt:a_fu(.2,.48,function(W){ return R(0,94,W,6,gd); })}),B(.92,.12,2.08,.32,.82,1.02,bl,{f:tf(1.16,.2,6,1)}),B(1.16,.12,1.84,.32,1.02,1.14,bl,{f:tf(.68,.12,3,1)}),B(1.18,.14,1.82,.3,1.14,1.17,gd),
        Y(1.5,1.62,1.12,.34,.52,'#F7F4EE','#FFFDF8'),Y(1.5,1.8,.92,.4,.6,pk,'#EDB0C2'),
        a_dec(1.5,1.8,.6,[[60,72],[46,62],[74,62],[40,78],[80,78],[60,56],[52,46],[68,46]].map(function(p,i){ return nHeart(p[0],p[1],i?3.6:5.6,i%2?'#FFFFFF':'#F7D3DF'); }).join('')+Pa('M36 84 Q60 92 84 84','','#F7D3DF',1.2,' stroke-dasharray="3 3"')));
      s=s.concat(a_pil(.86,.5,1.44,.86,.52,'#FFFFFF',.13),a_pil(1.56,.5,2.14,.86,.52,'#FFFFFF',.13));
      s.push(B(.9,2.2,2.1,2.58,.6,.64,'#F7E3A8',{tp:a_tp(.9,2.2,R(0,3,48,2,'#E8C76A')+R(0,10.5,48,2,'#E8C76A')+a_dots(0,48,1.2,8,1,'#D9B24A')+a_dots(0,48,14,8,1,'#D9B24A'))}),
        a_book(1.6,2.26,1.92,2.52,.64,'#7FA5C9'));
      return s; }},
    {id:'a_sofa_leather',n:'皮革沙發',cat:'沙發',w:3,h:1,c:2400,u:40,act:'sit',nw:1,m:function(){ var c='#8A5A3A', d='#6E4429', g='#E2C25A', dd=shade(d,.72), s=[a_sh(1.53,.6,1.48,.44)];
      [[.03,.18],[2.97,.18],[.03,.9],[2.97,.9]].forEach(function(p){ s.push(Y(p[0],p[1],.03,0,.08,'#3E2A1C')); });
      var roll=a_fu(.3,.34,function(W){ return C(W/2,42,34,shade(c,1.08),dd,4)+C(W/2,42,20,'none',dd,3)+C(W/2,42,7,dd)+a_dots(4,W-4,90,4,4,g); });
      s.push(B(.06,.08,2.94,1,.08,.36,d,{f:a_fu(2.88,.28,function(W){ return a_dots(0,W,16,40,6,g)+R(0,78,W,8,dd); }),rt:a_fu(.92,.28,function(W){ return a_dots(0,W,16,12,6,g)+R(0,78,W,8,dd); })}),
        B(.06,.08,2.94,.34,.36,.98,d,{f:a_fu(2.88,.62,function(W){ return a_tuft(W,100,14,4,dd,'#4A2E1C',6,5); })}),B(.06,.08,2.94,.34,.98,1.03,c),
        B(.06,.34,.36,1,.36,.7,d,{f:roll}),B(2.64,.34,2.94,1,.36,.7,d,{f:roll,rt:a_fu(.66,.34,function(W){ return a_tuft(W,100,5,2,dd,'#4A2E1C',6,5); })}),
        B(.06,.34,.36,1,.7,.75,c),B(2.64,.34,2.94,1,.7,.75,c));
      [0,1,2].forEach(function(i){ s.push(B(.36+i*.76,.34,1.12+i*.76,.99,.36,.52,c,{f:a_fu(.76,.16,function(W){ return R(0,0,W,16,shade(c,1.15))+C(W/2,56,14,dd); }),tp:a_tp(.36+i*.76,.34,Pa('M3 3 H27.4 V23 H3 Z','',shade(c,.82),.8,' stroke-dasharray="2 1.5"'))})); });
      s.push(B(2.1,.36,2.56,.5,.52,.84,'#D9A441',{f:a_fu(.46,.32,function(W){ return R(6,6,W-12,88,'none',4,'#B88426',5)+C(W/2,50,12,'#B88426'); })}),
        B(.06,.46,.36,.88,.75,.79,'#E8DCC4',{tp:a_tp(.06,.46,a_ging(0,0,12,16.8,2.4,'#E8DCC4','#B5654A'))}),
        a_book(.6,.56,.95,.84,.52,'#4F81BD'));
      return s; }},
    {id:'a_sofa_bed',n:'沙發床',cat:'沙發',w:2,h:1,c:2200,u:30,act:'sleep',nw:1,m:function(){ var c='#6F8FB5', d='#587497', dd=shade(d,.72), wd='#C9A27A', s=[a_sh(1.03,.58,.98,.44)];
      s.push(B(.04,.09,1.96,.97,0,.06,'#3E5878'),
        B(0,.05,2,1,.06,.32,d,{f:a_fu(2,.26,function(W){ return R(W*.05,16,W*.9,66,'none',8,dd,6)+R(W*.42,36,W*.16,24,dd,12)+R(W*.44,42,W*.12,10,'#3E5878',5); }),rt:a_fu(.95,.26,function(W){ return R(W*.08,16,W*.84,66,'none',8,dd,6); })}),
        B(0,.05,2,.3,.32,.88,d),
        B(0,.3,.22,1,.32,.62,d,{f:a_fu(.22,.3,function(W){ return R(6,8,W-12,84,'none',4,dd,4,' stroke-dasharray="6 4"'); })}),B(1.78,.3,2,1,.32,.62,d,{f:a_fu(.22,.3,function(W){ return R(6,8,W-12,84,'none',4,dd,4,' stroke-dasharray="6 4"'); }),rt:a_fu(.7,.3,function(W){ return R(6,8,W-12,84,'none',4,dd,4,' stroke-dasharray="6 4"'); })}),
        B(0,.3,.22,1,.62,.66,wd),B(1.78,.3,2,1,.62,.66,wd),
        B(.24,.3,.99,.46,.42,.84,c,{f:a_fu(.75,.42,function(W){ return C(W*.3,50,6,dd)+C(W*.7,50,6,dd)+R(4,3,W-8,10,shade(c,1.12),4); })}),B(1.01,.3,1.76,.46,.42,.84,c,{f:a_fu(.75,.42,function(W){ return C(W*.3,50,6,dd)+C(W*.7,50,6,dd)+R(4,3,W-8,10,shade(c,1.12),4); })}),
        B(.22,.46,1.78,.99,.32,.48,c,{tp:a_tp(.22,.46,Pa('M2 10.6 H60.4','',dd,.8,' stroke-dasharray="2 1.5"')+Ln(31.2,1,31.2,20,dd,.8)),f:a_fu(1.56,.16,function(W){ return R(0,0,W,18,shade(c,1.16)); })}),
        B(1.2,.55,1.7,.95,.48,.58,'#F2D7A0',{tp:a_tp(1.2,.55,R(0,4,20,2,'#D9773A')+R(0,10,20,2,'#D9773A')),f:a_fu(.5,.1,function(W){ return R(0,40,W,20,'#D9773A'); })}));
      s=s.concat(a_pil(1.24,.6,1.66,.9,.58,'#FFFFFF',.1),[a_book(.4,.58,.72,.84,.48,'#E07A5F')]);
      return s; }},
    {id:'a_chaise',n:'貴妃椅',cat:'沙發',w:2,h:1,c:2000,act:'sit',nw:1,m:function(){ var c='#B9778E', d='#9B5E74', dd=shade(d,.7), wd='#7A4E2E', g='#D9B24A', s=[a_sh(1.03,.55,.98,.42)];
      [[.03,.18],[1.97,.18],[.03,.87],[1.97,.87]].forEach(function(p){ s.push(Y(p[0],p[1],.03,0,.2,wd),O(p[0],p[1],.034,.03,g)); });
      s.push(B(.06,.1,1.94,.95,.18,.26,wd,{f:a_fu(1.88,.08,function(W){ return R(0,30,W,30,g); }),rt:a_fu(.85,.08,function(W){ return R(0,30,W,30,g); })}),
        B(.06,.1,1.94,.95,.26,.42,d,{f:a_fu(1.88,.16,function(W){ return a_dots(0,W,50,22,12,dd); }),rt:a_fu(.85,.16,function(W){ return a_dots(0,W,50,9,12,dd); })}),
        B(.08,.13,1.58,.92,.42,.54,c,{tp:a_tp(.08,.13,a_tuft(60,31.6,8,3,dd,dd,1.5,1.1)),f:a_fu(1.5,.12,function(W){ return R(0,0,W,22,shade(c,1.15)); })}),
        B(1.58,.1,1.94,.95,.42,.98,d,{f:a_fu(.36,.56,function(W){ return Pa('M'+f1(W*.2)+' 96 V40 C'+f1(W*.2)+' 6 '+f1(W*.86)+' 6 '+f1(W*.82)+' 36 C'+f1(W*.78)+' 56 '+f1(W*.5)+' 52 '+f1(W*.52)+' 36','',g,5)+C(W*.52,34,5,g); }),rt:a_fu(.85,.56,function(W){ return a_tuft(W,100,5,3,dd,dd,5,4); })}),
        B(1.58,.1,1.94,.95,.98,1.04,c),
        B(.7,.13,1.58,.25,.54,.82,d,{f:a_fu(.88,.28,function(W){ return a_tuft(W,100,6,2,dd,dd,6,4); })}),B(.7,.13,1.58,.25,.82,.86,c),
        B(1.42,.25,1.58,.85,.54,.72,'#F2DDE3',{f:a_fu(.16,.18,function(W){ return C(W/2,50,38,'#F7E8EC',dd,5)+C(W/2,50,10,g); }),tp:a_tp(1.42,.25,Ln(3.2,0,3.2,24,'#D9B8C2',1))}),
        B(.2,.3,.56,.62,.54,.62,'#F2DDE3',{tp:a_tp(.2,.3,nHeart(7.2,6.4,4,c))}),
        a_book(.75,.45,1.08,.75,.54,'#5E8C7A'));
      return s; }},
    {id:'a_floor_seat',n:'和室座椅',cat:'沙發',w:1,h:1,c:600,act:'sit',nw:1,m:function(){ var fr='#6E4A2B', cu='#7A9A6A', cd=shade(cu,.75), rd='#C0392B';
      var wave=a_fu(.7,.56,function(W){ var d=''; for(var r=0,y=22;y<100;y+=20,r++) for(var x=r%2?10:0;x<W+10;x+=20) d+='M'+f1(Math.max(2,x-10))+' '+y+' A10 10 0 0 1 '+f1(Math.min(W-2,x+10))+' '+y; return Pa(d,'','#E6EEDC',3.2)+R(4,4,W-8,92,'none',4,cd,3,' stroke-dasharray="7 5"'); });
      return [a_sh(.52,.54,.44,.42),
        B(.08,.08,.92,.92,0,.1,fr,{f:a_fu(.84,.1,function(W){ return R(0,24,W,22,shade(fr,1.35)); }),rt:a_fu(.84,.1,function(W){ return R(0,24,W,22,shade(fr,1.35)); })}),
        B(.12,.1,.88,.2,.1,.8,fr,{f:a_fu(.76,.7,function(W){ return a_grain(W,100,shade(fr,1.4),5,2.4); }),rt:a_fu(.1,.7,function(W){ return a_grain(W,100,shade(fr,1.4),3,2.4); })}),
        B(.16,.2,.84,.28,.14,.74,cu,{f:wave}),
        B(.12,.28,.88,.9,.1,.22,cu,{tp:a_tp(.12,.28,R(2,2,26.4,20.8,'none',2,cd,.9,' stroke-dasharray="2 1.5"')+C(15.2,12.4,1.6,rd)+Pa('M9 12.4 q6.2 -5 12.4 0 q-6.2 5 -12.4 0','','#E6EEDC',.8)),f:a_fu(.76,.12,function(W){ return R(0,62,W,20,cd); }),rt:a_fu(.62,.12,function(W){ return R(0,62,W,20,cd); })}),
        O(.14,.88,.2,.03,rd),O(.86,.88,.2,.03,rd),O(.86,.3,.2,.03,rd),
        Y(.7,.66,.085,.22,.23,'#5B3A29'),Y(.7,.66,.06,.23,.31,'#F4F1EA','#8FBF6A')]; }},
    {id:'a_ottoman',n:'腳凳',cat:'沙發',w:1,h:1,c:450,act:'sit',nw:1,m:function(){ var c='#E0A96D', d='#B8844E', lg='#5B4636', s=[a_sh(.52,.54,.44,.42)];
      [[.08,.08],[.92,.08],[.08,.92],[.92,.92]].forEach(function(p){ s.push(B(p[0]-.026,p[1]-.026,p[0]+.026,p[1]+.026,0,.07,lg),B(p[0]-.04,p[1]-.04,p[0]+.04,p[1]+.04,.07,.16,lg)); });
      var side=a_fu(.76,.24,function(W){ return R(0,0,W,12,shade(c,1.12))+R(0,88,W,12,d)+C(W*.25,50,7,d)+C(W*.5,50,7,d)+C(W*.75,50,7,d)+Pa('M'+f1(W*.25)+' 50 L'+f1(W*.5)+' 50 L'+f1(W*.75)+' 50','',d,2.4); });
      s.push(B(.12,.12,.88,.88,.14,.38,c,{f:side,rt:side}),
        B(.13,.13,.87,.87,.38,.43,shade(c,1.06),{tp:a_tp(.13,.13,a_tuft(29.6,29.6,3,3,d,d,1.3,.9))}),
        B(.2,.22,.8,.8,.43,.46,'#8A6A4F',{tp:a_tp(.2,.22,R(1.2,1.2,21.6,20.8,'none',1.5,'#5B4636',.8))}),
        a_book(.26,.46,.6,.74,.46,'#4F81BD',.05),a_book(.29,.48,.57,.72,.51,'#F2C14E',.04));
      return s.concat(a_mug(.68,.36,.46,'#FFFFFF')); }},
    {id:'a_sofa_u',n:'U 型沙發',cat:'沙發',w:3,h:2,c:3400,u:60,act:'sit',nw:1,m:function(){ var c='#8E7CB8', d='#6F5E99', dd=shade(d,.7), bt='#4A3E66', s=[a_sh(1.53,1.03,1.46,.96)];
      var bs=function(L){ return a_fu(L,.36,function(W){ return R(0,0,W,12,shade(d,1.15))+R(0,82,W,18,bt); }); }, pip=function(L){ return a_fu(L,.16,function(W){ return R(0,0,W,20,shade(c,1.15)); }); }, top=function(L){ return a_fu(.3,.56,function(W){ return R(0,0,W,10,shade(d,1.15)); }); };
      s.push(B(0,0,3,.9,0,.36,d,{f:bs(3)}),B(0,.9,.9,2,0,.36,d,{f:bs(.9),rt:bs(1.1)}),B(2.1,.9,3,2,0,.36,d,{f:bs(.9),rt:bs(1.1)}),
        B(0,0,3,.3,.36,.92,d),B(0,.3,.3,.9,.36,.92,d),B(0,.9,.3,2,.36,.92,d,{f:top()}),B(2.7,.3,3,.9,.36,.92,d,{rt:a_fu(.6,.56,function(W){ return R(0,0,W,8,shade(d,1.15))+Ln(6,50,W-6,50,dd,3,' stroke-dasharray="8 6"'); })}),B(2.7,.9,3,2,.36,.92,d,{f:top(),rt:a_fu(1.1,.56,function(W){ return R(0,0,W,8,shade(d,1.15))+Ln(6,50,W-6,50,dd,3,' stroke-dasharray="8 6"'); })}));
      [0,1,2].forEach(function(i){ s.push(B(.3+i*.8,.3,1.1+i*.8,.9,.36,.52,c,{f:pip(.8),tp:a_tp(.3+i*.8,.3,R(2,2,28,20,'none',1.5,shade(c,.84),.8,' stroke-dasharray="2 1.5"'))}),B(.32+i*.8,.3,1.08+i*.8,.46,.52,.86,c,{f:a_fu(.76,.34,function(W){ return R(4,3,W-8,12,shade(c,1.12),5)+C(W/2,56,6,dd); })})); });
      s.push(B(.3,.9,.9,1.98,.36,.52,c,{f:pip(.6),rt:pip(1.08)}),B(2.1,.9,2.7,1.98,.36,.52,c,{f:pip(.6)}),
        B(.3,.9,.46,1.96,.52,.86,c),B(2.54,.9,2.7,1.96,.52,.86,c),
        B(.5,.46,.9,.58,.52,.8,'#E8B84A',{f:a_fu(.4,.28,function(W){ return R(5,5,W-10,90,'none',5,'#C4962E',4)+C(W/2,50,10,'#C4962E'); })}),
        B(1.92,.46,2.32,.58,.52,.8,'#5FA8A0',{f:a_fu(.4,.28,function(W){ return Pa('M0 30 H'+f1(W)+' M0 50 H'+f1(W)+' M0 70 H'+f1(W),'','#E6F4F1',5); })}),
        B(2.4,1.2,2.54,1.6,.52,.8,'#E8826A',{f:a_fu(.14,.28,function(W){ return C(W/2,50,16,'#FFFFFF'); })}),
        B(.46,1.3,.88,1.8,.52,.56,'#F4EDE0',{tp:a_tp(.46,1.3,Pa('M3 4 v12 M7 4 v12 M11 4 v12 M15 4 v12','','#D8CCB8',1.4))}),
        a_book(2.14,1.64,2.42,1.92,.52,'#E07A5F'));
      return s; }},
    {id:'a_armchair_fur',n:'絨毛單人沙發',cat:'沙發',w:1,h:1,c:1300,act:'sit',nw:1,m:function(){ var c='#EFE6D8', lp='#CDBFA8', wd='#6E4A2B', s=[a_sh(.52,.56,.45,.42)];
      var bou=function(fw,fh,n,sd){ return a_fu(fw,fh,function(W){ return a_boucle(W,100,n,sd,lp,Math.max(3,3/fh)); }); };
      [[.035,.17],[.965,.17],[.035,.88],[.965,.88]].forEach(function(p){ s.push(Y(p[0],p[1],.03,0,.1,wd)); });
      s.push(B(.07,.1,.93,.95,.08,.36,c,{f:bou(.86,.28,40,3),rt:bou(.85,.28,40,7)}),
        B(.07,.1,.93,.34,.36,.92,c,{f:bou(.86,.56,46,11),rt:bou(.24,.56,14,5)}),B(.09,.11,.91,.33,.92,.97,shade(c,1.04)),
        B(.07,.34,.24,.95,.36,.64,c,{f:bou(.17,.28,6,13)}),B(.76,.34,.93,.95,.36,.64,c,{f:bou(.17,.28,6,17),rt:bou(.61,.28,24,19)}),
        B(.08,.35,.23,.94,.64,.68,shade(c,1.04)),B(.77,.35,.92,.94,.64,.68,shade(c,1.04)),
        B(.24,.36,.76,.94,.36,.5,shade(c,1.02),{tp:a_tp(.24,.36,a_boucle(20.8,23.2,18,23,lp,1)),f:bou(.52,.14,16,29)}),
        B(.3,.36,.7,.48,.5,.8,'#D9876A',{f:a_fu(.4,.3,function(W){ return Pa('M'+f1(W*.3)+' 6 q-10 22 0 44 q10 22 0 44 M'+f1(W*.7)+' 6 q10 22 0 44 q-10 22 0 44','','#B96A4E',5)+R(4,4,W-8,92,'none',4,'#B96A4E',3); })}),
        B(.77,.5,.92,.8,.68,.71,'#9FB8C8',{tp:a_tp(.77,.5,Pa('M1 2 H5 M1 5 H5 M1 8 H5 M1 11 H5','','#7F9AAC',.8))}),
        B(.93,.5,.96,.8,.42,.71,'#9FB8C8',{rt:a_fu(.3,.29,function(W){ return Pa('M8 0 V100 M18 0 V100 M28 0 V100 M38 0 V100 M48 0 V100 M58 0 V100 M68 0 V100','','#7F9AAC',2.6)+R(0,88,W,12,'#7F9AAC'); })}));
      return s; }},
    {id:'a_sofa_velvet',n:'復古絲絨沙發',cat:'沙發',w:2,h:1,c:2600,u:50,act:'sit',nw:1,m:function(){ var c='#2F6F6A', d='#1F544F', g='#C9A04A', s=[a_sh(1.03,.58,.98,.42)];
      [[.035,.16],[1.965,.16],[.035,.9],[1.965,.9]].forEach(function(p){ s.push(Y(p[0],p[1],.02,0,.09,g),Y(p[0],p[1],.032,.09,.17,g)); });
      var ch=function(L,H,n){ return a_fu(L,H,function(W){ var o='', s2=W/n; for(var i=1;i<n;i++) o+=Ln(f1(i*s2),6,f1(i*s2),96,shade(d,.62),4)+Ln(f1(i*s2-s2*.4),12,f1(i*s2-s2*.4),88,shade(c,1.35),3,' opacity=".5"'); return o; }); };
      s.push(B(.07,.08,1.93,1,.16,.4,d,{f:a_fu(1.86,.24,function(W){ return R(0,0,W,12,shade(c,1.2))+R(0,84,W,10,g); }),rt:a_fu(.92,.24,function(W){ return R(0,0,W,12,shade(c,1.2))+R(0,84,W,10,g); })}),
        B(.07,.08,1.93,.3,.4,1.0,d,{f:ch(1.86,.6,12)}),B(.07,.08,1.93,.3,1.0,1.04,c),
        B(.07,.3,.25,1,.4,.72,d,{f:ch(.18,.32,2)}),B(1.75,.3,1.93,1,.4,.72,d,{f:ch(.18,.32,2),rt:ch(.7,.32,5)}),
        B(.07,.3,.25,1,.72,.76,c),B(1.75,.3,1.93,1,.72,.76,c),
        B(.25,.32,1.75,.98,.4,.56,c,{f:a_fu(1.5,.16,function(W){ return R(0,0,W,16,shade(c,1.25)); }),tp:a_tp(.25,.32,Ln(30,1,30,25,shade(c,.8),.8)+Pa('M4 6 q12 -3 22 2','','#5FA39D',1.2,' opacity=".6"')+Pa('M34 6 q12 -3 22 2','','#5FA39D',1.2,' opacity=".6"'))}),
        B(.3,.32,.66,.44,.56,.86,'#D9A441',{f:a_fu(.36,.3,function(W){ var o=''; for(var i=0;i<8;i++){ var a=i*Math.PI/4; o+=Ln(f1(W/2),50,f1(W/2+Math.cos(a)*40),f1(50+Math.sin(a)*40),'#B88426',3.5); } return o+C(W/2,50,9,'#B88426'); })}),
        B(1.34,.32,1.7,.44,.56,.84,'#E8A0B4',{f:a_fu(.36,.28,function(W){ return R(5,5,W-10,90,'none',5,'#C97890',5)+nHeart(W/2,50,16,'#FFFFFF'); })}),
        B(.85,.5,1.2,.82,.56,.58,'#F4F1EA',{tp:a_tp(.85,.5,R(1,1,12,11,'#E07A5F')+Ln(1,14,13,14,'#8A8A94',.8))}));
      return s; }},
    {id:'a_sofa_rattan',n:'藤編沙發',cat:'沙發',w:2,h:1,c:1700,act:'sit',nw:1,m:function(){ var w='#D1A56A', k='#A97F46', cr='#FFF3D6', s=[a_sh(1.03,.58,.98,.42)];
      var wv=function(L,H,sz){ return a_fu(L,H,function(W){ return a_weave(W,100,sz,k,Math.max(1.6,sz*.14)); }); }, loop=a_fu(.18,.36,function(W){ return C(W/2,48,30,'none',k,7)+C(W/2,48,14,'none',k,5); });
      [[0,.09],[1.92,.09],[0,.86],[1.92,.86]].forEach(function(p){ s.push(B(p[0],p[1],p[0]+.08,p[1]+.08,0,.14,k)); });
      s.push(B(.08,.05,1.92,1,.12,.32,w,{f:wv(1.84,.2,28),rt:wv(.95,.2,28)}),
        B(.08,.05,1.92,.25,.32,.95,w,{f:wv(1.84,.63,16)}),B(.08,.05,1.92,.25,.95,1.0,k),
        B(.08,.25,.26,1,.32,.68,w,{f:loop}),B(1.74,.25,1.92,1,.32,.68,w,{f:loop,rt:wv(.75,.36,18)}),
        B(.08,.25,.26,1,.68,.72,k),B(1.74,.25,1.92,1,.68,.72,k),
        B(.26,.27,1.74,.98,.32,.5,cr,{f:a_fu(1.48,.18,function(W){ return R(0,0,W,16,'#E8D3A0')+R(W*.25-6,16,12,40,'#E8D3A0')+R(W*.75-6,16,12,40,'#E8D3A0'); }),tp:a_tp(.26,.27,Ln(29.6,1,29.6,27,'#E8D3A0',1))}),
        B(.28,.27,.99,.42,.5,.9,cr,{f:a_fu(.71,.4,function(W){ return C(W/2,50,6,'#E8D3A0')+R(4,3,W-8,10,'#FFFFFF',4); })}),B(1.01,.27,1.72,.42,.5,.9,cr,{f:a_fu(.71,.4,function(W){ return C(W/2,50,6,'#E8D3A0')+R(4,3,W-8,10,'#FFFFFF',4); })}),
        B(1.3,.42,1.68,.54,.5,.8,'#7FAE7A',{f:a_fu(.38,.3,function(W){ return Pa('M'+f1(W/2)+' 88 C'+f1(W*.05)+' 70 '+f1(W*.1)+' 14 '+f1(W/2)+' 10 C'+f1(W*.9)+' 14 '+f1(W*.95)+' 70 '+f1(W/2)+' 88 Z','#3F7F4A')+Pa('M'+f1(W/2)+' 86 V16 M'+f1(W/2)+' 40 l-18 -10 M'+f1(W/2)+' 40 l18 -10 M'+f1(W/2)+' 60 l-20 -8 M'+f1(W/2)+' 60 l20 -8','','#A8D3A0',3); })}),
        Y(.6,.72,.17,.5,.52,'#E8C88E','#F0D6A2'),Y(.6,.72,.088,.52,.55,'#C0583F'),Y(.6,.72,.085,.55,.61,'#E8C88E','#F0D6A2'));
      return s; }},
    {id:'a_sofa_watermelon',n:'西瓜椅',cat:'沙發',w:1,h:1,c:900,act:'sit',nw:1,m:function(){ var g1='#3F8043', g2='#6DB56A', wh='#F2F7DA', rd='#E85D5D', sd='#2B2B2B';
      var stripe=function(L,H){ return a_fu(L,H,function(W){ var o=R(0,0,W,100,g2); for(var x=8;x<W;x+=26) o+=Pa('M'+f1(x)+' 0 l6 12 l-6 12 l6 12 l-6 12 l6 12 l-6 12 l6 12 l-6 12 V100 h10 V0 Z',g1); return o; }); };
      var slice=function(L,H,top,sv){ return a_fu(L,H,function(W){ var o=R(W*.06,top?8:0,W*.88,top?92:100,wh)+R(W*.11,top?16:0,W*.78,top?84:100,rd); (sv||[]).forEach(function(p){ o+=E(f1(W*p[0]),p[1],f1(2/H),f1(3.2/H),sd); }); return o; }); };
      return [a_sh(.52,.56,.44,.42),
        B(.08,.3,.92,.94,0,.3,'#4F9A52',{f:stripe(.84,.3),rt:stripe(.64,.3)}),B(.08,.3,.92,.94,.3,.34,wh),
        B(.1,.32,.9,.92,.34,.44,rd,{tp:a_tp(.1,.32,[[6,6],[14,10],[22,5],[26,14],[10,17],[18,19]].map(function(p){ return E(p[0],p[1],1,1.6,sd); }).join('')),f:a_fu(.8,.1,function(W){ return R(0,0,W,30,'#F07878'); })}),
        B(.08,.14,.92,.3,.34,.6,'#4F9A52',{f:slice(.84,.26,0,[[.3,40],[.5,60],[.7,40]]),rt:stripe(.16,.26)}),
        B(.16,.14,.84,.3,.6,.76,'#4F9A52',{f:slice(.68,.16,0,[[.35,50],[.65,50]]),rt:stripe(.16,.16)}),
        B(.26,.14,.74,.3,.76,.88,'#4F9A52',{f:slice(.48,.12,0,[[.5,55]]),rt:stripe(.16,.12)}),
        B(.38,.14,.62,.3,.88,.94,'#4F9A52',{f:slice(.24,.06,1)}),
        O(.68,.62,.52,.075,'#F28C8C'),O(.36,.7,.5,.06,'#9BD48A')]; }},
    {id:'a_dining_long',n:'長方餐桌',cat:'桌椅',w:3,h:2,c:2200,u:30,nw:1,m:function(){ var wd='#B98B5E', dk='#6E4F36', s=[a_sh(1.53,1.03,1.46,.96)], tp='';
      for(var i=0;i<6;i++) tp+=Pa('M7 '+(4+i*13)+' q27 -3 53 1 t53 -1','','#A27D4E',.8,' opacity=".6"');
      tp+=R(5.6,30,108.8,20,'#5E8C7A')+R(5.6,32,108.8,1.4,'#E8D3A0')+R(5.6,46.6,108.8,1.4,'#E8D3A0')+a_dots(5.6,114.4,40,11,1.2,'#E8D3A0');
      [[30,13],[60,13],[90,13],[30,67],[60,67],[90,67]].forEach(function(p){ tp+=R(p[0]-11,p[1]-8,22,16,'#EFE6D2',2)+C(p[0],p[1],6.4,'#FFFFFF','#D8D0C0',.8)+C(p[0],p[1],3.8,'#F7F4EE')+Ln(p[0]-9,p[1]-5,p[0]-9,p[1]+5,'#9AA0A8',.9)+Ln(p[0]+9,p[1]-5,p[0]+9,p[1]+5,'#9AA0A8',.9); });
      var edge=function(L){ return a_fu(L,.08,function(W){ return R(0,0,W,30,shade(wd,1.2))+R(0,80,W,20,dk); }); };
      [[0,0],[2.86,0],[0,1.86],[2.86,1.86]].forEach(function(p){ s.push(B(p[0],p[1],p[0]+.14,p[1]+.14,0,.8,dk,{t:wd,f:a_fu(.14,.8,function(W){ return R(0,0,W,10,wd)+R(6,88,W-12,12,'#4A3524'); }),rt:a_fu(.14,.8,function(W){ return R(0,0,W,10,wd)+R(6,88,W-12,12,'#4A3524'); })})); });
      s.push(B(.14,0,2.86,2,.72,.8,wd,{tp:tp,f:edge(2.72)}),B(0,.14,.14,1.86,.72,.8,wd),B(2.86,.14,3,1.86,.72,.8,wd,{rt:edge(1.72)}),
        Y(1.5,1,.08,.8,.98,'#7FA5C9','#9EBBD9'),O(1.5,1,1.07,.12,'#E8728C'),O(1.43,.95,1.14,.07,'#F2C14E'),O(1.58,1.05,1.02,.06,'#6FAE5A'),O(1.56,.93,1.16,.06,'#F4A9C2'),
        Y(1.05,1,.028,.8,1.0,'#FFF6E6'),O(1.05,1,1.04,.022,'#FFB547'),Y(1.95,1,.028,.8,1.0,'#FFF6E6'),O(1.95,1,1.04,.022,'#FFB547'),
        Y(.98,.5,.04,.8,.92,'#CFE8F2','#E6F4FA'),Y(1.98,1.5,.04,.8,.92,'#CFE8F2','#E6F4FA'),Y(2.48,.5,.04,.8,.92,'#CFE8F2','#E6F4FA'));
      return s; }},
    {id:'a_table_sq',n:'方形餐桌',cat:'桌椅',w:2,h:2,c:1500,nw:1,m:function(){ var rd='#E85D5D', wd='#B98B5E', dk='#6E4F36', s=[a_sh(1.03,1.03,.96,.96)];
      var cl=function(L){ return a_fu(L,.32,function(W){ return a_ging(0,0,W,86,36,'#FFFFFF',rd)+R(0,86,W,14,'#C94A4A')+a_dots(0,W,92,Math.round(L*14),5,'#FFFFFF'); }); };
      [[0,0],[1.88,0],[0,1.88],[1.88,1.88]].forEach(function(p){ s.push(B(p[0],p[1],p[0]+.12,p[1]+.12,0,.76,dk,{t:wd})); });
      s.push(B(0,.12,.12,1.88,.68,.76,wd),B(1.88,.12,2,1.88,.68,.76,wd,{rt:a_fu(1.76,.08,function(W){ return R(0,0,W,30,shade(wd,1.2)); })}),
        B(.12,0,1.88,2,.46,.78,'#FFFFFF',{tp:a_ging(4.8,0,70.4,80,6.4,'#FFFFFF',rd),f:cl(1.76),rt:cl(2)}),
        Y(1,1,.12,.78,.82,'#F4F1EC'),Y(1,1,.24,.82,.9,'#F4F1EC','#E8E2D6'),
        O(.9,.9,.97,.085,'#F28C28'),O(1.1,.9,.97,.085,'#D9453A'),O(.9,1.1,.97,.085,'#9BC46A'),O(1.1,1.1,.96,.075,'#8064A2'),O(1.0,1.0,1.06,.04,'#C0392B'),
        O(1.48,.52,.88,.1,'#7FA5C9'),Y(1.48,.52,.045,.96,1.0,'#7FA5C9'),O(1.48,.52,1.02,.02,'#FFFFFF'),B(1.58,.5,1.66,.54,.86,.91,'#7FA5C9'),B(1.34,.5,1.37,.54,.84,.95,'#5E80A8'));
      [[.52,1.48],[1.48,1.48]].forEach(function(p){ s.push(Y(p[0],p[1],.08,.78,.79,'#FFFFFF'),Y(p[0],p[1],.05,.79,.86,'#FFFFFF','#B5654A')); });
      return s; }},
    {id:'a_chair_dining',n:'餐椅',cat:'桌椅',w:1,h:1,c:450,act:'sit',nw:1,m:function(){ var wd='#B98B5E', dk='#8A6A4F', cu='#D96A5B', s=[a_sh(.52,.6,.4,.36)];
      s.push(Y(.19,.89,.03,0,.42,dk),Y(.81,.89,.03,0,.42,dk),Y(.19,.27,.03,0,1.14,wd),Y(.81,.27,.03,0,1.14,wd),O(.19,.27,1.17,.03,dk),O(.81,.27,1.17,.03,dk),
        B(.22,.875,.78,.905,.14,.18,dk),B(.795,.3,.825,.86,.14,.18,dk),
        B(.22,.3,.78,.86,.42,.48,wd,{f:a_fu(.56,.06,function(W){ return R(0,60,W,40,dk); }),tp:a_tp(.22,.3,a_grain(22.4,22.4,dk,4,.8))}),
        B(.24,.36,.76,.84,.48,.53,cu,{tp:a_tp(.24,.36,a_ging(0,0,20.8,19.2,3.2,cu,'#FFFFFF')),f:a_fu(.52,.05,function(W){ return R(0,40,W,60,'#B8503F'); })}));
      [.35,.5,.65].forEach(function(x){ s.push(Y(x,.32,.018,.48,1.02,wd)); });
      s.push(B(.22,.3,.78,.36,1.02,1.15,wd,{f:a_fu(.56,.13,function(W){ return nHeart(W/2,50,24,shade(wd,.62))+a_grain(W,100,dk,2,4); })}));
      return s; }},
    {id:'a_stool_bar',n:'吧台高腳椅',cat:'桌椅',w:1,h:1,c:600,act:'sit',nw:1,m:function(){ var ch='#C9CED6', dk='#6A6E78', rd='#D9453A';
      return [a_sh(.52,.54,.34,.3),
        Y(.5,.5,.3,0,.03,dk,'#8A8E98'),Y(.5,.5,.2,.03,.06,ch),Y(.5,.5,.09,.06,.1,ch),Y(.5,.5,.04,.1,.3,ch),
        Y(.5,.5,.22,.3,.33,ch,'#E0E4EA'),Y(.5,.5,.18,.3,.335,ch,'#9EA4AE'),Y(.5,.5,.04,.335,.62,ch),Y(.5,.5,.12,.62,.66,dk),
        Y(.5,.5,.33,.66,.76,rd,'#E86A5E'),Y(.5,.5,.3,.76,.81,'#E86A5E','#F08A7E'),
        a_dec(.5,.5,.81,C(20,20,10,'none','#C0392B',.9,' stroke-dasharray="2 1.6"')+star(20,20,3.6,'#FFFFFF')+Pa('M12 16 q8 -5 16 0','','#FFFFFF',1,' opacity=".6"'))]; }},
    {id:'a_table_fold',n:'折疊桌',cat:'桌椅',w:2,h:1,c:700,nw:1,m:function(){ var mt='#7A7A82', ed='#C9CED6', tpc='#F5F2EA', s=[a_sh(1.03,.54,.96,.42)];
      [[0,0],[1.94,0],[0,.94],[1.94,.94]].forEach(function(p){ s.push(B(p[0],p[1],p[0]+.06,p[1]+.06,0,.76,mt,{t:ed})); });
      [0,1.94].forEach(function(x){ s.push(B(x,.06,x+.06,.94,0,.04,mt),B(x,.06,x+.06,.94,.48,.52,mt),B(x,.06,x+.06,.94,.7,.76,ed)); });
      s.push(B(.06,0,1.94,1,.7,.76,tpc,{f:a_fu(1.88,.06,function(W){ return R(0,0,W,100,ed)+a_dots(0,W,50,8,14,'#9AA0A8'); }),tp:Ln(40,1,40,39,'#DDD8CC',1.2)+a_dots(4,76,3,20,.5,'#E6E1D6')}),
        B(.35,.32,.95,.7,.76,.79,'#B5BAC4',{tp:a_tp(.35,.32,a_chk(2,2,20,9,10,4,'#8E949E','#9EA4AE')+R(8,12,8,2.4,'#8E949E',1))}),
        B(.35,.28,.95,.32,.79,1.12,'#3A3F47',{f:a_fu(.6,.33,function(W){ return R(6,6,W-12,88,'#1E2A38',3)+Pa('M14 76 L30 54 L44 64 L60 34 L'+f1(W-12)+' 46','','#5BC0EB',4)+R(14,16,30,6,'#9BE07A',2)+R(14,28,20,6,'#F2C14E',2)+a_glint(6,6,W-12,88,3); })}),
        a_book(1.15,.52,1.6,.86,.76,'#F2C14E',.03),B(1.65,.55,1.68,.85,.76,.78,'#E85D5D'));
      return s.concat(a_mug(1.3,.32,.76,'#4F9AC8')); }},
    {id:'a_table_low',n:'和室矮桌',cat:'桌椅',w:2,h:2,c:1300,u:20,nw:1,m:function(){ var wd='#8A5F3C', dk='#5B3A29', gr='#5E8C6A', s=[a_sh(1.03,1.03,.96,.96)], tp='';
      for(var i=0;i<7;i++) tp+=Pa('M9 '+(8+i*10.5)+' q16 -2 31 1 t31 -1','','#6E4A2B',.8,' opacity=".55"');
      tp+=R(10,3,60,74,'none',2,'#C9A04A',1.2)+R(13,6,54,68,'none',1.4,'#6E4A2B',.8);
      var ed=function(L){ return a_fu(L,.1,function(W){ return R(0,0,W,26,shade(wd,1.3))+a_grain(W,100,dk,1,8); }); };
      [[0,0],[1.8,0],[0,1.8],[1.8,1.8]].forEach(function(p){ s.push(B(p[0],p[1],p[0]+.2,p[1]+.2,0,.4,dk,{t:wd,f:a_fu(.2,.4,function(W){ return R(0,0,W,24,wd)+R(0,88,W,12,'#3E2619'); }),rt:a_fu(.2,.4,function(W){ return R(0,0,W,24,wd)+R(0,88,W,12,'#3E2619'); })})); });
      s.push(B(.2,0,1.8,2,.3,.4,wd,{tp:tp,f:ed(1.6)}),B(0,.2,.2,1.8,.3,.4,wd),B(1.8,.2,2,1.8,.3,.4,wd,{rt:ed(1.6)}),
        B(.42,.52,1.12,1.14,.4,.43,'#2B2220',{tp:a_tp(.42,.52,R(2,2,24,20.8,'none',1,'#C0392B',.9))}),
        Y(.7,.8,.11,.43,.57,gr,'#6E9C7A'),Y(.7,.8,.065,.57,.6,gr,'#7FAE8A'),O(.7,.8,.62,.025,gr),B(.81,.78,.92,.82,.47,.52,gr),B(.56,.78,.59,.82,.48,.58,dk),
        Y(.98,1.0,.045,.43,.5,'#F4F1EA','#9BC46A'),Y(.98,.68,.045,.43,.5,'#F4F1EA','#9BC46A'),
        Y(1.45,1.38,.14,.4,.42,'#FFFFFF','#F4F1EA'),B(1.32,1.37,1.58,1.39,.42,.43,'#C9A27A'),O(1.37,1.38,.47,.04,'#F4A9C2'),O(1.45,1.38,.47,.04,'#FFFFFF'),O(1.53,1.38,.47,.04,'#8FC17A'),
        B(1.3,.4,1.72,.72,.4,.42,'#E9DFC9',{tp:a_tp(1.3,.4,Pa('M3 4 H14 M3 7 H14 M3 10 H10','','#5B4636',.6))}));
      return s; }},
    {id:'a_table_draft',n:'繪圖桌',cat:'桌椅',w:2,h:1,c:1600,u:40,act:'math',nw:1,m:function(){ var wd='#8A6A4F', bd='#E9E2D0', s=[a_sh(1.03,.55,.96,.42)];
      var st=[[.04,.28,.94,1.0],[.28,.52,.88,.94],[.52,.76,.82,.88],[.76,1.0,.76,.82]], dr=['',C(30,16,4,'none','#4F81BD',.8)+Ln(26,16,40,13,'#4F81BD',.7)+Ln(40,13,44,19,'#4F81BD',.7),Pa('M48 22 L64 22 L48 29 Z','#9CD0DF','#4F81BD',.6,' opacity=".75"')+Ln(14,25,34,25,'#8A8A94',.6),Ln(40,34,60,37,'#F2C14E',1.8)+Ln(60,37,62,37.3,'#E85D5D',1.8)+R(18,33,6,3,'#F4A9C2',.8)];
      [0,1.9].forEach(function(x){ s.push(B(x,.06,x+.1,.16,0,1.0,wd),B(x,.82,x+.1,.92,0,.82,wd),B(x,.16,x+.1,.82,0,.05,wd)); });
      st.forEach(function(g,i){ s.push(B(.1,g[0],1.9,g[1],g[2],g[3],'#C9A27A',{tp:a_grid(f1(g[0]*40+.6),f1(g[1]*40-.6),dr[i])+(i?'':R(4,2.2,72,2,'#8A8A94')),f:a_fu(1.8,.06,function(W){ return R(0,0,W,100,'#B08A5E'); })})); });
      s.push(B(.12,.38,1.88,.42,.94,.955,'#E8D9B5',{tp:a_dots(6,74,16,24,.4,'#8A6A4F')}),
        B(.1,.3,1.9,.7,.18,.22,wd),B(.3,.35,1.5,.43,.22,.3,'#F4F1EA',{f:a_fu(1.2,.08,function(W){ return C(44,50,38,'none','#C9C2B6',8); })}),B(.4,.54,1.6,.62,.22,.3,'#E8D9B5'),
        Y(1.95,.11,.045,1.0,1.03,'#3A3F47'),Y(1.95,.11,.012,1.03,1.36,'#3A3F47'),Y(1.95,.11,.045,1.36,1.42,'#4F9AC8','#FFF6C8'),Y(1.95,.11,.035,1.42,1.46,'#4F9AC8'),
        Y(.05,.11,.04,1.0,1.1,'#4F81BD'),B(.035,.1,.045,.11,1.1,1.19,'#F2C14E'),B(.055,.105,.065,.115,1.1,1.16,'#E85D5D'));
      return s; }},
    {id:'a_stool_bamboo',n:'竹編圓凳',cat:'桌椅',w:1,h:1,c:350,act:'sit',nw:1,m:function(){ var bb='#C9A25E', nd='#9C7A40', rim='#B98B4E', s=[a_sh(.52,.54,.4,.36)];
      [[.28,.28],[.72,.28],[.28,.72],[.72,.72]].forEach(function(p){ s.push(Y(p[0],p[1],.035,0,.13,bb),Y(p[0],p[1],.035,.13,.15,nd),Y(p[0],p[1],.035,.15,.28,bb),Y(p[0],p[1],.035,.28,.3,nd),Y(p[0],p[1],.035,.3,.38,bb)); });
      s.push(B(.315,.705,.685,.735,.14,.17,nd),B(.705,.315,.735,.685,.14,.17,nd),B(.315,.265,.685,.295,.14,.17,nd),B(.265,.315,.295,.685,.14,.17,nd),
        Y(.5,.5,.36,.38,.43,rim,'#C99A5A'),Y(.5,.5,.34,.43,.46,'#E3BC83','#E8C88E'),
        
        B(.29,.29,.71,.71,.46,.5,'#7FAE7A',{f:a_fu(.42,.04,function(W){ return R(0,30,W,40,'#FFFDF5'); }),rt:a_fu(.42,.04,function(W){ return R(0,30,W,40,'#FFFDF5'); }),tp:a_tp(.29,.29,R(2,2,12.8,12.8,'none',.8,'#5E8C5A',.8)+Tx(8.4,11.6,'書','6','#FFFDF5'))}));
      return s; }},
    {id:'a_chair_office',n:'辦公轉椅',cat:'桌椅',w:1,h:1,c:1100,u:30,act:'study',nw:1,m:function(){ var bl='#3E5C9A', bk='#2B2F36', ch='#B5BAC4', s=[a_sh(.52,.54,.42,.4)];
      var mesh=a_fu(.56,.55,function(W){ var o=R(4,4,W-8,92,'#5272B8',8); for(var x=12;x<W-8;x+=8) o+=Ln(x,8,x,92,'#3E5C9A',1.6); for(var y=12;y<92;y+=8) o+=Ln(8,y,W-8,y,'#3E5C9A',1.6); return o+R(4,4,W-8,92,'none',8,bk,5)+R(W*.3,62,W*.4,14,'#2F4678',6); });
      s.push(Y(.5,.5,.36,.04,.08,bk,'#3A3F47'),
        a_dec(.5,.5,.08,[0,1,2,3,4].map(function(i){ var a=i*Math.PI*2/5-Math.PI/2; return Ln(20,20,f1(20+Math.cos(a)*13),f1(20+Math.sin(a)*13),'#55595F',4); }).join('')+C(20,20,3,'#55595F')),
        O(.5,.9,.04,.04,bk),O(.1,.5,.04,.04,bk),O(.9,.5,.04,.04,bk),O(.5,.1,.04,.04,bk),
        Y(.5,.5,.05,.085,.26,bk),Y(.5,.5,.035,.26,.42,ch),B(.38,.4,.62,.6,.42,.46,bk),
        B(.18,.3,.82,.86,.46,.56,bl,{f:a_fu(.64,.1,function(W){ return R(0,0,W,30,'#5272B8')+Ln(6,64,W-6,64,'#2F4678',6,' stroke-dasharray="10 6"'); }),rt:a_fu(.56,.1,function(W){ return R(0,0,W,30,'#5272B8'); })}),
        B(.21,.33,.79,.83,.56,.59,'#4A6AAA',{tp:a_tp(.21,.33,Pa('M3 4 Q11.6 1 20.2 4','','#2F4678',.8)+Ln(11.6,6,11.6,17,'#2F4678',.7))}),
        B(.44,.2,.56,.34,.4,.62,bk),
        B(.22,.16,.78,.28,.6,1.15,bk,{f:mesh}),B(.32,.17,.68,.27,1.18,1.36,bl,{f:a_fu(.36,.18,function(W){ return R(6,8,W-12,84,'none',10,'#2F4678',5); })}),B(.46,.2,.54,.24,1.15,1.18,bk),
        B(.12,.52,.17,.62,.46,.72,bk),B(.83,.52,.88,.62,.46,.72,bk),B(.1,.4,.18,.76,.72,.76,bk),B(.82,.4,.9,.76,.72,.76,bk,{rt:a_fu(.36,.04,function(W){ return R(0,0,W,40,'#55595F'); })}));
      return s; }},
    {id:'a_chair_fold',n:'折疊椅',cat:'桌椅',w:1,h:1,c:300,act:'sit',nw:1,m:function(){ var mt='#7A7A82', tl='#4F9A8C', s=[a_sh(.52,.56,.38,.36)];
      s.push(Y(.2,.82,.025,0,.46,mt),Y(.8,.82,.025,0,.46,mt),Y(.2,.26,.025,0,1.0,mt),Y(.8,.26,.025,0,1.0,mt),
        O(.2,.82,.025,.025,'#2B2F36'),O(.8,.82,.025,.025,'#2B2F36'),O(.2,.26,1.02,.03,'#2B2F36'),O(.8,.26,1.02,.03,'#2B2F36'),
        B(.225,.81,.775,.83,.12,.15,mt),B(.785,.29,.815,.79,.12,.15,mt),B(.185,.29,.215,.79,.12,.15,mt),
        B(.23,.3,.77,.79,.42,.48,tl,{f:a_fu(.54,.06,function(W){ return R(0,0,W,100,'#3E7F73')+R(0,30,W,14,'#7FC8B8'); }),rt:a_fu(.49,.06,function(W){ return R(0,0,W,100,'#3E7F73'); }),tp:a_tp(.23,.3,R(2,2,17.6,15.6,'none',2,'#3E7F73',.9,' stroke-dasharray="2 1.5"'))}),
        B(.23,.23,.77,.29,.62,.96,tl,{f:a_fu(.54,.34,function(W){ return R(4,4,W-8,92,'none',8,'#3E7F73',4,' stroke-dasharray="8 5"')+star(W/2,50,18,'#FFFFFF')+C(14,50,5,'#B5BAC4')+C(W-14,50,5,'#B5BAC4'); })}),
        Y(.6,.6,.05,.48,.66,'#9CD0E8','#BFE3F2'),Y(.6,.6,.05,.53,.58,'#E85D5D'),Y(.6,.6,.03,.66,.7,'#3A6FB0'));
      return s; }},
    {id:'a_table_marble',n:'大理石圓桌',cat:'桌椅',w:2,h:2,c:2800,u:50,nw:1,m:function(){ var gd='#C9A04A', mb='#F4F1EC', s=[a_sh(1.03,1.03,.92,.92)];
      var vein=Pa('M18 30 C30 26 34 40 48 36 S66 44 70 40','','#C9C4BA',1)+Pa('M14 52 C26 48 30 58 44 56','','#C9C4BA',.8)+Pa('M50 18 C54 26 62 24 66 30','','#D6D1C8',.9)+Pa('M34 62 C44 60 50 68 62 64','','#D6D1C8',.8)+C(40,40,35,'none',gd,1.2);
      s.push(Y(1,1,.5,0,.05,gd,'#D9B45A'),Y(1,1,.3,.05,.1,gd),Y(1,1,.18,.1,.16,gd),Y(1,1,.12,.16,.62,gd,'#D9B45A'),Y(1,1,.2,.62,.68,gd),
        Y(1,1,.9,.68,.74,'#E6E1D8',mb),B(.76,.78,1.24,1.22,.74,.74,'#B98B5E',{tp:vein}),
        B(.76,.78,1.24,1.22,.743,.76,'#B98B5E',{tp:a_tp(.76,.78,R(1,1,17.2,15.6,'none',1,'#8A6A4F',.8))}),
        Y(1.0,.94,.06,.76,.92,'#7FA5C9','#9EBBD9'),O(1.0,.94,.98,.08,'#F28CB1'),O(.97,.91,1.04,.04,'#FFFFFF'),O(1.04,.97,1.03,.035,'#F2C14E'),
        Y(1.12,1.12,.045,.76,.84,'#FFFFFF','#8B5A3C'),Y(.88,1.1,.08,.76,.77,'#FFFFFF','#F4F1EA'),O(.86,1.08,.8,.025,'#F4A9C2'),O(.9,1.12,.8,.025,'#9BD3A8'));
      return s; }},
    {id:'a_table_tri',n:'三角邊桌',cat:'桌椅',w:1,h:1,c:700,nw:1,m:function(){ var br='#C9A04A', tp='#EFE6D8', s=[a_sh(.52,.54,.4,.38)];
      s.push(Y(.5,.5,.06,0,.56,br,'#D9B45A'),B(.2,.47,.44,.53,0,.04,br),B(.56,.47,.8,.53,0,.04,br),B(.47,.56,.53,.82,0,.04,br),O(.2,.5,.025,.025,'#5B4636'),O(.8,.5,.025,.025,'#5B4636'),O(.5,.82,.025,.025,'#5B4636'),
        Y(.5,.5,.4,.56,.6,'#D9CBB2',tp),
        B(.435,.435,.565,.565,.6,.6,'#D9A441',{tp:Pa('M20 7 L32 27 L8 27 Z','#D9A441','#B8842E',.8)+Pa('M20 12 L27.6 25 L12.4 25 Z','#F2D7A0')+Pa('M20 7 L8 27 M20 7 L32 27','','#FFFFFF',.5,' opacity=".6"')+C(20,20,15.4,'none','#C9B79A',.8)}),
        B(.435,.435,.565,.565,.603,.7,'#FFFFFF',{f:a_fu(.13,.1,function(W){ return R(0,70,W,12,'#D9A441'); }),rt:a_fu(.13,.1,function(W){ return R(0,70,W,12,'#D9A441'); }),t:'#8A6A4F'}),O(.5,.5,.77,.075,'#6FAE5A'),O(.5,.5,.86,.04,'#F28CB1'));
      return s; }},
    {id:'a_nightstand',n:'床頭櫃',cat:'收納',w:1,h:1,c:600,nw:1,m:function(){ var wd='#C9A27A', dk='#8A6A4F', s=[a_sh(.52,.56,.42,.4)];
      [[.09,.14],[.91,.14],[.09,.91],[.91,.91]].forEach(function(p){ s.push(B(p[0]-.02,p[1]-.02,p[0]+.02,p[1]+.02,0,.06,'#6E4F36'),B(p[0]-.03,p[1]-.03,p[0]+.03,p[1]+.03,.06,.14,'#6E4F36')); });
      s.push(B(.12,.17,.88,.88,.12,.7,wd,{f:a_fu(.76,.58,function(W){ var o=R(6,6,W-12,40,shade(wd,1.08),3,dk,2.4)+R(W/2-12,22,24,6,'#5B4636',3)+R(6,52,W-12,42,'#6B4C33',3), x=12, cs=['#C0504D','#4F81BD','#9BBB59','#F2C14E','#8064A2'];
          for(var i=0;i<6;i++){ var bw=7+(i*3)%4, bh=26+(i*7)%10; o+=R(x,92-bh,bw,bh,cs[i%5],1); x+=bw+1; } return o+R(x+6,74,26,18,'#F4E9D2',2)+R(x+8,70,22,4,'#E8A33C',1); }),rt:a_fu(.71,.58,function(W){ return R(6,6,W-12,88,'none',3,dk,2.4)+a_grain(W,100,dk,4,1.6); })}),
        B(.12,.17,.88,.88,.7,.75,shade(wd,.9),{tp:a_tp(.12,.17,a_grain(30.4,28.4,dk,4,.8))}),
        Y(.32,.4,.08,.75,.79,'#E8DCC4'),Y(.32,.4,.015,.79,1.0,'#C9A04A'),Y(.32,.4,.15,1.0,1.1,'#F7E6C4','#FFF6E0'),Y(.32,.4,.12,1.1,1.18,'#F7E6C4','#FFF6E0'),
        B(.58,.5,.8,.6,.75,.9,'#E05D5D',{f:a_fu(.22,.15,function(W){ return C(W/2,52,36,'#FFFFFF')+Ln(W/2,52,W/2,28,'#5B4636',6)+Ln(W/2,52,W/2+14,60,'#5B4636',6); })}),O(.62,.55,.93,.03,'#E2C25A'),O(.76,.55,.93,.03,'#E2C25A'),
        a_book(.48,.66,.8,.86,.75,'#4F81BD'));
      return s; }},
    {id:'a_bench_store',n:'玄關收納長凳',cat:'收納',w:2,h:1,c:1100,act:'sit',nw:1,m:function(){ var wd='#E6D2A8', dk='#B98B5E', bl='#7FA5C9', s=[a_sh(1.03,.58,.98,.42)];
      var cub=a_fu(2,.44,function(W){ var o='', w=W/3; for(var i=0;i<3;i++){ var x=i*w; o+=R(f1(x+6),8,f1(w-12),84,'#8A6A4F',4); }
        o+=R(12,30,w-24,62,'#D1A56A',3)+a_weave(w-24,62,12,'#A97F46',2).replace('<path','<path transform="translate(12 30)"')+R(w*.25,24,w*.5,12,'#A97F46',4);
        o+=E(w+w*.3,78,w*.16,12,'#E05D5D')+E(w+w*.68,80,w*.16,12,'#E05D5D')+R(w+w*.14,64,w*.3,8,'#FFFFFF',3)+R(w+w*.52,66,w*.3,8,'#FFFFFF',3);
        return o+R(2*w+12,30,w-24,62,'#9BBB59',3)+R(2*w+w*.25,24,w*.5,12,'#6E8A40',4)+Tx(2*w+w/2,70,'SHOES','14','#FFFFFF',' font-weight="700"'); });
      s.push(B(.04,.13,1.96,.97,0,.04,'#8A6A4F'),
        B(0,.1,2,1,.04,.48,wd,{f:cub,rt:a_fu(.9,.44,function(W){ return R(6,8,W-12,84,'none',4,dk,3)+a_grain(W,100,dk,3,2); })}),
        B(0,.1,2,1,.48,.52,dk),
        B(.04,.14,1.96,.96,.52,.62,bl,{tp:a_tp(.04,.14,Pa('M0 4 H76.8 M0 12 H76.8 M0 20 H76.8 M0 28 H76.8','','#6890B5',1.2)+a_dots(4,72,16.4,6,1.2,'#3E5878')),f:a_fu(1.92,.1,function(W){ return R(0,0,W,24,'#9BBFDF'); })}),
        B(1.55,.2,1.9,.36,.62,.9,'#F2C14E',{f:a_fu(.35,.28,function(W){ return R(6,6,W-12,88,'none',5,'#C4962E',4)+star(W/2,50,16,'#FFFFFF'); })}),
        B(.3,.4,.7,.85,.62,.66,'#E07A5F',{tp:a_tp(.3,.4,R(0,4,16,2,'#FFFFFF')+R(0,10,16,2,'#FFFFFF'))}),
        B(.95,.45,1.35,.75,.62,.86,'#8FBF8B',{f:a_fu(.4,.24,function(W){ return R(0,0,W,16,'#6E9C6A')+C(W/2,56,12,'#FFFFFF'); })}),B(1.08,.58,1.22,.62,.86,1.0,'#6E9C6A'));
      return s; }},
    {id:'a_wine_cabinet',n:'酒櫃',cat:'收納',w:1,h:1,c:1900,u:40,nw:1,m:function(){ var wd='#5B3A29', lt='#7A5038', g='#C9A04A', s=[a_sh(.52,.6,.44,.38)];
      var glass=a_fu(.8,.99,function(W){ var o=R(5,4,W-10,92,'#2B2220',2,g,2.4), cs=['#7A1F2E','#2F6F4A','#7A1F2E','#C9A04A','#5A2A4A']; o+=Pa('M5 4 L'+f1(W-5)+' 96 M'+f1(W-5)+' 4 L5 96 M5 50 L'+f1(W/2)+' 4 L'+f1(W-5)+' 50 L'+f1(W/2)+' 96 Z','','#8A6A4F',2.4);
        [[W/2,22],[W*.25,50],[W*.75,50],[W/2,78],[W/2,50]].forEach(function(p,i){ o+=C(f1(p[0]),p[1],7,cs[i])+C(f1(p[0]),p[1],3,'#E8D9B5'); }); return o+a_glint(5,4,W-10,92,3)+R(W-14,40,4,20,g,2); });
      s.push(B(.05,.2,.95,.95,0,.08,'#3E2619'),
        B(.08,.22,.92,.92,.08,.8,wd,{f:a_fu(.84,.72,function(W){ return R(5,6,W/2-8,86,lt,3,g,2)+R(W/2+3,6,W/2-8,86,lt,3,g,2)+R(12,16,W/2-22,66,'none',3,'#3E2619',2)+R(W/2+10,16,W/2-22,66,'none',3,'#3E2619',2)+C(W/2-8,50,3.4,g)+C(W/2+8,50,3.4,g); }),rt:a_fu(.7,.72,function(W){ return R(6,6,W-12,88,'none',3,'#3E2619',2.4)+a_grain(W,100,'#3E2619',4,1.6); })}),
        B(.05,.2,.95,.95,.8,.86,lt),
        B(.1,.24,.9,.86,.86,1.85,wd,{f:glass,rt:a_fu(.62,.99,function(W){ return R(6,4,W-12,92,'none',3,'#3E2619',2.4)+a_grain(W,100,'#3E2619',5,1.6); })}),
        B(.06,.2,.94,.9,1.85,1.91,lt,{f:a_fu(.88,.06,function(W){ return R(0,40,W,20,g); })}),B(.09,.23,.91,.87,1.91,1.95,wd),
        Y(.32,.48,.07,1.95,2.08,'#B9DCEB','#7A1F2E'),Y(.32,.48,.025,2.08,2.2,'#B9DCEB'),O(.32,.48,2.23,.035,g),
        O(.68,.56,2.0,.05,'#7A4A8A'),O(.63,.54,2.06,.045,'#8E5C9E'),O(.72,.54,2.07,.045,'#6E3E7E'),O(.67,.52,2.12,.04,'#8E5C9E'),B(.66,.5,.69,.53,2.15,2.2,'#6E8A40'));
      return s; }},
    {id:'a_chest_5',n:'五斗櫃',cat:'收納',w:2,h:1,c:1500,nw:1,m:function(){ var wd='#D6B98A', dk='#A27D4E', br='#C9A04A', s=[a_sh(1.03,.58,.98,.42)];
      var fr=a_fu(1.92,1.22,function(W){ var o='', h=100/4.2, pull=function(x,y){ return Pa('M'+f1(x-10)+' '+f1(y-2)+' q10 9 20 0','',br,3.2)+C(f1(x-10),f1(y-2),1.8,br)+C(f1(x+10),f1(y-2),1.8,br); };
        o+=R(4,3,W/2-6,h-4,shade(wd,1.06),3,dk,1.8)+R(W/2+2,3,W/2-6,h-4,shade(wd,1.06),3,dk,1.8)+pull(W/4,3+h/2)+pull(W*.75,3+h/2);
        for(var i=0;i<3;i++){ var y=3+h+i*h*1.06; o+=R(4,f1(y),W-8,f1(h*1.06-4),shade(wd,1.06),3,dk,1.8)+pull(W*.28,y+h*.53)+pull(W*.72,y+h*.53); } return o; });
      s.push(B(.08,.16,1.92,.92,0,.08,'#6E4F36'),
        B(.04,.12,1.96,.96,.08,1.3,wd,{f:fr,rt:a_fu(.84,1.22,function(W){ return R(5,4,W-10,92,'none',3,dk,2)+a_grain(W,100,dk,6,1.4); })}),
        B(0,.08,2,1,1.3,1.36,dk,{tp:a_grain(80,40,'#8A6A4F',5,.7),f:a_fu(2,.06,function(W){ return R(0,0,W,40,shade(dk,1.2)); })}),
        
        B(.9,.36,1.24,.42,1.36,1.66,'#5B4636',{f:a_fu(.34,.3,function(W){ return R(6,6,W-12,88,'#BFE3F2')+Pa('M6 94 L26 50 L40 70 L52 44 L'+f1(W-6)+' 94 Z','#7FAE7A')+C(W-18,24,7,'#F2C14E'); })}),B(1.0,.42,1.14,.5,1.36,1.5,'#5B4636'),
        B(.32,.48,.62,.7,1.36,1.48,'#C0504D',{f:a_fu(.3,.12,function(W){ return R(W/2-6,26,12,40,br,2); })}),B(.3,.46,.64,.72,1.48,1.53,'#A83F3C',{tp:a_tp(.3,.46,C(6.8,5.2,1.6,br))}));
      return s.concat(a_plant(1.64,.55,1.36,1.5,'#FFFFFF','#6FAE5A')); }},
    {id:'a_wardrobe_slide',n:'推拉門衣櫃',cat:'收納',w:2,h:1,c:2400,u:40,nw:1,m:function(){ var bd='#EDEAE2', fr='#B5AFA2', s=[a_sh(1.03,.62,.98,.38)];
      var f=a_fu(2,2.07,function(W){ var o=R(2,2,W/2-3,96,'#CFE3EE',1,fr,1.4)+a_glint(4,8,W/2-8,40,3)+a_glint(6,52,W/2-12,36,2)+R(W/2-6,40,2.4,20,'#8A8A94',1);
        o+=R(W/2+1,2,W/2-3,96,'#5B4A3A',1,fr,1.4)+R(W/2+3,4,W/2-7,14,'#6E5A48')+R(W/2+4,7,10,9,'#E07A5F',1)+R(W/2+16,8,12,8,'#7FA5C9',1)+R(W/2+30,6,14,10,'#F2D7A0',1)+Ln(W/2+3,24,W-4,24,'#C9CED6',1.4);
        [['#F28CB1',0],['#4F81BD',1],['#F2C14E',2],['#9BBB59',3],['#FFFFFF',4]].forEach(function(c){ var x=W/2+8+c[1]*10; o+=Pa('M'+f1(x)+' 24 l-4 4 M'+f1(x)+' 24 l4 4','','#C9CED6',.8)+Pa('M'+f1(x-5)+' 28 h10 l1.5 '+(30+c[1]%2*8)+' h-13 Z',c[0]); });
        return o+R(W/2+3,84,W/2-7,12,'#6E5A48')+E(W/2+12,88,5,2.4,'#E05D5D')+E(W/2+24,88,5,2.4,'#E05D5D')+E(W/2+40,88,5,2.4,'#5B4636'); });
      s.push(B(.06,.24,1.94,.96,0,.08,'#8A8A94'),
        B(0,.2,2,1,.08,2.15,bd,{f:f,rt:a_fu(.8,2.07,function(W){ return R(4,2,W-8,96,'none',2,fr,1.4)+a_grain(W,100,'#D8D2C4',6,1.2); })}),
        B(0,.18,2,1,2.15,2.22,'#DCD7CC',{f:a_fu(2,.07,function(W){ return R(0,40,W,30,fr); })}),
        Y(.45,.6,.2,2.22,2.4,'#F2C1D0','#F8DCE4'),Y(.45,.6,.21,2.36,2.42,'#E07A9A'),
        B(.9,.36,1.55,.86,2.22,2.42,'#C9A27A',{f:a_fu(.65,.2,function(W){ return R(W/2-12,30,24,40,'#FFFFFF',2,'#8A6A4F',2); })}));
      return s; }},
    {id:'a_pegboard',n:'洞洞板置物架',cat:'收納',w:2,h:1,c:1200,act:'tidy',nw:1,m:function(){ var pb='#E9DCC0', wd='#C9A27A', s=[a_sh(1.03,.58,.98,.42)];
      var board=a_fu(2,1.85,function(W){ var o=''; for(var y=8;y<99;y+=8) for(var x=8;x<W;x+=8) o+=C(x,y,1.1,'#BFAF8C');
        o+=Ln(14,8,14,14,'#8A8A94',1.4)+Pa('M10 14 l8 18 M18 14 l-8 18','','#E05D5D',2.4)+C(10,34,3,'none','#E05D5D',1.6)+C(18,34,3,'none','#E05D5D',1.6);
        o+=R(28,10,40,5,'#F2C14E',1)+a_dots(28,68,12.5,10,.6,'#5B4636')+C(84,18,8,'#4F81BD')+C(84,18,3.6,pb);
        o+=Pa('M100 10 q12 -6 24 0 v12 h-5 v-9 q-7 -4 -14 0 v9 h-5 Z','#3A3F47')+R(98,20,7,9,'#E05D5D',2)+R(119,20,7,9,'#E05D5D',2);
        o+=R(24,40,16,14,'#7FA5C9',2)+R(26,34,2,8,'#E85D5D')+R(30,32,2,10,'#F2C14E')+R(34,35,2,7,'#9BBB59')+R(52,42,14,12,'#F28CB1',2)+R(54,36,2,8,'#4F81BD')+R(58,34,2,10,'#8064A2');
        return o+R(82,44,30,4,'#8A6A4F')+R(84,30,10,14,'#F4E9D2',1)+R(96,34,12,10,'#E8A33C',1)+Tx(100,70,'TIDY!','11','#C0504D',' font-weight="800"'); });
      s.push(B(0,0,2,.14,.04,1.9,pb,{f:board,rt:a_fu(.14,1.86,function(W){ return R(0,0,W,100,'#D9C9A6'); })}),B(0,0,2,.14,1.9,1.94,wd),
        B(.04,.17,1.96,.97,0,.05,'#8A6A4F'),
        B(0,.14,2,1,.05,.75,'#F4EFE6',{f:a_fu(2,.7,function(W){ var o='', w=W/3, cs=['#7FA5C9','#F2C14E','#9BBB59'], lb=['紙','筆','雜'];
          for(var i=0;i<3;i++){ var x=i*w; o+=R(f1(x+6),10,f1(w-12),80,cs[i],5)+R(f1(x+w/2-16),24,32,18,'#FFFFFF',3)+Tx(f1(x+w/2),38,lb[i],'14','#5B4636')+R(f1(x+w/2-12),74,24,6,shade(cs[i],.7),3); } return o; }),rt:a_fu(.86,.7,function(W){ return R(6,8,W-12,84,'none',4,'#D8CFC0',3); })}),
        B(0,.14,2,1,.75,.8,wd,{tp:a_tp(0,.14,a_grain(80,34.4,'#A27D4E',4,.7))}),
        B(1.1,.14,1.8,.32,1.25,1.29,wd),Y(1.25,.23,.06,1.29,1.38,'#C9784E'),O(1.25,.23,1.46,.08,'#6FAE5A'),Y(1.58,.23,.05,1.29,1.42,'#BFE3F2','#F4F1EA'),
        Y(.4,.55,.06,.8,.96,'#3A3F47'),B(.36,.52,.38,.54,.96,1.06,'#F2C14E'),B(.41,.55,.43,.57,.96,1.04,'#E85D5D'),
        B(.8,.45,1.3,.8,.8,.83,'#FFFFFF',{tp:a_tp(.8,.45,Pa('M3 4 H17 M3 7 H17 M3 10 H12','','#8A8A94',.6))}),B(1.5,.5,1.8,.75,.8,.9,'#E05D5D',{f:a_fu(.3,.1,function(W){ return R(W*.2,30,W*.6,40,'#FFFFFF',3); })}));
      return s; }},
    {id:'a_toybox',n:'玩具收納箱',cat:'收納',w:1,h:1,c:550,act:'tidy',nw:1,m:function(){ var bl='#4F9AC8', yl='#F2C14E', rd='#E85D5D', gr='#8FD08A', s=[a_sh(.52,.58,.44,.4)];
      var abc=a_fu(.84,.46,function(W){ return [['A',rd],['B',yl],['C',gr]].map(function(p,i){ var x=8+i*(W-16)/3, w=(W-16)/3-6; return R(f1(x),18,f1(w),f1(w),p[1],5,'#FFFFFF',3)+Tx(f1(x+w/2),f1(18+w*.74),p[0],f1(w*.7),'#FFFFFF',' font-weight="800"'); }).join('')+R(0,86,W,14,'#3E7FAA'); });
      s.push(B(.12,.24,.88,.88,0,.04,'#3E7FAA'),
        B(.08,.2,.92,.92,.04,.5,bl,{f:abc,rt:a_fu(.72,.46,function(W){ return star(W*.3,46,22,yl)+C(W*.7,40,14,'#FFFFFF')+C(W*.7,40,8,rd)+R(0,86,W,14,'#3E7FAA'); })}),
        B(.08,.2,.92,.92,.5,.54,yl),
        B(.08,.12,.92,.2,.5,1.02,bl,{f:a_fu(.84,.52,function(W){ return R(8,8,W-16,84,'#6FB0D8',6)+star(W*.25,40,12,yl)+star(W*.6,30,9,'#FFFFFF')+C(W*.78,62,10,rd)+nHeart(W*.42,68,10,'#F4A9C2'); })}),B(.08,.12,.92,.2,1.02,1.05,yl),
        O(.32,.46,.66,.12,rd),O(.29,.42,.72,.05,'#FFFFFF'),
        O(.62,.42,.66,.1,'#C98E5A'),O(.62,.42,.82,.08,'#C98E5A'),O(.57,.4,.89,.03,'#A9714A'),O(.67,.4,.89,.03,'#A9714A'),O(.63,.47,.81,.028,'#EBCDA4'),
        B(.22,.64,.42,.84,.54,.72,yl,{f:a_fu(.2,.18,function(W){ return Tx(W/2,76,'1','70',rd,' font-weight="800"'); }),rt:a_fu(.2,.18,function(W){ return Tx(W/2,76,'2','70',bl,' font-weight="800"'); })}),
        B(.5,.62,.74,.86,.54,.66,gr,{f:a_fu(.24,.12,function(W){ return Tx(W/2,80,'Z','80','#FFFFFF',' font-weight="800"'); })}),B(.75,.3,.86,.41,.54,.86,'#FFFFFF',{f:a_fu(.11,.32,function(W){ return R(0,40,W,10,rd)+R(0,70,W,10,rd); })}),O(.805,.355,.9,.05,rd));
      return s; }},
    {id:'a_basket_rattan',n:'藤編收納籃',cat:'收納',w:1,h:1,c:400,act:'tidy',nw:1,m:function(){ var c1='#D1A56A', c2='#B98B4E', s=[a_sh(.52,.55,.42,.38)];
      [[.33,0,.08],[.355,.08,.16],[.37,.16,.25],[.38,.25,.34],[.375,.34,.43],[.365,.43,.52]].forEach(function(g,i){ s.push(Y(.5,.5,g[0],g[1],g[2],i%2?c2:c1,'#6E4F36')); });
      s.push(Y(.5,.5,.375,.52,.56,'#8A6A4F','#5B4636'),
        B(.07,.45,.11,.55,.4,.56,'#8A6A4F'),B(.89,.45,.93,.55,.4,.56,'#8A6A4F',{rt:a_fu(.1,.16,function(W){ return R(W*.25,30,W*.5,40,'#5B4636',2); })}),
        B(.3,.34,.7,.64,.56,.74,'#E9B8C8',{tp:a_tp(.3,.34,a_ging(0,0,16,12,2.4,'#E9B8C8','#FFFFFF')),f:a_fu(.4,.18,function(W){ return a_ging(0,0,W,100,14,'#E9B8C8','#FFFFFF')+Pa('M0 50 Q'+f1(W/2)+' 30 '+f1(W)+' 50','','#D18FA6',4); }),rt:a_fu(.3,.18,function(W){ return a_ging(0,0,W,100,14,'#E9B8C8','#FFFFFF'); })}),
        O(.6,.66,.66,.09,'#7FA5C9'),O(.36,.68,.64,.075,'#F2C14E'));
      return s; }},
    {id:'a_corner_shelf',n:'角落置物架',cat:'收納',w:1,h:1,c:800,nw:1,m:function(){ var wd='#B98B5E', lt='#E6D2A8', dk='#8A6A4F', s=[a_sh(.5,.5,.46,.46)];
      var lip=function(L){ return a_fu(L,.05,function(W){ return R(0,0,W,40,shade(lt,1.08))+R(0,70,W,30,dk); }); };
      s.push(B(0,0,1,.08,0,1.75,wd,{f:a_fu(1,1.75,function(W){ return a_grain(W,100,dk,8,1.2)+R(W*.4,4,W*.2,3,dk); })}),B(0,.08,.08,1,0,1.75,wd,{rt:a_fu(.92,1.75,function(W){ return a_grain(W,100,dk,8,1.2); })}),
        B(.08,.08,.92,.92,.1,.15,lt,{f:lip(.84),rt:lip(.84)}),B(.08,.08,.8,.8,.55,.6,lt,{f:lip(.72),rt:lip(.72)}),B(.08,.08,.68,.68,1.0,1.05,lt,{f:lip(.6),rt:lip(.6)}),B(.08,.08,.56,.56,1.45,1.5,lt,{f:lip(.48),rt:lip(.48)}));
      s=s.concat(a_plant(.87,.87,.15,.6,'#C9784E','#6FAE5A'));
      s.push(B(.22,.82,.6,.9,.15,.4,'#4F81BD',{f:booksFace(1,3,'#3A5F8A')}),
        B(.7,.2,.78,.62,.6,.86,'#C0504D',{rt:a_fu(.42,.26,function(W){ var o='', cs=['#C0504D','#F2C14E','#9BBB59','#8064A2','#4BACC6']; for(var i=0;i<5;i++) o+=R(f1(i*W/5+1),f1(6+(i%2)*8),f1(W/5-2),f1(94-(i%2)*8),cs[i],2); return o; })}),
        B(.3,.6,.56,.66,1.05,1.3,'#FFFFFF',{f:a_fu(.26,.25,function(W){ return R(8,8,W-16,84,'#BFE3F2')+C(W*.35,38,8,'#F2C14E')+Pa('M8 92 L28 58 L42 74 L54 52 L'+f1(W-8)+' 92 Z','#7FAE7A'); })}),
        Y(.22,.22,.07,1.5,1.66,'#FFFFFF','#E8F2E4'),O(.22,.22,1.74,.1,'#7FBF7A'),O(.27,.25,1.82,.06,'#9BD48A'),
        Y(.42,.38,.06,1.5,1.62,'#E05D5D','#FFFFFF'),a_dec(.42,.38,1.62,C(16.8,15.2,1.8,'none','#5B4636',.4)+Ln(16.8,15.2,16.8,14,'#5B4636',.4)));
      return s; }},
    {id:'a_cart_roll',n:'滾輪收納推車',cat:'收納',w:1,h:1,c:750,act:'tidy',nw:1,m:function(){ var mn='#7FC8B8', dk='#4F9A8C', s=[a_sh(.52,.55,.4,.38)];
      var holes=function(L){ return a_fu(L,.14,function(W){ var o=R(0,0,W,22,shade(mn,1.15)); for(var x=14;x<W-6;x+=22) o+=E(x,62,6,16,dk); return o; }); };
      [[.17,.22],[.83,.22],[.17,.83],[.83,.83]].forEach(function(p){ s.push(O(p[0],p[1],.035,.03,'#3A3F47'),Y(p[0],p[1],.03,.07,1.12,mn,'#9FD8CC')); });
      s.push(B(.2,.25,.8,.8,.1,.24,mn,{f:holes(.6),rt:holes(.55)}),
        B(.2,.25,.8,.8,.24,.33,'#FFFFFF',{t:'#F4E9D2',f:a_fu(.6,.09,function(W){ var o='', cs=['#F28CB1','#7FA5C9','#F2C14E','#9BD3A8']; for(var i=0;i<4;i++) o+=C(f1(W*(i+.5)/4),55,f1(W/9),cs[i],'#FFFFFF',4); return o; }),rt:a_fu(.55,.09,function(W){ var o='', cs=['#F2C14E','#F28CB1','#7FA5C9']; for(var i=0;i<3;i++) o+=C(f1(W*(i+.5)/3),55,f1(W/7),cs[i],'#FFFFFF',4); return o; }),tp:a_tp(.2,.25,a_dots(2,22,6,4,2.6,'#F28CB1')+a_dots(2,22,16,4,2.6,'#7FA5C9'))}),
        B(.2,.25,.8,.8,.48,.62,mn,{f:holes(.6),rt:holes(.55)}),
        B(.2,.25,.8,.8,.62,.7,'#FFFFFF',{t:'#EFE6D2',f:a_fu(.6,.08,function(W){ var o='', cs=['#E8A33C','#9BBB59','#8064A2','#4BACC6','#E05D5D']; for(var i=0;i<5;i++) o+=R(f1(W*i/5+4),f1(10+(i%2)*20),f1(W/5-8),f1(90-(i%2)*20),cs[i],3); return o; }),tp:a_tp(.2,.25,R(2,2,6,4,'#E8A33C',1)+R(10,3,6,5,'#9BBB59',1)+R(16,10,6,4,'#8064A2',1))}),
        B(.2,.25,.8,.8,.86,1.0,mn,{f:holes(.6),rt:holes(.55)}),
        Y(.34,.4,.07,1.0,1.12,'#F4F1EA','#8A6A4F'),O(.34,.4,1.2,.09,'#6FAE5A'),O(.38,.43,1.28,.05,'#8FC17A'),
        a_book(.48,.5,.76,.74,1.0,'#E05D5D',.04),a_book(.5,.52,.74,.72,1.04,'#4F81BD',.04),
        Y(.66,.36,.05,1.0,1.12,'#F2C14E'),B(.64,.34,.66,.36,1.12,1.2,'#E85D5D'),B(.67,.37,.69,.39,1.12,1.18,'#4F81BD'));
      return s; }},
    {id:'a_magazine_rack',n:'雜誌架',cat:'收納',w:1,h:1,c:500,act:'quote',nw:1,m:function(){ var wd='#B98B5E', dk='#8A6A4F', s=[a_sh(.5,.55,.42,.3)];
      var cov=function(L,H,t,bg,fg){ return a_fu(L,H,function(W){ return R(0,0,W,100,bg)+R(6,6,W-12,18,fg,2)+Tx(W/2,20,t,'13','#FFFFFF',' font-weight="800"')+C(W/2,58,f1(W*.22),'#FFFFFF')+C(W/2,58,f1(W*.12),fg)+R(8,84,W-16,5,'#FFFFFF',2); }); };
      s.push(B(.1,.28,.9,.76,0,.06,dk),
        B(.12,.29,.88,.34,.06,.42,wd,{f:a_fu(.76,.36,function(W){ return a_grain(W,100,dk,3,2); })}),
        B(.12,.48,.88,.54,.06,.82,wd,{f:a_fu(.76,.76,function(W){ return E(W/2,14,W*.18,6,'#5B4636')+a_grain(W,100,dk,5,1.8); })}),
        B(.1,.34,.14,.7,.06,.42,dk),B(.86,.34,.9,.7,.06,.42,dk,{rt:a_fu(.36,.36,function(W){ return a_grain(W,100,'#5B4636',3,2); })}),
        B(.2,.38,.56,.44,.06,.92,'#F2C14E',{f:cov(.36,.86,'QUOTE','#F2C14E','#C0504D')}),B(.58,.39,.84,.45,.06,.86,'#4F9AC8',{f:cov(.26,.8,'NEWS','#4F9AC8','#2F4C7A')}),
        B(.18,.6,.48,.66,.06,.62,'#E85D5D',{f:cov(.3,.56,'STUDY','#E85D5D','#8E2F2F')}),B(.5,.62,.82,.68,.06,.58,'#9BBB59',{f:cov(.32,.52,'SCI','#9BBB59','#4F6B42')}),
        B(.12,.7,.88,.75,.06,.42,wd,{f:a_fu(.76,.36,function(W){ return R(8,10,W-16,80,'none',4,dk,3)+nHeart(W/2,50,16,'#E8A0B4'); }),rt:a_fu(.05,.36,function(W){ return R(0,0,W,100,dk); })}));
      return s.concat(a_plant(.84,.88,0,1.1,'#E8DCC4','#6FAE5A')); }},
    {id:'a_shoe_rack',n:'開放式鞋架',cat:'收納',w:2,h:1,c:650,nw:1,m:function(){ var wd='#B98B5E', dk='#8A6A4F', s=[a_sh(1.03,.58,.98,.42)];
      var slat=function(y0,y1){ return a_tp(.06,y0,Pa([1,2,3,4,5].map(function(i){ return 'M0 '+f1((y1-y0)*40*i/6)+' H75.2'; }).join(' '),'',dk,.6)); };
      var shoe=function(x,y0,y1,z,c,h,sole){ return B(x,y0,x+.13,y1,z,z+h,c,{f:a_fu(.13,h,function(W){ return R(0,72,W,28,sole||'#FFFFFF')+(h>.2?R(W*.2,10,W*.6,8,shade(c,.75),3):C(W/2,40,W*.25,shade(c,.8))); }),rt:a_fu(y1-y0,h,function(W){ return R(0,72,W,28,sole||'#FFFFFF')+Pa('M'+f1(W*.15)+' 30 L'+f1(W*.55)+' 30','','#FFFFFF',6); }),tp:a_tp(x,y0,Pa('M1.6 2 H3.6 M1.6 4 H3.6','','#FFFFFF',.6))}); };
      [[0,.06]].concat([[1.94,2]]).forEach(function(xx){ var x0=xx[0], x1=xx[1]; s.push(B(x0,.2,x1,.95,0,.2,wd,{rt:a_fu(.75,.2,function(W){ return a_grain(W,100,dk,2,4); })}),B(x0,.2,x1,.66,.2,.5,wd,{rt:a_fu(.46,.3,function(W){ return a_grain(W,100,dk,2,3); })}),B(x0,.2,x1,.41,.5,.8,wd,{rt:a_fu(.21,.3,function(W){ return a_grain(W,100,dk,2,3); })})); });
      s.push(B(.06,.2,1.94,.95,.14,.2,'#E6D2A8',{tp:slat(.2,.95),f:a_fu(1.88,.06,function(W){ return R(0,0,W,100,dk); })}),B(.06,.2,1.94,.66,.44,.5,'#E6D2A8',{tp:slat(.2,.66),f:a_fu(1.88,.06,function(W){ return R(0,0,W,100,dk); })}),B(.06,.2,1.94,.41,.74,.8,'#E6D2A8',{tp:slat(.2,.41),f:a_fu(1.88,.06,function(W){ return R(0,0,W,100,dk); })}));
      s.push(shoe(.2,.68,.93,.2,'#E05D5D',.12),shoe(.36,.68,.93,.2,'#E05D5D',.12),shoe(.72,.68,.93,.2,'#8A5A3A',.3,'#5B4636'),shoe(.88,.68,.93,.2,'#8A5A3A',.3,'#5B4636'),shoe(1.3,.68,.93,.2,'#4F81BD',.12),shoe(1.46,.68,.93,.2,'#4F81BD',.12),
        shoe(.4,.43,.64,.5,'#F4A9C2',.07,'#F4A9C2'),shoe(.56,.43,.64,.5,'#F4A9C2',.07,'#F4A9C2'),shoe(1.2,.43,.64,.5,'#F2C14E',.12,'#3A3F47'),shoe(1.36,.43,.64,.5,'#F2C14E',.12,'#3A3F47'));
      s=s.concat(a_plant(.4,.3,.8,1.0,'#C9784E','#6FAE5A'));
      s.push(Y(1.5,.3,.08,.8,.83,'#F4F1EA','#E8DCC4'),B(1.44,.27,1.5,.31,.83,.85,'#E2C25A'),B(1.52,.28,1.57,.33,.83,.85,'#C9CED6'),Y(1.05,.3,.05,.8,1.0,'#3A3F47'),O(1.05,.3,1.04,.05,'#E05D5D'));
      return s; }},
    {id:'a_rug_persian',n:'波斯地毯',cat:'地毯',w:3,h:2,c:2200,u:40,rug:1,act:'rug',nw:1,m:function(){ var nv='#2F3E66', rd='#9E3434', gd='#E8C98A', cr='#F4E6C8', o='';
      for(var y=4;y<77;y+=2.6) o+=Ln(0,f1(y),6,f1(y),cr,.9)+Ln(114,f1(y),120,f1(y),cr,.9);
      o+=R(5,2,110,76,nv,3,'#1F2A48',1.2)+R(9,6,102,68,'none',0,gd,.8)+R(12,9,96,62,rd,2,gd,1);
      for(var x=14;x<107;x+=6) o+=Pa('M'+x+' 4 l2 2 l-2 2 l-2 -2 Z',gd)+Pa('M'+x+' 72 l2 2 l-2 2 l-2 -2 Z',gd);
      for(var y2=12;y2<70;y2+=6) o+=Pa('M7 '+y2+' l2 2 l-2 2 l-2 -2 Z',gd)+Pa('M113 '+y2+' l2 2 l-2 2 l-2 -2 Z',gd);
      [[12,9,1,1],[108,9,-1,1],[12,71,1,-1],[108,71,-1,-1]].forEach(function(c){ o+=Pa('M'+c[0]+' '+c[1]+' h'+(18*c[2])+' q'+(-4*c[2])+' '+(10*c[3])+' '+(-18*c[2])+' '+(14*c[3])+' Z',nv,gd,.8)+C(c[0]+6*c[2],c[1]+5*c[3],2,gd); });
      o+=Pa('M60 13 L78 24 L92 40 L78 56 L60 67 L42 56 L28 40 L42 24 Z',nv,gd,1.2)+Pa('M60 20 L74 30 L84 40 L74 50 L60 60 L46 50 L36 40 L46 30 Z',rd,gd,.8)+Pa('M60 28 L68 34 L74 40 L68 46 L60 52 L52 46 L46 40 L52 34 Z',cr)+star(60,40,8,rd)+C(60,40,3,gd);
      [[60,10],[60,70]].forEach(function(p){ o+=C(p[0],p[1],2.4,gd); });
      [[24,22],[96,22],[24,58],[96,58],[36,14],[84,14],[36,66],[84,66]].forEach(function(p,i){ o+=C(p[0],p[1],2.6,i%2?cr:gd)+C(p[0]-2.4,p[1],1.2,cr)+C(p[0]+2.4,p[1],1.2,cr)+C(p[0],p[1]-2.4,1.2,cr)+C(p[0],p[1]+2.4,1.2,cr); });
      return [F(o)]; }},
    {id:'a_rug_geo',n:'北歐幾何地毯',cat:'地毯',w:2,h:2,c:1100,rug:1,nw:1,m:function(){ var cr='#F4EFE4', tl='#5E9A96', mu='#E0B04A', co='#E07A5F', ch='#4A4F57', o='';
      for(var x=6;x<75;x+=3.4) o+=Ln(f1(x),0,f1(x),4,'#D8CFBC',1)+Ln(f1(x),76,f1(x),80,'#D8CFBC',1);
      o+=R(2,4,76,72,cr,2,'#CFC6B2',1)+R(6,8,68,64,'none',0,ch,.8);
      for(var i=0;i<6;i++){ var x0=8+i*10.67; o+=Pa('M'+f1(x0)+' 12 l5.33 8 l5.33 -8 Z',i%2?tl:co)+Pa('M'+f1(x0)+' 68 l5.33 -8 l5.33 8 Z',i%2?co:tl); }
      o+=R(8,22,64,1.4,ch)+R(8,56.6,64,1.4,ch);
      for(var j=0;j<4;j++){ var cx=17+j*15.3; o+=Pa('M'+f1(cx)+' 28 l7 12 l-7 12 l-7 -12 Z',j%2?mu:tl)+Pa('M'+f1(cx)+' 33 l4 7 l-4 7 l-4 -7 Z',cr)+C(f1(cx),40,1.6,ch); }
      for(var k=0;k<9;k++) o+=C(f1(10+k*7.5),25.5,1,co)+C(f1(10+k*7.5),54.5,1,co);
      return [F(o)]; }},
    {id:'a_rug_picnic',n:'格紋野餐墊',cat:'地毯',w:2,h:2,c:600,rug:1,act:'snack',nw:1,m:function(){ var rd='#E05252', o='';
      o+=R(3,3,74,74,'#FFFFFF',2)+a_ging(5,5,70,70,5.8,'#FFFFFF',rd)+R(3,3,74,74,'none',2,'#B03A3A',1.8)+R(5.5,5.5,69,69,'none',1,'#FFFFFF',.6,' stroke-dasharray="2 1.6"');
      o+=Pa('M77 61 L61 77 L77 77 Z','#F7D0D0','#B03A3A',.8);
      o+=C(26,28,9,'#FFFFFF','#D8D0C0',.8)+C(26,28,6.5,'#F7F4EE')+R(20,24,12,8,'#E8C27A',1.5)+R(20,26.6,12,1.4,'#7FBF7A')+R(20,28.4,12,1.2,'#E05D5D');
      o+=C(50,22,4.6,'#D9453A')+Ln(50,17.6,51,15.6,'#6E4F36',.8)+E(52.4,16.4,2,1,'#6FAE5A');
      o+=R(44,40,10,14,'#F2C14E',1.2,'#C4962E',.6)+R(46,42,6,4,'#FFFFFF',1)+Ln(51,40,53,36,'#E05D5D',.8);
      o+=C(30,52,7,'#FFFFFF','#D8D0C0',.8)+C(28,51,2.4,'#C98E5A')+C(32,53,2.4,'#C98E5A')+C(30,49,2.2,'#E8A0B4');
      o+=Pa('M58 54 l8 0 l-4 7 Z','#E8DCC4','#C9BFA8',.6)+R(62,30,8,10,'#F4F1EA',1.5,'#9AA0A8',.5)+C(66,30,4,'none','#9AA0A8',.5);
      return [F(o)]; }},
    {id:'a_rug_cow',n:'牛皮地毯',cat:'地毯',w:2,h:2,c:1400,u:30,rug:1,nw:1,m:function(){ var bk='#3E3430', o='';
      o+=Pa('M14 10 Q22 14 28 8 Q40 4 52 8 Q58 14 66 9 Q72 16 68 26 Q74 40 69 54 Q74 64 66 71 Q58 66 52 72 Q40 76 28 72 Q22 66 14 71 Q8 64 12 54 Q6 40 11 26 Q8 16 14 10 Z','#F4EFE4','#CFC6B2',1.2);
      o+=Pa('M18 16 Q30 12 33 24 Q30 36 20 32 Q14 26 18 16 Z',bk)+Pa('M46 12 Q60 12 63 24 Q56 30 48 26 Q42 18 46 12 Z',bk)+Pa('M36 40 Q52 34 57 48 Q52 62 40 58 Q32 50 36 40 Z',bk)+Pa('M14 50 Q24 46 27 58 Q22 66 16 63 Q12 57 14 50 Z',bk)+Pa('M58 58 Q66 56 66 64 Q62 70 56 66 Z','#6E5A4E')+C(28,44,3,bk)+C(62,38,2.4,bk);
      var d=''; for(var i=0;i<26;i++){ var x=14+(i*17)%52, y=14+(i*23)%52; d+='M'+x+' '+y+' l2 1 '; } o+=Pa(d,'','#B8AE9E',.6,' opacity=".7"');
      return [F(o)]; }},
    {id:'a_rug_flower',n:'花朵地毯',cat:'地毯',w:2,h:2,c:900,rug:1,nw:1,m:function(){ var pk='#F4A9C2', pd='#D9708F', o='';
      for(var i=0;i<8;i++){ var a=i*Math.PI/4+Math.PI/8, x=40+Math.cos(a)*30, y=40+Math.sin(a)*30; o+=E(f1(x),f1(y),8,5,'#7FBF7A','#4F9A52',.6,' transform="rotate('+f1(a*180/Math.PI)+' '+f1(x)+' '+f1(y)+')"'); }
      for(var j=0;j<8;j++){ var b=j*Math.PI/4, px=40+Math.cos(b)*22, py=40+Math.sin(b)*22, rot=' transform="rotate('+f1(b*180/Math.PI)+' '+f1(px)+' '+f1(py)+')"'; o+=E(f1(px),f1(py),15,10.5,pk,pd,1,rot)+E(f1(px),f1(py),9,5.5,'none','#FFFFFF',.8,rot+' stroke-dasharray="2 1.6"'); }
      o+=C(40,40,14,'#F7D34E','#D9A92E',1)+C(40,40,9,'#F2B93A')+a_dots(33,47,40,4,1.2,'#B8862A')+a_dots(35,45,35,3,1.1,'#B8862A')+a_dots(35,45,45,3,1.1,'#B8862A');
      return [F(o)]; }},
    {id:'a_rug_ocean',n:'海洋地毯',cat:'地毯',w:3,h:2,c:1300,u:30,rug:1,nw:1,m:function(){ var o='';
      o+=R(2,2,116,76,'#5FA9D4',12,'#3E8DB0',1.6)+Pa('M2 30 Q30 24 60 30 T118 28 V66 Q118 78 106 78 H14 Q2 78 2 66 Z','#4C97C6')+Pa('M2 54 Q30 48 60 54 T118 52 V66 Q118 78 106 78 H14 Q2 78 2 66 Z','#3E86B6');
      o+=Pa('M2 66 Q2 78 14 78 H42 Q34 66 18 64 Q8 62 2 58 Z','#F2DFB4')+C(14,72,1.6,'#E8A0B4')+C(24,74,1.2,'#FFFFFF')+star(30,70,3.4,'#F28C28');
      o+=Pa('M10 18 q6 -5 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0','','#BFE3F2',1.4)+Pa('M24 42 q6 -5 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0','','#8CC6E6',1.2);
      o+=Pa('M78 14 Q92 8 104 16 Q110 20 108 24 Q96 28 84 24 L76 28 L77 22 L72 18 Z','#2F5F8A')+C(100,17,1.2,'#FFFFFF')+Pa('M92 9 q2 -6 0 -7 M92 9 q4 -5 6 -4','','#BFE3F2',1);
      o+=a_fish(34,34,1.3,'#F2A65A')+a_fish(60,46,1.1,'#F2C14E',1)+a_fish(88,58,1.2,'#E8728C')+a_fish(48,62,.9,'#9B7FC8',1)+a_fish(96,40,.8,'#9BD48A');
      o+=Pa('M60 78 q-4 -10 2 -18 q4 -6 0 -12 M66 78 q4 -8 -1 -14 M108 78 q-5 -12 2 -20','','#4F9A52',2.2)+C(70,24,2,'#FFFFFF','#BFE3F2',.6)+C(73,19,1.4,'#FFFFFF','#BFE3F2',.6)+C(44,24,1.6,'#FFFFFF','#BFE3F2',.6);
      o+=Pa('M86 70 q2 -4 6 -2 q4 -4 6 2 q-2 4 -6 3 q-4 2 -6 -3 Z','#E05D5D')+C(89,67,.8,'#2B2B2B')+C(95,67,.8,'#2B2B2B');
      return [F(o)]; }},
    {id:'a_rug_pom',n:'毛球圓毯',cat:'地毯',w:2,h:2,c:1000,rug:1,nw:1,m:function(){ var cs=['#E8A0B4','#9FC8E8','#F2D97A','#A8D8B8'], o='';
      for(var i=0;i<18;i++){ var a=i*Math.PI*2/18; o+=C(f1(40+Math.cos(a)*34),f1(40+Math.sin(a)*34),4.6,cs[i%4],shade(cs[i%4],.8),.6); }
      o+=C(40,40,32,'#F7EFE4','#DCCFBB',1)+C(40,40,27,'none','#E8A0B4',3)+C(40,40,22,'none','#9FC8E8',3)+C(40,40,17,'none','#F2D97A',3)+C(40,40,12,'#A8D8B8');
      for(var j=0;j<6;j++){ var b=j*Math.PI/3; o+=E(f1(40+Math.cos(b)*6),f1(40+Math.sin(b)*6),4,2.6,'#FFFFFF','','',' transform="rotate('+f1(b*180/Math.PI)+' '+f1(40+Math.cos(b)*6)+' '+f1(40+Math.sin(b)*6)+')"'); }
      o+=C(40,40,3,'#F2C14E')+a_boucle(80,80,0,1,'#000000',1);
      var d=''; for(var k=0;k<36;k++){ var c=k*Math.PI/18; d+='M'+f1(40+Math.cos(c)*29)+' '+f1(40+Math.sin(c)*29)+' l'+f1(Math.cos(c)*2)+' '+f1(Math.sin(c)*2)+' '; } o+=Pa(d,'','#DCCFBB',.8);
      return [F(o)]; }},
    {id:'a_rug_runner',n:'長條走道毯',cat:'地毯',w:1,h:3,c:700,rug:1,nw:1,m:function(){ var bl='#3F6F8F', gd='#E8C98A', rd='#C0583F', cr='#F4E6C8', o='';
      for(var x=4;x<37;x+=2.4) o+=Ln(f1(x),0,f1(x),5,cr,.9)+Ln(f1(x),115,f1(x),120,cr,.9);
      o+=R(3,5,34,110,bl,2,'#2B4F66',1.2)+R(6,8,28,104,'none',0,gd,1)+R(3,12,34,2.4,rd)+R(3,105.6,34,2.4,rd);
      for(var i=0;i<4;i++){ var cy=26+i*22.7; o+=Pa('M20 '+f1(cy-10)+' l10 10 l-10 10 l-10 -10 Z',gd)+Pa('M20 '+f1(cy-6)+' l6 6 l-6 6 l-6 -6 Z',rd)+Pa('M20 '+f1(cy-2.6)+' l2.6 2.6 l-2.6 2.6 l-2.6 -2.6 Z',cr)+Pa('M7 '+f1(cy)+' l3 -3 l3 3 l-3 3 Z',cr)+Pa('M27 '+f1(cy)+' l3 -3 l3 3 l-3 3 Z',cr); }
      for(var j=0;j<3;j++){ var y=37.4+j*22.7; o+=R(8,f1(y-.6),24,1.2,rd); }
      return [F(o)]; }},
    // ---- B 組 ----
{id:'b_bakebench',n:'烘焙工作台',cat:'廚房',w:2,h:1,c:1100,act:'snack',nw:1,m:function(){ var bb=function(fw,n){ return b_fc(fw,.1,function(k){ var o='', i; for(i=0;i<n;i++) o+=R(f1(i*k/n),0,f1(k/n+2),100,i%2?'#E3C08F':'#D2A970'); return o+R(0,0,k,18,'#F2D7AE'); }); },
        dr=b_fc(1.76,.16,function(k){ return [.05,.53].map(function(x){ return R(f1(k*x),14,f1(k*.42),72,'#D4AC78',8,'#8A6A4F',8)+R(f1(k*(x+.17)),42,f1(k*.08),16,'#E7C37A',6,'#8A6A4F',4); }).join(''); }),
        sk=b_fc(.4,.34,function(k){ return Ln(0,12,k,12,'#C9B79A',2.4,' stroke-dasharray="5 4"')+R(f1(k*.14),28,f1(k*.72),48,'#FFFFFF',5,'#C9B79A',2.4)+Tx(f1(k/2),61,'麵粉','24','#B5651D',' font-weight="700"')+Pa('M'+f1(k*.5)+' 70 v18 M'+f1(k*.5)+' 76 l-6 -5 M'+f1(k*.5)+' 76 l6 -5','','#D9A35B',2); }),
        ck='', eg='', i, j; for(i=0;i<3;i++) for(j=0;j<2;j++){ ck+=C(f1(3.2+i*4.4),f1(3.6+j*5.6),2,'#D9A35B','#A86F35',.4)+C(f1(2.6+i*4.4),f1(3.1+j*5.6),.5,'#5E3A22')+C(f1(3.8+i*4.4),f1(4.2+j*5.6),.45,'#5E3A22'); eg+=E(f1(2.6+i*3.8),f1(3.6+j*5.4),1.7,2.1,j?'#F6E3C8':'#FFF6EA','#C9B79A',.3); }
      var en=function(x){ return [B(x,.1,x+.1,.2,0,.88,'#A67C52',{t:'#D2A970'}),B(x,.8,x+.1,.9,0,.88,'#A67C52',{t:'#D2A970'}),B(x,.2,x+.1,.8,.12,.2,'#8A6A4F'),B(x,.2,x+.1,.8,.66,.78,'#8A6A4F')]; };
      return [b_sh(1,.52,44,19)].concat(en(0),en(1.9),[
        B(.1,.19,1.9,.81,.18,.24,'#B58B5E'),
        B(.22,.3,.62,.72,.24,.58,'#F4EBDA',{f:sk,tp:b_tp(.22,.3,E(8,8.4,4,3,'#E3D5BA','#C9B79A',.5)+Ln(5,8.4,11,8.4,'#B58B5E',.6))}),
        B(.68,.3,1.0,.62,.24,.36,'#C89B6D',{f:b_fc(.32,.12,function(k){ return Ln(0,35,k,35,'#A67C52',8)+Ln(0,70,k,70,'#A67C52',8); }),tp:b_tp(.68,.3,R(.6,.6,11.6,11.6,'#E3C79B',1)+eg)}),
        B(.12,.08,1.88,.92,.62,.78,'#B8875A',{f:dr}),
        B(.1,.04,1.9,.96,.78,.88,'#E3C08F',{f:bb(1.8,22),rt:bb(.92,10),tp:b_tp(.1,.04,E(21,16,12,7.5,'#FFFFFF','','',' opacity=".7"')+E(31,24,6,3,'#FFFFFF','','',' opacity=".55"')+C(10,26,1.2,'#FFFFFF')+C(36,10,1,'#FFFFFF')+C(14,8,.8,'#FFFFFF'))}),
        Y(.62,.45,.14,.88,.93,'#F3DDB0','#FBEFD2'),
        B(.2,.72,.94,.8,.88,.94,'#D8A86A',{f:b_fc(.74,.06,function(k){ return R(0,0,f1(k*.12),100,'#A67C52')+R(f1(k*.88),0,f1(k*.12),100,'#A67C52')+R(f1(k*.12),0,f1(k*.76),30,'#E8BE80'); })}),
        B(.97,.5,1.32,.86,.88,.9,'#9AA6B2',{tp:b_tp(.97,.5,ck)}),
        B(1.4,.18,1.84,.72,.88,.94,'#E05D5D'),B(1.53,.2,1.71,.4,.94,1.3,'#E05D5D'),Y(1.62,.54,.14,.94,1.1,'#DDE2E8','#AEB8C2'),Y(1.62,.54,.02,1.06,1.22,'#9AA6B2'),
        B(1.5,.18,1.74,.68,1.22,1.38,'#E05D5D',{rt:b_fc(.5,.16,function(k){ return R(0,36,k,26,'#F4F1EA')+C(f1(k*.16),50,20,'#C9CED6','#7E8A96',5); }),f:b_fc(.24,.16,function(k){ return C(f1(k/2),50,26,'#F4F1EA','#B84A44',6); })})]); }},
    {id:'b_stove',n:'瓦斯爐',cat:'廚房',w:1,h:1,c:800,nw:1,m:function(){ var bf=b_fc(.84,.77,function(k){ var o=R(0,0,k,19,'#D5DCE3'), i, x; for(i=0;i<4;i++){ x=f1(k*(.17+i*.22)); o+=C(x,9.5,5,'#3A3F47','#1F2328',1)+Ln(x,9.5,x,5.5,'#FFFFFF',1.2); }
          return o+R(7,24,f1(k-14),60,'#3A3F47',5)+R(10,27,f1(k-20),4.5,'#C9CED6',2,'#7E8A96',1)+R(15,36,f1(k-30),40,'#1F2328',3)+R(19,58,f1(k-38),3,'#E3893B',1.5,'','',' opacity=".8"')+b_gl(15,36,k-30,40)+R(8,87,f1(k-16),9,'#D5DCE3',2,'#AEB8C2',1)+R(f1(k/2-10),90,20,3,'#9AA6B2',1.5); }),
        sd=b_fc(.77,.77,function(k){ return R(0,0,k,19,'#C9D1D9')+[0,1,2,3].map(function(i){ return Ln(f1(k*.25),30+i*6,f1(k*.75),30+i*6,'#AEB8C2',1.6); }).join('')+R(6,87,f1(k-12),9,'#C9D1D9',2); }),
        bn=''; [[9.6,9.2],[25.6,9.2],[9.6,23.6],[25.6,23.6]].forEach(function(p){ var x=p[0], y=p[1]; bn+=C(x,y,6.4,'#3A3F47','#555B63',.8)+Ln(x-7,y,x+7,y,'#6B737C',1.1)+Ln(x,y-7,x,y+7,'#6B737C',1.1)+C(x,y,2.4,'#7E8A96','#2A2E35',.4); });
      return [b_sh(.5,.56,21,15),B(.1,.17,.9,.9,0,.05,'#2A2E35'),
        B(.08,.15,.92,.92,.05,.82,'#E8EDF2',{f:bf,rt:sd}),
        B(.06,.13,.94,.94,.82,.87,'#2A2E35',{tp:b_tp(.06,.13,bn)}),
        B(.08,.08,.92,.13,.82,1.16,'#D5DCE3',{f:b_fc(.84,.34,function(k){ return R(f1(k*.36),18,f1(k*.28),42,'#1F2328',4)+Tx(f1(k/2),48,'12:30','26','#9BE07A',' font-weight="700"')+C(f1(k*.15),40,8,'#9AA6B2')+C(f1(k*.85),40,8,'#9AA6B2')+R(0,80,k,20,'#C9D1D9'); })}),
        Y(.3,.36,.15,.87,1.04,'#E05D5D','#C94A4A'),Y(.3,.36,.155,1.04,1.07,'#F07A7A','#F28C8C'),O(.3,.36,1.1,.03,'#5B4636'),B(.105,.34,.145,.38,.99,1.02,'#5B4636'),B(.455,.34,.495,.38,.99,1.02,'#5B4636'),
        Y(.7,.72,.12,.87,1.0,'#C9CED6','#DDE2E8'),Y(.7,.72,.075,1.0,1.04,'#C9CED6','#E8ECEF'),B(.81,.7,.9,.74,.93,.97,'#C9CED6'),B(.66,.7,.74,.74,1.06,1.12,'#2A2E35')]; }},
    {id:'b_oven',n:'烤箱櫃',cat:'廚房',w:1,h:1,c:1400,u:30,nw:1,m:function(){ var fo=b_fc(.84,1.74,function(k){ var dw=(k-8)/2;
          return R(3,2,f1(dw),30,'#D4A777',2,'#8A6A4F',1.2)+R(f1(5+dw),2,f1(dw),30,'#D4A777',2,'#8A6A4F',1.2)+b_grain(k,'#A67C52',3,4,30,.6)+C(f1(dw-1),26,1.5,'#E7C37A','#8A6A4F',.5)+C(f1(9+dw),26,1.5,'#E7C37A','#8A6A4F',.5)
            +R(2,35,f1(k-4),35,'#3A3F47',2,'#2A2E35',1)+R(4,36.5,f1(k-8),6,'#2A2E35',1)+C(10,39.5,1.7,'#F2C14E')+C(16,39.5,1.7,'#E05D5D')+R(f1(k-22),37.5,15,4,'#1F2328',.8)+Tx(f1(k-14.5),40.8,'180°','3.4','#F28C28',' font-weight="700"')
            +R(7,47,f1(k-14),20,'#E3893B',2,'#1F2328',1.4)+R(9,49,f1(k-18),16,'#FFC864',1.5)+Ln(9,59,f1(k-9),59,'#B5651D',.8)+E(f1(k/2),57.2,9.5,3.4,'#B5651D')+E(f1(k/2),56.4,8,2.3,'#E0A050')+b_gl(9,49,k-18,16,.5)
            +R(3,73,f1(k-6),11,'#D4A777',1.5,'#8A6A4F',1.2)+R(3,86,f1(k-6),11,'#D4A777',1.5,'#8A6A4F',1.2)+R(f1(k/2-6),77.5,12,2,'#E7C37A',1)+R(f1(k/2-6),90.5,12,2,'#E7C37A',1); }),
        so=b_fc(.74,1.74,function(k){ return R(3,2,f1(k-6),96,'none',2,'#A67C52',1.2)+b_grain(k,'#A67C52',8,4,96,.6); });
      return [b_sh(.5,.56,21,15),B(.1,.2,.9,.9,0,.06,'#6B4C33'),
        B(.08,.18,.92,.92,.06,1.8,'#C89B6D',{f:fo,rt:so}),B(.22,.92,.78,.955,1.0,1.03,'#C9CED6'),B(.06,.16,.94,.92,1.8,1.86,'#A67C52'),
        Y(.62,.52,.05,1.86,1.93,'#F4F1EA'),Y(.62,.52,.17,1.93,1.95,'#FFFFFF','#FFFFFF'),Y(.62,.52,.13,1.95,2.07,'#F6C9C9','#FFF0F5'),O(.62,.52,2.1,.03,'#E05D5D'),O(.56,.48,2.09,.02,'#FFFFFF'),O(.68,.56,2.09,.02,'#FFFFFF')].concat(b_plant(.27,.4,1.86,.9)); }},
    {id:'b_ricecooker',n:'電鍋碗櫃',cat:'廚房',w:1,h:1,c:700,nw:1,m:function(){ var cf=b_fc(.84,.67,function(k){ var dw=(k-12)/2, o='';
          [4,8+dw].forEach(function(x,i){ var cx=x+dw/2; o+=R(f1(x),5,f1(dw),90,'#E3C79B',3,'#A67C52',2.2)+R(f1(x+6),11,f1(dw-12),42,'#D5ECF5',2,'#A67C52',1.6)
            +Pa('M'+f1(cx-13)+' 38 h26 l-4 9 h-18 Z','#FFFFFF','#B4C4D3',1)+Pa('M'+f1(cx-13)+' 29 h26 l-4 8 h-18 Z','#FFFFFF','#B4C4D3',1)+Ln(f1(cx-12),30.5,f1(cx+12),30.5,'#4F81BD',1.2)+b_gl(x+6,11,dw-12,42,.7)
            +R(f1(x+6),59,f1(dw-12),30,'none',2,'#A67C52',1.4)+C(f1(i?x+7:x+dw-7),56,3.2,'#E7C37A','#8A6A4F',1); });
          return o; }),
        cs=b_fc(.72,.67,function(k){ return R(5,5,f1(k-10),90,'none',3,'#A67C52',1.6)+b_grain(k,'#B58B5E',4,8,92,.8); });
      return [b_sh(.5,.56,20,14),B(.1,.22,.9,.9,0,.05,'#8A6A4F'),B(.08,.2,.92,.92,.05,.72,'#D8B88A',{f:cf,rt:cs}),B(.06,.18,.94,.94,.72,.77,'#B8875A'),
        Y(.4,.54,.2,.77,.8,'#5B6B7A','#6B7A8F'),Y(.4,.54,.22,.8,1.02,'#8FCFB0','#A9DCC3'),Y(.4,.54,.2,1.02,1.06,'#C9CED6','#DDE2E8'),Y(.4,.54,.12,1.06,1.09,'#C9CED6','#E8ECEF'),O(.4,.54,1.12,.035,'#2A2E35'),
        B(.13,.52,.18,.56,.95,.99,'#2A2E35'),B(.62,.52,.67,.56,.95,.99,'#2A2E35'),B(.37,.75,.43,.78,.84,.9,'#E05D5D'),
        Y(.79,.38,.075,.77,.8,'#F4F1EA'),Y(.79,.38,.1,.8,.86,'#FFFFFF','#E8EEF3'),Y(.79,.38,.1,.86,.88,'#4F81BD','#FFFFFF'),
        Y(.8,.76,.055,.77,.9,'#C89B6D','#8A6A4F'),Y(.785,.75,.009,.9,1.04,'#B5651D'),Y(.815,.77,.009,.9,1.02,'#B5651D'),Y(.8,.735,.009,.9,1.0,'#E05D5D')]; }},
    {id:'b_island',n:'中島料理台',cat:'廚房',w:2,h:1,c:2200,u:40,nw:1,m:function(){ var df=b_fc(1.92,.78,function(k){ var w=k/4, o='', i, x; for(i=0;i<4;i++){ x=i*w; o+=R(f1(x+3),5,f1(w-6),90,'#55779A',3,'#2F4560',2)+R(f1(x+11),14,f1(w-22),72,'none',2,'#3B5878',1.8)+R(f1(i%2?x+9:x+w-12),34,3,26,'#E7C37A',1.5); }
          return o+R(f1(w+16),8,28,44,'#F4F1EA',2)+R(f1(w+16),16,28,5,'#E05D5D')+R(f1(w+16),40,28,5,'#E05D5D')+Ln(f1(w+12),8,f1(w+48),8,'#C9CED6',3); }),
        ds=b_fc(.8,.78,function(k){ return R(4,5,f1(k-8),90,'#55779A',3,'#2F4560',2)+R(12,14,f1(k-24),72,'none',2,'#3B5878',1.8)+C(f1(k/2),50,4,'#E7C37A','#2F4560',1); }),
        vn=Pa('M2 30 q10 -6 18 -2 t20 -9 t16 3','','#C9C9CE',.6)+Pa('M48 4 q6 7 14 3 t14 9','','#D5D5DA',.6)+Pa('M60 36 q4 -6 12 -6','','#D5D5DA',.5);
      return [b_sh(1,.52,44,19),B(.06,.14,1.94,.9,0,.06,'#2F4560'),B(.04,.12,1.96,.92,.06,.84,'#4A6A8C',{f:df,rt:ds}),
        B(0,0,2,1,.84,.92,'#F4F2EE',{f:b_fc(2,.08,function(k){ return Pa('M0 40 q'+f1(k*.2)+' -30 '+f1(k*.4)+' 0 t'+f1(k*.4)+' 0','','#D0D0D5',14); }),tp:b_tp(0,0,vn+R(10,10,20,15,'#C9D6E2',3,'#8E9AA6',1)+R(12,12,16,11,'#AEBFCF',2)+C(20,17.5,1,'#7E8A96'))}),
        Y(.5,.17,.03,.92,1.14,'#C9CED6'),B(.48,.17,.52,.36,1.11,1.15,'#C9CED6'),Y(.5,.35,.018,1.06,1.11,'#C9CED6'),B(.56,.15,.64,.19,1.0,1.03,'#C9CED6'),
        B(1.04,.28,1.5,.72,.92,.95,'#D8A86A',{tp:b_tp(1.04,.28,Ln(2,4,16,4,'#C08A50',.5)+Ln(2,9,16,9,'#C08A50',.5)+Ln(2,14,16,14,'#C08A50',.5))}),B(1.14,.36,1.42,.42,.95,1.0,'#5D9E4F'),O(1.2,.54,.99,.05,'#F28C28'),O(1.34,.56,1.0,.06,'#E05D5D'),B(1.1,.64,1.38,.67,.95,.96,'#C9CED6'),B(1.38,.635,1.47,.675,.95,.97,'#2A2E35'),
        Y(1.74,.5,.08,.92,.95,'#E8EEF3'),Y(1.74,.5,.17,.95,1.02,'#FFFFFF','#EAD9B0'),O(1.68,.46,1.07,.06,'#F2C14E'),O(1.8,.53,1.07,.06,'#E05D5D'),O(1.73,.58,1.08,.055,'#9BE07A'),O(1.76,.43,1.1,.05,'#F28C28')]; }},
    {id:'b_brkbar',n:'早餐吧檯桌',cat:'廚房',w:2,h:1,c:1300,nw:1,m:function(){ var sl=function(fw){ return b_fc(fw,.9,function(k){ var o='', n=Math.round(fw*9), i; for(i=0;i<n;i++) o+=R(f1(i*k/n),0,f1(k/n+1),92,i%2?'#C89B6D':'#B8895C')+Ln(f1(i*k/n),0,f1(i*k/n),92,'#9A6E46',1.2); return o+b_grain(k,'#A67C52',3,10,85,.8)+R(0,92,k,8,'#6B4C33'); }); },
        st=function(x){ return [Y(x,.8,.12,0,.04,'#7E8A96','#9AA6B2'),Y(x,.8,.03,.04,.42,'#9AA6B2'),Y(x,.8,.09,.18,.205,'#C9CED6'),Y(x,.8,.11,.42,.45,'#7E8A96'),Y(x,.8,.15,.45,.52,'#E05D5D','#F07A7A')]; };
      return [b_sh(1,.45,44,20),B(0,.05,2,.48,0,.9,'#C89B6D',{f:sl(2),rt:sl(.43)}),B(0,0,2,.6,.9,.97,'#F4F1EA',{f:b_fc(2,.07,function(k){ return R(0,0,k,30,'#FFFFFF')+R(0,80,k,20,'#D8D0C0'); })}),
        Y(.45,.3,.14,.97,.99,'#FFFFFF','#F7F7F7'),B(.34,.2,.49,.34,.99,1.03,'#D9A35B',{t:'#F3D9A4'}),Y(.54,.4,.055,.99,1.0,'#FFFFFF','#FFFFFF'),Y(.54,.4,.025,1.0,1.012,'#F2C14E','#F7B733')].concat(
        b_mug(.85,.3,.97,'#F28CB1'),[Y(1.12,.32,.05,.97,1.13,'#F7A93B','#FFC27A'),Y(1.13,.31,.008,1.13,1.22,'#E05D5D'),
        Y(1.6,.3,.06,.97,1.12,'#8DB8E0','#A9CCEA'),Y(1.6,.3,.012,1.12,1.18,'#5D9E4F'),O(1.57,.28,1.21,.05,'#F28CB1'),O(1.64,.33,1.18,.045,'#F2C14E'),O(1.6,.26,1.24,.04,'#FFFFFF')],st(.5),st(1.5)); }},
    {id:'b_pantry',n:'廚房置物架',cat:'廚房',w:1,h:1,c:600,nw:1,m:function(){ var s=[b_sh(.5,.5,20,13)], wm='', i; for(i=1;i<10;i++) wm+=Ln(f1(i*2.88),0,f1(i*2.88),22.4,'#9AA6B2',.4);
      [[.1,.18],[.86,.18],[.1,.78],[.86,.78]].forEach(function(p){ s.push(B(p[0],p[1],p[0]+.04,p[1]+.04,0,1.42,'#7E8A96',{t:'#AEB8C2'})); });
      [.06,.5,.94,1.38].forEach(function(z){ s.push(B(.14,.22,.86,.78,z,z+.04,'#C9CED6',{tp:b_tp(.14,.22,wm)})); });
      return s.concat([
        Y(.35,.42,.15,.1,.31,'#C89B6D','#7A5A3D'),O(.3,.4,.33,.06,'#C9A26B'),O(.43,.47,.33,.06,'#B8915A'),
        Y(.62,.6,.14,.1,.38,'#CFEFFF','#B4DDF2'),Y(.62,.6,.145,.38,.43,'#4F81BD','#6A9AD0'),
        Y(.35,.42,.15,.54,.8,'#F2E4C8','#EAD9B0'),Y(.35,.42,.155,.8,.84,'#B0763C','#C48A50'),Y(.62,.6,.13,.54,.76,'#F7C548','#F9D46E'),Y(.62,.6,.135,.76,.8,'#E05D5D','#F07A7A'),
        Y(.35,.42,.15,.98,1.1,'#4F81BD','#6A9AD0'),Y(.35,.42,.155,1.1,1.14,'#E7C37A','#F2D9A0'),Y(.58,.58,.1,.98,1.1,'#E05D5D','#C9CED6'),Y(.58,.58,.1,1.1,1.22,'#9BBB59','#C9CED6'),
        Y(.35,.42,.15,1.42,1.5,'#C89B6D','#A67C52'),B(.28,.36,.52,.5,1.5,1.58,'#D9A35B',{t:'#E8B878',tp:b_tp(.28,.36,Ln(3,2,5,4,'#B07A3A',.7)+Ln(7,2,9,4,'#B07A3A',.7)+Ln(11,2,13,4,'#B07A3A',.7)+Ln(15,2,17,4,'#B07A3A',.7))})].concat(b_plant(.64,.62,1.42,1.1))); }},
    {id:'b_dishrack',n:'碗盤架',cat:'廚房',w:1,h:1,c:350,nw:1,m:function(){ var s=[b_sh(.5,.52,20,13)], wr='', i; for(i=1;i<12;i++) wr+=Ln(f1(i*2.4),0,f1(i*2.4),18.4,'#7E8A96',.5);
      [[.1,.23],[.86,.23],[.1,.73],[.86,.73]].forEach(function(p){ s.push(B(p[0],p[1],p[0]+.04,p[1]+.04,0,1.1,'#AEB8C2',{t:'#E8EEF3'})); });
      s.push(B(.14,.27,.86,.73,.02,.08,'#8DB8E0',{f:b_fc(.72,.06,function(k){ return R(f1(k*.45),20,f1(k*.1),80,'#6FA0CC'); })}),
        B(.14,.27,.86,.73,.34,.37,'#C9CED6',{tp:b_tp(.14,.27,wr)}),B(.14,.27,.86,.73,.68,.71,'#C9CED6',{tp:b_tp(.14,.27,wr)}),
        Y(.5,.5,.22,.37,.43,'#FFFFFF','#EEF2F6'),Y(.5,.5,.19,.43,.49,'#DCEBF7','#FFFFFF'),Y(.5,.5,.16,.49,.55,'#FFFFFF','#F4F1EA'),Y(.5,.5,.13,.55,.6,'#F6DCDC','#FFFFFF'));
      ['#F7F7F4','#DCEBF7','#F7F7F4','#F6DCDC','#F7F7F4'].forEach(function(c,i){ var x=.38+i*.055; s.push(B(x,.32,x+.03,.68,.71,1.08,c,{rt:b_fc(.36,.37,function(k){ return C(f1(k/2),50,46,'none','#8DB8E0',4)+C(f1(k/2),50,30,'none','#E3EAF0',2); })})); });
      return s.concat([Y(.78,.4,.055,.71,.82,'#F28CB1','#E07AA0'),Y(.78,.6,.055,.71,.82,'#F2C14E','#E0A93B'),
        B(.9,.38,.98,.62,.4,.64,'#C9CED6',{rt:b_fc(.24,.24,function(k){ var o='', x; for(x=12;x<k;x+=16) o+=Ln(x,0,x,100,'#9AA6B2',4); return o; })}),Y(.93,.45,.012,.64,.8,'#E8C98A'),O(.93,.45,.82,.025,'#E8C98A'),Y(.95,.55,.012,.64,.78,'#C9CED6'),Y(.92,.56,.012,.64,.76,'#8A6A4F')]); }},
    {id:'b_toastbar',n:'早餐小櫃',cat:'廚房',w:1,h:1,c:650,nw:1,m:function(){ var cf=b_fc(.88,.6,function(k){ var o=R(5,5,f1(k-10),26,'#F9E3BC',3,'#C89B6D',2)+C(f1(k/2),18,3.6,'#C0392B','#8A3A2A',1)+R(5,36,f1(k-10),58,'#B8875A',3)+R(5,88,f1(k-10),6,'#A0744A');
          [['#C0392B',.22],['#F28C28',.5],['#8064A2',.78]].forEach(function(j){ var x=k*j[1]; o+=R(f1(x-9),58,18,30,j[0],3)+R(f1(x-10),52,20,7,'#F4F1EA',1.5,'#C9B79A',.8)+R(f1(x-7),67,14,10,'#FFFFFF',1.5)+Ln(f1(x-5),72,f1(x+5),72,'#C9B79A',1)+Ln(f1(x-6),62,f1(x-6),80,'#FFFFFF',1.2,' opacity=".5"'); });
          return o; }),
        cs=b_fc(.68,.6,function(k){ return R(6,6,f1(k-12),88,'none',3,'#C89B6D',2)+Ln(f1(k*.28),16,f1(k*.72),16,'#9AA6B2',3)+R(f1(k*.36),16,f1(k*.28),46,'#E05D5D',3)+Ln(f1(k*.36),30,f1(k*.64),30,'#FFFFFF',2)+Ln(f1(k*.36),44,f1(k*.64),44,'#FFFFFF',2)+Ln(f1(k*.5),16,f1(k*.5),62,'#FFFFFF',2); }),
        tf=function(h){ return b_fc(.26,h,function(k){ return R(6,8,f1(k-12),92,'#F6DDA8',8); }); };
      return [b_sh(.5,.56,20,14),B(.1,.25,.9,.86,0,.08,'#A67C52'),B(.06,.22,.94,.9,.08,.68,'#F6D9A8',{f:cf,rt:cs}),B(.04,.2,.96,.92,.68,.73,'#C89B6D'),
        B(.12,.3,.56,.6,.73,.76,'#5B6B7A'),B(.14,.32,.54,.58,.76,.96,'#9FD8C6',{f:b_fc(.4,.2,function(k){ return R(0,26,k,12,'#E8EEF3')+R(f1(k*.12),54,22,12,'#2A2E35',4)+C(f1(k*.78),64,12,'#F4F1EA','#5B6B7A',3)+Ln(f1(k*.78),64,f1(k*.78),55,'#5B6B7A',3); }),rt:b_fc(.26,.2,function(k){ return R(0,26,k,12,'#E8EEF3'); }),tp:b_tp(.14,.32,R(3,3,10,1.6,'#2A2E35',.8)+R(3,6.6,10,1.6,'#2A2E35',.8))}),
        B(.2,.39,.46,.42,.96,1.09,'#E3B26B',{f:tf(.13)}),B(.2,.48,.46,.51,.96,1.07,'#E3B26B',{f:tf(.11)}),
        Y(.76,.38,.07,.73,.86,'#C0392B','#E05D5D'),Y(.76,.38,.078,.86,.9,'#F28C8C','#F7B0B0'),
        Y(.74,.72,.11,.73,.75,'#FFFFFF','#FFFFFF'),B(.68,.67,.8,.75,.75,.79,'#FFE9A0',{t:'#FFF3C4'})]; }},
    {id:'b_blender',n:'果汁機吧',cat:'廚房',w:1,h:1,c:750,nw:1,m:function(){ var os=function(cx,cy,r){ var o=C(cx,cy,r,'#F7A93B')+C(cx,cy,r*.78,'#FFD98A'), i, a; for(i=0;i<6;i++){ a=i*Math.PI/3; o+=Ln(cx,cy,f1(cx+r*.78*Math.cos(a)),f1(cy+r*.78*Math.sin(a)),'#F7A93B',1.2); } return o; },
        cf=b_fc(.84,.61,function(k){ var dw=(k-12)/2; return R(4,5,f1(dw),90,'#8FD0B4',3,'#4E8A72',2)+R(f1(8+dw),5,f1(dw),90,'#8FD0B4',3,'#4E8A72',2)+os(f1(4+dw/2),46,14)+os(f1(8+dw*1.5),46,14)+C(f1(dw-4),80,3,'#FFFFFF','#4E8A72',1)+C(f1(dw+16),80,3,'#FFFFFF','#4E8A72',1); }),
        cs=b_fc(.7,.61,function(k){ return R(6,6,f1(k-12),88,'none',3,'#4E8A72',2)+C(f1(k/2),46,15,'#F7E06B')+C(f1(k/2),46,11,'#FFF6B8')+Pa('M'+f1(k/2)+' 31 q8 -10 16 -6 q-6 8 -16 6','#5D9E4F'); });
      return [b_sh(.5,.56,20,14),B(.1,.24,.9,.9,0,.05,'#4E8A72'),B(.08,.22,.92,.92,.05,.66,'#7FC4A8',{f:cf,rt:cs}),B(.06,.2,.94,.94,.66,.71,'#F4F1EA'),
        B(.27,.4,.53,.66,.71,.84,'#3A3F47',{f:b_fc(.26,.13,function(k){ return C(f1(k*.25),55,14,'#9BE07A')+C(f1(k*.5),55,14,'#F2C14E')+C(f1(k*.75),55,14,'#E05D5D'); })}),
        Y(.4,.53,.1,.84,1.03,'#F7A93B','#FFC27A'),Y(.4,.53,.11,1.03,1.16,'#DDF0F8','#EEF8FC'),Y(.4,.53,.115,1.16,1.2,'#3A3F47','#4A4F57'),O(.4,.53,1.22,.03,'#3A3F47'),B(.515,.51,.555,.55,.9,1.12,'#3A3F47'),
        O(.75,.36,.775,.07,'#F7A93B'),O(.84,.5,.77,.065,'#E05D5D'),O(.7,.52,.765,.06,'#F7E06B'),
        Y(.74,.8,.06,.71,.88,'#F7A93B','#FFC27A'),Y(.74,.8,.062,.85,.88,'#E8F6FB','#FFC27A'),Y(.76,.79,.01,.88,.98,'#F28CB1')]; }},
    {id:'b_fridge2',n:'雙門冰箱',cat:'廚房',w:1,h:1,c:2600,u:40,nw:1,m:function(){ var cal='', i, j; for(i=0;i<4;i++) for(j=0;j<3;j++) cal+=R(f1(12.5+i*6.2),f1(43+j*5.6),4.4,4,(i+j)%3?'#F4F1EA':'#FCE3E3');
      var ff=b_fc(.88,1.88,function(k){ return R(0,0,k,32.6,'#E6EFF4')+R(0,34,k,62.4,'#E6EFF4')+Ln(0,33.3,k,33.3,'#8E9AA6',1.3)+R(3,97,f1(k-6),2.4,'#9AA6B2',.8)
          +R(8,8,15,12,'#FFFFFF',.6,'#C9D3DD',.4)+R(9.5,9.5,12,7,'#8DB8E0')+Pa('M9.5 16.5 l4 -4 l3 2.5 l4.5 -4 v5.5 Z','#6DAE5B')+C(15.5,8,1.6,'#E05D5D')
          +C(9,40,2.2,'#E05D5D')+C(19,39,2.2,'#F2C14E')+R(6,42,14,13,'#FFF6A8',.6)+Ln(8,46,18,46,'#C9B79A',.6)+Ln(8,49,16,49,'#C9B79A',.6)+Ln(8,52,17,52,'#C9B79A',.6)
          +R(23,44,17,15,'#FFFFFF',.6,'#C9D3DD',.4)+C(28,49,2.6,'#F2C14E')+Pa('M30 58 l4 -6 l4 6 Z','#E05D5D')+nHeart(31.5,42,2.2,'#F28CB1')+Tx(f1(k/2-4),29,'COOL','3.2','#9AA6B2',' font-weight="700"')
          +b_gl(4,62,k-26,30,.5); }),
        fs=b_fc(.76,1.88,function(k){ return R(0,0,k,100,'#D6E1E8')+Ln(3,2,3,98,'#C0CDD7',1)+R(10,36,f1(k-20),28,'#FFFFFF',.6)+R(10,36,f1(k-20),5,'#E05D5D',.6)+cal+R(6,92,f1(k-12),5,'#9AA6B2',1); });
      return [b_sh(.5,.56,22,15),B(.08,.14,.92,.86,0,.04,'#5B6B7A'),B(.06,.12,.94,.88,.04,1.92,'#DCE7EE',{f:ff,rt:fs}),
        B(.76,.88,.8,.92,1.42,1.78,'#AEB8C2'),B(.76,.88,.8,.92,.6,1.18,'#AEB8C2'),B(.04,.1,.96,.88,1.92,1.95,'#C9D3DD'),
        B(.18,.3,.58,.64,1.95,2.06,'#C89B6D',{f:b_fc(.4,.11,function(k){ var o='', x; for(x=10;x<k;x+=22) o+=Ln(x,0,x,100,'#A67C52',6); return o+Ln(0,50,k,50,'#A67C52',8); })}),O(.3,.44,2.1,.065,'#E05D5D'),O(.45,.5,2.1,.065,'#F2C14E'),O(.38,.38,2.13,.06,'#9BE07A')].concat(b_plant(.78,.44,1.95,.9)); }},
    {id:'b_sinkcab',n:'水槽櫃',cat:'廚房',w:2,h:1,c:1200,nw:1,m:function(){ var cf=b_fc(2,.79,function(k){ var w=k/4, o='', i, x; for(i=0;i<4;i++){ x=i*w; o+=R(f1(x+3),5,f1(w-6),90,'#FAF8F3',3,'#C9C2B6',2)+R(f1(x+11),14,f1(w-22),72,'none',2,'#DDD6CA',1.6)+R(f1(i%2?x+8:x+w-11),30,3,26,'#9AA6B2',1.5); }
          return o+Ln(f1(w*2-20),12,f1(w*2+20),12,'#C9CED6',3)+R(f1(w*2-16),12,32,48,'#8DB8E0',2)+R(f1(w*2-16),20,32,5,'#FFFFFF')+R(f1(w*2-16),48,32,5,'#FFFFFF'); }),
        cs=b_fc(.85,.79,function(k){ return R(4,5,f1(k-8),90,'#FAF8F3',3,'#C9C2B6',2)+R(12,14,f1(k-24),72,'none',2,'#DDD6CA',1.6); }),
        wg=function(fw){ return b_fc(fw,.07,function(k){ return b_grain(k,'#8A6A4F',1,0,100,16); }); };
      return [b_sh(1,.55,44,18),B(.04,.14,1.96,.92,0,.06,'#9AA6B2'),B(0,.1,2,.95,.06,.85,'#F4F1EA',{f:cf,rt:cs}),
        B(0,0,2,.06,.85,1.38,'#EEF4F8',{f:b_fc(2,.53,function(k){ return b_sub(k,'#C3D2DE',5,44); })}),
        B(0,.06,2,1,.85,.92,'#B8875A',{f:wg(2),rt:wg(.94),tp:b_tp(0,.06,b_grain(80,'#A67C52',3,2,36,.4)+R(14,7,40,22,'#C9D6E2',3,'#8E9AA6',1)+R(16,9,17,18,'#AEBFCF',2)+R(35,9,17,18,'#AEBFCF',2)+C(24.5,18,1.2,'#7E8A96')+C(43.5,18,1.2,'#7E8A96'))}),
        Y(.85,.16,.035,.92,1.22,'#C9CED6'),B(.83,.16,.87,.44,1.18,1.23,'#C9CED6'),Y(.85,.43,.02,1.12,1.18,'#C9CED6'),B(.9,.14,1.0,.18,1.12,1.15,'#C9CED6'),
        Y(1.56,.3,.05,.92,1.1,'#9BE07A','#B8F0A0'),Y(1.56,.3,.015,1.1,1.16,'#F4F1EA'),B(1.56,.29,1.62,.31,1.14,1.16,'#F4F1EA'),
        B(1.6,.55,1.78,.68,.92,.96,'#F2C14E',{t:'#6DAE5B'})].concat(b_plant(1.84,.3,.92,1)); }},
    {id:'b_cart',n:'廚房餐車',cat:'廚房',w:1,h:1,c:550,nw:1,m:function(){ var s=[b_sh(.5,.5,20,14)], pf=function(fw,fh){ return b_fc(fw,fh,function(k){ var o='', x; for(x=14;x<k;x+=26) o+=C(x,50,8,'#5FA88C'); return o; }); }, pd='', i;
      for(i=0;i<7;i++) pd+=C(f1(4+(i%4)*6+(i>3?3:0)),f1(7+(i>3?9:0)+(i%2)*2),2.6,['#C9845A','#D9A35B','#B8915A','#E8C98A'][i%4],'#8A6A4F',.3);
      [[.13,.17],[.87,.17],[.13,.83],[.87,.83]].forEach(function(p){ s.push(Y(p[0],p[1],.04,0,.07,'#3A3F47','#555B63')); });
      [[.13,.17],[.83,.17],[.13,.79],[.83,.79]].forEach(function(p){ s.push(B(p[0],p[1],p[0]+.04,p[1]+.04,.06,.94,'#7FC4A8',{t:'#A5DCC6'})); });
      return s.concat([B(.17,.21,.83,.79,.1,.26,'#7FC4A8',{f:pf(.66,.16),rt:pf(.58,.16),tp:b_tp(.17,.21,R(1,1,24.4,21.2,'#4E8A72',1)+pd)}),
        B(.17,.21,.83,.79,.48,.6,'#7FC4A8',{f:pf(.66,.12),rt:pf(.58,.12),tp:b_tp(.17,.21,R(1,1,24.4,21.2,'#4E8A72',1))}),
        B(.24,.28,.76,.72,.6,.66,'#F4F1EA'),B(.26,.3,.74,.7,.66,.72,'#8DB8E0',{f:b_fc(.48,.06,function(k){ return R(0,40,k,20,'#FFFFFF'); })}),
        B(.17,.21,.83,.79,.88,.94,'#D8A86A',{f:b_fc(.66,.06,function(k){ return b_grain(k,'#A67C52',1,0,100,14); }),tp:b_tp(.17,.21,b_grain(26.4,'#C08A50',3,2,21,.4))}),
        B(.87,.3,.91,.34,.84,.88,'#C9CED6'),B(.87,.66,.91,.7,.84,.88,'#C9CED6'),B(.91,.28,.95,.72,.84,.88,'#C9CED6'),
        Y(.4,.46,.13,.94,1.1,'#FFFFFF','#F4F1EA'),Y(.4,.46,.075,1.1,1.13,'#FFFFFF'),O(.4,.46,1.15,.025,'#8DB8E0'),B(.53,.44,.62,.48,1.0,1.06,'#FFFFFF'),B(.21,.44,.27,.48,.98,1.08,'#FFFFFF')],
        b_mug(.68,.68,.94,'#8DB8E0','#C98A3A'),b_mug(.7,.3,.94,'#F28CB1','#C98A3A')); }},
    {id:'b_spice',n:'調味料櫃',cat:'廚房',w:1,h:1,c:500,nw:1,m:function(){ var cs=['#E05D5D','#F2C14E','#9BBB59','#F28C28','#8064A2','#C0392B','#6B4C33','#4BACC6'];
      var sf=b_fc(.7,1.24,function(k){ var o=R(2,2,f1(k-4),68,'#7A5A3D',2), r, i, x, y, c, h, w=(k-12)/4;
          for(r=0;r<3;r++){ y=2+r*22.7; o+=R(2,f1(y+20),f1(k-4),2.6,'#B8875A'); for(i=0;i<4;i++){ x=6+i*w; c=cs[(i+r*3)%8]; h=11+((i+r)%2)*3;
            o+=R(f1(x+1),f1(y+20-h),f1(w-3),h,'#EAF4F8',1.2,'#B4C4D3',.4)+R(f1(x+1.6),f1(y+20-h*.75),f1(w-4.2),f1(h*.72),c,.8)+R(f1(x+.6),f1(y+18.4-h),f1(w-2),2.4,'#3A3F47',.6)+R(f1(x+2.2),f1(y+20-h*.6),f1(w-6.4),3,'#FFFFFF',.4); } }
          return o+R(2,72,f1(k/2-3),25,'#D4A777',1.5,'#8A6A4F',1)+R(f1(k/2+1),72,f1(k/2-3),25,'#D4A777',1.5,'#8A6A4F',1)+C(f1(k/4),84.5,1.6,'#E7C37A','#8A6A4F',.5)+C(f1(k*.75),84.5,1.6,'#E7C37A','#8A6A4F',.5); }),
        ss=b_fc(.55,1.24,function(k){ return b_grain(k,'#A67C52',7,4,96,.6)+Ln(6,18,f1(k-6),18,'#7E8A96',1.6)+Ln(f1(k*.3),18,f1(k*.3),50,'#9AA6B2',1.4)+E(f1(k*.3),54,5,4,'#9AA6B2')+Ln(f1(k*.65),18,f1(k*.65),40,'#9AA6B2',1.4)+Pa('M'+f1(k*.65-4)+' 40 q4 16 8 0 Z','none','#9AA6B2',1.2)+Pa('M'+f1(k*.65-2)+' 40 q2 14 4 0','','#9AA6B2',.8); });
      return [b_sh(.5,.58,18,13),B(.17,.32,.83,.83,0,.06,'#6B4C33'),B(.15,.3,.85,.85,.06,1.3,'#C89B6D',{f:sf,rt:ss}),B(.12,.27,.88,.88,1.3,1.36,'#A67C52'),
        Y(.36,.56,.12,1.36,1.46,'#9AA6B2','#5B6B7A'),Y(.36,.56,.09,1.45,1.465,'#6B737C'),Y(.4,.53,.025,1.42,1.6,'#C9CED6'),
        Y(.68,.48,.055,1.36,1.52,'#6B4C33','#8A6A4F'),O(.68,.48,1.55,.045,'#5B4636'),Y(.6,.68,.04,1.36,1.46,'#F4F1EA','#E05D5D'),Y(.72,.7,.04,1.36,1.44,'#F4F1EA','#9BBB59')]; }},
    {id:'b_bathtub',n:'浴缸',cat:'浴室',w:2,h:1,c:1800,u:30,act:'wash',nw:1,m:function(){ var tf=function(fw){ return b_fc(fw,.55,function(k){ var o=R(0,0,k,100,'#F7FAFC')+R(0,0,k,12,'#DCE9F2')+b_sub(k,'#DCE6EE',4,30,1.4), x; for(x=4;x<k;x+=30) o+=R(f1(x),56,8,8,'#8DB8E0',1); return o+R(0,90,k,10,'#C9D6E2'); }); },
        rp=Pa('M14 14 q6-4 12 0 t12 0 M40 26 q6-4 12 0 t12 0 M20 28 q4-3 8 0','','#C8ECFA',1.1)+C(56,10,1.6,'#FFFFFF')+C(60,13,1,'#FFFFFF')+C(16,22,1.2,'#FFFFFF');
      return [b_sh(1,.52,44,20),B(0,.02,2,1,0,.55,'#FFFFFF',{f:tf(2),rt:tf(.98)}),
        B(.1,.12,1.9,.9,.55,.58,'#8ED2F0',{tp:b_tp(.1,.12,rp)}),
        B(0,.02,2,.12,.55,.63,'#FFFFFF'),B(0,.12,.1,.9,.55,.63,'#FFFFFF'),B(1.9,.12,2,.9,.55,.63,'#FFFFFF'),B(0,.9,2,1,.55,.63,'#FFFFFF',{f:b_fc(2,.08,function(k){ return R(0,70,k,30,'#E8EEF3'); })}),
        O(.32,.36,.66,.1,'#FFFFFF'),O(.45,.3,.64,.07,'#F4FBFF'),O(.4,.6,.64,.08,'#FFFFFF'),O(.26,.55,.63,.06,'#F4FBFF'),
        O(.78,.52,.64,.07,'#F2C14E'),O(.82,.46,.73,.045,'#F2C14E'),O(.86,.45,.72,.018,'#F28C28'),
        B(1.2,.12,1.45,.9,.6,.63,'#C89B6D',{tp:b_tp(1.2,.12,Ln(2.5,0,2.5,31.2,'#A67C52',.6)+Ln(5,0,5,31.2,'#A67C52',.6)+Ln(7.5,0,7.5,31.2,'#A67C52',.6))}),
        B(1.24,.3,1.4,.5,.63,.67,'#4F81BD',{t:'#FFFFFF'}),Y(1.32,.7,.04,.63,.72,'#FFF6E6','#F2C14E'),
        Y(1.75,.07,.03,.63,.82,'#C9CED6'),B(1.73,.07,1.77,.28,.78,.82,'#C9CED6'),Y(1.75,.27,.018,.74,.78,'#C9CED6'),O(1.59,.07,.68,.03,'#E05D5D'),O(1.67,.07,.68,.03,'#5BC0EB'),
        Y(.18,.07,.035,.63,.78,'#F28CB1','#F7B0C8'),Y(.18,.07,.015,.78,.82,'#FFFFFF'),Y(.28,.07,.03,.63,.74,'#8DB8E0','#B4D4EE'),Y(.37,.07,.03,.63,.72,'#9BE07A','#B8F0A0')]; }},
    {id:'b_basin',n:'洗手台',cat:'浴室',w:1,h:1,c:900,act:'wash',nw:1,m:function(){ var cf=b_fc(.8,.72,function(k){ return R(4,4,f1(k-8),24,'#C8975F',3,'#7A5A3D',1.8)+R(f1(k/2-8),14,16,3.4,'#E7C37A',1.5)+R(4,32,f1(k/2-6),64,'#C8975F',3,'#7A5A3D',1.8)+R(f1(k/2+2),32,f1(k/2-6),64,'#C8975F',3,'#7A5A3D',1.8)+b_grain(k,'#9A6E46',2,36,92,.8)+C(f1(k/2-8),56,2.6,'#E7C37A','#7A5A3D',.8)+C(f1(k/2+8),56,2.6,'#E7C37A','#7A5A3D',.8); }),
        cr=b_fc(.8,.72,function(k){ return R(5,5,f1(k-10),90,'none',3,'#7A5A3D',1.8)+b_grain(k,'#9A6E46',4,8,92,.8)+Ln(f1(k*.3),20,f1(k*.7),20,'#C9CED6',3)+R(f1(k*.34),20,f1(k*.32),40,'#8DB8E0',3)+R(f1(k*.34),26,f1(k*.32),4,'#FFFFFF')+R(f1(k*.34),50,f1(k*.32),4,'#FFFFFF'); }),
        mf=b_fc(.72,1.06,function(k){ return R(0,0,k,100,'#C89B6D',4)+R(6,5,f1(k-12),90,'#D6EEF8',6,'#A67C52',1.5)+b_gl(6,5,k-12,90,1.2)+R(f1(k*.3),1,f1(k*.4),2.6,'#FFF3C4',1.3); });
      return [b_sh(.5,.56,20,14),B(.12,.14,.88,.9,0,.06,'#6B4C33'),B(.1,.12,.9,.92,.06,.78,'#B8875A',{f:cf,rt:cr}),B(.06,.1,.94,.94,.78,.84,'#F4F1EA'),
        B(.14,.1,.86,.18,.84,1.9,'#C89B6D',{f:mf}),B(.2,.18,.8,.26,1.0,1.03,'#F4F1EA'),
        Y(.32,.22,.04,1.03,1.12,'#8DB8E0','#6FA0CC'),Y(.31,.21,.008,1.08,1.2,'#F28CB1'),Y(.335,.225,.008,1.08,1.19,'#9BE07A'),B(.6,.2,.67,.24,1.03,1.13,'#F6C9C9',{t:'#E8AFC0'}),Y(.635,.22,.012,1.13,1.16,'#D4A94A'),
        Y(.5,.6,.2,.84,.96,'#FFFFFF','#CFE6F2'),Y(.5,.6,.04,.95,.962,'#AEBFCF'),
        Y(.5,.33,.025,.84,1.02,'#C9CED6'),B(.48,.33,.52,.47,.98,1.02,'#C9CED6'),B(.47,.29,.53,.33,1.02,1.05,'#C9CED6'),
        Y(.8,.42,.04,.84,.97,'#F28CB1','#F7B0C8'),Y(.8,.42,.012,.97,1.01,'#FFFFFF'),B(.79,.41,.86,.43,.99,1.01,'#FFFFFF')]; }},
    {id:'b_toilet',n:'馬桶',cat:'浴室',w:1,h:1,c:800,act:'wash',nw:1,m:function(){ var tk=b_fc(.6,.6,function(k){ var o=R(4,4,f1(k-8),92,'none',6,'#E3EAF0',2)+C(f1(k*.82),18,4,'#C9CED6','#9AA6B2',1), i, a, x=k/2, y=58;
          for(i=0;i<5;i++){ a=i*Math.PI*2/5-Math.PI/2; o+=C(f1(x+7*Math.cos(a)),f1(y+7*Math.sin(a)),5,'#F6C9C9'); } return o+C(x,y,3.6,'#F2C14E'); });
      return [b_sh(.5,.56,20,15),B(.3,.2,.7,.45,0,.42,'#FFFFFF'),Y(.5,.6,.17,0,.25,'#FFFFFF','#F4F1EA'),Y(.5,.62,.24,.25,.42,'#FFFFFF','#CFE8F5'),Y(.5,.62,.245,.42,.45,'#F4F1EA','#FFFFFF'),Y(.5,.62,.23,.45,.49,'#F6C9C9','#F9DADA'),O(.5,.84,.48,.025,'#F28CB1'),
        B(.2,.1,.8,.36,.42,1.02,'#FFFFFF',{f:tk,rt:b_fc(.26,.6,function(k){ return R(4,4,f1(k-8),92,'none',4,'#E3EAF0',2); })}),B(.18,.08,.82,.37,1.02,1.08,'#F4F1EA'),Y(.5,.23,.05,1.08,1.1,'#C9CED6','#DDE2E8'),
        Y(.34,.22,.08,1.08,1.2,'#FFFFFF','#F4F1EA'),Y(.34,.22,.025,1.2,1.202,'#D8B88A')].concat(b_plant(.67,.22,1.08,.8),[Y(.87,.8,.06,0,.14,'#C9CED6','#AEB8C2'),Y(.87,.8,.012,.14,.42,'#9AA6B2'),O(.87,.8,.44,.025,'#9AA6B2')]); }},
    {id:'b_showerbox',n:'淋浴間',cat:'浴室',w:1,h:1,c:2000,u:40,act:'wash',nw:1,m:function(){ var wt=function(fw){ return b_fc(fw,2.22,function(k){ return R(0,0,k,100,'#E8F1F7')+b_sub(k,'#C9D9E6',22,18,.6)+R(0,45,k,4.5,'#8DB8E0'); }); },
        gf=b_fc(.95,2.12,function(k){ return R(0,0,k,100,'#CFEFFF')+Ln(f1(k*.15),70,f1(k*.45),20,'#FFFFFF',3,' opacity=".9"')+Ln(f1(k*.35),78,f1(k*.6),38,'#FFFFFF',1.8,' opacity=".8"')+R(f1(k*.86),40,2.4,16,'#7E8A96',1.2); }),
        gr=b_fc(.89,2.12,function(k){ return R(0,0,k,100,'#CFEFFF')+Ln(f1(k*.2),72,f1(k*.5),24,'#FFFFFF',3,' opacity=".9"'); });
      return [b_sh(.5,.5,22,16),B(0,0,1,1,0,.08,'#F4F1EA',{tp:R(6,6,32,32,'#E8EEF3',3)+C(22,22,2.5,'#C9CED6','#9AA6B2',.6)+Ln(20.5,22,23.5,22,'#9AA6B2',.4)}),
        B(0,0,1,.06,.08,2.3,'#E8F1F7',{f:wt(1)}),B(0,.06,.06,1,.08,2.3,'#E8F1F7',{rt:wt(.94)}),
        B(.42,.06,.54,.09,1.12,1.26,'#C9CED6',{f:b_fc(.12,.14,function(k){ return C(f1(k/2),50,30,'#AEB8C2','#7E8A96',4); })}),B(.46,.09,.5,.16,1.17,1.21,'#9AA6B2'),
        B(.46,.06,.5,.1,1.26,1.98,'#C9CED6'),B(.46,.06,.5,.32,1.94,1.98,'#C9CED6'),Y(.48,.32,.11,1.95,2.0,'#C9CED6','#AEB8C2'),
        O(.44,.37,1.72,.018,'#9ED8F0'),O(.48,.37,1.45,.018,'#9ED8F0'),O(.52,.37,1.62,.018,'#9ED8F0'),O(.56,.37,1.3,.018,'#9ED8F0'),
        B(.06,.12,.22,.28,1.0,1.03,'#F4F1EA'),Y(.11,.17,.035,1.03,1.17,'#F28CB1','#F7B0C8'),Y(.17,.22,.03,1.03,1.13,'#9BE07A','#B8F0A0'),
        B(0,.95,.95,1,.08,2.2,'#CFEFFF',{op:.35,f:gf}),B(.95,.06,1,.95,.08,2.2,'#CFEFFF',{op:.35,rt:gr}),B(.95,.95,1,1,.08,2.26,'#9AA6B2'),B(0,.95,.95,1,2.2,2.26,'#9AA6B2'),B(.95,.06,1,.95,2.2,2.26,'#9AA6B2')]; }},
    {id:'b_towelrack',n:'毛巾架',cat:'浴室',w:1,h:1,c:450,act:'wash',nw:1,m:function(){ var tw=function(fw,fh,c,c2){ return b_fc(fw,fh,function(k){ var o=R(0,0,k,100,c)+R(0,10,k,6,c2)+R(0,22,k,3,c2)+R(0,78,k,4,c2), x; for(x=4;x<k;x+=7) o+=Ln(x,95,x,100,c2,1.6); return o; }); },
        side=function(x){ return [B(x,.28,x+.06,.72,0,.05,'#8A6A4F'),B(x,.44,x+.06,.56,.05,1.55,'#B58B5E',{t:'#C89B6D'})]; }, rl='';
      [[6,5,'#F6C9C9'],[14,6,'#8DB8E0'],[10,11,'#FFF6E6'],[18,11.5,'#F6C9C9']].forEach(function(r){ rl+=C(r[0],r[1],3.4,r[2],'#C9B79A',.4)+C(r[0],r[1],1.6,'none','#C9B79A',.4); });
      return [b_sh(.5,.5,20,12)].concat(side(.12),side(.82),[
        B(.2,.3,.8,.7,.05,.3,'#C89B6D',{f:b_fc(.6,.25,function(k){ var o='', y, x; for(y=12;y<100;y+=20) o+=Ln(0,y,k,y,'#A67C52',4); for(x=10;x<k;x+=16) o+=Ln(x,0,x,100,'#B58B5E',2.4); return o; }),tp:b_tp(.2,.3,R(1,1,22,14,'#A67C52',1)+rl)}),
        B(.18,.47,.82,.53,.5,.54,'#C9CED6'),
        B(.18,.47,.24,.53,1.0,1.04,'#C9CED6'),B(.56,.47,.82,.53,1.0,1.04,'#C9CED6'),B(.24,.44,.56,.56,.62,1.06,'#8DB8E0',{f:tw(.32,.44,'#8DB8E0','#FFFFFF'),rt:tw(.12,.44,'#7AA8D4','#E8F2FA')}),
        B(.18,.47,.4,.53,1.46,1.5,'#C9CED6'),B(.76,.47,.82,.53,1.46,1.5,'#C9CED6'),B(.4,.44,.76,.56,1.06,1.5,'#F6C9C9',{f:tw(.36,.44,'#F6C9C9','#E88FA8'),rt:tw(.12,.44,'#E8B0C0','#F8DDE5')})]); }},
    {id:'b_hamper',n:'洗衣籃',cat:'浴室',w:1,h:1,c:350,act:'wash',nw:1,m:function(){ var cx=.44, cy=.48;
      return [b_sh(.5,.55,20,15),Y(cx,cy,.26,0,.06,'#8A6A4F','#A67C52'),Y(cx,cy,.28,.06,.3,'#D8B88A'),Y(cx,cy,.3,.3,.33,'#B58B5E'),Y(cx,cy,.3,.33,.55,'#D8B88A'),Y(cx,cy,.31,.55,.58,'#B58B5E'),Y(cx,cy,.31,.58,.72,'#D8B88A'),Y(cx,cy,.32,.72,.77,'#F4F1EA','#E8DCC4'),
        O(.38,.42,.856,.14,'#8DB8E0'),O(.52,.5,.847,.13,'#F6C9C9'),O(.4,.6,.829,.11,'#FFF6E6'),O(.28,.54,.811,.09,'#9BE07A'),
        B(.46,.8,.58,.83,.44,.8,'#8DB8E0',{f:b_fc(.12,.36,function(k){ return R(0,70,k,8,'#FFFFFF')+R(0,84,k,6,'#FFFFFF'); })}),
        B(.1,.44,.13,.52,.6,.66,'#8A6A4F'),B(.76,.44,.79,.52,.6,.66,'#8A6A4F'),
        B(.8,.74,.94,.9,0,.32,'#4F81BD',{f:b_fc(.14,.32,function(k){ return R(6,30,f1(k-12),40,'#FFFFFF',3)+C(f1(k*.35),45,4,'#8DB8E0')+C(f1(k*.6),55,5,'#8DB8E0')+R(6,78,f1(k-12),4,'#3A6FA8'); })}),B(.82,.76,.86,.88,.28,.32,'#3A6FA8'),Y(.87,.79,.035,.32,.37,'#F4F1EA','#FFFFFF')]; }},
    {id:'b_bathcab',n:'浴室收納櫃',cat:'浴室',w:1,h:1,c:900,act:'wash',nw:1,m:function(){ var cf=b_fc(.64,1.7,function(k){ var o=R(2,2,f1(k-4),42,'#E8F4FA',2,'#B4C4D3',1.2)+Ln(f1(k/2),2,f1(k/2),44,'#B4C4D3',1.2)+R(2,41,f1(k-4),1.4,'#C9D6E2');
          [[6,'#F6C9C9',20],[13,'#8DB8E0',14],[24,'#F2C14E',18],[32,'#9BE07A',12]].forEach(function(b){ o+=R(b[0],f1(41-b[2]),6,b[2],b[1],1.5)+R(b[0]+1.5,f1(39-b[2]),3,2.6,'#FFFFFF',.8); });
          o+=R(5,8,10,12,'#FFFFFF',1)+R(5,8,10,3,'#E05D5D',.6)+b_gl(2,2,k-4,42,.6)+C(f1(k/2-3),24,1.2,'#9AA6B2')+C(f1(k/2+3),24,1.2,'#9AA6B2');
          o+=R(2,47,f1(k-4),17,'#DCE9F2',1.5); [[9,'#F6C9C9'],[20,'#FFFFFF'],[31,'#8DB8E0']].forEach(function(t){ o+=C(t[0],56,5,t[1],'#B4C4D3',.6)+C(t[0],56,2.2,'none','#B4C4D3',.6); });
          return o+R(2,67,f1(k/2-3),31,'#FAFCFD',2,'#B4C4D3',1.2)+R(f1(k/2+1),67,f1(k/2-3),31,'#FAFCFD',2,'#B4C4D3',1.2)+C(f1(k/2-4),82,1.5,'#9AA6B2')+C(f1(k/2+4),82,1.5,'#9AA6B2'); }),
        cr=b_fc(.52,1.7,function(k){ return R(3,3,f1(k-6),94,'none',2,'#DCE9F2',1.2)+C(f1(k*.3),34,1.6,'#9AA6B2')+C(f1(k*.7),34,1.6,'#9AA6B2')+Pa('M'+f1(k*.2)+' 34 h'+f1(k*.6)+' l-2 30 h'+f1(-k*.6+4)+' Z','#F6C9C9')+R(f1(k*.2+1),56,f1(k*.6-2),3,'#E88FA8'); });
      return [b_sh(.5,.52,17,12),B(.2,.27,.8,.75,0,.05,'#C9CED6'),B(.18,.25,.82,.77,.05,1.75,'#FFFFFF',{f:cf,rt:cr}),B(.16,.23,.84,.79,1.75,1.8,'#DCE9F2'),
        Y(.34,.46,.06,1.8,1.92,'#B4DDF2','#CFEFFF'),Y(.34,.46,.02,1.92,1.95,'#3A3F47'),Y(.325,.45,.005,1.95,2.15,'#8A6A4F'),Y(.35,.455,.005,1.95,2.12,'#8A6A4F'),Y(.34,.475,.005,1.95,2.18,'#8A6A4F')].concat(b_plant(.64,.56,1.8,.9)); }},
    {id:'b_scale',n:'體重計',cat:'浴室',w:1,h:1,c:300,act:'wash',nw:1,m:function(){ var tp=R(6,3,8,4.4,'#2A2E35',1)+Tx(10,6.4,'48.5','3.4','#9BE07A',' font-weight="700"')+R(3,9.5,5.6,10.5,'none',2.6,'#9FC4DA',.5)+R(11.4,9.5,5.6,10.5,'none',2.6,'#9FC4DA',.5)+Ln(2,20,8,10,'#FFFFFF',.8,' opacity=".8"')+Ln(5,21,10,13,'#FFFFFF',.5,' opacity=".7"'),
        sl=function(x0,y0){ return [B(x0,y0,x0+.13,y0+.3,0,.035,'#F6C9C9',{t:'#FBE3EA',tp:b_tp(x0,y0,R(1,1,3.2,10,'#FFFFFF',1.6,'','',' opacity=".6"'))}),B(x0-.005,y0+.17,x0+.135,y0+.26,.035,.07,'#F28CB1')]; };
      return [b_sh(.4,.5,12,13),B(.14,.2,.66,.8,0,.06,'#E8EEF3',{f:b_fc(.52,.06,function(k){ return R(0,40,k,30,'#C9D6E2'); })}),B(.16,.22,.64,.78,.06,.09,'#DDF0F8',{tp:b_tp(.16,.22,tp)})].concat(sl(.72,.24),sl(.86,.36)); }},
    {id:'b_dbasin',n:'雙洗手台',cat:'浴室',w:2,h:1,c:1900,u:40,act:'wash',nw:1,m:function(){ var cf=b_fc(2,.74,function(k){ var o='', w=k/4, i, x; for(i=0;i<4;i++){ x=i*w; o+=R(f1(x+3),4,f1(w-6),22,'#7A5A3D',2,'#4A3424',1.6)+R(f1(x+w/2-7),13,14,3,'#E7C37A',1.4)+R(f1(x+3),30,f1(w-6),66,'#7A5A3D',2,'#4A3424',1.6)+R(f1(x+10),38,f1(w-20),50,'none',2,'#5E4330',1.2)+C(f1(i%2?x+9:x+w-9),62,2.6,'#E7C37A','#4A3424',.8); } return o; }),
        cr=b_fc(.82,.74,function(k){ return R(4,4,f1(k-8),92,'#7A5A3D',2,'#4A3424',1.6)+R(12,12,f1(k-24),76,'none',2,'#5E4330',1.2); }),
        mf=b_fc(1.96,1.04,function(k){ var o=R(0,0,k,100,'#E8E2D8')+R(0,0,k,6,'#D8D0C2'), i, cx;
          for(i=0;i<2;i++){ cx=k*(.25+i*.5); o+=Pa('M'+f1(cx-34)+' 94 V36 A34 30 0 0 1 '+f1(cx+34)+' 36 V94 Z','#D6EEF8','#C9A227',3)+Ln(f1(cx-22),80,f1(cx+4),30,'#FFFFFF',3,' opacity=".8"')+Ln(f1(cx-8),88,f1(cx+14),50,'#FFFFFF',1.8,' opacity=".6"'); }
          return o+R(f1(k/2-4),24,8,22,'#C9A227',2)+C(f1(k/2),20,7,'#FFF3C4','#C9A227',1.5); });
      return [b_sh(1,.55,44,18),B(.04,.14,1.96,.92,0,.06,'#4A3424'),B(0,.12,2,.94,.06,.8,'#6B4C33',{f:cf,rt:cr}),B(0,.1,2,.98,.8,.86,'#F4F2EE',{tp:b_tp(0,.1,Pa('M2 28 q12 -6 20 -1 t22 -8 t18 4','','#CFCFD4',.6)+Pa('M50 6 q8 6 16 2 t12 8','','#D8D8DC',.5))}),
        B(.02,.1,1.98,.17,.86,1.9,'#E8E2D8',{f:mf}),
        Y(.5,.6,.2,.86,.98,'#FFFFFF','#CFE6F2'),Y(.5,.6,.04,.97,.982,'#AEBFCF'),Y(1.5,.6,.2,.86,.98,'#FFFFFF','#CFE6F2'),Y(1.5,.6,.04,.97,.982,'#AEBFCF'),
        Y(.5,.25,.025,.86,1.06,'#D4A94A'),B(.48,.25,.52,.42,1.02,1.06,'#D4A94A'),Y(1.5,.25,.025,.86,1.06,'#D4A94A'),B(1.48,.25,1.52,.42,1.02,1.06,'#D4A94A'),
        Y(1,.34,.06,.86,1.04,'#8DB8E0','#A9CCEA'),Y(1,.34,.01,1.04,1.1,'#5D9E4F'),O(.97,.32,1.13,.045,'#F28CB1'),O(1.03,.36,1.11,.04,'#FFFFFF'),O(1,.3,1.16,.035,'#F2C14E'),
        B(.84,.6,1.16,.86,.86,.89,'#C89B6D'),B(.87,.63,1.13,.83,.89,.96,'#FFFFFF',{f:b_fc(.26,.07,function(k){ return R(0,40,k,20,'#DCE9F2'); })}),B(.89,.65,1.11,.81,.96,1.02,'#F6C9C9'),
        Y(.22,.32,.035,.86,.98,'#F4F1EA','#FFFFFF'),Y(.22,.32,.012,.98,1.02,'#D4A94A'),Y(1.78,.32,.035,.86,.98,'#F4F1EA','#FFFFFF'),Y(1.78,.32,.012,.98,1.02,'#D4A94A')]; }},
    {id:'b_hinoki',n:'日式泡澡桶',cat:'浴室',w:2,h:1,c:2400,u:50,act:'wash',nw:1,m:function(){ var cx=.6, cy=.5;
      return [b_sh(.95,.52,44,19),Y(cx,cy,.42,0,.06,'#B8915A','#C9A26B'),Y(cx,cy,.45,.06,.16,'#E3C08F'),Y(cx,cy,.455,.16,.21,'#7A5A3D'),Y(cx,cy,.45,.21,.52,'#E8C895'),Y(cx,cy,.455,.52,.57,'#7A5A3D'),Y(cx,cy,.45,.57,.7,'#E3C08F'),Y(cx,cy,.46,.7,.76,'#D2A970','#8ED2F0'),
        O(.46,.4,.79,.055,'#F2C14E'),O(.62,.64,.79,.05,'#F7B733'),O(.38,.6,.79,.045,'#F2C14E'),
        B(.62,.32,.86,.52,.75,.78,'#C89B6D',{tp:b_tp(.62,.32,Ln(1,2,8.6,2,'#A67C52',.4)+Ln(1,5,8.6,5,'#A67C52',.4))}),Y(.7,.42,.035,.78,.83,'#F4F1EA','#7FB069'),Y(.8,.4,.04,.78,.86,'#4F81BD','#F4F1EA'),
        B(1.27,.32,1.33,.68,0,.22,'#B8875A'),B(1.57,.32,1.63,.68,0,.22,'#B8875A'),B(1.25,.3,1.65,.7,.22,.3,'#D8B88A',{f:b_fc(.4,.08,function(k){ return b_grain(k,'#A67C52',1,0,100,14); }),tp:b_tp(1.25,.3,b_grain(16,'#C08A50',2,2,14,.4))}),
        Y(1.45,.5,.14,.3,.36,'#C9A26B'),Y(1.45,.5,.145,.36,.4,'#7A5A3D'),Y(1.45,.5,.14,.4,.5,'#E3C08F','#8ED2F0'),B(1.38,.42,1.58,.58,.5,.53,'#FFFFFF',{t:'#F4F1EA'})].concat(b_plant(1.85,.76,0,1.2)); }},
    {id:'b_bathmat',n:'浴室腳踏墊',cat:'浴室',w:1,h:1,c:200,rug:1,act:'wash',nw:1,m:function(){ var fr='', i; for(i=0;i<7;i++){ fr+=C(f1(8+i*4),7,1.1,'#FFFFFF')+C(f1(8+i*4),33,1.1,'#FFFFFF'); }
      return [F(R(4,8,32,24,'#7FC4E8',9)+R(5.2,9.2,29.6,21.6,'#9ED8F0',8)+R(7,11,26,18,'none',6,'#FFFFFF',.7,' stroke-dasharray="1.6 1.3"')+fr+nFish(15,19,.75,'#F28C28')+nFish(26,23,.6,'#F2C14E',1)+C(22,14,1.6,'none','#FFFFFF',.5)+C(25,12.5,1,'none','#FFFFFF',.4)+C(12,25,1.2,'none','#FFFFFF',.4)+Tx(20,29,'BATH','4','#FFFFFF',' font-weight="700" letter-spacing=".6"'))]; }},
    {id:'b_tpstand',n:'衛生紙架',cat:'浴室',w:1,h:1,c:300,act:'wash',nw:1,m:function(){ return [b_sh(.5,.5,13,9),Y(.5,.5,.2,0,.04,'#AEB8C2','#C9CED6'),Y(.5,.5,.025,.04,1.12,'#C9CED6'),
        Y(.5,.5,.15,.05,.25,'#FFFFFF','#F4F1EA'),Y(.5,.5,.15,.26,.46,'#FFFFFF','#F4F1EA'),Y(.5,.5,.15,.47,.67,'#FFFFFF','#F4F1EA'),Y(.5,.5,.05,.67,.672,'#D8B88A'),
        Y(.5,.5,.06,.72,.76,'#C9CED6'),Y(.5,.5,.15,.76,.96,'#FFFFFF','#F4F1EA'),Y(.5,.5,.05,.96,.962,'#D8B88A'),B(.44,.65,.56,.66,.6,.9,'#FFFFFF',{f:b_fc(.12,.3,function(k){ return Ln(0,30,k,30,'#C9CED6',2,' stroke-dasharray="3 3"')+Ln(0,65,k,65,'#C9CED6',2,' stroke-dasharray="3 3"'); })}),
        Y(.5,.5,.14,1.12,1.15,'#C9CED6','#DDE2E8')].concat(b_plant(.5,.5,1.15,.85)); }},
    {id:'b_clawtub',n:'獨立浴缸',cat:'浴室',w:2,h:1,c:3000,u:60,act:'wash',nw:1,m:function(){ var bf=function(fw){ return b_fc(fw,.38,function(k){ return R(0,0,k,100,'#F6C9C9')+Ln(6,16,f1(k-6),16,'#D4A94A',2.4)+R(0,84,k,16,'#EBB3B8')+Pa('M'+f1(k*.5-26)+' 52 q13 -16 26 0 q13 16 26 0','','#D4A94A',1.8)+C(f1(k*.5),52,3,'#D4A94A'); }); },
        wt=R(3,3,58,26,'#8ED2F0',12)+R(5,5,54,22,'#9ED8F0',10)+C(16,12,3,'#FFFFFF')+C(21,10,2,'#FFFFFF')+C(19,15,1.6,'#FFFFFF')+C(32,22,2.4,'#FFFFFF')+C(35,20,1.4,'#FFFFFF')+nHeart(28,13,1.6,'#E05D5D')+nHeart(24,21,1.3,'#F28CB1')+nHeart(12,21,1.2,'#E05D5D')+R(40,2,12,28,'#C89B6D',1,'#8A6A4F',.4)+R(42,7,8,5,'#4F81BD',.5)+C(46,21,2,'#FFF6E6','#C9B79A',.3)+C(46,21,.6,'#F28C28'),
        ft=function(x,y){ return [O(x,y,.045,.045,'#C9A227'),Y(x,y,.05,.04,.2,'#D4A94A','#E7C37A')]; };
      return [b_sh(.95,.52,42,19)].concat(ft(.3,.24),ft(1.6,.24),ft(.3,.76),ft(1.6,.76),[
        B(.24,.18,1.66,.82,.18,.3,'#EBB3B8'),B(.18,.14,1.72,.86,.3,.68,'#F6C9C9',{f:bf(1.54),rt:bf(.72)}),
        B(.14,.1,1.76,.9,.68,.76,'#FFFFFF',{f:b_fc(1.62,.08,function(k){ return R(0,70,k,30,'#E8EEF3'); }),tp:b_tp(.14,.1,wt)}),
        B(.6,.9,.9,.93,.36,.8,'#F4F1EA',{f:b_fc(.3,.44,function(k){ var o=R(0,14,k,5,'#D4A94A')+R(0,84,k,5,'#D4A94A'), x; for(x=4;x<k;x+=6) o+=Ln(x,95,x,100,'#C9B79A',1.4); return o; })}),
        Y(1.88,.5,.09,0,.03,'#C9A227','#D4A94A'),Y(1.88,.5,.03,.03,1.0,'#D4A94A','#E7C37A'),B(1.78,.48,1.88,.52,.95,.99,'#D4A94A'),Y(1.79,.5,.018,.88,.95,'#D4A94A'),B(1.84,.44,1.92,.56,.64,.67,'#D4A94A'),B(1.86,.4,1.9,.6,.67,.69,'#E7C37A')]); }},
    {id:'b_bathcart',n:'浴室推車',cat:'浴室',w:1,h:1,c:550,act:'wash',nw:1,m:function(){ var s=[b_sh(.5,.5,20,14)], pf=function(fw,fh){ return b_fc(fw,fh,function(k){ var o='', x; for(x=12;x<k;x+=22) o+=C(x,50,9,'#F2C1D3'); return o; }); }, bb='', tw='';
      [['#F28CB1',5,6],['#9ED8F0',11,8],['#F7E06B',17,6],['#B8E0A8',8,14],['#E0C8FF',15,15],['#F6C9C9',21,12]].forEach(function(b){ bb+=C(b[1],b[2],2.6,b[0],'#FFFFFF',.4)+C(b[1]-.8,b[2]-.8,.7,'#FFFFFF'); });
      [[6,8,'#8DB8E0'],[13,8,'#FFFFFF'],[20,8,'#F6C9C9'],[9.5,15,'#FFFFFF'],[16.5,15,'#8DB8E0']].forEach(function(t){ tw+=C(t[0],t[1],3.2,t[2],'#C9B79A',.4)+C(t[0],t[1],1.4,'none','#C9B79A',.4); });
      [[.13,.17],[.87,.17],[.13,.83],[.87,.83]].forEach(function(p){ s.push(Y(p[0],p[1],.04,0,.07,'#FFFFFF','#E8EEF3')); });
      [[.13,.17,1.3],[.83,.17,.94],[.13,.79,1.3],[.83,.79,.94]].forEach(function(p){ s.push(B(p[0],p[1],p[0]+.04,p[1]+.04,.06,p[2],'#F2A7C3',{t:'#F7C6D9'})); });
      return s.concat([B(.13,.21,.17,.79,1.26,1.3,'#F2A7C3'),
        B(.17,.21,.83,.79,.1,.24,'#FFFFFF',{f:pf(.66,.14),rt:pf(.58,.14),tp:b_tp(.17,.21,R(1,1,24.4,21.2,'#FBE3EA',1)+bb)}),
        B(.17,.21,.83,.79,.48,.6,'#FFFFFF',{f:pf(.66,.12),rt:pf(.58,.12),tp:b_tp(.17,.21,R(1,1,24.4,21.2,'#FBE3EA',1)+tw)}),
        B(.17,.21,.83,.79,.86,.94,'#FFFFFF',{tp:b_tp(.17,.21,R(1,1,24.4,21.2,'#FBE3EA',1))}),
        Y(.3,.36,.06,.94,1.18,'#F28CB1','#F7B0C8'),Y(.3,.36,.015,1.18,1.23,'#FFFFFF'),B(.3,.355,.36,.365,1.21,1.23,'#FFFFFF'),Y(.45,.32,.055,.94,1.14,'#8DB8E0','#A9CCEA'),Y(.45,.32,.03,1.14,1.18,'#FFFFFF'),
        Y(.66,.4,.08,.94,1.08,'#E6F4FA','#FFFFFF'),Y(.66,.4,.085,1.08,1.11,'#F2A7C3','#F7C6D9'),
        O(.36,.64,1.0,.065,'#F2C14E'),O(.39,.58,1.09,.042,'#F2C14E'),O(.42,.565,1.08,.016,'#F28C28')],b_plant(.68,.66,.94,.9)); }},
    {id:'b_purifier',n:'空氣清淨機',cat:'電器',w:1,h:1,c:1500,u:30,nw:1,m:function(){ var pf=b_fc(.52,1.1,function(k){ var o=R(0,0,k,100,'#F4F7FA')+C(f1(k/2),24,13,'#2A2E35')+C(f1(k/2),24,13,'none','#9BE07A',2.2)+Tx(f1(k/2),21.5,'PM2.5','3.6','#9AA6B2')+Tx(f1(k/2),30,'08','8','#9BE07A',' font-weight="700"')+C(f1(k*.3),44,2,'#C9D3DD')+C(f1(k*.5),44,2,'#C9D3DD')+C(f1(k*.7),44,2,'#9BE07A'), y;
          for(y=56;y<95;y+=5) o+=Ln(8,y,f1(k-8),y,'#DDE3EA',1.8); return o+Pa('M'+f1(k*.5-5)+' 8 q5 -5 10 0 q-5 5 -10 0','#7FC4A8'); }),
        ps=b_fc(.42,1.1,function(k){ var o='', i, j; for(i=0;i<5;i++) for(j=0;j<14;j++) o+=C(f1(8+i*(k-16)/4),f1(20+j*5.2),1.1,'#C9D3DD'); return o; }), sl='', i; for(i=0;i<6;i++) sl+=Ln(3,f1(2.5+i*2.4),17.8,f1(2.5+i*2.4),'#9AA6B2',.7);
      return [b_sh(.48,.52,16,12),B(.22,.27,.78,.73,0,.05,'#9AA6B2'),B(.24,.29,.76,.71,.05,1.15,'#F4F7FA',{f:pf,rt:ps}),B(.24,.29,.76,.71,1.15,1.2,'#E3E8EE',{tp:b_tp(.24,.29,R(2,1.5,16.8,13.8,'#D5DCE3',2)+sl)}),
        B(.52,.5,.68,.6,1.2,1.22,'#FFFFFF',{tp:b_tp(.52,.5,C(1.6,1.6,.7,'#9BE07A')+C(4,1.6,.6,'#9AA6B2')+C(1.6,3.2,.6,'#9AA6B2')+C(4,3.2,.6,'#9AA6B2'))})].concat(b_plant(.88,.86,0,1.15,'#E8E2D8')); }},
    {id:'b_dehumid',n:'除濕機',cat:'電器',w:1,h:1,c:1300,nw:1,m:function(){ var df=b_fc(.64,.95,function(k){ var o=R(4,4,f1(k-8),20,'#E3E8EE',3)+R(f1(k*.38),8,f1(k*.3),12,'#2A2E35',2)+Tx(f1(k*.53),17,'55%','8','#5BC0EB',' font-weight="700"')+C(11,14,2.2,'#9BE07A')+C(f1(k-11),14,2.4,'#C9D3DD','#9AA6B2',.6), y;
          for(y=30;y<54;y+=4) o+=Ln(8,y,f1(k-8),y,'#D5DCE3',1.6);
          return o+R(8,58,f1(k-16),36,'#DFF3FF',4,'#9AA6B2',1.4)+R(10,74,f1(k-20),18,'#8ED2F0',3)+Pa('M10 76 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0','','#C8ECFA',1.2)+Ln(f1(k-14),62,f1(k-11),62,'#9AA6B2',1)+Ln(f1(k-14),70,f1(k-11),70,'#9AA6B2',1)+Ln(f1(k-14),78,f1(k-11),78,'#9AA6B2',1)+b_gl(8,58,k-16,36,.6)+Pa('M'+f1(k/2)+' 62 q-5 7 0 9 q5 -2 0 -9 Z','#5BC0EB'); }),
        ds=b_fc(.56,.95,function(k){ var o=R(f1(k*.3),8,f1(k*.4),7,'#D5DCE3',3), y; for(y=40;y<90;y+=6) o+=Ln(10,y,f1(k-10),y,'#DDE3EA',1.6); return o; }), lv='', i; for(i=0;i<6;i++) lv+=Ln(3,f1(2.5+i*3),21,f1(2.5+i*3),'#C9D3DD',.8);
      return [b_sh(.5,.53,18,13),B(.2,.24,.8,.76,0,.05,'#9AA6B2'),B(.18,.22,.82,.78,.05,1.0,'#F4F7FA',{f:df,rt:ds}),B(.2,.24,.8,.76,1.0,1.05,'#E3E8EE',{tp:b_tp(.2,.24,lv)}),
        B(.3,.46,.7,.52,1.05,1.12,'#C9D3DD'),B(.54,.3,.72,.4,1.05,1.075,'#FFFFFF',{tp:b_tp(.54,.3,C(2,2,.8,'#E05D5D')+C(4.5,2,.8,'#9AA6B2')+C(2,4,.8,'#9AA6B2')+C(4.5,4,.8,'#9AA6B2'))})]; }},
    {id:'b_aircon',n:'落地冷氣',cat:'電器',w:1,h:1,c:2200,u:50,nw:1,m:function(){ var af=b_fc(.76,1.85,function(k){ var o=R(4,4,f1(k-8),22,'#2A2E35',2), i, y;
          for(i=0;i<4;i++) o+=Ln(6,f1(8.5+i*4.5),f1(k-6),f1(8.5+i*4.5),'#9AA6B2',1.3);
          o+=R(f1(k*.22),30,f1(k*.56),10,'#1F2328',2)+Tx(f1(k*.42),37.8,'26°','6.4','#5BC0EB',' font-weight="700"')+Ln(f1(k*.68),32,f1(k*.68),38,'#8ED2F0',.8)+Ln(f1(k*.68-2.6),33.5,f1(k*.68+2.6),36.5,'#8ED2F0',.8)+Ln(f1(k*.68-2.6),36.5,f1(k*.68+2.6),33.5,'#8ED2F0',.8)
            +R(4,44,f1(k-8),1.6,'#8DB8E0')+Pa('M8 60 q8 -6 16 0 t16 0','','#DCE6EE',1.4)+Pa('M8 68 q8 -6 16 0 t16 0','','#DCE6EE',1.4)+Tx(f1(k/2),78,'COOL','3.6','#AEB8C2',' letter-spacing=".5"');
          for(y=84;y<97;y+=3) o+=Ln(6,y,f1(k-6),y,'#C9D3DD',1); return o; }),
        as=b_fc(.55,1.85,function(k){ var o=Ln(6,4,6,96,'#DDE3EA',1.2), y; for(y=80;y<97;y+=3) o+=Ln(8,y,f1(k-8),y,'#C9D3DD',1); return o; }), gr='', i; for(i=0;i<8;i++) gr+=Ln(3,f1(2+i*2.6),27.4,f1(2+i*2.6),'#C9D3DD',.6);
      return [b_sh(.5,.55,18,13),B(.14,.27,.86,.78,0,.05,'#9AA6B2'),B(.12,.25,.88,.8,.05,1.9,'#F4F7FA',{f:af,rt:as}),B(.12,.25,.88,.8,1.9,1.95,'#E3E8EE',{tp:b_tp(.12,.25,gr)}),
        B(.88,.4,.93,.54,.95,1.2,'#FFFFFF',{rt:b_fc(.14,.25,function(k){ return R(f1(k*.2),10,f1(k*.6),16,'#2A2E35',2)+C(f1(k*.35),40,4,'#E05D5D')+C(f1(k*.65),40,4,'#5BC0EB')+C(f1(k*.35),58,4,'#C9D3DD')+C(f1(k*.65),58,4,'#C9D3DD')+C(f1(k*.5),76,5,'#C9D3DD'); })})]; }},
    {id:'b_bigtv',n:'大電視',cat:'電器',w:2,h:1,c:2400,u:40,nw:1,m:function(){ var sc=b_fc(1.8,1.0,function(k){ return R(3,3,f1(k-6),94,'#7CC8F2',2)+R(3,3,f1(k-6),40,'#A6DCF7')+C(f1(k*.8),24,10,'#FFE27A')+E(f1(k*.25),22,14,6,'#FFFFFF')+E(f1(k*.32),19,10,5,'#FFFFFF')+Pa('M3 70 Q'+f1(k*.2)+' 42 '+f1(k*.42)+' 64 T'+f1(k-3)+' 56 V97 H3 Z','#7CCB6A')+Pa('M3 82 Q'+f1(k*.3)+' 64 '+f1(k*.6)+' 80 T'+f1(k-3)+' 76 V97 H3 Z','#5DA85A')
            +R(f1(k*.6),52,10,14,'#8A6A4F')+C(f1(k*.6+5),48,9,'#4E9A45')+C(f1(k*.45),76,5,'#F28CB1')+C(f1(k*.45-2),74,1.2,'#2A2E35')+C(f1(k*.45+2),74,1.2,'#2A2E35')+R(10,88,f1(k-20),3,'#FFFFFF',1.5,'','',' opacity=".7"')+R(10,88,f1(k*.4),3,'#E05D5D',1.5)+b_gl(3,3,k-6,94,1.4); }),
        cf=b_fc(1.96,.37,function(k){ var o=R(6,8,f1(k*.31),84,'#D4A777',3,'#8A6A4F',4), x, i; for(x=16;x<k*.31;x+=14) o+=Ln(x,14,x,86,'#B8875A',3);
          o+=R(f1(k*.345),8,f1(k*.31),84,'#5B3A22',3)+R(f1(k*.37),46,70,40,'#2A2E35',4)+C(f1(k*.37+58),66,4,'#5BC0EB'); for(i=0;i<6;i++) o+=R(f1(k*.5+i*14),f1(30+(i%2)*6),11,f1(56-(i%2)*6),BKC[i],2);
          o+=R(f1(k*.68),8,f1(k*.31),84,'#D4A777',3,'#8A6A4F',4); for(x=k*.68+10;x<k-8;x+=14) o+=Ln(f1(x),14,f1(x),86,'#B8875A',3); return o; });
      return [b_sh(1,.62,44,16),B(.06,.4,1.94,.9,0,.08,'#5B3A22'),B(.02,.38,1.98,.92,.08,.45,'#C89B6D',{f:cf,rt:b_fc(.54,.37,function(k){ return b_grain(k,'#A67C52',3,10,90,1.4); })}),B(0,.36,2,.94,.45,.5,'#B8875A'),
        B(.3,.55,.38,.75,.5,.53,'#2A2E35'),B(1.62,.55,1.7,.75,.5,.53,'#2A2E35'),B(.32,.6,.36,.64,.53,.62,'#2A2E35'),B(1.64,.6,1.68,.64,.53,.62,'#2A2E35'),
        B(.1,.6,1.9,.66,.62,1.62,'#1F2328',{f:sc}),B(.6,.76,1.4,.86,.5,.58,'#3A3F47',{f:b_fc(.8,.08,function(k){ var o='', x; for(x=8;x<k;x+=10) o+=C(x,50,12,'#2A2E35'); return o; })}),
        B(.16,.78,.3,.86,.5,.52,'#2A2E35',{tp:b_tp(.16,.78,C(1.5,1.5,.7,'#E05D5D')+C(3.5,1.5,.6,'#9AA6B2')+C(1.5,3.4,.6,'#9AA6B2')+C(3.5,3.4,.6,'#9AA6B2')+C(2.5,2.5,.6,'#9AA6B2'))})].concat(b_plant(1.8,.8,.5,1)); }},
    {id:'b_console',n:'遊戲機櫃',cat:'電器',w:2,h:1,c:1700,nw:1,m:function(){ var cf=b_fc(2,.45,function(k){ var o=R(6,8,f1(k*.38),84,'#2A2E35',3,'#1F2328',3)+R(f1(k*.4),8,f1(k*.26),84,'#1F2328',3)+R(f1(k*.68),8,f1(k*.3),40,'#4A4F5A',3,'#1F2328',3)+R(f1(k*.68),52,f1(k*.3),40,'#4A4F5A',3,'#1F2328',3)+R(f1(k*.8),26,f1(k*.06),5,'#9AA6B2',2)+R(f1(k*.8),70,f1(k*.06),5,'#9AA6B2',2), i;
          for(i=0;i<9;i++) o+=R(f1(14+i*k*.038),f1(26+(i%3)*4),f1(k*.03),f1(60-(i%3)*4),['#E05D5D','#4F81BD','#F2C14E','#9BBB59','#8064A2','#F28C28'][i%6],2);
          o+=b_gl(6,8,k*.38,84,2)+R(f1(k*.43),56,f1(k*.2),26,'#3A3F47',3)+C(f1(k*.47),69,4,'#9BE07A')+C(f1(k*.52),69,4,'#5BC0EB')+C(f1(k*.57),69,4,'#F2C14E');
          return o+R(0,94,f1(k/3),6,'#FF5DA2')+R(f1(k/3),94,f1(k/3),6,'#7A5CFF')+R(f1(k*2/3),94,f1(k/3),6,'#3EE0FF'); }),
        cs=b_fc(.7,.45,function(k){ return R(6,8,f1(k-12),84,'#4A4F5A',3,'#1F2328',3)+R(0,94,k,6,'#3EE0FF'); });
      return [b_sh(1,.6,44,17),B(.04,.28,1.96,.92,0,.05,'#1F2328'),B(0,.25,2,.95,.05,.5,'#3A3F47',{f:cf,rt:cs}),B(0,.22,2,.98,.5,.55,'#2A2E35'),
        B(.18,.38,.42,.82,.55,.57,'#2A2E35'),B(.2,.4,.4,.8,.57,1.02,'#F4F7FA',{f:b_fc(.2,.45,function(k){ return R(f1(k*.42),0,f1(k*.16),100,'#2A2E35')+C(f1(k*.5),8,4,'#5BC0EB'); }),rt:b_fc(.4,.45,function(k){ return Pa('M'+f1(k*.1)+' 100 Q'+f1(k*.5)+' 40 '+f1(k*.9)+' 0','','#DDE3EA',3); })}),
        B(.72,.5,1.08,.62,.55,.72,'#2A2E35',{f:b_fc(.36,.17,function(k){ return R(f1(k*.1),20,f1(k*.2),8,'#E05D5D',3); })}),B(.68,.53,1.12,.58,.72,.92,'#1F2328',{f:b_fc(.44,.2,function(k){ return R(6,8,f1(k-12),84,'#5BC0EB',3)+Pa('M6 70 q20 -20 40 0 t40 0 V92 H6 Z','#9BE07A')+C(f1(k*.7),30,8,'#F2C14E'); })}),B(.62,.53,.68,.58,.72,.92,'#E05D5D'),B(1.12,.53,1.18,.58,.72,.92,'#5BC0EB'),
        B(1.3,.68,1.52,.8,.55,.6,'#F4F7FA',{tp:b_tp(1.3,.68,C(2,2.4,1.2,'#9AA6B2')+C(6.8,2.4,1.2,'#9AA6B2')+C(7.6,1.2,.5,'#E05D5D')+C(8.4,2.4,.5,'#5BC0EB')+C(7.6,3.6,.5,'#9BE07A'))}),
        B(1.56,.62,1.78,.74,.55,.6,'#2A2E35',{tp:b_tp(1.56,.62,C(2,2.4,1.2,'#4A4F5A')+C(6.8,2.4,1.2,'#4A4F5A')+C(7.6,1.2,.5,'#F2C14E')+C(8.4,2.4,.5,'#E05D5D'))}),
        Y(1.86,.44,.07,.55,.58,'#2A2E35','#3A3F47'),Y(1.86,.44,.015,.58,.94,'#2A2E35'),O(1.79,.44,.86,.055,'#E05D5D'),O(1.93,.44,.86,.055,'#E05D5D'),B(1.8,.42,1.92,.46,.96,.99,'#2A2E35')]; }},
    {id:'b_printer',n:'事務印表機',cat:'電器',w:1,h:1,c:1100,act:'pc',nw:1,m:function(){ var cf=b_fc(.8,.45,function(k){ return R(5,6,f1(k-10),40,'#7A8AA0',3,'#4F5D70',2)+R(5,52,f1(k-10),40,'#7A8AA0',3,'#4F5D70',2)+R(f1(k/2-12),22,24,5,'#C9CED6',2)+R(f1(k/2-12),68,24,5,'#C9CED6',2)+R(10,12,18,9,'#FFFFFF',1)+Tx(19,19.4,'A4','7','#4F5D70',' font-weight="700"')+R(10,58,18,9,'#FFFFFF',1)+Tx(19,65.4,'A3','7','#4F5D70',' font-weight="700"'); }),
        pf=b_fc(.84,.32,function(k){ return R(f1(k*.08),58,f1(k*.6),14,'#2A2E35',3)+R(f1(k*.12),60,f1(k*.52),6,'#FFFFFF')+R(f1(k*.72),12,f1(k*.22),50,'#2A2E35',4)+R(f1(k*.74),16,f1(k*.18),30,'#5BC0EB',2)+C(f1(k*.78),54,3,'#9BE07A')+C(f1(k*.86),54,3,'#E05D5D')+Ln(0,90,k,90,'#C9D3DD',3); }),
        pr=b_fc(.64,.32,function(k){ var o='', x; for(x=k*.2;x<k*.8;x+=8) o+=Ln(f1(x),30,f1(x),70,'#C9D3DD',2.4); return o; }),
        pg=Ln(2,1,9,1,'#9AA6B2',.35)+Ln(2,2,8,2,'#9AA6B2',.35)+R(11,.6,1.1,3,'#4F81BD')+R(12.6,1.4,1.1,2.2,'#E05D5D')+R(14.2,1,1.1,2.6,'#9BBB59')+Ln(2,3,9,3,'#9AA6B2',.35);
      return [b_sh(.5,.56,20,14),B(.12,.22,.88,.88,0,.05,'#3A4656'),B(.1,.2,.9,.9,.05,.5,'#6B7A8F',{f:cf}),B(.08,.22,.92,.86,.5,.82,'#F4F7FA',{f:pf,rt:pr}),
        B(.25,.86,.75,.97,.6,.62,'#C9D3DD'),B(.28,.86,.72,.96,.62,.63,'#FFFFFF',{tp:b_tp(.28,.86,pg)}),
        B(.12,.26,.88,.82,.82,.87,'#E3E8EE',{tp:b_tp(.12,.26,R(2,2,26.4,18.4,'#D5DCE3',1)+Ln(4,18,14,6,'#FFFFFF',.8,' opacity=".8"'))}),
        B(.23,.26,.77,.29,.87,1.12,'#C9D3DD'),B(.25,.29,.75,.33,.87,1.06,'#FFFFFF',{f:b_fc(.5,.19,function(k){ return Ln(10,30,f1(k-10),30,'#DDE3EA',3)+Ln(10,55,f1(k-30),55,'#DDE3EA',3); })}),
        B(.24,.4,.4,.56,.87,.91,'#F9E27D',{tp:b_tp(.24,.4,Ln(1.5,2,5,2,'#C9A227',.4)+Ln(1.5,3.6,4.5,3.6,'#C9A227',.4))}),B(.56,.44,.8,.54,.87,.93,'#E05D5D',{t:'#F07A7A'})]; }},
    {id:'b_radio',n:'復古收音機',cat:'電器',w:1,h:1,c:1000,act:'music',nw:1,m:function(){ var rf=b_fc(.68,.5,function(k){ var o=Pa('M8 92 V36 A'+f1(k*.25-8)+' 28 0 0 1 '+f1(k*.5)+' 36 V92 Z','#D9B26A','#5B3A22',3), x;
          for(x=14;x<k*.5-4;x+=7) o+=Ln(x,30,x,90,'#B08A45',1.6);
          o+=R(f1(k*.58),12,f1(k*.36),30,'#FFF3D6',4,'#5B3A22',2.4); for(x=0;x<9;x++) o+=Ln(f1(k*.6+x*k*.04),20,f1(k*.6+x*k*.04),x%2?24:27,'#5B3A22',1.2);
          return o+Ln(f1(k*.74),15,f1(k*.71),39,'#E05D5D',1.8)+Tx(f1(k*.76),37,'AM · FM','8','#5B3A22')+C(f1(k*.66),68,11,'#5B3A22')+C(f1(k*.66),68,6,'#E7C37A')+C(f1(k*.86),68,11,'#5B3A22')+C(f1(k*.86),68,6,'#E7C37A'); }),
        rs=b_fc(.5,.5,function(k){ return R(6,8,f1(k-12),84,'none',3,'#5B3A22',2)+b_grain(k,'#6B4226',3,14,86,1.2); }),
        lg=function(x,y){ return B(x,y,x+.06,y+.06,0,.84,'#6B4C33',{t:'#7A5A3A'}); };
      return [b_sh(.5,.56,20,13),lg(.1,.3),lg(.1,.74),lg(.84,.3),lg(.84,.74),
        B(.16,.32,.84,.78,.1,.14,'#6B4C33',{tp:b_tp(.16,.32,R(2,2,6,14,'#2A2E35',.6)+R(9,2,6,14,'#C0504D',.6)+R(16,2,6,14,'#4F81BD',.6)+C(5,9,2,'#E7C37A'))}),
        B(.16,.3,.84,.8,.3,.8,'#8A5A3A',{f:rf,rt:rs}),B(.16,.3,.84,.8,.8,.84,'#6B4C33'),
        Y(.3,.5,.05,.84,1.0,'#E8C98A','#D4A94A'),Y(.3,.5,.008,1.0,1.08,'#5D9E4F'),O(.3,.5,1.12,.045,'#E05D5D'),O(.27,.52,1.06,.03,'#6DAE5B'),
        B(.62,.4,.66,.46,.84,.98,'#8A6A4F'),B(.52,.46,.76,.49,.84,1.04,'#C89B6D',{f:b_fc(.24,.2,function(k){ return R(10,10,f1(k-20),80,'#8DB8E0')+C(f1(k*.35),40,8,'#FFE27A')+Pa('M10 90 L30 55 L50 75 L70 50 L'+f1(k-10)+' 90 Z','#6DAE5B'); })})]; }},
    {id:'b_humidifier',n:'加濕器',cat:'電器',w:1,h:1,c:700,nw:1,m:function(){ return [b_sh(.5,.5,16,12),Y(.5,.5,.22,0,.04,'#8A6A4F','#A67C52'),Y(.5,.5,.05,.04,.5,'#A67C52','#B58B5E'),Y(.5,.5,.34,.5,.56,'#C89B6D','#D8B88A'),
        Y(.46,.48,.17,.56,.62,'#E8E2D8','#F4F1EA'),Y(.46,.48,.165,.62,.64,'#8ED2F0'),Y(.46,.48,.16,.64,.8,'#FFFFFF','#F4F1EA'),Y(.46,.48,.14,.8,.88,'#DFF3FF','#EEF8FC'),Y(.46,.48,.1,.88,.94,'#FFFFFF','#E8EEF3'),Y(.46,.48,.035,.94,.97,'#C9D3DD','#9AA6B2'),
        O(.46,.48,1.03,.045,'#F4FBFF'),O(.48,.46,1.13,.052,'#EEF8FC'),O(.45,.47,1.24,.042,'#F4FBFF'),O(.49,.45,1.33,.03,'#FFFFFF'),O(.47,.46,1.41,.02,'#FFFFFF'),
        Y(.62,.76,.035,.56,.66,'#8A5A3A','#A0704A'),Y(.62,.76,.018,.66,.71,'#2A2E35')].concat(b_plant(.74,.5,.56,.7)); }},
    {id:'b_dryer',n:'烘衣機',cat:'電器',w:1,h:1,c:1300,u:20,nw:1,m:function(){ var df=b_fc(.8,.96,function(k){ return R(0,0,k,20,'#EAD9A0')+R(8,5,22,10,'#2A2E35',2)+Tx(19,12.8,'45m','7','#F2C14E',' font-weight="700"')+C(38,10,2.2,'#E05D5D')+C(46,10,2.2,'#9BE07A')+C(f1(k*.8),10,6,'#F4F1EA','#8A7A4E',1.4)+Ln(f1(k*.8),10,f1(k*.8+3),6,'#8A7A4E',1.4)
          +C(f1(k/2),58,30,'#E3D49C','#8A7A4E',2)+C(f1(k/2),58,24,'#5B6B7A')+C(f1(k/2),58,21,'#BFE3F2')+Pa('M'+f1(k/2-14)+' 64 q6 -12 14 -4 q6 -8 12 2 q-2 12 -14 10 Z','#F6C9C9')+Pa('M'+f1(k/2-4)+' 70 q8 -6 14 2 l-4 6 Z','#8DB8E0')+b_gl(k/2-21,37,42,42,1)+R(f1(k/2+25),53,4,10,'#8A7A4E',2)+R(f1(k*.2),92,f1(k*.6),4,'#E3D49C',2,'#C9B676',.8); }),
        ds=b_fc(.7,.96,function(k){ var o=R(0,0,k,20,'#EAD9A0'), x; for(x=10;x<k-8;x+=7) o+=Ln(x,80,x,92,'#D8C88A',2); return o+Pa('M'+f1(k/2-8)+' 50 q4 -6 0 -12 M'+f1(k/2)+' 50 q4 -6 0 -12 M'+f1(k/2+8)+' 50 q4 -6 0 -12','','#E8A860',2); });
      return [b_sh(.5,.56,20,14),B(.12,.22,.88,.88,0,.04,'#9AA6B2'),B(.1,.2,.9,.9,.04,1.0,'#F6E7B8',{f:df,rt:ds}),B(.1,.2,.9,.9,1.0,1.03,'#EAD9A0'),
        B(.2,.32,.55,.62,1.03,1.1,'#F6C9C9'),B(.22,.34,.53,.6,1.1,1.17,'#8DB8E0'),B(.2,.32,.55,.62,1.17,1.24,'#FFFFFF',{f:b_fc(.35,.07,function(k){ return R(0,40,k,20,'#DCE9F2'); })}),
        B(.62,.36,.82,.5,1.03,1.13,'#F28CB1',{f:b_fc(.2,.1,function(k){ return R(10,20,f1(k-20),60,'#FFFFFF',4)+C(f1(k/2),50,12,'#9ED8F0'); })}),B(.66,.4,.78,.46,1.13,1.15,'#FFFFFF')]; }},
    {id:'b_3dprinter',n:'3D 列印機',cat:'電器',w:1,h:1,c:2000,u:60,nw:1,m:function(){ var bf=b_fc(.8,.14,function(k){ return R(f1(k*.08),18,f1(k*.34),64,'#1F2328',6)+R(f1(k*.1),26,f1(k*.3),48,'#5BC0EB',4)+Tx(f1(k*.25),62,'PRINT 42%','30','#FFFFFF',' font-weight="700"')+C(f1(k*.6),50,26,'#5B6B7A','#1F2328',6)+R(f1(k*.72),40,f1(k*.2),20,'#F28C28',6); }),
        gd='', i; for(i=1;i<8;i++) gd+=Ln(f1(i*2.6),0,f1(i*2.6),19.2,'#4A4F5A',.3)+Ln(0,f1(i*2.4),20.8,f1(i*2.4),'#4A4F5A',.3);
      return [b_sh(.5,.56,20,14),B(.1,.25,.9,.85,0,.14,'#2A2E35',{f:bf,rt:b_fc(.6,.14,function(k){ return R(10,30,f1(k-20),12,'#3A3F47',4)+R(10,58,f1(k-20),12,'#3A3F47',4); })}),
        B(.14,.45,.2,.53,.14,1.36,'#5B6B7A',{t:'#7E8A96'}),B(.8,.45,.86,.53,.14,1.36,'#5B6B7A',{t:'#7E8A96'}),B(.2,.45,.8,.53,1.3,1.36,'#5B6B7A'),
        B(.24,.3,.76,.78,.14,.18,'#3A3F47',{tp:b_tp(.24,.3,R(.5,.5,19.8,18.2,'#2A2E35',1)+gd)}),
        Y(.5,.56,.07,.18,.26,'#F28C28','#F7A93B'),Y(.5,.56,.09,.26,.36,'#F7A93B','#F9BD62'),Y(.5,.56,.06,.36,.42,'#F28C28','#F7A93B'),
        B(.2,.4,.8,.44,.56,.6,'#C9CED6'),B(.42,.44,.58,.56,.5,.64,'#E05D5D',{f:b_fc(.16,.14,function(k){ return C(f1(k/2),50,34,'#2A2E35')+C(f1(k/2),50,22,'#5B6B7A')+Ln(f1(k/2-20),50,f1(k/2+20),50,'#2A2E35',6); })}),Y(.5,.5,.015,.44,.5,'#C9A227'),
        Y(.5,.49,.2,1.36,1.44,'#F28C28','#F7A93B'),Y(.5,.49,.065,1.44,1.46,'#2A2E35','#3A3F47')]; }},
    {id:'b_safe',n:'保險箱',cat:'電器',w:1,h:1,c:1800,u:50,nw:1,m:function(){ var sf=b_fc(.7,.9,function(k){ var o=R(4,4,f1(k-8),92,'#5A6A80',4,'#2A2E35',2)+R(10,10,f1(k-20),80,'none',3,'#3A4656',1.4), cx=k*.42, i, a;
          o+=C(f1(cx),40,15,'#C9CED6','#2A2E35',2)+C(f1(cx),40,9,'#AEB8C2','#7E8A96',1); for(i=0;i<12;i++){ a=i*Math.PI/6; o+=Ln(f1(cx+12*Math.cos(a)),f1(40+12*Math.sin(a)),f1(cx+14*Math.cos(a)),f1(40+14*Math.sin(a)),'#2A2E35',1); }
          o+=Pa('M'+f1(cx-2)+' 22 h4 l-2 3 Z','#E05D5D')+C(f1(cx),72,3.4,'#C9CED6','#2A2E35',1); for(i=0;i<3;i++){ a=i*Math.PI*2/3-Math.PI/2; o+=Ln(f1(cx),72,f1(cx+11*Math.cos(a)),f1(72+11*Math.sin(a)),'#C9CED6',2.4)+C(f1(cx+11*Math.cos(a)),f1(72+11*Math.sin(a)),2.4,'#E7C37A','#2A2E35',.6); }
          o+=R(f1(k*.66),26,16,22,'#2A2E35',2)+C(f1(k*.66+8),22,1.6,'#9BE07A'); for(i=0;i<9;i++) o+=R(f1(k*.66+2.5+(i%3)*4),f1(29+Math.floor(i/3)*5.6),2.6,3.4,'#9AA6B2',.6);
          return o+R(2,18,4,10,'#2A2E35',1)+R(2,72,4,10,'#2A2E35',1)+C(14,14,1.4,'#7E8A96')+C(f1(k-14),14,1.4,'#7E8A96')+C(14,86,1.4,'#7E8A96')+C(f1(k-14),86,1.4,'#7E8A96'); }),
        ss=b_fc(.65,.9,function(k){ var o=R(5,5,f1(k-10),90,'none',3,'#3A4656',1.4), x; for(x=12;x<k-8;x+=12){ o+=C(x,10,1.4,'#7E8A96')+C(x,90,1.4,'#7E8A96'); } return o; });
      return [b_sh(.5,.56,19,13),B(.17,.22,.83,.85,0,.05,'#2A2E35'),B(.15,.2,.85,.85,.05,.95,'#4F5D70',{f:sf,rt:ss}),B(.13,.18,.87,.87,.95,1.0,'#3A4656'),
        B(.24,.38,.46,.52,1.0,1.06,'#E7C37A',{t:'#F6D98A'}),B(.27,.42,.49,.56,1.06,1.12,'#E7C37A',{t:'#F6D98A'}),B(.25,.4,.47,.54,1.12,1.18,'#E7C37A',{t:'#F6D98A'}),
        Y(.68,.48,.075,1.0,1.03,'#D4A94A','#F2D27A'),Y(.68,.48,.075,1.03,1.06,'#D4A94A','#F2D27A'),Y(.69,.47,.075,1.06,1.09,'#D4A94A','#F2D27A'),Y(.72,.66,.075,1.0,1.03,'#D4A94A','#F2D27A'),O(.56,.7,1.04,.04,'#7FD6E8')]; }},
    {id:'b_server',n:'伺服器機櫃',cat:'電器',w:1,h:1,c:2600,u:80,act:'pc',nw:1,m:function(){ var sf=b_fc(.7,1.85,function(k){ var o=R(2,2,f1(k-4),96,'#2A2E35',2,'#111418',1), i, y;
          for(i=0;i<9;i++){ y=5+i*9.8; o+=R(5,f1(y),f1(k-10),8.4,'#3A3F47',1)+C(9,f1(y+4.2),1.1,i%3?'#9BE07A':'#F2C14E')+C(12.5,f1(y+4.2),1.1,'#5BC0EB')+Ln(17,f1(y+3),f1(k-10),f1(y+3),'#5B6B7A',.7)+Ln(17,f1(y+5.4),f1(k-10),f1(y+5.4),'#5B6B7A',.7)+R(f1(k-8.5),f1(y+1.6),1.8,5,'#9AA6B2',.6); }
          return o+b_gl(2,2,k-4,96,.8)+R(f1(k-4.2),40,1.6,16,'#C9CED6',.8); }),
        ss=b_fc(.65,1.85,function(k){ var o=R(3,3,f1(k-6),94,'none',1.5,'#3A3F47',1), y; for(y=10;y<92;y+=3.2) o+=Ln(10,f1(y),f1(k-10),f1(y),'#2A2E35',1.2); return o; }),
        fn=C(9,7,5.5,'#2A2E35','#5B6B7A',.5)+C(9,7,1.5,'#5B6B7A')+C(21,7,5.5,'#2A2E35','#5B6B7A',.5)+C(21,7,1.5,'#5B6B7A')+Ln(4.5,7,13.5,7,'#5B6B7A',.4)+Ln(16.5,7,25.5,7,'#5B6B7A',.4)+Ln(9,2.5,9,11.5,'#5B6B7A',.4)+Ln(21,2.5,21,11.5,'#5B6B7A',.4), ky='', i, j;
      for(i=0;i<8;i++) for(j=0;j<3;j++) ky+=R(f1(1+i*2.4),f1(1+j*1.3),2,1,'#5B6B7A',.2);
      return [b_sh(.5,.56,19,13),B(.17,.22,.83,.85,0,.05,'#111418'),B(.15,.2,.85,.85,.05,1.9,'#1F2328',{f:sf,rt:ss}),B(.15,.2,.85,.85,1.9,1.95,'#2A2E35',{tp:b_tp(.15,.2,fn)}),
        B(.25,.85,.75,.97,.95,.98,'#2A2E35',{tp:b_tp(.25,.85,ky)}),
        B(.3,.36,.62,.56,1.95,2.0,'#F4F7FA',{f:b_fc(.32,.05,function(k){ var o='', x; for(x=20;x<k*.6;x+=40) o+=C(x,50,14,'#9BE07A'); return o; })}),Y(.34,.4,.01,2.0,2.22,'#2A2E35'),Y(.58,.4,.01,2.0,2.2,'#2A2E35')]; }},
    {id:'b_deskl',n:'護眼檯燈',cat:'燈',w:1,h:1,c:350,lamp:1,nw:1,m:function(){ var bt=C(2.5,3,1,'#9BE07A')+C(5,3,1,'#C9CED6')+C(7.5,3,1,'#C9CED6')+R(1.4,5.4,7.6,.8,'#C9CED6',.4);
      return [b_sh(.5,.5,15,11),Y(.5,.5,.3,0,.06,'#8A6A4F','#A67C52'),Y(.5,.5,.28,.06,.46,'#C89B6D'),Y(.5,.5,.31,.46,.52,'#D8B88A','#E3C79B'),
        B(.28,.42,.56,.62,.52,.56,'#F4F7FA',{tp:b_tp(.28,.42,bt)}),B(.33,.5,.37,.54,.56,1.08,'#F4F7FA'),B(.33,.5,.78,.54,1.04,1.08,'#F4F7FA'),
        B(.46,.44,.82,.6,.98,1.04,'#F4F7FA',{f:b_fc(.36,.06,function(k){ return R(f1(k*.05),55,f1(k*.9),45,'#FFF4C8'); }),rt:b_fc(.16,.06,function(k){ return R(f1(k*.1),55,f1(k*.8),45,'#FFF4C8'); })}),
        B(.56,.63,.78,.77,.52,.56,'#4F81BD',{f:b_fc(.22,.04,function(k){ return R(0,30,k,40,'#FFFFFF'); })}),B(.58,.64,.76,.76,.56,.59,'#F2C14E'),
        Y(.32,.72,.045,.52,.62,'#E05D5D','#C94A4A'),Y(.31,.71,.008,.62,.72,'#F2C14E'),Y(.335,.73,.008,.62,.7,'#5BC0EB'),Y(.32,.74,.008,.62,.74,'#9BE07A')]; }},
    {id:'b_tripod',n:'三腳立燈',cat:'燈',w:1,h:1,c:600,lamp:1,nw:1,m:function(){ var lg=function(x,y){ return Y(x,y,.022,0,1.26,'#8A6A4F','#A67C52'); };
      return [b_sh(.5,.52,18,13),lg(.3,.62),lg(.7,.62),lg(.5,.28),
        Y(.5,.5,.33,1.26,1.32,'#C9845A'),Y(.5,.5,.32,1.32,1.46,'#F4EBDA'),Y(.5,.5,.3,1.46,1.6,'#F4EBDA'),Y(.5,.5,.29,1.6,1.64,'#C9845A','#FFF6E0'),
        Y(.62,.6,.004,1.06,1.26,'#C9A227'),O(.62,.6,1.05,.016,'#C9A227'),
        B(.7,.84,.94,.99,0,.06,'#8064A2'),B(.72,.85,.92,.98,.06,.11,'#F2C14E'),B(.71,.84,.93,.99,.11,.15,'#4BACC6'),Y(.82,.915,.04,.15,.22,'#FFFFFF','#C98A3A')]; }},
    {id:'b_chandelier',n:'水晶吊燈',cat:'燈',w:1,h:1,c:1800,u:60,lamp:1,nw:1,m:function(){ var s=[Y(.5,.5,.1,2.52,2.58,'#D4A94A','#E7C37A'),Y(.5,.5,.012,1.95,2.52,'#C9A227'),Y(.5,.5,.28,1.45,1.58,'#E7C37A','#D4A94A'),Y(.5,.5,.34,1.58,1.62,'#D4A94A','#E7C37A'),Y(.5,.5,.06,1.62,1.95,'#D4A94A','#E7C37A'),Y(.5,.5,.1,1.75,1.8,'#E7C37A','#F2D27A')], i, a, x, y;
      for(i=0;i<6;i++){ a=i*Math.PI/3+Math.PI/6; x=.5+.26*Math.cos(a); y=.5+.26*Math.sin(a); s.push(Y(x,y,.026,1.62,1.8,'#FFF6E6','#FFFDF4'),O(x,y,1.84,.036,'#FFF3B8')); }
      [[.875,.5],[.125,.5],[.5,.875],[.5,.125]].forEach(function(p){ var ax=p[0]>.8?[.84,.485,.875,.515]:p[0]<.2?[.125,.485,.16,.515]:p[1]>.8?[.485,.84,.515,.875]:[.485,.125,.515,.16];
        s.push(B(ax[0],ax[1],ax[2],ax[3],1.57,1.6,'#D4A94A'),Y(p[0],p[1],.03,1.57,1.61,'#E7C37A','#F2D27A'),Y(p[0],p[1],.02,1.61,1.74,'#FFF6E6','#FFFDF4'),O(p[0],p[1],1.78,.03,'#FFF3B8'),O(p[0],p[1],1.5,.02,'#EAF8FF'),O(p[0],p[1],1.41,.03,'#CFEFFF')); });
      return s; }},
    {id:'b_neonheart',n:'霓虹愛心燈',cat:'燈',w:1,h:1,c:1200,u:40,lamp:1,nw:1,m:function(){ var nf=b_fc(.64,1.3,function(k){ var cx=k/2, cy=40, s=17, d='M'+f1(cx)+' '+f1(cy+s*.9)+' C'+f1(cx-s*1.25)+' '+f1(cy+s*.15)+' '+f1(cx-s*1.05)+' '+f1(cy-s*.95)+' '+f1(cx)+' '+f1(cy-s*.35)+' C'+f1(cx+s*1.05)+' '+f1(cy-s*.95)+' '+f1(cx+s*1.25)+' '+f1(cy+s*.15)+' '+f1(cx)+' '+f1(cy+s*.9)+' Z';
          return R(0,0,k,100,'#1F2328',4)+R(2,1.5,f1(k-4),97,'none',3,'#3A3F47',.8)+Pa(d,'none','#FF6FA8',7,' opacity=".3"')+Pa(d,'none','#FF6FA8',3.4)+Pa(d,'none','#FFE3EF',1.2)
            +Tx(f1(cx),76,'study','12','#7FE7FF',' font-style="italic" font-weight="700" opacity=".35" stroke="#7FE7FF" stroke-width="2"')+Tx(f1(cx),76,'study','12','#E8FDFF',' font-style="italic" font-weight="700"')
            +star(9,10,3.4,'#FFE27A')+star(f1(k-10),16,2.6,'#FFE27A')+star(12,88,2.2,'#FFE27A')+star(f1(k-9),86,3,'#FFE27A')+C(f1(k-5),95,1.4,'#9BE07A'); });
      return [b_sh(.5,.52,17,10),F(Pa('M30 22 q4 6 10 5','','#2A2E35',.9)+R(38,25.5,3,2.4,'#F4F1EA',.5)),B(.15,.36,.85,.64,0,.1,'#3A3F47',{f:b_fc(.7,.1,function(k){ return C(f1(k*.85),50,22,'#9BE07A')+R(f1(k*.1),30,f1(k*.2),40,'#2A2E35',8); })}),
        B(.46,.38,.54,.46,.1,.9,'#2A2E35'),B(.18,.46,.82,.52,.1,1.4,'#1F2328',{f:nf,rt:b_fc(.06,1.3,function(k){ return R(0,0,k,100,'#2A2E35'); })})]; }},
    {id:'b_kero',n:'煤油燈',cat:'燈',w:1,h:1,c:450,lamp:1,nw:1,m:function(){ var sl=function(fw,tx){ return b_fc(fw,.42,function(k){ var o='', y; for(y=0;y<100;y+=25) o+=R(2,f1(y+2),f1(k-4),21,'#C8975F',1.5,'#8A5A3A',1.2); return o+(tx?Tx(f1(k/2),64,'OIL','30','#5B3A22',' font-weight="800" opacity=".5"'):''); }); };
      return [b_sh(.5,.54,19,13),B(.18,.22,.82,.82,0,.42,'#B8875A',{f:sl(.64,1),rt:sl(.6),tp:b_tp(.18,.22,Ln(0,6,25.6,6,'#8A5A3A',.5)+Ln(0,12,25.6,12,'#8A5A3A',.5)+Ln(0,18,25.6,18,'#8A5A3A',.5))}),
        Y(.45,.5,.16,.42,.45,'#7A5A3D','#8A6A4F'),Y(.45,.5,.15,.45,.58,'#C0392B','#D9534F'),Y(.45,.5,.07,.58,.63,'#D4A94A','#E7C37A'),B(.55,.48,.6,.52,.6,.62,'#D4A94A'),
        Y(.45,.5,.06,.63,.68,'#FFF1C9'),Y(.45,.5,.09,.68,.82,'#FFF6DA','#FFF6DA'),Y(.45,.5,.06,.82,.92,'#FFF1C9'),Y(.45,.5,.07,.92,.95,'#7A5A3D','#5B4636'),
        Y(.31,.5,.008,.58,1.02,'#5B4636'),Y(.59,.5,.008,.58,1.02,'#5B4636'),B(.31,.492,.59,.508,1.0,1.02,'#5B4636'),
        B(.64,.62,.78,.72,.42,.45,'#E05D5D',{tp:b_tp(.64,.62,R(0,1.6,5.6,.8,'#FFFFFF')+R(0,2.4,5.6,.4,'#2A2E35'))}),B(.6,.76,.72,.775,.42,.435,'#F2D9A0'),B(.6,.76,.625,.775,.435,.445,'#E05D5D')]; }},
    {id:'b_camp',n:'露營提燈',cat:'燈',w:1,h:1,c:550,lamp:1,nw:1,m:function(){ var cx=.48, cy=.5, s=[b_sh(.5,.52,18,13),Y(.5,.5,.3,0,.4,'#7A5232','#E3C08F'),Y(.5,.5,.22,.4,.402,'#D2A970','#D2A970'),
        Y(cx,cy,.15,.41,.47,'#2E7D4F','#3FA06A'),B(.62,.47,.68,.53,.42,.45,'#C9CED6')];
      [[.61,.5],[.4,.63],[.4,.37]].forEach(function(p){ s.push(Y(p[0],p[1],.01,.47,.75,'#2E7D4F')); });
      s.push(Y(cx,cy,.12,.47,.75,'#FFF4D6','#FFF8E6'),Y(cx,cy,.12,.75,.8,'#2E7D4F','#3FA06A'),Y(cx,cy,.09,.8,.86,'#2E7D4F','#3FA06A'),Y(.38,.5,.008,.86,.98,'#9AA6B2'),Y(.58,.5,.008,.86,.98,'#9AA6B2'),B(.38,.492,.58,.508,.96,.98,'#9AA6B2'));
      return s.concat(b_mug(.7,.7,.4,'#4F81BD','#6B4226'),[O(.3,.72,.44,.04,'#8A5A3A'),O(.3,.72,.47,.025,'#A0704A')]); }},
    {id:'b_strings',n:'燈串架',cat:'燈',w:2,h:1,c:700,lamp:1,nw:1,m:function(){ var cs=['#E05D5D','#F2C14E','#9BE07A','#5BC0EB','#F28CB1'], pc=['#F9C74F','#8DB8E0','#F6C9C9','#9BE07A'], s=[b_sh(1,.5,44,10),B(.02,.32,.2,.68,0,.04,'#6B4C33'),B(1.8,.32,1.98,.68,0,.04,'#6B4C33'),B(.08,.47,.14,.53,.04,1.55,'#8A6A4F',{t:'#A67C52'}),B(1.86,.47,1.92,.53,.04,1.55,'#8A6A4F',{t:'#A67C52'}),O(.11,.5,1.58,.035,'#D4A94A'),O(1.89,.5,1.58,.035,'#D4A94A')], i, t, x, z, c;
      for(i=0;i<11;i++){ t=(i+1)/12; x=.11+t*1.78; z=1.5-.36*Math.sin(Math.PI*t);
        if(i%2===0) s.push(Y(x,.5,.015,z+.03,z+.06,'#3A3F47'),O(x,.5,z,.04,cs[(i/2)%5]));
        else { c=pc[((i-1)/2)%4]; s.push(B(x-.012,.488,x+.012,.512,z-.01,z+.04,'#C89B6D'),B(x-.075,.49,x+.075,.51,z-.2,z-.01,'#FFFFFF',{f:b_fc(.15,.19,function(k){ return R(8,8,f1(k-16),62,c)+C(f1(k*.6),30,9,'#FFFFFF','','',' opacity=".7"')+Pa('M8 70 L'+f1(k*.4)+' 40 L'+f1(k*.7)+' 70 Z','#FFFFFF','','',' opacity=".5"'); })})); } }
      return s.concat(b_plant(.24,.78,0,1.2)); }},
    {id:'b_catlamp',n:'貓咪夜燈',cat:'燈',w:1,h:1,c:500,lamp:1,nw:1,m:function(){ var fc=b_fc(.44,.38,function(k){ var cx=k/2; return R(0,0,k,100,'#FFE9B8')+Pa('M'+f1(cx-34)+' 44 q8 7 16 0','','#5B4636',4)+Pa('M'+f1(cx+18)+' 44 q8 7 16 0','','#5B4636',4)+E(f1(cx-34),62,10,6,'#F7B0C0')+E(f1(cx+34),62,10,6,'#F7B0C0')+Pa('M'+f1(cx-5)+' 56 h10 l-5 6 Z','#F28CB1')+Pa('M'+f1(cx-9)+' 68 q4.5 5 9 0 q4.5 5 9 0','','#5B4636',2.6)
          +Ln(f1(cx-26),58,f1(cx-56),52,'#C9A56A',1.8)+Ln(f1(cx-26),64,f1(cx-56),66,'#C9A56A',1.8)+Ln(f1(cx+26),58,f1(cx+56),52,'#C9A56A',1.8)+Ln(f1(cx+26),64,f1(cx+56),66,'#C9A56A',1.8)+Tx(f1(k-14),20,'z','16','#8DB8E0',' font-weight="700"')+Tx(f1(k-6),10,'z','11','#8DB8E0',' font-weight="700"'); });
      return [b_sh(.5,.52,17,13),Y(.5,.5,.36,0,.06,'#F6C9C9','#F9DADA'),Y(.5,.5,.3,.06,.3,'#FFE3A8','#FFE9B8'),Y(.5,.5,.28,.3,.5,'#FFE9B8','#FFF0CC'),Y(.5,.5,.24,.5,.6,'#FFE9B8','#FFF0CC'),
        B(.29,.31,.71,.69,.58,.62,'#E05D5D'),O(.5,.75,.585,.03,'#F2C14E'),
        B(.28,.3,.72,.7,.62,1.0,'#FFE9B8',{f:fc,rt:b_fc(.4,.38,function(k){ return Pa('M8 10 q6 14 0 28 M20 8 q6 14 0 28','','#E8A860',3); }),tp:b_tp(.28,.3,Pa('M6 0 v5 M12 0 v7 M18 0 v5','','#E8A860',1.2))}),
        W(.3,.38,.44,.58,1.0,1.18,'#FFE9B8','y'),W(.56,.38,.7,.58,1.0,1.18,'#FFE9B8','y'),
        O(.4,.86,.05,.045,'#FFE9B8'),O(.6,.86,.05,.045,'#FFE9B8'),B(.82,.48,.88,.56,.06,.55,'#E8A860'),O(.85,.52,.58,.04,'#E8A860')]; }},
    {id:'b_jelly',n:'水母燈',cat:'燈',w:1,h:1,c:900,u:30,lamp:1,nw:1,m:function(){ var s=[b_sh(.5,.5,15,11),Y(.5,.5,.22,0,.06,'#2A3550','#3B4A6B'),Y(.5,.5,.2,.06,.08,'#7FE7FF','#7FE7FF'),Y(.5,.5,.18,.08,.1,'#3B4A6B','#4F5D86'),Y(.5,.5,.012,.1,.95,'#DDF3FF')], i, a;
      for(i=0;i<8;i++){ a=i*Math.PI/4+.3; s.push(Y(.5+.15*Math.cos(a),.5+.15*Math.sin(a),.011,[.34,.5,.42,.56,.38,.52,.46,.6][i],.95,i%2?'#E0C8FF':'#F6C9F0')); }
      [[.56,.5],[.47,.555],[.47,.445]].forEach(function(p){ s.push(Y(p[0],p[1],.022,.5,.95,'#F6C9F0','#FBE3F7')); });
      return s.concat([Y(.5,.5,.27,.92,.97,'#C8A8F0','#D8C0F8'),Y(.5,.5,.26,.97,1.06,'#D3B6F4'),Y(.5,.5,.23,1.06,1.13,'#DCC4F7'),Y(.5,.5,.19,1.13,1.2,'#E6D4FA','#F6EEFE'),
        O(.84,.36,1.25,.03,'#DFF8FF'),O(.88,.3,1.4,.02,'#DFF8FF')]); }},
    {id:'b_bamboolamp',n:'竹編燈',cat:'燈',w:1,h:1,c:650,lamp:1,nw:1,m:function(){ var lt=function(fw){ return b_fc(fw,1.22,function(k){ var o=R(0,0,k,100,'#F7E2A8'), i, x;
          var sg=function(x0,dx){ var ta=-x0/dx, tb=(k-x0)/dx, t0=Math.max(0,Math.min(ta,tb)), t1=Math.min(1,Math.max(ta,tb)); return t1>t0?Ln(f1(x0+dx*t0),f1(100*t0),f1(x0+dx*t1),f1(100*t1),'#B58B5E',1.3):''; };
          for(i=-6;i<12;i++){ x=i*7; o+=sg(x,k*.6)+sg(x+k*.6,-k*.6); }
          return o+R(0,0,k,4,'#8A6A4F')+R(0,32,k,3,'#8A6A4F')+R(0,66,k,3,'#8A6A4F')+R(0,96,k,4,'#8A6A4F'); }); };
      return [b_sh(.5,.52,17,12),B(.2,.2,.8,.8,0,.08,'#6B4C33'),B(.26,.26,.74,.74,.08,1.3,'#F2D9A0',{f:lt(.48),rt:lt(.48)}),
        B(.2,.2,.26,.26,.08,1.36,'#8A6A4F',{t:'#A67C52'}),B(.74,.2,.8,.26,.08,1.36,'#8A6A4F',{t:'#A67C52'}),B(.2,.74,.26,.8,.08,1.36,'#8A6A4F',{t:'#A67C52'}),B(.74,.74,.8,.8,.08,1.36,'#8A6A4F',{t:'#A67C52'}),
        B(.26,.26,.74,.74,1.3,1.36,'#8A6A4F'),W(.26,.26,.74,.74,1.36,1.54,'#B58B5E','x'),O(.5,.5,1.58,.04,'#6B4C33')].concat(b_plant(.9,.88,0,1)); }},
    {id:'b_globelamp',n:'地球夜燈',cat:'燈',w:1,h:1,c:800,lamp:1,nw:1,m:function(){ return [b_sh(.5,.52,17,12),B(.18,.22,.82,.8,0,.14,'#8A5A3A',{f:b_fc(.64,.14,function(k){ return Tx(f1(k*.4),70,'EARTH','44','#F2D9A0',' font-weight="700" letter-spacing="6"')+C(f1(k*.86),50,14,'#9BE07A'); }),tp:b_tp(.18,.22,R(1,1,23.6,21.2,'none',2,'#C89B6D',.6)+star(4,18,1.6,'#F2D9A0')+star(21,4,1.2,'#F2D9A0'))}),
        Y(.46,.5,.12,.14,.18,'#D4A94A','#E7C37A'),Y(.46,.5,.2,.18,.31,'#FFE9A0','#FFF3C4'),
        O(.46,.5,.56,.26,'#5BB8E8'),O(.36,.62,.5,.07,'#7CCB6A'),O(.55,.58,.5,.08,'#7CCB6A'),O(.52,.4,.74,.05,'#FFFFFF'),O(.62,.5,.62,.05,'#8CD66A'),
        Y(.76,.3,.008,.14,.86,'#C9CED6'),O(.76,.3,.9,.06,'#D5D8DE')]; }},
    {id:'b_sunlamp',n:'太陽造型燈',cat:'燈',w:1,h:1,c:750,lamp:1,nw:1,m:function(){ var sf=b_fc(.76,1.34,function(k){ var cx=k/2, cy=46, o=R(0,0,k,100,'#C89B6D',3)+R(3.5,2.5,f1(k-7),95,'#BFE6F8',2)+E(f1(k*.22),86,11,5,'#FFFFFF')+E(f1(k*.32),84,8,4,'#FFFFFF')+E(f1(k*.8),88,10,4.5,'#FFFFFF'), i, a;
          for(i=0;i<12;i++){ a=i*Math.PI/6; o+=Pa('M'+f1(cx+20*Math.cos(a-.18))+' '+f1(cy+20*Math.sin(a-.18))+' L'+f1(cx+30*Math.cos(a))+' '+f1(cy+30*Math.sin(a))+' L'+f1(cx+20*Math.cos(a+.18))+' '+f1(cy+20*Math.sin(a+.18))+' Z','#F7A93B'); }
          o+=C(f1(cx),cy,20,'#F9C74F','#F28C28',2);
          for(i=0;i<12;i++){ a=i*Math.PI/6+Math.PI/12; o+=C(f1(cx+25*Math.cos(a)),f1(cy+25*Math.sin(a)),1.8,'#FFF6C8','#E0A93B',.5); }
          return o+C(f1(cx-7),cy-3,2.4,'#5B4636')+C(f1(cx+7),cy-3,2.4,'#5B4636')+C(f1(cx-6.2),cy-3.8,.8,'#FFFFFF')+C(f1(cx+7.8),cy-3.8,.8,'#FFFFFF')+E(f1(cx-12),cy+4,3.4,2,'#F28CB1')+E(f1(cx+12),cy+4,3.4,2,'#F28CB1')+Pa('M'+f1(cx-6)+' '+(cy+5)+' q6 6 12 0','','#5B4636',1.8)+Tx(f1(cx),96,'GOOD DAY','5','#F28C28',' font-weight="700" letter-spacing=".6"'); });
      return [b_sh(.5,.52,17,10),B(.2,.4,.8,.62,0,.06,'#A67C52'),B(.46,.36,.54,.48,.06,1.0,'#8A6A4F'),B(.12,.48,.88,.54,.06,1.4,'#FFE9A0',{f:sf,rt:b_fc(.06,1.34,function(k){ return R(0,0,k,100,'#C89B6D'); })}),
        Y(.84,.8,.06,0,.12,'#D9825B','#7A5A3D'),Y(.84,.8,.01,.12,.46,'#5D9E4F'),O(.8,.8,.3,.035,'#6DAE5B'),O(.84,.8,.5,.065,'#F9C74F'),O(.86,.82,.52,.032,'#8A5A3A')]; }},
    // ---- C 組 ----
{id:'c_penholder',n:'筆筒文具組',cat:'讀書',w:1,h:1,c:200,act:'study',nw:1,m:function(){
      var cup=[Y(.3,.36,.17,.05,.08,'#2D5B8C'),Y(.3,.36,.16,.08,.2,'#4F81BD'),Y(.3,.36,.165,.2,.25,'#F2C14E','#F6D77E'),Y(.3,.36,.16,.25,.44,'#4F81BD'),Y(.3,.36,.17,.44,.48,'#3D6A9E','#6E95C8'),Y(.3,.36,.14,.48,.485,'#22344F','#22344F')];
      var dots=function(w){ return R(0,0,w,100,'#7AC7C0')+R(0,70,w,12,'#FFFFFF')+star(w/2,38,20,'#FFFFFF')+C(w*.18,20,5,'#FFFFFF')+C(w*.84,58,6,'#FFFFFF'); };
      return [c_sh(.5,.54,18,12),B(.06,.1,.94,.92,0,.05,'#C89B6D',{t:'#D9AE80'})].concat(cup,[
        B(.2,.29,.24,.33,.47,.84,'#F2C14E'),B(.2,.29,.24,.33,.84,.87,'#C9CED6'),B(.2,.29,.24,.33,.87,.92,'#F28CB1'),
        Y(.35,.29,.022,.47,.9,'#2D5B8C','#1E3A5C'),Y(.35,.29,.025,.9,.95,'#1E1F24'),
        B(.22,.4,.34,.42,.47,1.02,'#F7E7A8',{f:Pa('M0 6 H45 M0 15 H25 M0 24 H25 M0 33 H25 M0 42 H25 M0 51 H45 M0 60 H25 M0 69 H25 M0 78 H25 M0 87 H25','','#5B4636',2.4)}),
        B(.37,.4,.41,.44,.47,.78,'#E2553F'),B(.37,.4,.41,.44,.78,.82,'#F7F4EE'),
        B(.56,.16,.86,.46,.05,.34,'#7AC7C0',{t:'#5FA9A2',f:c_face(.3,.29,dots),rt:c_face(.3,.29,dots)}),B(.585,.185,.835,.435,.34,.342,'#2F5F5A'),
        Y(.64,.25,.03,.34,.6,'#F6EB6B'),Y(.64,.25,.033,.6,.68,'#D9BD1A'),Y(.77,.35,.03,.34,.55,'#F28CB1'),Y(.77,.35,.033,.55,.63,'#C9578E'),
        B(.67,.37,.7,.4,.34,.72,'#C89B6D'),B(.67,.37,.7,.4,.72,.79,'#3B2A1C'),
        B(.1,.58,.5,.88,.05,.11,'#C0504D',{tp:c_tp(.1,.58,R(1,0,1.2,12,'#8B2E2A')),f:R(0,30,100,45,'#F7F4EE'),rt:R(0,30,100,45,'#F7F4EE')}),
        B(.13,.61,.45,.84,.11,.16,'#4F81BD',{tp:c_tp(.13,.61,R(3,2.5,7,3.6,'#FFFFFF',.8)+Ln(3,7.4,10,7.4,'#BFD4EA',.5)),f:R(0,30,100,45,'#F7F4EE'),rt:R(0,30,100,45,'#F7F4EE')}),
        B(.58,.66,.72,.76,.05,.11,'#FFFFFF',{f:R(0,0,55,100,'#4F81BD'),tp:c_tp(.58,.66,R(0,0,3,4,'#4F81BD'))}),
        B(.76,.6,.9,.76,.05,.13,'#F6EB6B',{tp:c_tp(.76,.6,Ln(1,2,4.6,2,'#C9A227',.4)+Ln(1,3.5,4.6,3.5,'#C9A227',.4)),f:Pa('M0 25 H100 M0 50 H100 M0 75 H100','','#E0C200',2),rt:Pa('M0 25 H100 M0 50 H100 M0 75 H100','','#E0C200',2)})]); }},
    {id:'c_vocabcards',n:'單字卡架',cat:'讀書',w:1,h:1,c:350,act:'vocab',nw:1,m:function(){ var wd='#A8743F';
      var card=function(en,zh,cl,fw,fh){ return c_face(fw,fh,function(w){ return R(0,0,w,100,'#FFFFFF')+R(0,0,w,13,cl)+C(9,6.5,3,'#FFFFFF')+Tx(w/2,52,en,'28',shade(cl,.8),' font-weight="800"')+Ln(14,63,w-14,63,'#C9C2B6',1.4,' stroke-dasharray="4 3"')+Tx(w/2,88,zh,'22','#5B4636',' font-weight="700"'); }); };
      var lines=''; for(var i=1;i<10;i++) lines+=Ln(0,f1(i*1.04),15.2,f1(i*1.04),'#C9C2B6',.35);
      return [c_sh(.5,.56,18,12),
        B(.08,.16,.92,.34,0,.34,wd,{f:c_grain(100,100,'#3B2A1C',3),rt:c_face(.18,.34,function(w){ return c_grain(w,100,'#3B2A1C',3); })}),
        B(.14,.22,.86,.25,.34,.96,'#FFFFFF',{f:card('apple','蘋果','#E2553F',.72,.62)}),
        B(.08,.34,.92,.52,0,.2,wd,{f:c_face(.84,.2,function(w){ return c_grain(w,100,'#3B2A1C',2)+R(w*.76-58,22,116,56,'#E0B84A',6,'#8A6A2A',3)+Tx(w*.76,63,'VOCAB','32','#5A3A22',' font-weight="800" letter-spacing="2"'); }),rt:c_grain(100,100,'#3B2A1C',2)}),
        B(.14,.4,.86,.43,.2,.72,'#FFFFFF',{f:card('study','讀書','#4F81BD',.72,.52)}),
        B(.1,.6,.54,.92,0,.24,'#4F81BD',{f:c_face(.44,.24,function(w){ return R(w/2-28,18,56,32,'#FFFFFF',3,'#2D5B8C',2)+Tx(w/2,41,'A–Z','18','#2D5B8C',' font-weight="800"')+R(w/2-14,62,28,10,'#C9CED6',5); }),rt:R(0,82,100,7,'#2D5B8C')}),
        B(.13,.63,.51,.89,.24,.3,'#F7F4EE',{tp:c_tp(.13,.63,lines)}),
        B(.18,.7,.3,.715,.26,.38,'#F2C14E'),B(.34,.8,.46,.815,.26,.36,'#F28CB1'),
        B(.62,.6,.9,.88,0,.06,'#FFFFFF',{f:Pa('M0 33 H100 M0 66 H100','','#C9C2B6',4),rt:Pa('M0 33 H100 M0 66 H100','','#C9C2B6',4)}),
        B(.63,.61,.89,.87,.06,.1,'#FFF6D8',{tp:c_tp(.63,.61,C(2,2,1.4,'none','#C9A227',.6)+Tx(5.6,6.2,'go','3.4','#E2553F',' font-weight="800"')+Ln(2,7.6,8.4,7.6,'#C9C2B6',.4)+Tx(5.4,9.6,'去','2.2','#5B4636'))})]; }},
    {id:'c_idiomboard',n:'成語看板',cat:'讀書',w:2,h:1,c:600,act:'idiom',nw:1,m:function(){ var wd='#7A5A3D', gr=Pa('M32 0 V100 M66 0 V100','','#5A3F2A',3,' opacity=".45"');
      var art=c_face(1.44,1.2,function(w){ return R(0,0,w,100,'#8A5A3A')+R(4,4,w-8,92,'#FBF3DC',2)+R(8,8,w-16,84,'none',2,'#C0504D',1.4)
        +R(w/2-28,12,56,14,'#C0504D',3)+Tx(w/2,22.5,'今日成語','10','#FFFFFF',' font-weight="700" letter-spacing="1"')
        +Tx(w/2,58,'一舉兩得','27','#3B2A1C',' font-weight="800" letter-spacing="2"')+Ln(24,66,w-24,66,'#D9C9A8',1)
        +Tx(w/2,79,'做一件事，得到兩種好處','8.5','#7A5A3D')+R(w-32,70,14,14,'#C0504D',2)+Tx(w-25,80.5,'讀','9','#FFFFFF',' font-weight="700"')
        +C(14,14,2.6,'#E2553F')+C(w-14,14,2.6,'#4F81BD')+C(14,86,2.6,'#F2C14E'); });
      return [c_sh(1,.56,40,15),
        B(.06,.3,.28,.7,0,.06,'#5A3F2A'),B(1.72,.3,1.94,.7,0,.06,'#5A3F2A'),
        B(.16,.44,.28,.56,.06,1.95,wd,{f:gr}),B(1.72,.44,1.84,.56,.06,1.95,wd,{f:gr}),
        B(.28,.46,1.72,.54,.55,1.75,'#8A5A3A',{f:art}),
        B(.04,.38,.28,.62,1.95,2.0,'#5A3F2A'),B(.28,.38,1.72,.62,1.95,2.0,'#5A3F2A'),B(1.72,.38,1.96,.62,1.95,2.0,'#5A3F2A'),W(.02,.34,.28,.66,2.0,2.24,'#B5483F','x'),W(.28,.34,1.72,.66,2.0,2.24,'#B5483F','x'),W(1.72,.34,1.98,.66,2.0,2.24,'#B5483F','x'),
        Y(.62,.84,.08,0,.14,'#C97A5A','#6B4426'),Y(.62,.84,.09,.14,.18,'#B5654A','#5A3A22'),O(.62,.84,.3,.11,'#6BAF5B'),O(.56,.8,.38,.06,'#7BC46A'),O(.68,.87,.37,.05,'#F6B6C6'),
        Y(1.42,.8,.12,0,.05,'#7A4A2A'),Y(1.42,.8,.13,.05,.22,'#B5654A'),Y(1.42,.8,.135,.22,.25,'#8A4E36','#3A2418'),
        Y(1.38,.77,.032,.23,.5,'#F7EBC8','#C9A227'),Y(1.47,.82,.032,.23,.44,'#F2E0B0','#C9A227'),Y(1.4,.86,.03,.23,.4,'#F7EBC8','#C0504D')]; }},
    {id:'c_bigcalc',n:'大計算機',cat:'讀書',w:1,h:1,c:450,act:'calc',nw:1,m:function(){
      var K=[['AC','( )','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','.','±','=']];
      var face=c_face(.72,1.32,function(w){ var o=R(0,0,w,100,'#3B4A6B')+R(2.5,1.5,w-5,97,'none',3,'#2A3550',1.2)+Tx(13,7.6,'MATH','4.6','#C9CED6',' font-weight="800"')
        +R(w-27,3,22,5.4,'#4A3424',1)+Pa('M'+f1(w-21.5)+' 3 V8.4 M'+f1(w-16)+' 3 V8.4 M'+f1(w-10.5)+' 3 V8.4','','#7A5A44',.5)
        +R(5,11,w-10,17,'#B9D9B0',2,'#1E2638',1.4)+Tx(10.5,15.6,'DEG','3.4','#3C5A34')+Tx(w/2+4,25,'3.14159','10.5','#22301E',' font-weight="700"'), cw=(w-10)/4;
        K.forEach(function(row,j){ row.forEach(function(k,i){ var x=5+i*cw+1, y=33+j*13, c=j===0?(i===0?'#E2553F':'#8E9AA6'):(i===3?'#F2A93B':'#F7F4EE');
          o+=R(f1(x),y+1.5,f1(cw-2),9.5,'#1E2638',2)+R(f1(x),y,f1(cw-2),9.5,c,2)+Tx(f1(x+(cw-2)/2),y+6.8,k,'5.5',c==='#F7F4EE'?'#2A3550':'#FFFFFF',' font-weight="700"'); }); });
        return o; });
      return [c_sh(.5,.58,18,12),
        B(.08,.3,.92,.7,0,.1,'#2A3550',{t:'#34405F'}),B(.38,.2,.62,.36,.1,.95,'#2A3550'),
        B(.14,.36,.86,.64,.1,1.42,'#3B4A6B',{f:face,rt:c_face(.28,1.32,function(w){ return R(0,0,w,100,'#33405E')+Pa('M6 30 V70 M12 30 V70 M18 30 V70','','#2A3550',1.6); })}),
        B(.16,.38,.84,.62,1.42,1.46,'#2A3550'),
        B(.14,.74,.64,.96,0,.012,'#FFFFFF',{tp:c_tp(.14,.74,Ln(2,3,18,3,'#BFD4EA',.4)+Ln(2,5.5,18,5.5,'#BFD4EA',.4)+Tx(8,5,'12×12=144','2.6','#4F81BD')+Tx(8,7.6,'√2≈1.414','2.6','#E2553F'))}),
        B(.56,.8,.86,.83,.012,.045,'#F2C14E'),B(.52,.8,.56,.83,.012,.04,'#E9D6B5'),B(.86,.8,.9,.83,.012,.045,'#F28CB1')]; }},
    {id:'c_organ',n:'人體器官模型',cat:'讀書',w:1,h:1,c:1100,u:30,act:'bio',nw:1,m:function(){ var sk='#F1D3B8';
      var chest=c_face(.4,.46,function(w){ var m=w/2; return R(0,0,w,100,sk)+R(7,0,w-14,100,'#E9B9A4',8)
        +Pa('M'+f1(m-6)+' 98 Q10 96 10 60 Q10 18 '+f1(m-14)+' 10 Q'+f1(m-5)+' 8 '+f1(m-6)+' 30 Z','#E79A9A','#B96868',1.4)
        +Pa('M'+f1(m+6)+' 98 Q'+f1(w-10)+' 96 '+f1(w-10)+' 60 Q'+f1(w-10)+' 18 '+f1(m+14)+' 10 Q'+f1(m+5)+' 8 '+f1(m+6)+' 30 Z','#E79A9A','#B96868',1.4)
        +R(m-4,0,8,34,'#F3E3D3',3,'#C9A98E',1)+Pa('M'+f1(m-4)+' 8 h8 M'+f1(m-4)+' 16 h8 M'+f1(m-4)+' 24 h8','','#C9A98E',1)
        +nHeart(m+4,64,15,'#C0392B')+Pa('M'+f1(m+2)+' 50 q6 -14 14 -6','','#8B2E2A',4)
        +Pa('M16 40 q12 -4 22 2 M16 62 q12 -4 22 2 M'+f1(w-16)+' 40 q-12 -4 -22 2 M'+f1(w-16)+' 62 q-12 -4 -22 2','','#FFFFFF',1.6,' opacity=".45"'); });
      var gut='M22 52 q8 -7 16 0 t16 0 t16 0 M22 66 q8 7 16 0 t16 0 t16 0 M22 80 q8 -7 16 0 t16 0 t16 0';
      var belly=c_face(.34,.42,function(w){ return R(0,0,w,100,sk)+R(7,0,w-14,96,'#E9B9A4',8)
        +Pa('M10 6 Q40 -2 '+f1(w*.66)+' 8 Q'+f1(w*.6)+' 30 30 32 Q12 30 10 6 Z','#A1453A','#7A2E26',1.2)+E(w*.72,22,13,10,'#F0A9B0','#C9707A',1.2)
        +Pa('M14 92 V44 H'+f1(w-14)+' V92','','#D98A7A',6)+Pa(gut,'','#F0A0AC',6)+Pa(gut,'','#C9707A',1,' opacity=".6"'); });
      return [c_sh(.5,.58,17,12),
        Y(.5,.54,.3,0,.05,'#2B2F36','#3A3F47'),Y(.5,.54,.24,.05,.09,'#3A3F47','#4A505A'),Y(.5,.54,.03,.09,.36,'#C9CED6'),
        B(.33,.42,.67,.66,.36,.78,sk,{f:belly}),B(.3,.42,.7,.66,.78,1.24,sk,{f:chest}),
        B(.26,.43,.74,.65,1.24,1.34,sk,{f:Pa('M10 50 Q30 20 48 50 M52 50 Q70 20 90 50','','#D9B49A',4)}),
        Y(.5,.54,.07,1.34,1.44,'#EBC7A8'),O(.5,.54,1.6,.15,sk),
        B(.3,.86,.7,.92,0,.12,'#C9A227',{f:c_face(.4,.12,function(w){ return R(3,8,w-6,84,'none',3,'#8A6A2A',3)+Tx(w/2,72,'人體器官','52','#5A3A22',' font-weight="800"'); })}),
        Y(.85,.82,.08,0,.03,'#FFFFFF','#F2F2F2'),O(.85,.82,.09,.055,'#C0392B')]; }},
    {id:'c_rocks',n:'岩石標本盒',cat:'讀書',w:1,h:1,c:400,act:'geo',nw:1,m:function(){ var wd='#B07A48', g='#8A6A2A';
      var tp=R(5,13.6,30,21.2,'#EADBC0',1)+Pa('M15 13.6 V34.8 M25 13.6 V34.8 M5 20.7 H35 M5 27.7 H35','','#8A5A3A',.8);
      var S=[], cx=[.25,.5,.75], cy=[.43,.605,.78];
      [['o','#B8B0A8',.055],['b','#C9A227'],['o','#3A3A3A',.05],['w','#E8F1F5'],['o','#D9A86C',.06],['b','#2B2F36'],['o','#5E9A72',.05],['w','#9B6BC8'],['o','#F2EEE6',.055]].forEach(function(r,i){ var x=cx[i%3], y=cy[Math.floor(i/3)];
        S.push(r[0]==='o'?O(x,y,.22+r[2],r[2],r[1]):(r[0]==='b'?B(x-.045,y-.035,x+.045,y+.035,.22,.29,r[1]):W(x-.04,y-.035,x+.04,y+.035,.22,.34,r[1],'y'))); });
      return [c_sh(.5,.6,18,12),
        B(.08,.24,.92,.3,.22,.8,wd,{f:c_face(.84,.58,function(w){ return R(0,0,w,100,'#9A6A3E')+R(7,7,w-14,86,'#FBF3DC',2)+Tx(w/2,26,'地層與岩石','15','#5A3A22',' font-weight="700"')
          +R(16,36,w-32,11,'#E8C98E')+R(16,47,w-32,11,'#B8B0A8')+R(16,58,w-32,11,'#C98B5A')+R(16,69,w-32,11,'#7A8C6A')+R(16,80,w-32,7,'#6B5444')
          +C(w-34,52,6,'none','#5A3A22',1.4)+Pa('M'+f1(w-34)+' 52 m-3 0 a3 3 0 1 1 3 3','','#5A3A22',1.2); })}),
        B(.08,.3,.92,.9,0,.22,wd,{tp:tp,f:c_face(.84,.22,function(w){ return c_grain(w,100,'#3B2A1C',2)+R(w/2-72,28,144,46,'#E0B84A',5,g,2.5)+Tx(w/2,61,'岩石標本','28','#5A3A22',' font-weight="800"')
          +R(0,0,26,26,g)+R(w-26,0,26,26,g)+R(0,74,26,26,g)+R(w-26,74,26,26,g); }),rt:c_face(.6,.22,function(w){ return c_grain(w,100,'#3B2A1C',2)+R(w/2-44,36,88,20,'#5A3A22',10)+R(0,0,22,26,g)+R(w-22,0,22,26,g); })})
      ].concat(S,[B(.06,.92,.28,.96,0,.03,'#5A3F2A'),Y(.36,.94,.055,0,.035,'#C9A227','#D5EEF7')]); }},
    {id:'c_starwheel',n:'星座盤',cat:'讀書',w:1,h:1,c:700,act:'astro',nw:1,m:function(){
      var face=c_face(.8,.98,function(w){ var m=w/2, o=R(0,0,w,100,'#2F3C66',4)+R(3,3,w-6,94,'none',4,'#C9A227',1.2)+C(m,52,41,'#F4E9CF','#C9A227',1.2), i, s=7;
        for(i=0;i<48;i++){ var a=i*Math.PI/24, r1=i%4?38:35.5; o+=Ln(f1(m+r1*Math.cos(a)),f1(52+r1*Math.sin(a)),f1(m+41*Math.cos(a)),f1(52+41*Math.sin(a)),'#8A6A2A',.6); }
        o+=C(m,52,34,'#1C2648')+E(m,48,30,25,'#26346A','#9FB3E8',.7);
        for(i=0;i<26;i++){ s=(s*9301+49297)%233280; var a2=s/233280*6.283; s=(s*9301+49297)%233280; var rr=Math.sqrt(s/233280)*27; o+=C(f1(m+rr*Math.cos(a2)),f1(48+rr*Math.sin(a2)*.85),i%5?.8:1.3,'#FFF6C8'); }
        var P=[[-22,34],[-13,30],[-5,34],[3,38],[6,48],[17,49],[19,39]]; o+=Pa('M'+P.map(function(p){ return f1(m+p[0])+' '+p[1]; }).join(' L'),'','#9FB3E8',.9);
        P.forEach(function(p){ o+=star(f1(m+p[0]),p[1],2.6,'#FFE9A8'); });
        return o+star(m+4,66,3.2,'#FFFFFF')+star(m-14,60,2.4,'#FFE9A8')+C(m,52,2.2,'#C9A227')+Tx(m,15,'N','6','#5A3A22',' font-weight="700"')+Tx(m,94.5,'S','6','#5A3A22',' font-weight="700"'); });
      return [c_sh(.5,.66,17,10),
        B(.12,.48,.88,.84,0,.1,'#7A5A3D',{f:c_face(.76,.1,function(w){ return c_grain(w,100,'#3B2A1C',1)+R(w/2-80,22,160,56,'#C9A227',6)+Tx(w/2,64,'星座盤','40','#3B2A1C',' font-weight="800"'); }),rt:c_grain(100,100,'#3B2A1C',1)}),
        B(.46,.58,.54,.62,.1,.36,'#C9A227'),B(.14,.55,.2,.65,.1,.36,'#C9A227'),B(.8,.55,.86,.65,.1,.36,'#C9A227'),
        B(.1,.56,.9,.64,.34,1.32,'#2F3C66',{f:face}),
        Y(.5,.6,.03,1.32,1.38,'#C9A227'),O(.5,.6,1.43,.045,'#F2C14E'),
        B(.18,.7,.42,.77,.1,.16,'#C0392B',{f:R(0,30,100,14,'#8B2E2A')}),B(.42,.69,.46,.78,.1,.17,'#D5DAE0',{rt:c_face(.09,.07,function(w){ return C(w/2,50,34,'#FF6B5B'); })}),
        Y(.7,.74,.075,.1,.14,'#C9A227','#F7F4EE'),B(.69,.715,.71,.765,.14,.145,'#E2553F')]; }},
    {id:'c_molecule',n:'分子結構模型',cat:'讀書',w:1,h:1,c:550,act:'chem',nw:1,m:function(){ var bd='#D5DAE0', H='#F7F7F7';
      return [c_sh(.5,.6,18,12),
        B(.06,.06,.36,.3,0,.12,'#F2C14E',{f:c_face(.3,.12,function(w){ return R(0,0,w,100,'#F2C14E')+R(0,72,w,28,'#E0A800')+C(w*.18,40,16,'#3A3A3A')+C(w*.42,40,16,'#FFFFFF','#999999',2)+C(w*.66,40,16,'#E2553F')+Tx(w*.86,56,'kit','36','#5A3A22',' font-weight="800"'); }),
          tp:c_tp(.06,.06,R(1,1,10,7.6,'#FFF3C4',1)+Ln(4.3,1,4.3,8.6,'#E0A800',.5)+Ln(7.6,1,7.6,8.6,'#E0A800',.5)+C(2.6,3,1,'#3A3A3A')+C(2.6,6,1,'#3A3A3A')+C(6,3,1,'#FFFFFF')+C(6,6,1,'#FFFFFF')+C(9.2,3,1,'#E2553F')+C(9.2,6,1,'#4F81BD'))}),
        Y(.5,.55,.28,0,.05,'#3B4A6B','#4F5F85'),Y(.5,.55,.2,.05,.09,'#4F5F85','#6273A0'),Y(.5,.55,.025,.09,.82,'#C9CED6'),
        B(.36,.82,.64,.86,0,.09,'#F7F4EE',{f:c_face(.28,.09,function(w){ return Tx(w/2,74,'CH₃OH 甲醇','56','#3B4A6B',' font-weight="700"'); })}),
        O(.5,.55,.95,.14,'#3A3A3A'),
        Y(.5,.55,.028,1.1,1.29,bd),O(.5,.55,1.37,.085,H),
        B(.245,.535,.36,.565,.93,.97,bd),O(.16,.55,.95,.085,H),
        B(.485,.69,.515,.815,.93,.97,bd),O(.5,.9,.95,.085,H),
        B(.64,.535,.73,.565,.93,.97,bd),O(.84,.55,.95,.11,'#E2553F'),Y(.84,.55,.024,1.07,1.21,bd),O(.84,.55,1.28,.075,H),
        O(.87,.88,.06,.045,'#4F81BD'),O(.76,.94,.05,.035,H)]; }},
    {id:'c_newton',n:'牛頓擺',cat:'讀書',w:1,h:1,c:800,u:20,act:'phys',nw:1,m:function(){ var mt='#C9CED6', i, s=[c_sh(.5,.54,18,11),
        B(.06,.24,.94,.76,0,.04,'#1E2126'),B(.1,.28,.9,.72,.04,.14,'#2B2F36',{f:c_face(.8,.1,function(w){ return R(w/2-130,16,260,68,'#C9A227',8)+Tx(w/2,66,'動量守恆','46','#3B2A1C',' font-weight="800"'); }),rt:Pa('M0 30 H100','','#5A6070',4)})];
      [.16,.84].forEach(function(x){ s.push(B(x-.02,.32,x+.02,.36,.14,1.0,mt),B(x-.02,.64,x+.02,.68,.14,1.0,mt),B(x-.02,.32,x+.02,.68,1.0,1.04,mt)); });
      s.push(B(.18,.48,.82,.52,.98,1.02,mt));
      for(i=0;i<5;i++){ var x=.3+i*.1; s.push(Y(x,.5,.006,.5,.98,'#5B4636'),O(x,.5,.44,.05,'#D5DCE3')); }
      return s; }},
    {id:'c_timetable',n:'課表板',cat:'讀書',w:2,h:1,c:550,act:'board',nw:1,m:function(){ var al='#C9CED6';
      var SB=[['國','英','數','自','社'],['數','國','英','社','自'],['英','數','自','國','體'],['自','社','國','數','英']], CL={'國':'#F6B6C6','英':'#9FD6F0','數':'#F6E27A','自':'#B6E39B','社':'#F2C48E','體':'#D7C3F0'};
      var face=c_face(1.56,1.15,function(w){ var o=R(0,0,w,100,'#FDFEFF')+R(1.5,1.5,w-3,97,'none',2,'#9AA3AD',3)+R(6,6,w-12,13,'#4F81BD',2)+Tx(w/2,15.6,'我的課表','9','#FFFFFF',' font-weight="700" letter-spacing="2"'), cw=(w-26)/5;
        ['一','二','三','四','五'].forEach(function(d,i){ o+=Tx(f1(20+cw*i+cw/2),29,d,'7','#4F81BD',' font-weight="700"'); });
        SB.forEach(function(r,j){ var y=32+j*15; o+=Tx(13,y+10,String(j+1),'7','#9AA3AD',' font-weight="700"');
          r.forEach(function(k,i){ var x=20+cw*i; o+=R(f1(x+1),y+1,f1(cw-2),13,CL[k],2)+Tx(f1(x+cw/2),y+10.5,k,'8','#5B4636',' font-weight="700"'); }); });
        return o+'<g transform="rotate(8 '+f1(w-20)+' 12)">'+R(f1(w-32),3,24,19,'#F6EB6B',1)+Tx(f1(w-20),15,'段考!','6.5','#C0392B',' font-weight="700"')+'</g>'+C(f1(w-21),5,2.4,'#E2553F'); });
      return [c_sh(1,.52,40,14),
        Y(.12,.3,.035,0,.05,'#2B2F36'),Y(.12,.7,.035,0,.05,'#2B2F36'),Y(1.88,.3,.035,0,.05,'#2B2F36'),Y(1.88,.7,.035,0,.05,'#2B2F36'),
        B(.06,.26,.3,.74,.05,.1,'#8E9AA6'),B(1.7,.26,1.94,.74,.05,.1,'#8E9AA6'),
        B(.14,.46,.22,.54,.1,1.9,al),B(1.78,.46,1.86,.54,.1,1.9,al),B(.13,.45,.23,.55,1.9,1.94,'#9AA3AD'),B(1.77,.45,1.87,.55,1.9,1.94,'#9AA3AD'),
        B(.22,.47,1.78,.53,.6,1.75,'#E9EEF2',{f:face}),
        B(.24,.53,1.76,.6,.6,.64,al),B(.5,.545,.72,.58,.64,.675,'#E2553F'),B(.78,.545,1.0,.58,.64,.675,'#4F81BD'),B(1.04,.545,1.22,.58,.64,.675,'#4F9D5B'),
        B(1.34,.54,1.56,.6,.64,.72,'#2B2F36',{f:R(0,0,100,62,'#2B2F36')+R(0,62,100,38,'#BFC5CC')})]; }},
    {id:'c_hourglass',n:'大沙漏',cat:'讀書',w:1,h:1,c:500,act:'count',nw:1,m:function(){ var wd='#7A4A2A', dk='#5A3A22', gl='#DDEFF6', sd='#E8C77A';
      var P=[[.14,.2,.13,sd],[.2,.27,.165,sd],[.27,.33,.175,sd],[.33,.4,.165,gl],[.4,.46,.13,gl],[.46,.5,.075,gl],[.5,.56,.03,sd],[.56,.6,.075,sd],[.6,.66,.13,sd],[.66,.73,.165,gl],[.73,.8,.175,gl],[.8,.87,.165,gl],[.87,.92,.13,gl]];
      var s=[c_sh(.5,.52,17,11),B(.16,.16,.84,.84,0,.05,dk),B(.2,.2,.8,.8,.05,.14,wd,{f:c_face(.6,.09,function(w){ return Tx(w/2,76,'倒數 100 天','70','#F2C14E',' font-weight="800"'); })})];
      P.forEach(function(p){ s.push(Y(.5,.5,p[2],p[0],p[1],p[3],p[3]===sd?'#F0D69A':'#EEF8FB')); });
      [[.25,.25],[.75,.25],[.25,.75],[.75,.75]].forEach(function(q){ s.push(Y(q[0],q[1],.03,.14,.92,wd),O(q[0],q[1],.53,.045,'#C9A227')); });
      s.push(B(.2,.2,.8,.8,.92,1.0,wd),B(.16,.16,.84,.84,1.0,1.05,dk),Y(.5,.5,.06,1.05,1.09,'#C9A227'),O(.5,.5,1.13,.045,'#E0B84A'));
      return s; }},
    {id:'c_quotesign',n:'勵志木牌',cat:'讀書',w:1,h:1,c:300,act:'quote',nw:1,m:function(){ var wd='#7A5A3D';
      var art=c_face(.62,.7,function(w){ return R(0,0,w,100,'#D2A673')+Ln(0,50,w,50,'#8A5A3A',1.6)+c_grain(w,100,'#5B4636',5)+R(4,4,w-8,92,'none',4,'#7A5A3D',2.2)
        +C(10,10,2,'#5B4636')+C(w-10,10,2,'#5B4636')+C(10,90,2,'#5B4636')+C(w-10,90,2,'#5B4636')
        +Tx(w/2,42,'加油！','26','#B5352B',' font-weight="900"')+Tx(w/2,72,'你可以的','16','#3B2A1C',' font-weight="700"')+nHeart(w-18,85,5,'#E2553F')+star(18,84,5,'#F2C14E'); });
      return [c_sh(.5,.66,18,10),
        B(.04,.46,.32,.76,0,.1,'#9A938A',{f:Pa('M10 40 q20 -10 40 0 M55 70 q15 -8 30 0','','#7A746C',3)}),
        B(.12,.56,.22,.66,.1,1.78,wd,{f:Pa('M35 0 V100 M68 0 V100','','#5A3F2A',3,' opacity=".45"')}),B(.1,.54,.24,.68,1.78,1.84,'#5A3F2A'),
        B(.22,.58,.94,.62,1.62,1.7,wd),B(.22,.58,.3,.62,1.5,1.62,wd),
        Y(.38,.6,.008,1.42,1.62,'#8E9AA6'),Y(.84,.6,.008,1.42,1.62,'#8E9AA6'),
        B(.3,.57,.92,.63,.72,1.42,'#D2A673',{f:art,rt:c_grain(100,100,'#5B4636',3)}),
        O(.6,.6,1.75,.045,'#5B8FD6'),O(.66,.6,1.8,.03,'#5B8FD6'),B(.69,.595,.715,.605,1.79,1.8,'#F2A93B'),
        Y(.76,.84,.09,0,.14,'#C97A5A','#6B4426'),Y(.76,.84,.1,.14,.18,'#B5654A','#5A3A22'),O(.76,.84,.3,.1,'#6BAF5B'),O(.71,.8,.38,.035,'#F6B6C6'),O(.82,.88,.35,.035,'#F2C14E')]; }},
    {id:'c_keyboard',n:'電子琴',cat:'興趣',w:2,h:1,c:1800,u:30,act:'music',nw:1,m:function(){ var bk='#2B2F36', i, j;
      // 琴身切成左端、中段、右端三塊（腳只在兩端下面），桌面上的東西只放中段，前後順序才不會打結
      var keys=R(12,20.8,56,10.4,'#FFFFFF'), kw=56/21, kf='';
      for(i=1;i<21;i++){ keys+=Ln(f1(12+i*kw),20.8,f1(12+i*kw),31.2,'#9AA3AD',.35); kf+='M'+f1(i*100/21)+' 0 V100 '; }
      for(i=0;i<20;i++) if([0,1,3,4,5].indexOf(i%7)>=0) keys+=R(f1(12+(i+1)*kw-.8),20.8,1.6,6.2,'#1E1F24',.3);
      var spk=function(x){ var o=R(x,11.6,8,7.4,'#1E1F24',1.5); for(var a=0;a<3;a++) for(var b=0;b<3;b++) o+=C(f1(x+1.4+a*2.6),f1(13.4+b*2),.55,'#5A6070'); return o; };
      var pan=R(33,12,14,5.6,'#7FD6A0',1,'#111111',.4)+Tx(40,15.8,'♪ 001 Piano','2.4','#1E3A2A')+C(20,17,1.2,'#C9CED6')+C(24,17,1.2,'#C9CED6')+C(58,17,1.2,'#C9CED6');
      ['#E2553F','#F2C14E','#4F81BD','#7AC27A','#F28CB1'].forEach(function(c,k){ pan+=R(f1(18+k*2.6),12.4,1.8,1.4,c,.3)+R(f1(49.5+k*2.6),12.4,1.8,1.4,'#C9CED6',.3); });
      var sheet=c_face(.64,.3,function(w){ var o=R(0,0,w,100,'#FFFFFF'), k; for(k=0;k<5;k++) o+=Ln(10,18+k*5,w-10,18+k*5,'#5B4636',.8)+Ln(10,58+k*5,w-10,58+k*5,'#5B4636',.8);
        for(k=0;k<9;k++){ var x=30+k*24, y=(k%3)*5+22, y2=66+(k%4)*2.5; o+=E(x,y+4,3.6,2.8,'#1E1F24')+Ln(x+3.3,y+4,x+3.3,y-12,'#1E1F24',1)+E(x+12,y2,3.6,2.8,'#1E1F24')+Ln(x+15.3,y2,x+15.3,y2-14,'#1E1F24',1); }
        return o; });
      var grl=R(10,30,80,40,'#1E1F24',8);
      return [c_sh(1,.55,38,15),
        B(.06,.3,.3,.76,0,.04,bk),B(1.7,.3,1.94,.76,0,.04,bk),B(.2,.4,.26,.66,.04,.74,'#3A3F47'),B(1.74,.4,1.8,.66,.04,.74,'#3A3F47'),B(.3,.3,1.7,.76,.08,.11,'#3A3F47'),
        B(.04,.26,.3,.8,.74,.86,bk,{tp:spk(2.8)+R(2.4,22,2.2,7,'#1E1F24',.8)+R(2.6,24,1.8,2,'#5A6070',.4),f:grl}),
        B(.3,.26,1.7,.8,.74,.86,bk,{tp:pan,f:c_face(1.4,.12,function(w){ return Tx(w/2,70,'KEYBOARD 61','52','#C9CED6',' font-weight="700" letter-spacing="8"'); })}),
        B(1.7,.26,1.96,.8,.74,.86,bk,{tp:spk(69.2),f:grl}),
        B(.3,.52,1.7,.78,.86,.885,'#FFFFFF',{tp:keys,f:Pa(kf,'','#9AA3AD',1)}),
        B(.6,.28,1.4,.32,.86,1.22,bk),B(.68,.32,1.32,.34,.9,1.2,'#FFFFFF',{f:sheet}),
        B(1.2,.8,1.4,.96,0,.04,'#1E1F24',{tp:c_tp(1.2,.8,Pa('M1 1.5 H7 M1 3 H7 M1 4.5 H7','','#5A6070',.4))})]; }},
    {id:'c_ukulele',n:'烏克麗麗架',cat:'興趣',w:1,h:1,c:900,act:'music',nw:1,m:function(){ var bc='#E3A857', k, st='';
      for(k=0;k<4;k++){ var sx=c_gx(.5+(k-1.5)*.012); st+=Ln(sx,c_gy(.27),sx,c_gy(.74),'#FFF8E8',.25); }
      var art=R(c_gx(.3),c_gy(.76),f1(.4*c_K),f1(.66*c_Z),bc)+Pa('M'+c_gx(.42)+' '+c_gy(.7)+' q-1 8 0 16 M'+c_gx(.58)+' '+c_gy(.7)+' q1 8 0 16','','#C98B3E',.5)
        +C(c_gx(.5),c_gy(.54),2.5,'none','#8A5A3A',.6)+C(c_gx(.5),c_gy(.54),1.9,'#2A1A10')+R(c_gx(.478),c_gy(.74),f1(.044*c_K),f1(.12*c_Z),'#3B2A1C')
        +R(c_gx(.44),c_gy(.285),f1(.12*c_K),f1(.035*c_Z),'#5A3A22',.3)+Ln(c_gx(.46),c_gy(.276),c_gx(.54),c_gy(.276),'#FFF8E8',.3)+st;
      var P=[[.14,.19,.11],[.19,.25,.15],[.25,.33,.165],[.33,.4,.155],[.4,.45,.13],[.45,.5,.115],[.5,.56,.125],[.56,.63,.13],[.63,.68,.115],[.68,.74,.085]];
      return [c_sh(.5,.56,17,11),
        B(.12,.24,.88,.84,0,.05,'#5A3F2A',{t:'#6B4C33',tp:Pa('M14 27 l4 -1 l-1.6 4 Z','#E2553F')}),
        B(.46,.32,.54,.4,.05,1.02,'#3A3A3A'),B(.4,.34,.6,.42,.98,1.04,'#3A3A3A')
      ].concat(c_slices(.5,.42,.5,P,bc,art),[
        B(.3,.5,.7,.56,.05,.2,'#3A3A3A',{f:R(0,0,100,30,'#5A6070')}),
        B(.477,.42,.523,.5,.74,1.12,'#B07A48',{f:R(18,0,64,100,'#3B2A1C')+Pa('M18 14 H82 M18 30 H82 M18 44 H82 M18 57 H82 M18 69 H82 M18 80 H82 M18 90 H82','','#C9CED6',2.5)+Pa('M30 0 V100 M43 0 V100 M57 0 V100 M70 0 V100','','#FFF8E8',1.2)}),
        B(.465,.42,.535,.5,1.12,1.27,'#5A3F2A',{f:C(32,30,7,'#C9CED6')+C(68,30,7,'#C9CED6')+C(32,70,7,'#C9CED6')+C(68,70,7,'#C9CED6')}),
        B(.44,.44,.465,.48,1.15,1.17,'#C9CED6'),B(.44,.44,.465,.48,1.22,1.24,'#C9CED6'),B(.535,.44,.56,.48,1.15,1.17,'#C9CED6'),B(.535,.44,.56,.48,1.22,1.24,'#C9CED6'),
        B(.535,.45,.565,.49,1.25,1.3,'#7AC27A'),
        B(.6,.62,.84,.8,.05,.09,'#4F81BD',{tp:c_tp(.6,.62,R(1,1,7.6,5.2,'#FFFFFF',.6)+Tx(4.8,4.8,'♪','4','#4F81BD')),f:R(0,30,100,40,'#F7F4EE')})]); }},
    {id:'c_xylophone',n:'木琴',cat:'興趣',w:2,h:1,c:1100,act:'music',nw:1,m:function(){ var wd='#8A5A3A', i, NT=['C','D','E','F','G','A','B','C','D'];
      var rf=c_face(1.52,.14,function(w){ return c_grain(w,100,'#3B2A1C',2)+R(w/2-90,24,180,52,'#E0B84A',8)+Tx(w/2,64,'MARIMBA','34','#5A3A22',' font-weight="800" letter-spacing="6"'); });
      var s=[c_sh(1,.55,40,16)].concat(legs(.15,.3,1.85,.7,.5,'#5A3F2A',.07),[B(.15,.37,.22,.63,.14,.2,'#5A3F2A'),B(1.78,.37,1.85,.63,.14,.2,'#5A3F2A'),B(.22,.37,1.78,.63,.14,.17,'#5A3F2A'),
        B(.08,.3,.24,.36,.5,.64,wd),B(.24,.3,1.76,.36,.5,.64,wd,{f:c_grain(100,100,'#3B2A1C',1)}),B(1.76,.3,1.92,.36,.5,.64,wd),
        B(.08,.64,.24,.7,.5,.64,wd),B(.24,.64,1.76,.7,.5,.64,wd,{f:rf}),B(1.76,.64,1.92,.7,.5,.64,wd,{rt:c_grain(100,100,'#3B2A1C',1)})]);
      for(i=0;i<9;i++){ var x0=Math.round((.27+i*.163)*1000)/1000, L=.62-i*.025, y0=Math.round((.5-L/2)*1000)/1000, y1=Math.round((.5+L/2)*1000)/1000, c=i%2?'#A65A40':'#B5654A';
        s.push(Y(x0+.075,.5,.05,.6-(.36-i*.028),.6,'#D9AE4E','#3A2A1A'));
        s.push(B(x0,y0,x0+.15,y1,.64,.7,c,{t:shade(c,1.18),tp:c_tp(x0,y0,C(3,f1((.33-y0)*40),.7,'#E8D9A8')+C(3,f1((.67-y0)*40),.7,'#E8D9A8')+Tx(3,f1(L*20+1.2),NT[i],'3.2','#F7EBD0',' font-weight="700"'))})); }
      return s.concat([B(.62,.57,1.16,.6,.7,.725,'#E8D9A8'),O(.58,.585,.745,.045,'#E2553F'),B(.98,.4,1.52,.43,.7,.725,'#E8D9A8'),O(.94,.415,.745,.045,'#4F81BD')]); }},
    {id:'c_conga',n:'手鼓組',cat:'興趣',w:1,h:1,c:1000,act:'music',nw:1,m:function(){
      return [F(E(21,22,15,11,'#000000','','',' opacity=".09"'))].concat(c_drum(.33,.37,1.2,.95,'#A2543A','#B8694A')).concat(c_drum(.7,.68,1.0,.7,'#B84A44','#C95D55')); }},
    {id:'c_harp',n:'豎琴',cat:'興趣',w:1,h:1,c:2600,u:60,act:'music',nw:1,m:function(){ var gd='#D9AE4E', wd='#B8743C', i, k, SB=[], NK=[[.2,.34,1.66,1.8],[.34,.48,1.58,1.7],[.48,.62,1.54,1.66],[.62,.76,1.52,1.64],[.76,.9,1.5,1.66]];
      for(i=0;i<10;i++){ var x0=.28+i*.058; SB.push([Math.round(x0*1000)/1000,Math.round((x0+.12)*1000)/1000,Math.round((.1+i*.14)*1000)/1000,Math.round((.28+i*.14)*1000)/1000]); }
      var art=R(c_gx(.25),c_gy(1.6),f1(.72*c_K),f1(1.55*c_Z),wd)+Pa('M'+c_gx(.3)+' '+c_gy(.12)+' L'+c_gx(.84)+' '+c_gy(1.52),'','#D9A066',3)
        +Pa('M'+c_gx(.29)+' '+c_gy(.2)+' L'+c_gx(.81)+' '+c_gy(1.52)+' M'+c_gx(.36)+' '+c_gy(.12)+' L'+c_gx(.9)+' '+c_gy(1.48),'','#F2D27A',.5);
      for(k=0;k<9;k++) art+=C(c_gx(.32+k*.06),c_gy(.2+k*.155),.6,'#F2D27A');
      var s=[c_sh(.5,.55,17,10),
        B(.12,.32,.92,.68,0,.1,'#B8873F',{f:c_face(.8,.1,function(w){ return R(0,0,w,100,'#B8873F')+Pa('M30 50 q30 -40 60 0 t60 0 t60 0 t60 0 t60 0','','#F2D27A',6); })}),
        B(.3,.68,.36,.74,.02,.05,'#C9A227'),B(.5,.68,.56,.74,.02,.05,'#C9A227'),B(.7,.68,.76,.74,.02,.05,'#C9A227'),
        Y(.2,.5,.07,.1,.24,'#C9A227','#E0B84A'),Y(.2,.5,.045,.24,1.72,gd),Y(.2,.5,.075,1.72,1.82,'#C9A227','#E0B84A'),O(.2,.5,1.88,.06,gd)];
      SB.forEach(function(b){ s.push(B(b[0],.43,b[1],.57,b[2],b[3],wd,{f:c_win(b[0],b[1],b[2],b[3],art)})); });
      NK.forEach(function(n){ s.push(B(n[0],.45,n[1],.55,n[2],n[3],gd,{f:Pa('M5 70 q20 -45 45 -12 t45 -12','','#A8822E',5)+C(50,40,6,'#F7E3A0')})); });
      for(k=0;k<10;k++){ var x=.31+k*.05, zb=0, zt=0; SB.forEach(function(b){ if(x>=b[0]&&x<=b[1]) zb=Math.max(zb,b[3]); }); NK.forEach(function(n){ if(x>=n[0]&&x<n[1]) zt=n[2]; });
        if(zt-zb>.08) s.push(Y(x,.5,.008,zb,zt,k%7===0?'#E2553F':(k===3?'#4F81BD':'#F7EBD0'))); }
      return s; }},
    {id:'c_cello',n:'大提琴',cat:'興趣',w:1,h:1,c:2400,u:50,act:'music',nw:1,m:function(){ var bc='#B8642E', dk='#7A3A1C', k, st='';
      for(k=0;k<4;k++){ var sx=c_gx(.5+(k-1.5)*.014); st+=Ln(sx,c_gy(.5),sx,c_gy(1.17),'#F7EBD0',.3); }
      var art=R(c_gx(.2),c_gy(1.2),f1(.6*c_K),f1(1.0*c_Z),bc)
        +E(c_gx(.5),c_gy(.44),f1(.245*c_K),f1(.2*c_Z),'none',dk,.6)+E(c_gx(.5),c_gy(.98),f1(.21*c_K),f1(.16*c_Z),'none',dk,.6)
        +Pa('M'+c_gx(.39)+' '+c_gy(.78)+' q-1.4 2 0 4 t0 4 M'+c_gx(.61)+' '+c_gy(.78)+' q1.4 2 0 4 t0 4','','#2A1408',.9)
        +C(c_gx(.39),c_gy(.79),.5,'#2A1408')+C(c_gx(.61),c_gy(.79),.5,'#2A1408')+C(c_gx(.39),c_gy(.51),.5,'#2A1408')+C(c_gx(.61),c_gy(.51),.5,'#2A1408')
        +Pa('M'+c_gx(.47)+' '+c_gy(.3)+' L'+c_gx(.53)+' '+c_gy(.3)+' L'+c_gx(.545)+' '+c_gy(.5)+' L'+c_gx(.455)+' '+c_gy(.5)+' Z','#1E1F24')
        +R(c_gx(.475),c_gy(1.17),f1(.05*c_K),f1(.4*c_Z),'#1E1F24')+R(c_gx(.44),c_gy(.645),f1(.12*c_K),f1(.05*c_Z),'#E8C98E',.3)+st;
      var P=[[.22,.27,.15],[.27,.33,.22],[.33,.42,.26],[.42,.52,.27],[.52,.6,.25],[.6,.66,.2],[.66,.74,.17],[.74,.8,.18],[.8,.88,.22],[.88,.98,.235],[.98,1.06,.22],[1.06,1.12,.18],[1.12,1.17,.12]];
      return [c_sh(.5,.55,17,11),
        B(.18,.26,.82,.74,0,.06,'#5A3F2A',{t:'#6B4C33'}),Y(.5,.5,.05,.06,.08,'#2B2F36'),Y(.5,.5,.012,.08,.22,'#C9CED6'),
        B(.46,.28,.54,.36,.06,1.02,'#3A3A3A'),B(.38,.3,.62,.4,.98,1.04,'#3A3A3A')
      ].concat(c_slices(.5,.4,.6,P,bc,art),[
        B(.475,.46,.525,.58,1.17,1.62,'#8A4E2A',{f:R(12,0,76,100,'#1E1F24')+Pa('M30 0 V100 M43 0 V100 M57 0 V100 M70 0 V100','','#F7EBD0',1.2)}),
        B(.475,.46,.525,.58,1.62,1.74,dk),B(.445,.5,.475,.54,1.65,1.67,'#1E1F24'),B(.525,.5,.555,.54,1.69,1.71,'#1E1F24'),O(.5,.52,1.8,.05,dk),
        B(.86,.62,.88,.64,.06,1.4,'#5A3F2A'),B(.89,.62,.9,.64,.12,1.36,'#F7F4EE'),B(.85,.61,.9,.65,.18,.26,'#1E1F24'),B(.86,.62,.9,.64,1.36,1.42,'#F7F4EE'),
        Y(.27,.66,.05,.06,.09,'#5A3F2A','#C9A227')]); }},
    {id:'c_pingpong',n:'桌球桌',cat:'興趣',w:3,h:2,c:2200,u:40,act:'sport',nw:1,m:function(){ var bl='#1F5C99', wl='#FFFFFF';
      var ln=function(x0,x1,ends){ return Ln(x0,3.5,x1,3.5,wl,1.4)+Ln(x0,76.5,x1,76.5,wl,1.4)+Ln(x0,40,x1,40,wl,.7)+(ends===0?Ln(1.5,3.5,1.5,76.5,wl,1.4):'')+(ends===1?Ln(118.5,3.5,118.5,76.5,wl,1.4):''); };
      var ed={f:R(0,0,100,30,wl),rt:R(0,0,100,30,wl)};
      var s=[c_sh(1.5,1,62,40,.07)];
      [[.45,.45],[2.55,.45],[.45,1.55],[2.55,1.55]].forEach(function(q){ s.push(Y(q[0],q[1],.06,0,.06,'#3A3A3A','#555B66')); });
      return s.concat(legs(.4,.4,2.6,1.6,.62,'#2B2F36',.1).map(function(b){ b.z0=.06; return b; }),[
        B(.6,.05,2.4,1.95,.62,.7,'#163F6B'),
        B(0,.05,.6,1.95,.7,.76,bl,{tp:ln(1.5,24,0),f:ed.f}),B(.6,.05,2.4,1.95,.7,.76,bl,{tp:ln(24,96),f:ed.f}),B(2.4,.05,3,1.95,.7,.76,bl,{tp:ln(96,118.5,1),f:ed.f,rt:ed.rt}),
        B(1.48,.05,1.52,1.95,.76,.92,'#F4F7FA',{op:.8,rt:c_mesh(100,100,6.25,'#8E9AA6'),f:c_mesh(100,100,20,'#8E9AA6')}),B(1.47,.05,1.53,1.95,.92,.945,wl),
        B(1.45,0,1.55,.07,.76,.96,'#2B2F36'),B(1.45,1.93,1.55,2,.76,.96,'#2B2F36'),
        Y(.75,1.35,.13,.76,.785,'#C0392B','#D9483B'),B(.87,1.31,1.1,1.39,.76,.79,'#C89B6D'),
        Y(2.25,.65,.13,.76,.785,'#2B2F36','#3A3F47'),B(1.9,.61,2.13,.69,.76,.79,'#C89B6D'),
        O(1.9,1.4,.8,.035,'#F28C28'),O(2.85,1.85,.045,.035,wl)]); }},
    {id:'c_dumbbell',n:'啞鈴架',cat:'興趣',w:2,h:1,c:1100,act:'sport',nw:1,m:function(){ var fr='#6B7280', tr='#4A505A', st=R(0,0,100,100,tr)+R(0,35,100,30,'#E2553F');
      var s=[c_sh(1,.52,40,16),B(.04,.14,.12,.86,0,.06,tr),B(1.88,.14,1.96,.86,0,.06,tr),
        B(.06,.2,.12,.28,.06,.78,fr),B(.06,.72,.12,.8,.06,.4,fr),B(1.88,.2,1.94,.28,.06,.78,fr),B(1.88,.72,1.94,.8,.06,.4,fr),
        B(.12,.18,1.88,.46,.66,.72,tr,{f:st}),B(.12,.52,1.88,.82,.3,.36,tr,{f:st})];
      var db=function(xc,hw,ya,yb,z,col,t){ var ff=c_face(2*hw,2*hw,function(w){ return c_hex(w,col,t); });
        s.push(B(xc-hw,ya,xc+hw,ya+.08,z,z+2*hw,'#3A3D42',{rt:ff}),B(xc-.025,ya+.08,xc+.025,yb-.08,z+hw-.025,z+hw+.025,'#D5DAE0'),B(xc-hw,yb-.08,xc+hw,yb,z,z+2*hw,'#3A3D42',{f:ff,rt:ff})); };
      [[.34,.07,'#4F81BD','4'],[.74,.08,'#7AC27A','6'],[1.14,.09,'#F2C14E','8'],[1.56,.1,'#E2553F','10']].forEach(function(d){ db(d[0],d[1],.2,.44,.72,d[2],d[3]); });
      [[.36,.1,'#8064A2','12'],[.8,.11,'#4BACC6','15'],[1.24,.12,'#F28C28','18'],[1.66,.13,'#C0392B','20']].forEach(function(d){ db(d[0],d[1],.54,.8,.36,d[2],d[3]); });
      s.push(B(1.94,.66,1.97,.84,.12,.4,'#F28CB1',{rt:R(0,70,100,10,'#FFFFFF')+R(0,84,100,6,'#FFFFFF')}));
      return s; }},
    {id:'c_yogaball',n:'瑜伽球',cat:'興趣',w:1,h:1,c:500,act:'sport',nw:1,m:function(){
      return [c_sh(.44,.48,17,12,.1),O(.42,.45,.46,.34,'#7AC7C0'),
        Y(.86,.15,.085,0,.42,'#9B7BC8'),Y(.86,.15,.09,.42,.47,'#5B4636'),Y(.86,.15,.085,.47,.62,'#9B7BC8','#B79CDE'),Y(.86,.15,.05,.62,.625,'#7E5FAE','#7E5FAE'),
        Y(.84,.8,.05,0,.04,'#2D5B8C'),Y(.84,.8,.05,.04,.1,'#4F81BD'),Y(.84,.8,.052,.1,.18,'#FFFFFF'),Y(.84,.8,.05,.18,.26,'#4F81BD'),Y(.84,.8,.035,.26,.3,'#2B2F36'),
        B(.1,.82,.16,.92,0,.09,'#F28CB1'),B(.32,.82,.38,.92,0,.09,'#F28CB1'),B(.16,.85,.32,.89,.03,.06,'#C9CED6'),
        B(.48,.84,.72,.97,0,.05,'#F6EB6B',{tp:c_tp(.48,.84,R(0,1.5,9.6,1,'#FFFFFF')+R(0,3.5,9.6,1,'#FFFFFF')),f:R(0,40,100,20,'#FFFFFF')})]; }},
    {id:'c_punchbag',n:'拳擊沙袋',cat:'興趣',w:1,h:1,c:1300,u:30,act:'sport',nw:1,m:function(){ var mt='#4A505A', rd='#C0392B';
      return [c_sh(.5,.55,18,12),
        B(.08,.06,.92,.94,0,.05,'#2B2F36',{t:'#34383F',tp:C(10,32,4,'none','#4F81BD',.8)+C(10,32,3,'none','#4F81BD',.8)+R(14,30,4,1.4,'#F2C14E',.5)+R(15,34,4,1.4,'#F2C14E',.5)}),
        B(.3,.08,.7,.3,.05,.2,'#3A3F47',{f:c_face(.4,.15,function(w){ return Tx(w/2,66,'50 kg','46','#C9CED6',' font-weight="800"'); })}),
        B(.45,.13,.55,.23,.2,1.95,mt),B(.45,.23,.55,.33,1.7,1.86,mt),B(.45,.13,.55,.6,1.86,1.95,mt),
        Y(.5,.56,.012,1.6,1.86,'#9AA3AD'),O(.5,.56,1.58,.025,'#C9CED6'),
        Y(.5,.56,.15,.32,.38,'#1E1F24'),Y(.5,.56,.17,.38,.72,rd),Y(.5,.56,.172,.72,.88,'#1E1F24'),Y(.5,.56,.17,.88,1.4,rd),Y(.5,.56,.16,1.4,1.5,'#1E1F24'),Y(.5,.56,.1,1.5,1.56,'#2B2F36'),
        O(.6,.86,.12,.09,rd),O(.82,.82,.12,.09,rd),O(.66,.9,.08,.04,'#F7F4EE'),O(.88,.86,.08,.04,'#F7F4EE')]; }},
    {id:'c_treadmill',n:'跑步機',cat:'興趣',w:1,h:2,c:2800,u:50,act:'sport',nw:1,m:function(){ var gy='#9AA3AD', bk='#2B2F36', sl='';
      for(var y=21;y<76;y+=3.6) sl+=Ln(8,f1(y),32,f1(y),'#4A4A4A',.5);
      return [c_sh(.5,1.05,26,42),
        B(.1,.1,.9,.46,0,.3,'#3A3F47',{f:c_face(.8,.3,function(w){ return Pa('M20 30 H'+f1(w/2-30)+' M20 50 H'+f1(w/2-30)+' M20 70 H'+f1(w/2-30),'','#2B2F36',5)+Tx(w*.7,62,'RUN','34','#E2553F',' font-weight="900" font-style="italic"'); }),rt:c_face(.36,.3,function(w){ return Pa('M15 35 H'+f1(w-15)+' M15 55 H'+f1(w-15)+' M15 75 H'+f1(w-15),'','#2B2F36',5); })}),
        B(.1,.46,.9,1.92,0,.14,bk,{f:c_face(.8,.14,function(w){ return C(40,50,26,'#5A6070')+C(w-40,50,26,'#5A6070'); }),rt:c_face(1.46,.14,function(w){ return R(0,60,w,14,'#E2553F')+Tx(w*.3,48,'SPEED','30','#C9CED6',' font-weight="800"'); })}),
        B(.1,.46,.2,1.9,.14,.2,gy),B(.8,.46,.9,1.9,.14,.2,gy),
        B(.2,.48,.8,1.9,.14,.17,'#3A3A3A',{tp:sl}),
        B(.1,.3,.18,.4,.3,1.2,gy),B(.82,.3,.9,.4,.3,1.2,gy),
        B(.86,.62,.96,.74,.82,1.06,'#F2F7FA',{rt:R(0,72,100,8,'#4F81BD')+R(0,84,100,5,'#4F81BD'),f:R(0,72,100,8,'#4F81BD')}),
        B(.06,.36,.14,.56,.98,1.04,gy),B(.06,.56,.14,.88,.97,1.05,bk),B(.86,.36,.94,.56,.98,1.04,gy),B(.86,.56,.94,.88,.97,1.05,bk),
        B(.06,.2,.94,.4,1.12,1.36,bk,{f:c_face(.88,.24,function(w){ return R(w*.27,14,w*.46,50,'#0E2A1E',3)+Tx(w/2,38,'5.0 km/h','15','#7CF2A8',' font-weight="700"')+Tx(w/2,56,'12:30  ♥ 128','10','#7CF2A8')
          +C(w*.13,40,10,'#E2553F')+Tx(w*.13,44,'■','9','#FFFFFF')+C(w*.87,28,7,'#7AC27A')+C(w*.87,52,7,'#F2C14E')+R(w*.3,74,w*.4,10,'#3A3F47',3)+R(w*.32,76,10,6,'#5BC0EB',2)+R(w*.62,76,10,6,'#5BC0EB',2); }),
          tp:c_tp(.06,.2,C(5,4,1.8,'#1E1F24')+C(30,4,1.8,'#1E1F24'))}),
        B(.72,.38,.78,.42,1.2,1.26,'#E2553F'),
        Y(.185,.3,.04,1.36,1.52,'#4F81BD'),Y(.185,.3,.03,1.52,1.56,'#F7F4EE')]; }},
    {id:'c_goal',n:'足球門',cat:'興趣',w:2,h:1,c:1200,act:'sport',nw:1,m:function(){ var wt='#FFFFFF', nt='#F4F7FA', mc='#A8B2BC';
      return [c_sh(1,.52,40,14,.06),
        B(.08,.14,1.92,.18,.04,.98,nt,{op:.8,f:c_face(1.84,.94,function(w){ return c_mesh(w,100,7,mc); })}),
        B(.04,.18,.08,.82,.04,.98,nt,{op:.8,rt:c_face(.64,.94,function(w){ return c_mesh(w,100,7,mc); })}),
        B(1.92,.18,1.96,.82,.04,.98,nt,{op:.8,rt:c_face(.64,.94,function(w){ return c_mesh(w,100,7,mc); })}),
        B(.08,.18,1.92,.82,.95,.98,nt,{op:.8,tp:c_tp(.08,.18,c_mesh(73.6,25.6,3.2,mc))}),
        B(.02,.12,1.98,.18,0,.04,'#E9EEF2'),B(.02,.18,.08,.82,0,.04,'#E9EEF2'),B(1.92,.18,1.98,.82,0,.04,'#E9EEF2'),
        B(.02,.12,.08,.18,.04,1.0,'#E9EEF2'),B(1.92,.12,1.98,.18,.04,1.0,'#E9EEF2'),B(.08,.12,1.92,.18,.98,1.02,'#E9EEF2'),B(.02,.18,.08,.82,.98,1.02,'#E9EEF2'),B(1.92,.18,1.98,.82,.98,1.02,'#E9EEF2'),
        B(.02,.82,.1,.9,0,1.06,wt,{f:R(0,20,100,14,'#E2553F')+R(0,60,100,14,'#E2553F')}),B(1.9,.82,1.98,.9,0,1.06,wt,{f:R(0,20,100,14,'#E2553F')+R(0,60,100,14,'#E2553F'),rt:R(0,20,100,14,'#E2553F')+R(0,60,100,14,'#E2553F')}),B(.02,.82,1.98,.9,1.0,1.08,wt),
        O(1.3,.9,.135,.1,wt),O(1.34,.93,.16,.026,'#2B2F36'),O(1.27,.96,.1,.022,'#2B2F36'),O(1.37,.89,.08,.02,'#2B2F36'),
        Y(.36,.94,.06,0,.025,'#F28C28'),Y(.36,.94,.04,.025,.1,'#F28C28'),Y(.36,.94,.027,.1,.16,'#F7F4EE'),Y(.36,.94,.016,.16,.21,'#F28C28')]; }},
    {id:'c_pottery',n:'陶藝轉盤',cat:'興趣',w:1,h:1,c:1500,u:30,nw:1,m:function(){ var cl='#C97A5A', cl2='#B86C4E';
      return [c_sh(.5,.55,18,12),
        B(.14,.2,.86,.74,0,.42,'#E9ECEF',{f:c_face(.72,.42,function(w){ return Pa('M14 26 H50 M14 38 H50 M14 50 H50','','#B8C0C8',4)+C(w-28,36,12,'#3A3F47')+Ln(w-28,36,w-22,28,'#F2C14E',3)+R(w-36,62,16,10,'#E2553F',3)+Tx(34,82,'CLAY','16','#8E9AA6',' font-weight="800"'); }),rt:c_face(.54,.42,function(w){ return Pa('M14 30 H'+f1(w-14)+' M14 44 H'+f1(w-14)+' M14 58 H'+f1(w-14),'','#C9CED6',4); })}),
        B(.12,.18,.88,.76,.42,.46,'#C9CED6',{tp:Ln(28,26,34,28.5,'#8A5A3A',.9)+C(34.5,28.8,.9,'#C9CED6')+Ln(29,23.4,34,25,'#5A6070',.7)}),
        Y(.5,.47,.3,.46,.56,'#B8C0C8','#6E7680'),Y(.5,.47,.2,.5,.58,'#9AA3AD','#C9CED6'),
        Y(.5,.47,.11,.58,.63,cl),Y(.5,.47,.14,.63,.7,cl2),Y(.5,.47,.135,.7,.78,cl),Y(.5,.47,.1,.78,.84,cl2),Y(.5,.47,.085,.84,.88,cl),Y(.5,.47,.1,.88,.92,cl2,'#6B3A26'),
        B(.6,.82,.84,.96,0,.06,'#3A3F47',{tp:c_tp(.6,.82,Pa('M1.5 1.5 H8 M1.5 3 H8 M1.5 4.5 H8','','#5A6070',.4))}),
        Y(.2,.86,.09,0,.04,'#2D5B8C'),Y(.2,.86,.095,.04,.18,'#4F81BD'),Y(.2,.86,.1,.18,.2,'#3D6A9E','#8FC9E6'),B(.16,.82,.24,.88,.19,.23,'#F2C14E')]; }},
    {id:'c_artbox',n:'畫具箱',cat:'興趣',w:1,h:1,c:700,nw:1,m:function(){ var wd='#A8743F', i, tb='';
      ['#E2553F','#F2C14E','#4F81BD','#7AC27A','#8064A2'].forEach(function(c,k){ tb+=R(f1(6+k*4.6),14.6,3.6,5.4,'#F7F4EE',.8)+R(f1(6+k*4.6),14.6,3.6,1.3,'#2B2F36',.4)+R(f1(6+k*4.6),17.2,3.6,1.8,c); });
      var tp=R(5,13.8,24.4,21.2,'#E8D9B5',1)+Ln(5,21,29.4,21,'#8A5A3A',.7)+tb
        +Pa('M8 24 Q18 21 27 25 Q30 30 24 33 Q14 35 9 31 Q6 28 8 24 Z','#D9A86C','#8A5A3A',.5)+C(12,27,1.5,'#E8D9B5')
        +C(16,25,1.4,'#E2553F')+C(20,25,1.4,'#F2C14E')+C(24,26.4,1.4,'#4F81BD')+C(23,30,1.4,'#7AC27A')+C(17,31,1.4,'#FFFFFF')+C(13,31,1.2,'#8064A2');
      return [c_sh(.48,.6,18,11),
        B(.1,.26,.76,.32,.24,.86,wd,{f:c_face(.66,.62,function(w){ return R(0,0,w,100,'#8A5A3A')+R(8,8,w-16,84,'#C89B6D',2)+R(14,14,w-28,72,'#F7E7C8')
          +R(14,14,w-28,40,'#F6C59A')+C(w*.62,40,9,'#F2A93B')+Pa('M14 64 L'+f1(w*.35)+' 40 L'+f1(w*.55)+' 60 L'+f1(w*.75)+' 46 L'+f1(w-14)+' 62 V86 H14 Z','#7A9A6A')+Pa('M14 76 Q'+f1(w/2)+' 68 '+f1(w-14)+' 78 V86 H14 Z','#5E8CB8'); })}),
        B(.1,.32,.76,.9,0,.24,wd,{tp:tp,f:c_face(.66,.24,function(w){ return c_grain(w,100,'#3B2A1C',2)+R(w/2-14,8,28,24,'#C9A227',3)+R(w/2-30,58,60,14,'#5A3A22',7)+R(0,0,18,24,'#C9A227')+R(w-18,0,18,24,'#C9A227'); }),rt:c_face(.58,.24,function(w){ return c_grain(w,100,'#3B2A1C',2)+R(0,40,w,16,'#6B4426'); })}),
        Y(.88,.56,.08,0,.04,'#9FCFE0'),Y(.88,.56,.085,.04,.28,'#CFEAF5','#7FB8DA'),
        B(.85,.53,.87,.55,.28,.62,'#C0392B'),B(.85,.53,.87,.55,.62,.66,'#C9CED6'),B(.85,.53,.87,.55,.66,.73,'#3B2A1C'),
        B(.9,.57,.92,.59,.28,.56,'#F2C14E'),B(.9,.57,.92,.59,.56,.62,'#E8D9B5'),B(.87,.6,.89,.62,.28,.5,'#4F81BD'),B(.87,.6,.89,.62,.5,.55,'#3B2A1C'),
        B(.34,.92,.5,.97,0,.04,'#E2553F',{tp:c_tp(.34,.92,R(4.6,0,1.8,2,'#2B2F36'))})]; }},
    {id:'c_sewing',n:'縫紉機',cat:'興趣',w:2,h:1,c:1900,u:40,nw:1,m:function(){ var mc='#F4F1EA', wd='#C89B6D', gr=c_grain(100,100,'#3B2A1C',1);
      var ttp=C(58,33,1.6,'none','#E2553F',.7)+C(61.4,34,1.6,'none','#E2553F',.7)+Ln(59.4,31.8,67,28.6,'#9AA3AD',.7)+Ln(60.8,32.6,67.4,29.6,'#9AA3AD',.7)
        +C(70,9,2.6,'#F2C14E','#C9A227',.4)+C(70,9,.8,'#C9A227')+Pa('M70 11.6 q-3 2 -7 1','','#F2C14E',.9);
      var fab=c_tp(.42,.64,R(0,0,22.4,11.2,'#9FD6F0')+nDots(22.4,11.2,14,5,['#FFFFFF','#F6B6C6'],.8)+Pa('M2 8 H20','','#E2553F',.4,' stroke-dasharray="1 .8"'));
      return [c_sh(1,.55,40,15)].concat(legs(.03,.14,1.97,.9,.68,'#6B4426',.08),[
        B(.14,.12,1.86,.92,.5,.68,'#B58457',{f:c_face(1.72,.18,function(w){ return R(40,12,380,76,'none',6,'#7A5A3D',4)+C(230,50,10,'#E0B84A')+R(w-420,12,380,76,'none',6,'#7A5A3D',4)+C(w-230,50,10,'#E0B84A'); }),rt:c_face(.8,.18,function(w){ return R(10,12,w-20,76,'none',6,'#7A5A3D',4); })}),
        B(0,.1,.14,.95,.68,.75,wd,{f:gr}),B(.14,.1,1.86,.95,.68,.75,wd,{f:gr,tp:ttp}),B(1.86,.1,2,.95,.68,.75,wd,{f:gr,rt:gr}),
        B(.42,.64,.98,.92,.75,.762,'#9FD6F0',{tp:fab}),
        B(.4,.34,1.6,.64,.75,.86,mc,{f:c_face(1.2,.11,function(w){ return R(0,62,w,14,'#E2553F')+R(w*.1,0,130,36,'#C9CED6')+Tx(w*.62,50,'SEW-1201','44','#8E9AA6',' font-weight="700"'); })}),
        B(1.25,.38,1.55,.6,.86,1.3,mc,{f:c_face(.3,.44,function(w){ return C(w/2,30,15,'#E9ECEF','#8E9AA6',3)+Ln(w/2,30,w/2+8,22,'#E2553F',3)+R(w/2-20,58,40,20,'#5BC0EB',4)+Tx(w/2,73,'03','14','#1E3A5C',' font-weight="800"'); }),rt:c_face(.22,.44,function(w){ return Pa('M12 30 H'+f1(w-12)+' M12 40 H'+f1(w-12),'','#D5DAE0',3); })}),
        B(.45,.38,1.55,.6,1.3,1.46,mc,{f:c_face(1.1,.16,function(w){ return R(0,66,w,12,'#E2553F')+Tx(w*.45,52,'Sewing','58','#8E9AA6',' font-style="italic" font-weight="800"'); })}),
        B(.45,.38,.75,.6,1.0,1.3,mc,{f:c_face(.3,.3,function(w){ return R(w/2-6,10,12,46,'#C9CED6',4)+C(w/2,78,9,'#FFF3C4','#E0C26A',2); })}),
        B(.57,.48,.59,.5,.88,1.0,'#C9CED6'),B(.53,.45,.63,.55,.86,.885,'#9AA3AD'),
        B(1.55,.41,1.6,.57,1.08,1.36,'#D5DAE0',{rt:c_face(.16,.28,function(w){ return C(w/2,50,40,'#C9CED6','#8E9AA6',4)+C(w/2,50,10,'#8E9AA6'); })}),
        Y(1.32,.49,.045,1.47,1.57,'#E2553F','#F28C8C'),Y(1.32,.49,.01,1.57,1.61,'#C9CED6'),
        Y(.22,.3,.035,.75,.85,'#4F81BD','#7FA8D8'),Y(.31,.26,.035,.75,.83,'#F2C14E','#F6D77E'),Y(.25,.19,.035,.75,.84,'#7AC27A','#A6D9A6'),
        O(1.76,.78,.8,.06,'#E2553F'),O(1.76,.78,.86,.022,'#4F9D5B')]); }},
    {id:'c_yarn',n:'毛線籃',cat:'興趣',w:1,h:1,c:450,nw:1,m:function(){
      var weave=function(w){ var o=R(0,0,w,100,'#C8955A'), r, c; for(r=0;r<6;r++) for(c=0;c<Math.ceil(w/16)+1;c++) o+=R(f1(c*16-(r%2)*8+1),f1(r*16.6+2),14,13,(r+c)%2?'#B07A40':'#D6A468',6); return o+R(0,0,w,7,'#9C6B3E'); };
      var knit=c_face(.25,.3,function(w){ var o=R(0,0,w,100,'#F6B6C6'), r, c; for(r=0;r<7;r++) for(c=0;c<5;c++) o+=Pa('M'+f1(4+c*w/5)+' '+f1(6+r*13)+' l'+f1(w/10-1)+' 8 l'+f1(w/10-1)+' -8','','#E58FAA',2.2); return o; });
      return [c_sh(.5,.56,18,12),
        B(.12,.18,.88,.86,0,.36,'#C8955A',{f:c_face(.76,.36,weave),rt:c_face(.68,.36,weave)}),
        B(.1,.16,.9,.88,.36,.41,'#A8743F',{t:'#B8844E'}),B(.14,.2,.86,.84,.41,.412,'#4A3020'),
        B(.9,.42,.94,.62,.26,.34,'#8A5A3A'),B(.06,.42,.1,.62,.26,.34,'#8A5A3A'),
        O(.34,.4,.55,.14,'#E2553F'),O(.62,.36,.54,.13,'#4F81BD'),O(.24,.7,.515,.1,'#9B7BC8'),O(.46,.7,.555,.12,'#F2C14E'),O(.72,.66,.52,.11,'#7AC27A'),
        Y(.43,.68,.012,.58,.92,'#C9CED6'),O(.43,.68,.93,.022,'#E2553F'),Y(.49,.73,.012,.58,.87,'#C9CED6'),O(.49,.73,.88,.022,'#E2553F'),
        B(.22,.88,.24,.9,.12,.42,'#9B7BC8'),
        B(.55,.88,.8,.9,.1,.4,'#F6B6C6',{f:knit}),B(.5,.89,.85,.91,.4,.42,'#C9CED6')]; }},
    {id:'c_embroidery',n:'刺繡框架',cat:'興趣',w:1,h:1,c:600,nw:1,m:function(){ var wd='#8A5A3A', rl=R(0,0,100,30,'#E0B98A')+R(0,70,100,30,'#A8743F');
      var art=c_face(.62,.7,function(w){ var m=w/2, o=R(0,0,w,100,'#FFF8E8'), d='', k;
        for(k=6;k<w-6;k+=6) d+='M'+k+' 5 l3 3 M'+(k+3)+' 5 l-3 3 M'+k+' 92 l3 3 M'+(k+3)+' 92 l-3 3 ';
        o+=Pa(d,'','#C0392B',1)+C(m,50,32,'none','#C9A227',1.6,' stroke-dasharray="2.5 2"');
        var fl=function(x,y,s,c){ var r='', a; for(a=0;a<5;a++) r+=C(f1(x+s*Math.cos(a*1.2566-1.57)),f1(y+s*Math.sin(a*1.2566-1.57)),f1(s*.72),c); return r+C(x,y,f1(s*.55),'#F2C14E'); };
        o+=Pa('M'+m+' 72 q-4 -12 0 -24 M'+m+' 66 q-12 -2 -16 -8 M'+m+' 64 q12 -2 16 -8','','#4F9D5B',2.4)+E(m-12,60,5,2.4,'#6BAF5B')+E(m+12,60,5,2.4,'#6BAF5B');
        o+=fl(m,40,8,'#E87A9A')+fl(m-17,56,5.5,'#9B7BC8')+fl(m+17,56,5.5,'#5E9AD6')+fl(m,74,4.5,'#F28C28');
        return o+Ln(m+22,28,m+32,18,'#9AA3AD',1.4)+Pa('M'+(m+32)+' 18 q8 -2 6 10 t4 14','','#C0392B',1); });
      return [c_sh(.5,.6,18,11),
        B(.06,.3,.26,.82,0,.06,'#7A5A3D'),B(.74,.3,.94,.82,0,.06,'#7A5A3D'),B(.16,.52,.84,.58,.06,.14,'#7A5A3D'),
        B(.13,.52,.19,.58,.06,1.5,wd),B(.81,.52,.87,.58,.06,1.5,wd),
        B(.19,.5,.81,.6,.6,.68,'#C89B6D',{f:rl}),B(.19,.54,.81,.56,.68,1.38,'#FFF8E8',{f:art}),B(.19,.5,.81,.6,1.38,1.46,'#C89B6D',{f:rl}),
        O(.1,.55,1.42,.035,'#C9A227'),O(.9,.55,1.42,.035,'#C9A227'),O(.1,.55,.64,.035,'#C9A227'),O(.9,.55,.64,.035,'#C9A227'),
        B(.28,.7,.72,.94,0,.14,'#F6B6C6',{f:c_face(.44,.14,function(w){ return R(w/2-40,24,80,52,'#FFFFFF',6)+Tx(w/2,62,'繡線','34','#C0392B',' font-weight="800"'); }),
          tp:c_tp(.28,.7,R(1,1,15.6,7.6,'#FBE3EA',1)+['#E2553F','#F2C14E','#4F81BD','#7AC27A','#9B7BC8','#F28C28'].map(function(c,i){ return R(f1(1.8+i*2.5),2,2,5.6,c,1); }).join('')+Ln(3,8.6,10,9.4,'#C9A227',.6)+Ln(3,9.4,10,8.6,'#C9A227',.6))})]; }},
    {id:'c_mahjong',n:'麻將桌',cat:'興趣',w:2,h:2,c:2300,u:40,nw:1,m:function(){ var wd='#7A4A2A', gn='#2E8B57', k, gr=c_grain(100,100,'#2A1A10',1);
      var wallF=function(n){ var o=R(0,0,100,100,'#F7F4EE')+R(0,0,100,24,gn)+R(0,50,100,24,gn), i; for(i=1;i<n;i++) o+=Ln(f1(i*100/n),0,f1(i*100/n),100,'#9AA3AD',1.2); return o+Ln(0,50,100,50,'#7A8A80',1.2); };
      var wt=function(L,D,ax){ var o=R(0,0,ax?D:L,ax?L:D,gn), i; for(i=1;i<8;i++) o+=ax?Ln(0,f1(i*L/8),D,f1(i*L/8),'#1E5E3B',.4):Ln(f1(i*L/8),0,f1(i*L/8),D,'#1E5E3B',.4); return o; };
      var disc='', CS=['#C0392B','#2D5B8C','#2E8B57','#1E1F24'];
      for(k=0;k<6;k++){ disc+=R(f1(28+k*4),24,3,3.8,'#FFFDF5',.4,'#C9C2B6',.2)+C(f1(29.5+k*4),25.9,.7,CS[k%4]); disc+=R(f1(28+k*4),52,3,3.8,'#FFFDF5',.4,'#C9C2B6',.2)+C(f1(29.5+k*4),53.9,.7,CS[(k+1)%4]); }
      for(k=0;k<4;k++){ disc+=R(24,f1(30+k*5),3.8,3,'#FFFDF5',.4,'#C9C2B6',.2)+C(25.9,f1(31.5+k*5),.7,CS[(k+2)%4])+R(52.2,f1(30+k*5),3.8,3,'#FFFDF5',.4,'#C9C2B6',.2)+C(54.1,f1(31.5+k*5),.7,CS[(k+3)%4]); }
      var hand=c_face(1.0,.12,function(w){ var o='', tw=w/13; [['一','#C0392B'],['二','#C0392B'],['三','#C0392B'],['●','#2D5B8C'],['●●','#2D5B8C'],['|','#2E8B57'],['||','#2E8B57'],['|||','#2E8B57'],['東','#1E1F24'],['南','#1E1F24'],['中','#C0392B'],['發','#2E8B57'],['白','#9AA3AD']].forEach(function(t,i){ o+=R(f1(i*tw+3),4,f1(tw-6),92,'#FFFDF5',8,'#C9C2B6',2.5)+Tx(f1(i*tw+tw/2),68,t[0],'50',t[1],' font-weight="800"'); }); return o; });
      var dr=c_face(1.7,.16,function(w){ return R(w/2-200,14,400,72,'none',6,'#5A3A22',4)+C(w/2,50,12,'#E0B84A'); }), dr2=c_face(2,.16,function(w){ return R(w/2-200,14,400,72,'none',6,'#5A3A22',4)+C(w/2,50,12,'#E0B84A'); });
      return [c_sh(1,1,46,30)].concat(legs(.03,.05,1.97,1.95,.66,'#5A3F2A',.1),[
        B(.15,0,1.85,2,.5,.66,'#8A5A3A',{f:dr,rt:dr2}),
        B(0,0,.15,2,.66,.77,wd,{f:gr}),B(.15,0,1.85,2,.66,.72,wd,{t:'#1F6B45',f:gr,tp:R(10,6,60,68,'none',0,'#3E8F62',.8)+disc}),B(1.85,0,2,2,.66,.77,wd,{f:gr,rt:gr}),
        B(.15,0,1.85,.1,.72,.77,wd),B(.15,1.9,1.85,2,.72,.77,wd),
        B(.6,.44,1.4,.52,.72,.84,gn,{f:wallF(8),tp:c_tp(.6,.44,wt(32,3.2,0))}),B(.6,1.48,1.4,1.56,.72,.84,gn,{f:wallF(8),tp:c_tp(.6,1.48,wt(32,3.2,0))}),
        B(.44,.6,.52,1.4,.72,.84,gn,{rt:wallF(8),tp:c_tp(.44,.6,wt(32,3.2,1))}),B(1.48,.6,1.56,1.4,.72,.84,gn,{rt:wallF(8),tp:c_tp(1.48,.6,wt(32,3.2,1))}),
        B(.5,1.7,1.5,1.76,.72,.84,'#F7F4EE',{t:'#E8E2D0',f:hand}),
        B(.9,.92,.98,1.0,.72,.8,'#FFFFFF',{f:C(50,50,16,'#C0392B'),rt:C(30,30,10,'#1E1F24')+C(70,70,10,'#1E1F24'),tp:c_tp(.9,.92,C(.8,.8,.4,'#1E1F24')+C(1.6,1.6,.4,'#1E1F24')+C(2.4,2.4,.4,'#1E1F24'))}),
        B(1.04,.96,1.12,1.04,.72,.8,'#FFFFFF',{f:C(28,28,9,'#1E1F24')+C(72,72,9,'#1E1F24')+C(72,28,9,'#1E1F24')+C(28,72,9,'#1E1F24'),rt:C(50,50,10,'#1E1F24')+C(25,25,10,'#1E1F24')+C(75,75,10,'#1E1F24'),tp:c_tp(1.04,.96,C(1.6,1.6,.5,'#C0392B'))}),
        Y(1.7,1.76,.055,.72,.81,'#F7F4EE','#8A5A2A'),Y(1.7,1.76,.065,.72,.725,'#E9E2D0')]); }},
    {id:'c_puzzle',n:'拼圖桌',cat:'興趣',w:2,h:1,c:900,nw:1,m:function(){ var wd='#C89B6D', gr=c_grain(100,100,'#3B2A1C',1);
      var pic=function(W,H){ return '<g transform="scale('+f1(W/48*100)/100+' '+f1(H/32*100)/100+')">'+R(0,0,48,14,'#9FD6F0')+C(38,6,3,'#F2C14E')+E(14,5,4,1.4,'#FFFFFF')
        +Pa('M0 20 L10 9 L18 16 L28 6 L38 15 L48 10 V22 H0 Z','#7A9AB8')+Pa('M28 6 l-3 3.4 h6 Z','#FFFFFF')+R(0,20,48,6,'#5E8CB8')+R(0,26,48,6,'#9BBB59')+'<g transform="translate(0 26)">'+nDots(48,6,8,3,['#F6B6C6','#F2C14E','#FFFFFF'],.6)+'</g></g>'; };
      var grid=''; for(var i=4;i<48;i+=4) grid+='M'+i+' 0 V32 '; for(i=4;i<32;i+=4) grid+='M0 '+i+' H48 ';
      var board=pic(48,32)+Pa(grid,'','#000000',.25,' opacity=".18"')+Pa('M30 0 H48 V18 H40 V10 H30 Z','#EDE3D0')+Pa('M30 0 V10 H40 V18 H48','','#B8AC90',.4,' stroke-dasharray="1 .8"');
      var loose=R(56,27,3.6,3.6,'#9FD6F0',.4)+C(59.6,28.8,.9,'#9FD6F0')+R(62,31,3.6,3.6,'#7A9AB8',.4)+C(63.8,31,.9,'#7A9AB8')+R(58,33,3.6,3.6,'#F2C14E',.4)+C(61.6,34.8,.9,'#F2C14E')+R(54,32,3.6,3.6,'#9BBB59',.4)+C(55.8,35.6,.9,'#9BBB59');
      return [c_sh(1,.55,40,15)].concat(legs(.03,.1,1.97,.9,.62,'#7A5A3D',.08),[
        B(.14,.08,1.86,.92,.54,.62,'#8A6A4F',{f:gr}),
        B(0,0,.14,1,.62,.68,wd,{f:gr}),B(.14,0,1.86,1,.62,.68,wd,{f:gr,tp:R(6.4,2,67.2,36,'#3F6E5A',2)+loose}),B(1.86,0,2,1,.62,.68,wd,{f:gr,rt:gr}),
        B(.16,.1,1.36,.9,.68,.69,'#EDE3D0',{tp:c_tp(.16,.1,board)}),
        B(1.4,.08,1.84,.14,.68,1.06,'#4F81BD',{f:c_face(.44,.38,function(w){ return R(0,0,w,100,'#4F81BD')+'<g transform="translate(8 8)">'+pic(w-16,60)+'</g>'+Tx(w/2,88,'1000 PCS','15','#FFFFFF',' font-weight="800"'); })}),
        B(1.42,.24,1.84,.62,.68,.74,'#3D6A9E',{t:'#2D5B8C',tp:c_tp(1.42,.24,nDots(16.8,15.2,16,9,['#9FD6F0','#7A9AB8','#9BBB59','#F2C14E','#5E8CB8'],1.1))}),
        Y(1.7,.8,.065,.68,.8,'#F7F4EE'),Y(1.7,.8,.055,.8,.805,'#6B4426','#6B4426'),B(1.765,.78,1.79,.82,.71,.77,'#F7F4EE')]); }},
    {id:'c_boardgames',n:'桌遊盒堆',cat:'興趣',w:1,h:1,c:500,nw:1,m:function(){
      var lab=function(fw,fh,t,bg,fg,deco){ return c_face(fw,fh,function(w){ return R(0,0,w,100,bg)+R(0,0,w,14,shade(bg,.8))+R(0,86,w,14,shade(bg,.8))+(deco?deco(w):'')+Tx(w/2,68,t,'48',fg,' font-weight="900" letter-spacing="4"'); }); };
      var xq=c_tp(.2,.26,R(1,1,18,15.6,'#F2D9A0',1)+Pa('M3 4 H17 M3 8.8 H17 M3 13.6 H17 M5 3 V15 M10 3 V15 M15 3 V15','','#8A5A2A',.3)+C(5,4,1.4,'#F7F4EE','#C0392B',.3)+C(15,13.6,1.4,'#F7F4EE','#1E1F24',.3)+C(10,8.8,1.4,'#F7F4EE','#C0392B',.3));
      return [c_sh(.5,.55,18,12),
        B(.08,.12,.92,.88,0,.16,'#2D5B8C',{f:lab(.84,.16,'大富翁','#2D5B8C','#FFFFFF',function(w){ return R(20,30,60,40,'#F2C14E',4)+R(w-80,30,60,40,'#E2553F',4); }),rt:lab(.76,.16,'','#2D5B8C','#FFFFFF',function(w){ return R(0,40,w,20,'#F2C14E'); })}),
        B(.14,.18,.86,.82,.16,.3,'#C0392B',{f:lab(.72,.14,'拉密','#C0392B','#FFFFFF',function(w){ return R(30,26,40,50,'#F7F4EE',4)+Tx(50,62,'7','30','#2D5B8C')+R(w-70,26,40,50,'#F7F4EE',4)+Tx(w-50,62,'3','30','#E2553F'); }),rt:lab(.64,.14,'','#C0392B','#FFFFFF',function(w){ return R(0,44,w,12,'#F7F4EE'); })}),
        B(.1,.22,.8,.78,.3,.42,'#F2C14E',{f:lab(.7,.12,'跳棋','#F2C14E','#8A4A1A',function(w){ return star(40,50,26,'#E2553F')+star(w-40,50,26,'#4F81BD'); }),rt:lab(.56,.12,'','#F2C14E','#8A4A1A',function(w){ return star(w/2,50,26,'#7AC27A'); })}),
        B(.2,.26,.7,.7,.42,.52,'#4F9D5B',{f:lab(.5,.1,'象棋','#4F9D5B','#FFFFFF'),rt:lab(.44,.1,'','#4F9D5B','#FFFFFF'),tp:xq}),
        B(.48,.5,.56,.58,.52,.6,'#FFFFFF',{f:C(50,50,14,'#C0392B'),rt:C(30,30,10,'#1E1F24')+C(70,70,10,'#1E1F24'),tp:c_tp(.48,.5,C(.8,.8,.4,'#1E1F24')+C(1.6,1.6,.4,'#1E1F24')+C(2.4,2.4,.4,'#1E1F24'))}),
        B(.6,.36,.67,.43,.52,.59,'#E2553F',{f:C(30,30,10,'#FFFFFF')+C(70,70,10,'#FFFFFF'),rt:C(50,50,12,'#FFFFFF'),tp:c_tp(.6,.36,C(.7,.7,.35,'#FFFFFF')+C(2.1,2.1,.35,'#FFFFFF')+C(2.1,.7,.35,'#FFFFFF')+C(.7,2.1,.35,'#FFFFFF'))}),
        Y(.3,.36,.03,.52,.58,'#4F81BD'),O(.3,.36,.61,.025,'#4F81BD'),Y(.34,.6,.03,.52,.58,'#F28C28'),O(.34,.6,.61,.025,'#F28C28')]; }},
    {id:'c_plasma',n:'電漿球',cat:'興趣',w:1,h:1,c:1100,u:30,lamp:1,nw:1,m:function(){
      var s=[c_sh(.5,.55,17,12),Y(.5,.5,.3,0,.06,'#1E1F24','#2B2F36'),Y(.5,.5,.26,.06,.2,'#2B2F36','#3A3F47'),Y(.5,.5,.27,.2,.23,'#C9CED6','#E1E5EA'),Y(.5,.5,.14,.23,.32,'#1E1F24','#2B2F36'),
        B(.47,.76,.53,.79,.1,.15,'#C9CED6'),B(.62,.74,.65,.77,.12,.14,'#7CF2A8'),
        B(.12,.84,.42,.88,0,.16,'#F7F4EE',{f:c_face(.3,.16,function(w){ return R(3,6,w-6,88,'none',4,'#8064A2',3)+Tx(w/2,64,'摸摸看','36','#8064A2',' font-weight="800"'); })}),
        O(.5,.5,.74,.34,'#2A1F66'),O(.5,.5,.74,.07,'#F5D9FF')];
      [[-.8,.1,.5],[.5,-.6,.6],[.1,.2,1],[.8,.3,.1],[.3,.85,.2],[-.4,.6,-.3],[.6,.5,.55],[-.2,-.7,.3]].forEach(function(d){ var L=Math.sqrt(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]);
        [.35,.6,.85].forEach(function(t,j){ var k=t*.28/L; s.push(O(Math.round((.5+d[0]*k)*1000)/1000,Math.round((.5+d[1]*k)*1000)/1000,Math.round((.74+d[2]*k*1.25)*1000)/1000,[.024,.02,.016][j],['#F5C6FF','#E08CFF','#C46BFF'][j])); }); });
      return s; }},
    {id:'c_prism',n:'光的稜鏡',cat:'興趣',w:1,h:1,c:650,act:'phys',nw:1,m:function(){ var C6=['#E2553F','#F2A93B','#F2E23B','#4F9D5B','#4F81BD','#8064A2'], g='', i, rays='';
      for(i=6;i<38;i+=4) g+='M'+i+' 4 V36.8 '; for(i=8;i<36;i+=4) g+='M2 '+i+' H38 ';
      C6.forEach(function(c,k){ rays+=Ln(26.4,f1(22.6+k*.5),f1(25.8+k*2.2),8,c,1,' opacity=".9"'); });
      var tp=Pa(g,'','#E0E6EC',.3)+Ln(11.2,27.6,16.2,26,'#FFF3C4',3,' opacity=".6"')+Ln(11.2,27.6,16.2,26,'#FFFFFF',1.2)+rays+Ln(4,31,2.2,36,'#1E1F24',.6);
      return [c_sh(.5,.55,18,12),
        B(.05,.1,.95,.92,0,.06,'#2B2F36',{t:'#FAFAF5',tp:tp,f:c_face(.9,.06,function(w){ return Tx(w/2,74,'OPTICS LAB','64','#C9CED6',' font-weight="800" letter-spacing="10"'); })}),
        B(.06,.56,.28,.82,.06,.3,'#3A3F47',{f:c_face(.22,.24,function(w){ return Tx(w/2,40,'LIGHT','20','#F2C14E',' font-weight="800"')+R(w/2-12,58,24,14,'#1E1F24',4)+R(w/2-12,58,12,14,'#E2553F',4); }),rt:c_face(.26,.24,function(w){ return R(8,8,w-16,84,'#2B2F36',6)+R(w/2-4,22,8,56,'#FFF3C4',2)+R(w/2-8,16,16,68,'#FFF3C4',4,'','',' opacity=".35"'); })}),
        W(.4,.42,.66,.74,.06,.46,'#BFE6F5','x'),
        B(.62,.12,.92,.22,.06,.08,'#2B2F36'),B(.6,.14,.94,.2,.08,.52,'#FAFAF5',{f:c_face(.34,.44,function(w){ return R(0,0,w,100,'#FAFAF5')+C6.map(function(c,k){ return R(f1(w*.1+k*w*.135),28,f1(w*.135),42,c); }).join('')+R(f1(w*.1),28,f1(w*.81),42,'#FFFFFF','','','',' opacity=".2"')+Tx(w/2,88,'光譜','12','#5B4636',' font-weight="700"'); })}),
        B(.5,.84,.8,.87,.06,.085,'#F2C14E'),B(.46,.84,.5,.87,.06,.08,'#E9D6B5')]; }},
    {id:'c_frame_land',n:'風景畫立架',cat:'裝飾',w:1,h:1,c:900,nw:1,m:function(){ var wd='#6B4C33';
      var art=c_face(.72,1.0,function(w){ var o=R(0,0,w,100,'#C9A227')+R(1.5,1.5,w-3,97,'none',2,'#8A6A2A',1)+R(8,8,w-16,84,'#8A6A2A',1)+R(10,10,w-20,80,'#9FD6F0'), i, t='';
        for(i=0;i<9;i++) o+=C(f1(6+i*(w-12)/8),4.5,1.3,'#F2D27A')+C(f1(6+i*(w-12)/8),95.5,1.3,'#F2D27A');
        for(i=1;i<8;i++) o+=C(4.5,f1(4.5+i*91/8),1.3,'#F2D27A')+C(f1(w-4.5),f1(4.5+i*91/8),1.3,'#F2D27A');
        [.2,.28,.82].forEach(function(x,k){ var X=f1(w*x), s=k===1?.8:1; t+=Pa('M'+X+' '+f1(84-14*s)+' l'+f1(-5*s)+' '+f1(9*s)+' h'+f1(10*s)+' Z M'+X+' '+f1(78-14*s)+' l'+f1(-4*s)+' '+f1(8*s)+' h'+f1(8*s)+' Z','#3E6B3A')+R(f1(X-.8),84,1.6,3,'#5A3A22'); });
        return o+R(10,10,w-20,26,'#C7E6F5')+C(w*.68,30,10,'#FFF3C4','','',' opacity=".6"')+C(w*.68,30,6.5,'#FFE38A')+E(w*.3,22,8,3,'#FFFFFF')+E(w*.38,19.5,6,2.4,'#FFFFFF')
          +Pa('M10 58 L'+f1(w*.28)+' 36 L'+f1(w*.45)+' 50 L'+f1(w*.62)+' 34 L'+f1(w-10)+' 54 V70 H10 Z','#8FA9C2')+Pa('M'+f1(w*.62)+' 34 l-5 6 l4 -1 l3 3 l3 -3 l4 1 Z','#FFFFFF')
          +Pa('M10 66 Q'+f1(w*.4)+' 52 '+f1(w-10)+' 64 V76 H10 Z','#6E9A5E')+R(10,72,w-20,8,'#5E8CB8')+Ln(16,75,30,75,'#FFFFFF',.8,' opacity=".6"')
          +R(10,80,w-20,10,'#7FB06A')+Pa('M'+f1(w*.4)+' 90 Q'+f1(w*.5)+' 84 '+f1(w*.62)+' 80','','#E8D9A8',2)+t
          +C(5,5,3.6,'#E0B84A')+C(f1(w-5),5,3.6,'#E0B84A')+C(5,95,3.6,'#E0B84A')+C(f1(w-5),95,3.6,'#E0B84A'); });
      return [c_sh(.5,.55,18,11),
        B(.47,.22,.53,.28,0,1.6,wd),B(.47,.28,.53,.48,1.42,1.48,wd),
        B(.14,.48,.86,.58,.48,1.48,'#C9A227',{f:art,rt:c_face(.1,1.0,function(w){ return R(0,0,w,100,'#B8922A')+Ln(w/2,0,w/2,100,'#F2D27A',2); })}),
        B(.16,.6,.22,.66,0,1.5,wd),B(.78,.6,.84,.66,0,1.5,wd),
        B(.12,.58,.88,.7,.42,.48,wd,{f:c_face(.76,.06,function(w){ return R(w/2-90,10,180,80,'#E0B84A',8)+Tx(w/2,74,'晨光湖畔','58','#5A3A22',' font-weight="800"'); })}),
        B(.44,.48,.56,.6,1.48,1.56,wd),B(.3,.58,.7,.66,1.5,1.56,'#C9A227',{f:R(0,60,100,40,'#FFF3C4')})]; }},
    {id:'c_frame_abs',n:'抽象畫立架',cat:'裝飾',w:1,h:1,c:1100,nw:1,m:function(){ var bk='#2B2F36', ln='#1E1F24';
      var mon=c_face(.68,1.22,function(w){ return R(0,0,w,100,'#F7F4EE')+R(0,0,f1(w*.62),58,'#D93A2B')+R(0,76,f1(w*.3),24,'#2B4C9B')+R(f1(w*.86),86,f1(w*.14),14,'#F2C14E')+R(f1(w*.62),0,f1(w*.38),30,'#F7F4EE')
        +Ln(f1(w*.3),58,f1(w*.3),100,ln,3.4)+Ln(f1(w*.62),0,f1(w*.62),100,ln,3.4)+Ln(f1(w*.86),58,f1(w*.86),100,ln,3.4)+Ln(0,58,w,58,ln,3.4)+Ln(0,76,f1(w*.3),76,ln,3.4)+Ln(f1(w*.86),86,w,86,ln,3.4)+Ln(f1(w*.62),30,w,30,ln,3.4); });
      var kd=c_face(.3,.32,function(w){ return R(0,0,w,100,'#F4ECD8')+C(w*.35,40,22,'#4F81BD')+C(w*.35,40,12,'#F2C14E')+C(w*.7,66,14,'#E2553F')+Ln(10,86,w-10,20,ln,2.4)+Ln(10,20,w*.5,90,ln,1.4); });
      return [c_sh(.5,.55,18,11),
        B(.1,.4,.9,.56,0,.04,bk),B(.12,.45,.16,.51,.04,1.7,bk),B(.84,.45,.88,.51,.04,1.7,bk),B(.16,.44,.84,.54,.36,.4,bk),
        B(.16,.42,.84,.54,.4,1.62,'#F7F4EE',{f:mon,rt:c_face(.12,1.22,function(w){ return R(0,0,w,47,'#D93A2B')+R(0,47,w,4,ln)+R(0,51,w,49,'#F7F4EE'); })}),
        B(.12,.44,.88,.52,1.62,1.68,bk),
        B(.18,.62,.48,.66,0,.32,'#F4ECD8',{f:kd}),
        Y(.7,.84,.05,0,.02,bk),Y(.7,.84,.015,.02,.3,bk),B(.58,.8,.82,.86,.3,.42,'#F7F4EE',{f:c_face(.24,.12,function(w){ return Tx(w/2,40,'No.7 構成','26','#1E1F24',' font-weight="800"')+Ln(14,62,w-14,62,'#9AA3AD',4)+Ln(14,78,w-30,78,'#9AA3AD',4); })})]; }},
    {id:'c_luckycat',n:'招財貓',cat:'裝飾',w:1,h:1,c:1200,u:30,nw:1,m:function(){ var wh='#FFFFFF', gx=c_gx, gy=c_gy;
      var body=R(gx(.2),gy(.64),f1(.6*c_K),f1(.54*c_Z),wh)+E(gx(.7),gy(.3),2.4,3,'#F2A93B')+R(gx(.2),gy(.62),f1(.6*c_K),f1(.05*c_Z),'#D93A2B')
        +C(gx(.5),gy(.55),1.6,'#F2C14E','#C9A227',.4)+Ln(gx(.484),gy(.55),gx(.516),gy(.55),'#8A6A2A',.3)
        +E(gx(.5),gy(.36),f1(.075*c_K),f1(.12*c_Z),'#F2C14E','#C9A227',.5)+Tx(gx(.5),f1((3-.36)*c_Z+1.1),'福','3.2','#8A4A1A',' font-weight="900"')
        +E(gx(.41),gy(.42),1.8,1.4,wh,'#D9D0C6',.4)+E(gx(.4),gy(.15),2.2,1.2,wh,'#D9D0C6',.4)+E(gx(.6),gy(.15),2.2,1.2,wh,'#D9D0C6',.4);
      var head=R(gx(.2),gy(1.18),f1(.6*c_K),f1(.58*c_Z),wh)+E(gx(.36),gy(1.06),3,2,'#F2A93B')+E(gx(.66),gy(1.08),2.4,1.6,'#3A3A3A')
        +Pa('M'+gx(.36)+' '+gy(.92)+' q1.2 -1.6 2.6 0 M'+gx(.57)+' '+gy(.92)+' q1.2 -1.6 2.6 0','','#2B1A10',.7)
        +Pa('M'+gx(.485)+' '+gy(.86)+' h1.1 l-.55 .7 Z','#F28CB1')+Pa('M'+gx(.47)+' '+gy(.835)+' q.5 .9 1.05 0 q.5 .9 1.05 0','','#2B1A10',.45)
        +E(gx(.35),gy(.84),1.6,.9,'#F6B6C6')+E(gx(.65),gy(.84),1.6,.9,'#F6B6C6')
        +Pa('M'+gx(.33)+' '+gy(.86)+' h-3.4 M'+gx(.33)+' '+gy(.84)+' l-3.2 .8 M'+gx(.67)+' '+gy(.86)+' h3.4 M'+gx(.67)+' '+gy(.84)+' l3.2 .8','','#9AA3AD',.3);
      var BP=[[.12,.18,.2],[.18,.3,.25],[.3,.44,.26],[.44,.56,.245],[.56,.62,.21]], HP=[[.62,.67,.19],[.67,.75,.245],[.75,.86,.27],[.86,.97,.27],[.97,1.05,.245],[1.05,1.11,.19],[1.11,1.15,.11]];
      return [c_sh(.5,.55,18,12),
        B(.1,.14,.9,.9,0,.12,'#C0392B',{t:'#D9483B',f:R(0,22,100,12,'#E0B84A'),rt:R(0,22,100,12,'#E0B84A'),tp:c_tp(.1,.14,R(1.6,1.6,28.8,28.8,'none',2,'#E0B84A',.6)+nHeart(4,4,1.4,'#E0B84A')+nHeart(28,28,1.4,'#E0B84A'))}),
        O(.13,.87,.05,.035,'#E0B84A'),O(.87,.87,.05,.035,'#E0B84A'),O(.87,.17,.05,.035,'#E0B84A')
      ].concat(c_slices(.5,.32,.72,BP,wh,body),c_slices(.5,.3,.72,HP,wh,head),[
        W(.3,.4,.44,.56,1.08,1.28,wh,'y'),W(.56,.4,.7,.56,1.08,1.28,wh,'y'),W(.33,.54,.41,.58,1.1,1.23,'#F6B6C6','y'),W(.59,.54,.67,.58,1.1,1.23,'#F6B6C6','y'),
        B(.78,.48,.9,.62,.6,.98,wh,{f:c_face(.12,.38,function(w){ return E(w/2,14,f1(w*.3),7,'#F6B6C6')+Pa('M'+f1(w*.2)+' 3 V12 M'+f1(w*.5)+' 1 V10 M'+f1(w*.8)+' 3 V12','','#E0D6CC',1.4); })}),O(.84,.55,1.02,.065,wh)]); }},
    {id:'c_dino',n:'恐龍化石',cat:'裝飾',w:2,h:1,c:2000,u:40,nw:1,m:function(){ var bn='#EFE4CC', vt=Pa('M12 0 V100 M37 0 V100 M62 0 V100 M87 0 V100','','#B8AC90',6);
      var skull=c_face(.35,.3,function(w){ return R(0,0,w,100,bn)+E(w*.36,38,13,15,'#5A4636')+E(w*.6,52,11,9,'#8A7A60')+E(w*.88,34,6,5,'#5A4636')+Pa('M8 22 Q'+f1(w*.4)+' 6 '+f1(w-6)+' 24','','#C9BC9E',3)
        +Pa('M'+f1(w*.15)+' 100 '+[0,1,2,3,4,5,6,7].map(function(i){ return 'l'+f1(w*.045)+' -14 l'+f1(w*.045)+' 14'; }).join(' '),'#FFFFFF','#B8AC90',1.2); });
      var jaw=c_face(.28,.08,function(w){ return R(0,0,w,100,bn)+Pa('M10 0 '+[0,1,2,3,4,5,6,7,8].map(function(){ return 'l'+f1(w*.05)+' 50 l'+f1(w*.05)+' -50'; }).join(' '),'#FFFFFF','#B8AC90',3); });
      var s=[c_sh(1,.55,40,15),
        B(.05,.2,1.95,.8,0,.12,'#5A4636',{f:c_face(1.9,.12,function(w){ return R(w/2-170,16,340,68,'#E0B84A',8,'#8A6A2A',3)+Tx(w/2,66,'暴龍化石 T-REX','42','#3B2A1C',' font-weight="800"'); }),rt:c_grain(100,100,'#2A1A10',1)}),
        B(.1,.25,1.9,.75,.12,.16,'#D9C9A0',{tp:c_tp(.1,.25,nDots(72,20,22,4,['#B8A47A','#C9B68A','#A8946A'],.7)+Pa('M58 14 l2 -3 M60 14 l0 -3.4 M62 14 l-2 -3','','#A8946A',.6))}),
        Y(.7,.5,.015,.16,.7,'#8E9AA6'),Y(1.3,.5,.015,.16,.62,'#8E9AA6'),
        B(.88,.4,1.04,.5,.16,.22,bn),B(.92,.43,1.0,.47,.22,.55,bn),B(.9,.43,1.02,.47,.55,.88,bn),
        B(1.0,.5,1.18,.6,.16,.22,bn),B(1.04,.53,1.12,.57,.22,.55,bn),B(1.02,.53,1.14,.57,.55,.88,bn),
        B(.1,.47,.35,.53,.42,.5,bn,{f:vt}),B(.33,.47,.58,.53,.55,.64,bn,{f:vt}),B(.56,.47,.8,.53,.68,.79,bn,{f:vt}),B(.78,.47,1.02,.53,.8,.92,bn,{f:vt}),
        B(.9,.44,1.08,.56,.85,1.0,bn,{f:Pa('M10 20 Q50 100 90 20','','#B8AC90',8)})];
      [[1.06,.27],[1.15,.32],[1.24,.34],[1.33,.3],[1.42,.22]].forEach(function(r){ s.push(B(r[0],.45,r[0]+.035,.55,.95-r[1],.95,bn)); });
      s.push(B(1.0,.47,1.55,.53,.95,1.05,bn,{f:Pa('M8 0 V100 M22 0 V100 M36 0 V100 M50 0 V100 M64 0 V100 M78 0 V100 M92 0 V100','','#B8AC90',3)}),
        B(1.02,.48,1.53,.52,1.05,1.11,bn,{f:Pa('M0 100 '+[0,1,2,3,4,5,6].map(function(){ return 'l7 -90 l7 90'; }).join(' '),'','#B8AC90',3)}),
        B(1.48,.44,1.52,.46,.8,.98,bn),B(1.5,.47,1.64,.53,1.0,1.2,bn,{f:vt}),
        B(1.62,.46,1.9,.54,1.04,1.12,bn,{f:jaw}),B(1.6,.45,1.95,.55,1.12,1.42,bn,{f:skull}));
      return s; }},
    {id:'c_horse',n:'駿馬銅雕',cat:'裝飾',w:1,h:1,c:1800,u:30,nw:1,m:function(){ var br='#8E5E2E', hf='#3A2A1A', gx=c_gx, gy=c_gy;
      var art=R(gx(.2),gy(1.45),f1(.8*c_K),f1(.8*c_Z),br)+E(gx(.36),gy(.85),3.2,2.6,'none','#C08A4E',.7)+E(gx(.7),gy(.86),2.6,2.2,'none','#C08A4E',.7)
        +Pa('M'+gx(.4)+' '+gy(.75)+' Q'+gx(.53)+' '+gy(.72)+' '+gx(.66)+' '+gy(.76),'','#6E4520',.7)+Pa('M'+gx(.32)+' '+gy(.93)+' Q'+gx(.5)+' '+gy(.9)+' '+gx(.68)+' '+gy(.95),'','#C08A4E',.6)
        +Pa('M'+gx(.67)+' '+gy(.97)+' Q'+gx(.74)+' '+gy(1.18)+' '+gx(.82)+' '+gy(1.34),'','#5E3A1A',1.8)
        +C(gx(.86),gy(1.26),.6,'#2B1A0A')+C(gx(.945),gy(1.15),.45,'#2B1A0A')+Pa('M'+gx(.9)+' '+gy(1.12)+' h2','','#5E3A1A',.4)+Pa('M'+gx(.8)+' '+gy(1.2)+' q3 -1 5 1','','#C08A4E',.5);
      var P=[[.72,.76,.34,.68],[.76,.82,.29,.74],[.82,.9,.27,.77],[.9,.95,.29,.76],[.95,1.02,.66,.82],[1.02,1.1,.7,.84],[1.1,1.17,.74,.97],[1.17,1.24,.76,.95],[1.24,1.3,.78,.9],[1.3,1.36,.8,.87],[1.36,1.42,.81,.85]];
      return [c_sh(.5,.55,18,12),
        B(.1,.1,.9,.9,0,.08,'#2B2F36'),
        B(.16,.16,.84,.84,.08,.34,'#3A3F47',{f:c_face(.68,.26,function(w){ return Pa('M0 30 q30 10 60 -6 t70 20 M20 100 q20 -40 70 -50','','#5A6070',1.6)+R(w/2-40,34,80,32,'#E0B84A',4,'#8A6A2A',2)+Tx(w/2,57,'駿馬','18','#3B2A1C',' font-weight="800"'); }),rt:c_face(.68,.26,function(w){ return Pa('M0 60 q40 -30 90 -10 t80 -20','','#5A6070',1.6); })}),
        B(.12,.12,.88,.88,.34,.4,'#2B2F36'),B(.22,.36,.84,.64,.4,.43,'#6E4A26'),
        B(.3,.45,.35,.49,.43,.47,hf),B(.33,.51,.38,.55,.43,.47,hf),B(.66,.45,.7,.49,.43,.47,hf),
        B(.3,.45,.35,.49,.47,.74,br),B(.33,.51,.38,.55,.47,.74,br),B(.66,.45,.7,.49,.47,.74,br),
        B(.68,.51,.72,.55,.62,.74,br),B(.72,.51,.8,.55,.58,.63,br),B(.8,.51,.83,.55,.57,.63,hf),
        B(.17,.47,.26,.53,.5,.88,'#5E3A1A',{f:Pa('M30 0 q-20 50 10 100 M60 0 q-20 50 10 100','','#8E5E2E',5)})
      ].concat(c_slab(.44,.56,P,br,art)); }},
    {id:'c_armor',n:'騎士盔甲',cat:'裝飾',w:1,h:1,c:2400,u:50,nw:1,m:function(){ var s='#B8C0C8', d='#8E9AA6', l='#D5DAE0', gp='#4A505A';
      // 兩條腿畫成同一塊（中間的縫畫在面上），上面的頭盔、羽飾才會蓋到每一塊，轉到哪個方向前後都不會亂
      var lames=function(n){ var o='', k; for(k=1;k<n;k++) o+=Ln(0,f1(k*100/n),100,f1(k*100/n),d,3); return o+C(12,20,4,d)+C(88,20,4,d); };
      var two=function(fw,fh,fn){ return c_face(fw,fh,function(w){ var m=w/2, a=fn(m-4,0), b=fn(m-4,m+4); return a+b+R(f1(m-4),0,8,100,gp); }); };
      var str=function(fw,fh){ return c_face(fw,fh,function(w){ return R(8,20,w-16,60,'none',6,'#6B4426',3)+C(w/2,50,4,'#C9A227'); }); };
      return [c_sh(.5,.55,17,12),
        B(.15,.2,.85,.8,0,.08,'#5A3F2A',{f:c_face(.7,.08,function(w){ return R(w/2-90,14,180,72,'#E0B84A',8)+Tx(w/2,72,'KNIGHT','56','#3B2A1C',' font-weight="800"'); }),rt:c_grain(100,100,'#2A1A10',1)}),
        B(.3,.36,.7,.58,.08,.14,s,{f:two(.4,.06,function(ww,x){ return Pa('M'+f1(x+4)+' 30 H'+f1(x+ww-4)+' M'+f1(x+4)+' 60 H'+f1(x+ww-4),'',d,8); })}),
        B(.32,.4,.68,.54,.14,.52,s,{f:two(.36,.38,function(ww,x){ return R(f1(x),0,f1(ww),100,s)+Ln(f1(x+ww/2),0,f1(x+ww/2),100,l,4)+C(f1(x+ww*.2),8,2.4,d)+C(f1(x+ww*.8),8,2.4,d); })}),
        B(.31,.39,.69,.55,.52,.6,l,{f:two(.38,.08,function(ww,x){ return C(f1(x+ww/2),50,30,'none',d,8); })}),
        B(.32,.41,.68,.55,.6,.76,s,{f:two(.36,.16,function(ww,x){ return R(f1(x),0,f1(ww),100,s)+Ln(f1(x+6),50,f1(x+ww-6),50,d,4); })}),
        B(.3,.36,.7,.58,.76,.92,s,{f:lames(4)}),
        B(.26,.34,.3,.6,.92,1.36,s,{f:str(.04,.44)}),B(.3,.34,.7,.6,.92,1.36,s,{f:c_face(.4,.44,function(w){ var m=w/2; return Pa('M'+f1(m)+' 4 V96','',l,4)+Pa('M10 20 Q'+f1(m)+' 40 '+f1(w-10)+' 20','',d,2)+C(12,10,2.4,d)+C(f1(w-12),10,2.4,d)+C(12,90,2.4,d)+C(f1(w-12),90,2.4,d)
          +Pa('M'+f1(m-10)+' 52 h20 M'+f1(m)+' 42 v24','','#C9A227',3.4)+c_glint(f1(w*.18),28,16); })}),B(.7,.34,.74,.6,.92,1.36,s,{rt:str(.26,.44)}),
        B(.14,.36,.28,.58,1.18,1.36,s,{f:lames(4)}),B(.72,.36,.86,.58,1.18,1.36,s,{f:lames(4),rt:lames(4)}),
        B(.16,.42,.26,.54,.74,1.18,s,{f:C(50,45,22,l,d,3)}),B(.74,.42,.84,.54,.74,1.18,s,{f:C(50,45,22,l,d,3)}),
        B(.15,.41,.27,.56,.62,.74,d,{f:Pa('M20 30 H80 M20 55 H80','','#5A6070',5)}),B(.73,.41,.85,.56,.62,.74,d,{f:Pa('M20 30 H80 M20 55 H80','','#5A6070',5)}),
        B(.38,.4,.62,.56,1.36,1.42,'#9AA3AD'),
        Y(.5,.48,.14,1.42,1.72,s,l),O(.5,.48,1.74,.13,s),
        B(.4,.5,.6,.63,1.48,1.66,'#9AA3AD',{f:Pa('M10 30 H90 M10 46 H90','','#2B2F36',7)+Pa('M30 70 h6 M47 70 h6 M64 70 h6','','#2B2F36',6)}),
        O(.5,.44,1.92,.08,'#C0392B'),O(.5,.4,1.99,.075,'#D9483B'),
        B(.88,.46,.91,.5,.02,.62,'#E0E6EC'),B(.86,.44,.95,.52,.62,.66,'#C9A227'),B(.875,.465,.915,.495,.66,.76,'#5A3F2A'),O(.895,.48,.79,.03,'#C9A227')]; }},
    {id:'c_cuckoo',n:'咕咕鐘',cat:'裝飾',w:1,h:1,c:1400,u:30,act:'clock',nw:1,m:function(){ var wd='#8A5A3A', dk='#5A3F2A';
      var ped=c_face(.5,.77,function(w){ var m=w/2; return R(0,0,w,100,dk)+R(5,4,w-10,90,'none',3,'#3B2A1C',2)+R(14,10,w-28,70,'#2A1E16',3)+Ln(m,10,m,58,'#C9A227',2)+C(m,63,9,'#E0B84A','#8A6A2A',1.5)
        +R(14,10,w-28,70,'#BFE3F2',3,'','',' opacity=".18"')+c_glint(18,16,10)+R(0,88,w,12,'#3B2A1C')+Pa('M14 86 q'+f1(m-14)+' -8 '+f1(w-28)+' 0','','#7A4A2A',2); });
      var house=c_face(.64,.65,function(w){ var m=w/2, o=R(0,0,w,100,wd)+c_grain(w,100,'#3B2A1C',3)+R(m-12,5,24,24,dk,2)+R(m-9,8,18,20,'#2A1E16',1)+R(m+12,7,8,21,'#A8743F',1)
          +C(m,64,27,'#F7F1E3',dk,2.6)+C(m,64,23,'none','#C9A227',1), k;
        for(k=0;k<12;k++){ var a=k*Math.PI/6; o+=Ln(f1(m+19*Math.sin(a)),f1(64-19*Math.cos(a)),f1(m+22*Math.sin(a)),f1(64-22*Math.cos(a)),'#3B2A1C',k%3?1.2:2.6); }
        return o+Tx(m,52,'XII','6','#3B2A1C',' font-weight="700"')+Tx(m,82,'VI','6','#3B2A1C',' font-weight="700"')+Ln(m,64,m+8,58,'#2B1A10',2.4)+Ln(m,64,m-3,47,'#2B1A10',1.6)+C(m,64,2,'#2B1A10')
          +Pa('M6 30 q8 -10 16 0 q-8 6 -16 0 M'+f1(w-22)+' 30 q8 -10 16 0 q-8 6 -16 0','#6B4426')+Pa('M6 92 q8 -10 16 0 q-8 6 -16 0 M'+f1(w-22)+' 92 q8 -10 16 0 q-8 6 -16 0','#6B4426'); });
      var side=c_face(.46,.65,function(w){ return R(0,0,w,100,wd)+c_grain(w,100,'#3B2A1C',3)+R(w/2-12,28,24,30,'#BFE3F2',2,dk,2)+Ln(w/2,28,w/2,58,dk,1.5)+R(w/2-22,28,9,30,'#C0392B',1)+R(w/2+13,28,9,30,'#C0392B',1); });
      return [c_sh(.5,.6,16,10),
        B(.22,.27,.78,.75,0,.08,'#4A3322'),B(.25,.3,.75,.72,.08,.85,dk,{f:ped,rt:c_face(.42,.77,function(w){ return R(6,6,w-12,88,'none',3,'#3B2A1C',2); })}),
        B(.18,.26,.82,.72,.85,1.5,wd,{f:house,rt:side}),
        W(.12,.2,.88,.78,1.5,1.92,dk,'y'),B(.36,.78,.64,.8,1.52,1.7,'#6B4426',{f:c_face(.28,.18,function(w){ return Pa('M'+f1(w/2)+' 10 q-22 30 -40 70 M'+f1(w/2)+' 10 q22 30 40 70','','#3B2A1C',5)+C(w/2,60,8,'#3B2A1C'); })}),
        O(.5,.5,1.97,.045,'#6B4426'),
        B(.42,.72,.58,.8,1.33,1.36,dk),O(.5,.78,1.41,.05,'#E2C25A'),B(.49,.83,.51,.86,1.41,1.43,'#E2553F'),
        Y(.36,.78,.006,.3,.85,'#C9A227'),Y(.36,.78,.035,.12,.3,'#6B4426','#8A5A3A'),O(.36,.78,.11,.035,'#5A3A22'),
        Y(.64,.78,.006,.45,.85,'#C9A227'),Y(.64,.78,.035,.27,.45,'#6B4426','#8A5A3A'),O(.64,.78,.26,.035,'#5A3A22')]; }},
    {id:'c_alarm',n:'大鬧鐘',cat:'裝飾',w:1,h:1,c:600,act:'clock',nw:1,m:function(){ var rd='#D93A2B', gx=c_gx, gy=c_gy, cx=gx(.5), cy=gy(.66), k, tk='';
      for(k=0;k<12;k++){ var a=k*Math.PI/6, r0=k%3?8.2:7.4; tk+=Ln(f1(cx+r0*Math.sin(a)),f1(cy-r0*Math.cos(a)),f1(cx+9*Math.sin(a)),f1(cy-9*Math.cos(a)),'#2B2F36',k%3?.35:.7); }
      var art=R(gx(.12),gy(1.1),f1(.76*c_K),f1(.9*c_Z),rd)+C(cx,cy,11.4,'#E1E5EA','#9AA3AD',.6)+C(cx,cy,9.6,'#FFFDF5')+tk
        +Tx(cx,f1(cy-5.2),'12','2.6','#2B2F36',' font-weight="800"')+Tx(f1(cx+6.2),f1(cy+.9),'3','2.6','#2B2F36',' font-weight="800"')+Tx(cx,f1(cy+7),'6','2.6','#2B2F36',' font-weight="800"')+Tx(f1(cx-6.2),f1(cy+.9),'9','2.6','#2B2F36',' font-weight="800"')
        +Tx(cx,f1(cy+3.6),'WAKE UP','1.3','#C0392B',' font-weight="700"')+Ln(cx,cy,f1(cx+3.4),f1(cy-2.4),'#2B2F36',.9)+Ln(cx,cy,f1(cx-1),f1(cy-7),'#2B2F36',.6)+Ln(cx,cy,f1(cx+5.6),f1(cy+4),'#E2553F',.3)+C(cx,cy,.7,'#2B2F36')
        +Pa('M'+f1(cx-8.6)+' '+f1(cy-4.6)+' A9.8 9.8 0 0 1 '+f1(cx-3)+' '+f1(cy-9.3),'','#FFFFFF',.9,' opacity=".8"');
      var P=[[.255,.345,.156],[.345,.435,.253],[.435,.525,.305],[.525,.615,.332],[.615,.705,.34],[.705,.795,.332],[.795,.885,.305],[.885,.975,.253],[.975,1.065,.156]];
      return [c_sh(.5,.55,17,11),B(.3,.3,.7,.62,0,.05,'#9AA3AD',{f:R(6,0,24,100,'#3A3F47',3)+R(70,0,24,100,'#3A3F47',3)}),B(.38,.4,.62,.56,.05,.28,'#C9CED6',{f:Ln(50,0,50,100,'#E9EEF2',8)})]
        .concat(c_slices(.5,.4,.62,P,rd,art),[
        O(.3,.36,1.13,.1,'#E0B84A'),O(.7,.36,1.13,.1,'#E0B84A'),
        B(.4,.48,.43,.52,1.065,1.24,'#9AA3AD'),B(.57,.48,.6,.52,1.065,1.24,'#9AA3AD'),B(.4,.47,.6,.53,1.24,1.28,'#9AA3AD'),
        B(.49,.49,.51,.51,1.065,1.18,'#9AA3AD'),O(.5,.5,1.2,.03,'#C9CED6')]); }},
    {id:'c_sundial',n:'日晷',cat:'裝飾',w:1,h:1,c:900,act:'clock',nw:1,m:function(){ var st='#C2BBAD', k, ln='', nm='';
      for(k=0;k<13;k++){ var a=Math.PI*(1+k/12); ln+=Ln(20,20,f1(20+9.5*Math.cos(a)),f1(20+9.5*Math.sin(a)),'#8A6A2A',.35); }
      [['XII',-90],['IX',-135],['III',-45],['VI',180],['VI',0]].forEach(function(q){ var a=q[1]*Math.PI/180; nm+=Tx(f1(20+10.4*Math.cos(a)),f1(20.6+10.4*Math.sin(a)),q[0],'1.7','#5A3A22',' font-weight="800"'); });
      var dial=C(20,20,11.6,'#C9A227','#8A6A2A',.6)+C(20,20,9.6,'none','#8A6A2A',.4)+ln+nm+Pa('M20 20 L28 13 L29 14.6 Z','#2B1A10','','',' opacity=".35"')+Tx(20,31.2,'N','1.8','#5A3A22',' font-weight="800"');
      return [c_sh(.5,.55,18,12),
        B(.08,.08,.92,.92,0,.07,'#A49C8E',{f:Pa('M10 40 q15 -10 30 0 M60 60 q15 -8 30 0','','#8A8378',4)}),B(.16,.16,.84,.84,.07,.14,'#B5AE9F'),
        Y(.5,.5,.17,.14,.2,st),Y(.5,.5,.12,.2,.26,st),Y(.5,.5,.14,.26,.31,'#CFC8BA'),Y(.5,.5,.1,.31,.52,st),Y(.5,.5,.13,.52,.57,'#CFC8BA'),Y(.5,.5,.17,.57,.62,st),
        B(.2,.2,.8,.8,.62,.7,'#B5AE9F',{tp:dial,f:c_face(.6,.08,function(w){ return Tx(w/2,74,'光陰似箭','60','#7A746C',' font-weight="800" letter-spacing="10"'); })}),
        W(.485,.3,.515,.64,.7,.98,'#8A6A2A','x'),
        O(.73,.28,.765,.04,'#9AA3AD'),O(.765,.25,.81,.026,'#9AA3AD'),
        O(.11,.89,.1,.05,'#7AC27A'),O(.15,.9,.15,.02,'#F2C14E'),O(.89,.11,.1,.05,'#6BAF5B')]; }},
    {id:'c_crystal',n:'水晶球',cat:'裝飾',w:1,h:1,c:1300,u:30,nw:1,m:function(){ var cl='#5B2A6E';
      var cloth=function(fw){ return c_face(fw,.5,function(w){ var o=R(0,0,w,100,cl), k; for(k=1;k<6;k++) o+=Ln(f1(k*w/6),0,f1(k*w/6),90,'#4A2058',2.4);
        for(k=0;k<6;k++) o+=star(f1((k+.5)*w/6),f1(30+(k%2)*24),4.4,'#E0B84A'); o+=Pa('M'+f1(w*.5-6)+' 18 a8 8 0 1 0 8 12 a6 6 0 1 1 -8 -12 Z','#F2D27A');
        for(k=0;k<12;k++) o+=C(f1((k+.5)*w/12),92,f1(w/24),'#E0B84A'); return o+R(0,84,w,4,'#E0B84A'); }); };
      var tp=R(3.2,3.2,33.6,33.6,'#6E3585')+R(4.4,4.4,31.2,31.2,'none',0,'#E0B84A',.5)
        +'<g transform="rotate(-18 9 30)">'+R(6,25,5,8,'#F7F1E3',.6,'#C9A227',.3)+star(8.5,29,1.6,'#8064A2')+'</g>'+R(12,26,5,8,'#F7F1E3',.6,'#C9A227',.3)+C(14.5,30,1.4,'#F2C14E')+'<g transform="rotate(16 20 30)">'+R(18,25,5,8,'#2D3B6E',.6,'#C9A227',.3)+star(20.5,29,1.6,'#F7F1E3')+'</g>';
      return [c_sh(.5,.55,18,12),
        B(.08,.08,.92,.92,0,.5,cl,{f:cloth(.84),rt:cloth(.84),tp:tp}),
        Y(.5,.46,.14,.5,.56,'#C9A227','#E0B84A'),Y(.5,.46,.08,.56,.62,'#B8873F'),Y(.5,.46,.12,.62,.66,'#E0B84A','#F2D27A'),
        O(.5,.46,.97,.25,'#BFD9F5'),O(.47,.43,.95,.12,'#D9C8FF'),O(.44,.4,1.1,.025,'#FFFFFF'),
        Y(.82,.8,.07,.5,.52,'#C9A227','#E0B84A'),Y(.82,.8,.04,.52,.68,'#F7F4EE','#FFF8E8'),O(.82,.8,.72,.04,'#FFE9A8'),O(.82,.8,.73,.022,'#F2A93B')]; }},
    {id:'c_windchime',n:'風鈴架',cat:'裝飾',w:1,h:1,c:700,nw:1,m:function(){ var wd='#7A5A3D', s, k, TC=['#D5DAE0','#9FD6F0','#F6B6C6','#B6E39B','#F6E27A'], TL=[.32,.4,.48,.36,.44];
      s=[c_sh(.5,.55,18,10),
        B(.08,.3,.4,.7,0,.06,'#5A3F2A',{f:c_grain(100,100,'#2A1A10',1)}),B(.2,.45,.28,.55,.06,1.95,wd,{f:Pa('M35 0 V100 M68 0 V100','','#5A3F2A',3,' opacity=".45"')}),
        B(.28,.46,.92,.54,1.86,1.93,wd),O(.24,.5,1.99,.04,'#C9A227'),O(.94,.5,1.895,.03,'#C9A227'),
        Y(.72,.5,.006,1.62,1.86,'#5B4636'),Y(.72,.5,.11,1.58,1.62,'#8A5A3A','#A8743F'),
        Y(.72,.5,.004,1.27,1.58,'#5B4636'),Y(.72,.5,.045,1.24,1.27,'#8A5A3A','#A8743F'),Y(.72,.5,.004,1.16,1.24,'#5B4636'),
        B(.68,.495,.76,.505,.86,1.16,'#F7E3B0',{f:c_face(.08,.3,function(w){ return Tx(w/2,48,'風','42','#C0392B',' font-weight="800"')+Tx(w/2,86,'鈴','42','#C0392B',' font-weight="800"'); })}),
        Y(.45,.5,.006,1.64,1.86,'#5B4636'),Y(.45,.5,.09,1.46,1.52,'#BFE3F2','#4F7F98'),Y(.45,.5,.08,1.52,1.6,'#CFEAF5'),Y(.45,.5,.05,1.6,1.64,'#CFEAF5','#E3F4FA'),
        O(.46,.585,1.55,.018,'#E2553F'),O(.41,.575,1.5,.016,'#F28C28'),
        Y(.45,.5,.004,1.2,1.46,'#5B4636'),B(.42,.495,.48,.505,.94,1.2,'#F6B6C6',{f:c_face(.06,.26,function(w){ return Tx(w/2,60,'涼','40','#8B2E2A',' font-weight="800"'); })}),
        Y(.24,.6,.06,.06,.14,'#C97A5A','#6B4426'),O(.24,.6,.2,.06,'#6BAF5B')];
      for(k=0;k<5;k++){ var a=k*1.2566; s.push(Y(Math.round((.72+.075*Math.cos(a))*1000)/1000,Math.round((.5+.075*Math.sin(a))*1000)/1000,.017,1.58-TL[k],1.58,TC[k],'#F7F4EE')); }
      return s; }},
    {id:'c_ship',n:'帆船模型',cat:'裝飾',w:2,h:1,c:1700,u:30,nw:1,m:function(){ var hl='#8A4E36', dk='#5A3A22', sl='#F7F1E3', gd='#C9A227';
      var sail=function(fw,fh,cross){ return c_face(fw,fh,function(w){ return R(0,0,w,100,sl)+Pa('M0 30 Q'+f1(w/2)+' 44 '+f1(w)+' 30 M0 62 Q'+f1(w/2)+' 76 '+f1(w)+' 62','','#E0D6BE',2)+R(0,0,w,5,'#D9CBA8')+(cross?R(f1(w/2-4),14,8,72,'#C0392B')+R(f1(w*.2),40,f1(w*.6),8,'#C0392B'):''); }); };
      return [c_sh(1,.55,40,14),
        B(.2,.3,1.8,.7,0,.1,dk,{f:c_face(1.6,.1,function(w){ return c_grain(w,100,'#2A1A10',1)+R(w/2-160,14,320,72,'#E0B84A',8)+Tx(w/2,68,'帆船 1:100','46','#3B2A1C',' font-weight="800"'); }),rt:c_grain(100,100,'#2A1A10',1)}),
        B(.55,.34,.65,.4,.1,.36,gd),B(.55,.6,.65,.66,.1,.36,gd),B(1.35,.34,1.45,.4,.1,.36,gd),B(1.35,.6,1.45,.66,.1,.36,gd),
        B(.45,.46,1.55,.54,.2,.3,dk),
        B(.32,.42,1.68,.58,.3,.42,'#7A4A2A',{f:Pa('M0 33 H100 M0 66 H100','','#5A3A22',2)}),
        B(.2,.4,1.8,.6,.42,.58,hl,{f:c_face(1.6,.16,function(w){ var o=R(0,0,w,100,hl)+R(0,18,w,10,gd)+R(0,78,w,8,'#5A3A22'), k; for(k=0;k<10;k++) o+=R(f1(140+k*(w-280)/9),40,22,22,'#2B1A10',2,gd,2); return o; }),rt:c_face(.2,.16,function(w){ return R(0,18,w,10,gd)+C(w/2,55,14,gd); })}),
        B(.2,.4,.55,.6,.58,.78,hl,{f:c_face(.35,.2,function(w){ var o=R(0,0,w,100,hl)+R(0,0,w,10,gd), k; for(k=0;k<4;k++) o+=R(f1(14+k*(w-28)/4),30,f1((w-28)/4-8),36,'#F2D27A',3,gd,2); return o; })}),
        O(.22,.5,.84,.03,'#F2C14E'),
        B(1.5,.4,1.8,.6,.58,.66,hl,{f:R(0,0,100,20,gd)}),B(1.8,.48,1.98,.52,.62,.66,dk),
        Y(.75,.5,.022,.78,1.7,dk),Y(1.1,.5,.025,.58,2.02,dk),Y(1.45,.5,.022,.66,1.8,dk),
        B(.58,.49,.86,.51,.95,1.28,sl,{f:sail(.28,.33)}),
        B(.9,.49,1.28,.51,.82,1.34,sl,{f:sail(.38,.52,1)}),B(.96,.49,1.24,.51,1.42,1.84,sl,{f:sail(.28,.42)}),
        B(1.29,.49,1.61,.51,.82,1.24,sl,{f:sail(.32,.42)}),B(1.33,.49,1.57,.51,1.3,1.66,sl,{f:sail(.24,.36)}),
        W(1.62,.49,1.95,.51,.66,1.4,sl,'y'),
        B(1.1,.49,1.2,.51,1.94,2.0,'#C0392B'),B(.75,.49,.83,.51,1.64,1.69,'#C0392B'),B(1.45,.49,1.53,.51,1.74,1.79,'#C0392B')]; }},
    {id:'c_starjar',n:'許願星星罐',cat:'裝飾',w:1,h:1,c:450,nw:1,m:function(){ var gl='#E3F1F7', CS=['#F2C14E','#F6B6C6','#9FD6F0','#B6E39B','#E2553F','#D7C3F0','#F28C28'];
      var stars=function(fw,fh,top){ return c_face(fw,fh,function(w){ var o=R(0,0,w,100,gl), s=11, k;
        for(k=0;k<46;k++){ s=(s*9301+49297)%233280; var x=4+s/233280*(w-8); s=(s*9301+49297)%233280; var y=top+s/233280*(96-top); o+=star(f1(x),f1(y),4.6,CS[k%7]); }
        return o+R(f1(w*.1),6,3,88,'#FFFFFF',1.5,'','',' opacity=".55"')+c_glint(f1(w*.2),10,12); }); };
      var fl=star(5,35,1.8,'#F2C14E')+star(9,37.5,1.5,'#F6B6C6')+star(33,36,1.7,'#9FD6F0')+star(36.5,31,1.4,'#E2553F')+star(35,7,1.5,'#B6E39B')+'<g transform="rotate(-20 5 28)">'+R(2,27,7,1.4,'#F6B6C6',.4)+'</g>'+'<g transform="rotate(25 34 25)">'+R(31,24,7,1.4,'#F2C14E',.4)+'</g>';
      return [c_sh(.5,.56,17,11),F(fl),
        B(.24,.28,.76,.8,0,.72,gl,{f:stars(.52,.72,22),rt:stars(.52,.72,24)}),
        B(.28,.32,.72,.76,.72,.8,gl,{f:stars(.44,.08,60)}),
        B(.34,.38,.66,.7,.8,.86,'#D5EAF2'),B(.335,.375,.665,.705,.81,.84,'#E2553F'),
        Y(.5,.54,.15,.86,.98,'#C8955A','#D9AA70'),
        B(.44,.705,.56,.73,.79,.87,'#E2553F',{f:Pa('M50 50 L8 12 V88 Z M50 50 L92 12 V88 Z','#C0392B')+C(50,50,10,'#C0392B')}),
        B(.58,.8,.7,.82,.48,.66,'#FFF8E0',{f:c_face(.12,.18,function(w){ return C(w/2,14,6,'none','#C9A227',3)+Tx(w/2,72,'願','44','#C0392B',' font-weight="800"'); })}),
        B(.78,.1,.94,.26,0,.24,gl,{f:star(30,60,14,'#F6B6C6')+star(70,40,12,'#F2C14E')+star(60,80,10,'#9FD6F0'),rt:star(50,60,14,'#F6B6C6')}),Y(.86,.18,.065,.24,.28,'#F28CB1','#F6B6C6')]; }},
    {id:'c_butterfly',n:'蝴蝶標本框',cat:'裝飾',w:1,h:1,c:800,nw:1,m:function(){ var wd='#7A5A3D', fr='#5A3F2A';
      var bf=function(x,y,s,c1,c2){ var o='', d; [1,-1].forEach(function(k){ d=k;
          o+=Pa('M'+f1(x)+' '+f1(y)+' Q'+f1(x-12*s*d)+' '+f1(y-14*s)+' '+f1(x-15*s*d)+' '+f1(y-3*s)+' Q'+f1(x-8*s*d)+' '+f1(y+1*s)+' '+f1(x)+' '+f1(y)+' Z',c1,shade(c1,.6),.5)
            +Pa('M'+f1(x)+' '+f1(y)+' Q'+f1(x-11*s*d)+' '+f1(y+2*s)+' '+f1(x-9*s*d)+' '+f1(y+10*s)+' Q'+f1(x-3*s*d)+' '+f1(y+10*s)+' '+f1(x)+' '+f1(y)+' Z',c2,shade(c2,.6),.5)
            +C(f1(x-11*s*d),f1(y-6*s),f1(1.4*s),'#FFFFFF'); });
        return o+R(f1(x-.8*s),f1(y-6*s),f1(1.6*s),f1(12*s),'#2B1A10',f1(.8*s))+Pa('M'+f1(x)+' '+f1(y-6*s)+' q'+f1(-2*s)+' '+f1(-4*s)+' '+f1(-4*s)+' '+f1(-5*s)+' M'+f1(x)+' '+f1(y-6*s)+' q'+f1(2*s)+' '+f1(-4*s)+' '+f1(4*s)+' '+f1(-5*s),'','#2B1A10',.6)+C(f1(x),f1(y-7*s),.9,'#C0392B'); };
      var art=c_face(.72,1.0,function(w){ var m=w/2; return R(0,0,w,100,fr)+R(5,5,w-10,90,'#C9A227')+R(7,7,w-14,86,'#F4ECD8')
        +bf(m,30,1.5,'#2F7FD6','#1E5AA8')+bf(f1(w*.28),62,1,'#F28C28','#D9661A')+bf(f1(w*.72),62,1,'#F2D23E','#2B2F36')+bf(m,84,.7,'#F28CB1','#D9609A')
        +R(f1(m-9),44,18,3.4,'#FFFFFF',.5)+R(f1(w*.28-7),73,14,3,'#FFFFFF',.5)+R(f1(w*.72-7),73,14,3,'#FFFFFF',.5)+c_glint(12,12,14)+Ln(12,92,f1(w-10),18,'#FFFFFF',1,' opacity=".35"'); });
      return [c_sh(.5,.56,18,12),
        B(.08,.24,.92,.86,0,.42,wd,{f:c_face(.84,.42,function(w){ return R(8,8,w-16,38,'none',4,'#4A3322',3)+R(8,54,w-16,38,'none',4,'#4A3322',3)+R(w/2-20,20,40,14,'#F7F1E3',2,'#C9A227',2)+R(w/2-20,66,40,14,'#F7F1E3',2,'#C9A227',2)+C(w/2,40,4,'#E0B84A')+C(w/2,86,4,'#E0B84A'); }),rt:c_face(.62,.42,function(w){ return R(8,8,w-16,84,'none',4,'#4A3322',3); })}),
        B(.46,.3,.54,.4,.42,1.1,fr),
        B(.14,.4,.86,.52,.42,1.42,fr,{f:art,rt:c_face(.12,1.0,function(w){ return R(0,0,w,100,fr)+Ln(w/2,0,w/2,100,'#C9A227',2); })}),
        B(.5,.66,.64,.7,.42,.44,'#3B2A1C'),Y(.72,.68,.08,.42,.445,'#C9A227','#DDF3FB'),
        B(.18,.62,.36,.78,.42,.45,'#F7F1E3',{tp:c_tp(.18,.62,R(.8,.8,5.6,4.8,'none',.5,'#C9A227',.3)+Ln(1.5,2.4,6,2.4,'#9AA3AD',.3)+Ln(1.5,3.6,5,3.6,'#9AA3AD',.3))})]; }},
    {id:'c_robot',n:'鐵皮機器人',cat:'裝飾',w:1,h:1,c:900,nw:1,m:function(){ var rd='#C0392B', mt='#9AA3AD', dk='#3A3F47', jn='#7E8890';
      // 兩隻腳、兩條腿各畫成一塊（縫畫在面上），天線才蓋得到每一塊
      var rib=Pa('M0 25 H100 M0 50 H100 M0 75 H100','','#7E8890',4);
      var gear=Pa('M34 30 l1 -2 l1.6 .6 l.2 2 Z M30 34 l-2 -1 l.6 -1.6 l2 -.2 Z','#9AA3AD')+C(32,32,2.4,'none','#9AA3AD',.9)+C(32,32,.8,'#9AA3AD');
      return [c_sh(.5,.55,17,12),F(gear),
        B(.26,.3,.74,.66,0,.08,dk,{f:R(42,0,16,100,'#1E1F24')+Pa('M6 50 H38 M62 50 H94','','#2B2F36',10),tp:c_tp(.26,.3,R(8.8,0,1.6,14.4,'#1E1F24'))}),
        B(.3,.38,.7,.58,.08,.42,mt,{f:R(40,0,20,100,'#4A505A')+Pa('M0 25 H40 M0 50 H40 M0 75 H40 M60 25 H100 M60 50 H100 M60 75 H100','','#7E8890',4),rt:rib}),
        B(.28,.34,.72,.62,.42,.48,jn),
        B(.22,.32,.28,.66,.48,1.02,rd,{f:C(50,10,9,'#F2C14E')+C(50,90,9,'#F2C14E')}),
        B(.28,.32,.72,.66,.48,1.02,rd,{f:c_face(.44,.54,function(w){ var m=w/2; return R(8,8,w-16,58,'#D5DAE0',4,'#7E8890',2)+C(m-16,24,6,'#F2C14E','#7E8890',1.2)+C(m,24,6,'#7AC27A','#7E8890',1.2)+C(m+16,24,6,'#5BC0EB','#7E8890',1.2)
          +C(m-14,48,7,'#FFFFFF','#2B2F36',1.5)+Ln(m-14,48,m-10,43,'#E2553F',1.6)+C(m+14,48,7,'#FFFFFF','#2B2F36',1.5)+Ln(m+14,48,m+18,52,'#E2553F',1.6)
          +Pa('M'+f1(m-18)+' 76 H'+f1(m+18)+' M'+f1(m-18)+' 82 H'+f1(m+18)+' M'+f1(m-18)+' 88 H'+f1(m+18),'','#7A1F18',2.4); })}),
        B(.72,.32,.78,.66,.48,1.02,rd,{f:C(50,10,9,'#F2C14E')+C(50,90,9,'#F2C14E'),rt:c_face(.34,.54,function(w){ return Pa('M14 30 H'+f1(w-14)+' M14 40 H'+f1(w-14)+' M14 50 H'+f1(w-14),'','#7A1F18',3)+C(8,8,2,'#F2C14E')+C(f1(w-8),8,2,'#F2C14E')+C(8,92,2,'#F2C14E')+C(f1(w-8),92,2,'#F2C14E')+R(w/2-10,64,20,20,'#C9A227',3); })}),
        B(.12,.42,.22,.56,.6,.98,mt,{f:rib}),B(.78,.42,.88,.56,.6,.98,mt,{f:rib,rt:rib}),
        B(.11,.4,.22,.58,.5,.6,dk,{f:R(40,40,20,60,'#1E1F24')}),B(.78,.4,.89,.58,.5,.6,dk,{f:R(40,40,20,60,'#1E1F24'),rt:R(40,40,20,60,'#1E1F24')}),
        B(.42,.42,.58,.56,1.02,1.08,jn),
        B(.28,.34,.72,.64,1.08,1.42,mt,{f:c_face(.44,.34,function(w){ var m=w/2; return C(m-22,40,15,'#E1E5EA','#5A6070',2)+C(m-22,40,10,'#F2C14E')+C(m-20,40,4.6,'#2B2F36')+C(m+22,40,15,'#E1E5EA','#5A6070',2)+C(m+22,40,10,'#F2C14E')+C(m+24,40,4.6,'#2B2F36')
          +R(m-20,68,40,16,'#2B2F36',3)+Pa('M'+f1(m-12)+' 68 V84 M'+f1(m-4)+' 68 V84 M'+f1(m+4)+' 68 V84 M'+f1(m+12)+' 68 V84','','#9AA3AD',1.6)+C(m-38,72,4,'#F28CB1')+C(m+38,72,4,'#F28CB1'); }),rt:c_face(.3,.34,function(w){ return C(w/2,50,14,'#C9CED6','#5A6070',2)+C(w/2,50,5,'#5A6070'); })}),
        B(.24,.44,.28,.54,1.18,1.32,rd),B(.72,.44,.76,.54,1.18,1.32,rd),
        Y(.5,.49,.012,1.42,1.6,jn),O(.5,.49,1.64,.035,'#F2C14E')]; }},
    {id:'c_oldphone',n:'古董電話',cat:'裝飾',w:1,h:1,c:1000,nw:1,m:function(){ var rd='#B83A32', wd='#8A5A3A', gr=c_grain(100,100,'#2A1A10',1);
      var dial=c_face(.38,.18,function(w){ var m=w/2, o=C(m,50,44,'#F7F1E3','#8A6A2A',3), k; for(k=0;k<10;k++){ var a=(-60+k*28)*Math.PI/180; o+=C(f1(m+30*Math.cos(a)),f1(50+30*Math.sin(a)),6.4,'#2B1A10'); }
        return R(0,0,w,100,rd)+o+C(m,50,13,'#FFFFFF','#8A6A2A',2)+Tx(m,55,'☎','14','#B83A32')+Pa('M'+f1(m+40)+' 74 l8 8','','#C9A227',4)+R(0,92,w,8,'#C9A227'); });
      var doily=c_tp(.24,.18,C(10.4,13,10,'#FFFDF5')+C(10.4,13,9,'none','#E8DCC8',.6,' stroke-dasharray="1 1"')+C(10.4,13,5.5,'none','#E8DCC8',.5));
      return [c_sh(.5,.56,17,12)].concat(legs(.14,.22,.86,.78,.62,'#6B4426',.06),[
        B(.2,.22,.8,.78,.2,.24,wd),
        B(.28,.3,.7,.7,.24,.33,'#F2C14E',{f:c_face(.42,.09,function(w){ return Tx(w/2,74,'電話簿','64','#5A3A22',' font-weight="800"'); }),rt:Pa('M0 30 H100 M0 50 H100 M0 70 H100','','#FFFFFF',4)}),
        B(.12,.18,.24,.82,.62,.68,wd,{f:gr}),B(.24,.18,.76,.82,.62,.68,wd,{f:gr,tp:doily}),B(.76,.18,.88,.82,.62,.68,wd,{f:gr,rt:gr}),
        B(.28,.34,.72,.66,.68,.76,rd,{f:R(0,40,100,10,'#C9A227')}),
        B(.31,.37,.69,.63,.76,.94,rd,{f:dial,rt:c_face(.26,.18,function(w){ return Pa('M'+f1(w*.8)+' 10 q-6 6 0 12 q6 6 0 12 q-6 6 0 12 q6 6 0 12 q-6 6 0 12 q6 6 0 12 q-6 6 0 12','','#2B1A10',2.4); })}),
        B(.33,.42,.67,.58,.94,.97,rd),B(.34,.47,.38,.53,.97,1.0,rd),B(.62,.47,.66,.53,.97,1.0,rd),
        B(.24,.44,.36,.56,.98,1.04,rd,{f:C(50,50,26,'#8A2A24')}),B(.64,.44,.76,.56,.98,1.04,rd,{f:C(50,50,26,'#8A2A24')}),B(.3,.465,.7,.535,1.02,1.06,rd),
        B(.26,.7,.42,.8,.68,.69,'#FFFFFF',{tp:c_tp(.26,.7,Ln(1,1.4,5.4,1.4,'#BFD4EA',.35)+Ln(1,2.6,5.4,2.6,'#BFD4EA',.35)+Tx(3.2,3.6,'0912','1.4','#2D5B8C'))})]); }},
    {id:'c_shell',n:'貝殼標本',cat:'裝飾',w:1,h:1,c:550,nw:1,m:function(){ var wd='#8A5A3A', gr=c_grain(100,100,'#2A1A10',2);
      var tp=R(5,9.6,29.6,24.8,'#F2E3BE',1)+'<g transform="translate(5 9.6)">'+nDots(29.6,24.8,30,6,['#E0CC9E','#D9C08A','#FFFFFF'],.35)+'</g>'+Pa('M20 9.6 V34.4','','#8A5A3A',.6)
        +Pa('M10 31 L6 25 Q10 21.4 14 25 Z','#F6C3B8','#D98B7A',.3)+Pa('M10 31 L7.4 25.4 M10 31 L8.8 24.6 M10 31 L10.4 24.4 M10 31 L12 24.6 M10 31 L13 25.2','','#D98B7A',.25)
        +star(29,29,4,'#F28C28')+star(29,29,1.6,'#F2A93B')+Pa('M24.6 13.4 a1.6 1.6 0 1 1 1.6 1.6 a2.6 2.6 0 1 1 -2.6 -2.6','','#B07A48',.4)+C(8,14,1.4,'#F7F1E3','#D9C08A',.3)+C(12,15,1,'#E8B98A');
      return [c_sh(.5,.56,18,12),
        B(.14,.26,.86,.84,0,.3,'#6B4426',{f:c_face(.72,.3,function(w){ return R(8,8,w-16,84,'none',4,'#4A3322',3)+R(w/2-36,30,72,34,'#E0B84A',4,'#8A6A2A',2)+Tx(w/2,55,'海洋','20','#3B2A1C',' font-weight="800"'); }),rt:c_face(.58,.3,function(w){ return R(8,8,w-16,84,'none',4,'#4A3322',3); })}),
        B(.08,.2,.92,.9,.3,.4,wd,{f:gr,rt:gr,tp:tp}),
        Y(.36,.44,.13,.4,.47,'#F4E3C8','#F8ECD8'),Y(.36,.44,.11,.47,.53,'#E8B98A','#F0CCA4'),Y(.36,.44,.085,.53,.58,'#F4E3C8','#F8ECD8'),Y(.36,.44,.06,.58,.62,'#E8B98A','#F0CCA4'),Y(.36,.44,.035,.62,.65,'#F4E3C8','#F8ECD8'),Y(.36,.44,.015,.65,.68,'#C98B5A'),
        O(.37,.55,.455,.05,'#F6B6C6'),
        Y(.72,.36,.06,.4,.44,'#D9C2A0','#E8D6B8'),Y(.72,.36,.03,.44,.64,'#E87A6A'),Y(.66,.31,.022,.46,.7,'#E87A6A'),Y(.79,.41,.022,.46,.68,'#E87A6A'),
        O(.72,.36,.66,.03,'#F29A8A'),O(.66,.31,.72,.025,'#F29A8A'),O(.79,.41,.7,.025,'#F29A8A'),
        B(.5,.9,.8,.94,0,.18,'#F7F1E3',{f:c_face(.3,.18,function(w){ return R(4,6,w-8,88,'none',3,'#C9A227',3)+Tx(w/2,46,'貝殼標本','26','#3B2A1C',' font-weight="800"')+Tx(w/2,78,'Seashells','18','#8A6A2A'); })})]; }},
    {id:'c_lighthouse',n:'燈塔模型',cat:'裝飾',w:1,h:1,c:1500,u:30,lamp:1,nw:1,m:function(){ var wh='#F7F4EE', rd='#C0392B', bk='#2B2F36', s, k;
      s=[c_sh(.5,.52,19,13),
        Y(.5,.5,.46,0,.05,'#6FB3D9','#8FC9E6'),Y(.5,.5,.32,.05,.16,'#8E8A84','#A39E96'),
        O(.16,.66,.14,.08,'#9A958E'),O(.3,.84,.12,.06,'#8E8A84'),O(.84,.62,.13,.07,'#A39E96'),
        B(.1,.78,.3,.88,.052,.1,rd,{f:R(0,0,100,30,wh),tp:c_tp(.1,.78,R(1.6,1,4.8,2,'#8A5A3A'))}),
        Y(.5,.5,.2,.16,.42,wh),Y(.5,.5,.185,.42,.66,rd),Y(.5,.5,.17,.66,.9,wh),Y(.5,.5,.155,.9,1.14,rd),Y(.5,.5,.14,1.14,1.38,wh),
        B(.46,.69,.54,.715,.17,.32,'#6B4426',{f:C(70,55,6,'#E0B84A')}),
        B(.475,.66,.525,.685,.72,.82,bk),B(.68,.475,.705,.525,.75,.84,bk),B(.48,.63,.52,.655,1.2,1.3,bk),
        Y(.5,.5,.2,1.38,1.42,bk,'#3A3F47'),
        Y(.5,.5,.11,1.42,1.62,'#FFE58A','#FFF3C4'),B(.495,.6,.505,.615,1.421,1.62,bk),B(.6,.495,.615,.505,1.421,1.62,bk),B(.57,.57,.58,.58,1.421,1.62,bk),
        Y(.5,.5,.135,1.62,1.66,rd),Y(.5,.5,.1,1.66,1.71,rd),Y(.5,.5,.06,1.71,1.76,rd),Y(.5,.5,.025,1.76,1.8,bk),O(.5,.5,1.83,.03,bk),
        B(.7,.04,.98,.32,.051,.12,'#9A958E'),B(.72,.06,.96,.3,.12,.32,wh,{f:c_face(.24,.2,function(w){ return R(w*.2,30,w*.22,70,'#6B4426',2)+R(w*.58,30,w*.26,28,'#9FD6F0',2,'#5A6070',2); }),rt:c_face(.24,.2,function(w){ return R(w/2-12,30,24,28,'#9FD6F0',2,'#5A6070',2); })}),
        W(.7,.04,.98,.32,.32,.44,rd,'x')];
      for(k=0;k<8;k++){ var a=k*Math.PI/4+.39, x=Math.round((.5+.185*Math.cos(a))*1000)/1000, y=Math.round((.5+.185*Math.sin(a))*1000)/1000; s.push(B(x-.008,y-.008,x+.008,y+.008,1.42,1.52,bk)); }
      return s; }},
    // ---- D 組 ----
{id:'d_fern',n:'蕨類盆栽',cat:'植物',w:1,h:1,c:280,act:'water',nw:1,m:function(){
      var g=['#2E7E3A','#3F9B4C','#5CB467','#7FC77E'];
      return [d_sh(.5,.56,.4,.3),Y(.5,.5,.29,0,.035,'#B9A88A','#CDBE9F')].concat(d_pot(.5,.5,.25,.36,'#D9C7A8','#5A3E2B','#7FA88A'),
        d_ring(.5,.5,.34,.47,9,.07,[g[0],g[1]],.35),d_ring(.5,.5,.25,.53,8,.1,[g[1],g[0]],0),d_ring(.5,.5,.14,.64,6,.11,[g[2],g[1]],.5),d_ring(.5,.5,.05,.76,3,.1,[g[3],g[2]],1),
        [O(.86,.84,.04,.04,'#B8B4AC'),O(.8,.9,.03,.03,'#D6D0C4')]); }},
    {id:'d_rubber',n:'橡皮樹',cat:'植物',w:1,h:1,c:520,u:20,act:'water',nw:1,m:function(){
      var L=[d_sh(.5,.56,.36,.27)].concat(d_pot(.5,.5,.23,.42,'#E9E4DA','#5A3E2B','#5B6B7A'),[Y(.5,.5,.03,.42,1.6,'#6B4A2E')]), cs=['#2F6B3A','#3A7E45','#28583A'];
      [[-.17,.03,.72,.13],[.17,-.05,.84,.13],[-.07,.17,.96,.14],[.16,.13,1.08,.13],[-.17,-.09,1.18,.13],[.07,-.16,1.28,.12],[-.04,.14,1.36,.12],[.14,.01,1.46,.11],[-.11,-.03,1.52,.1]].forEach(function(q,i){ L.push(O(.5+q[0],.5+q[1],q[2],q[3],cs[i%3])); });
      return L.concat([O(.5,.5,1.62,.07,'#4A9455'),Y(.5,.5,.016,1.64,1.78,'#B5473F'),Y(.84,.84,.075,0,.15,'#4F81BD','#6E9BD0'),Y(.84,.84,.025,.15,.18,'#3F6FA8'),B(.92,.825,.99,.855,.09,.12,'#4F81BD')]); }},
    {id:'d_orchid',n:'蝴蝶蘭',cat:'植物',w:1,h:1,c:700,u:30,act:'water',nw:1,m:function(){
      var L=[d_sh(.5,.56,.34,.25),F(E(32,36,2.6,1.6,'#F4A7CF'))].concat(d_pot(.5,.55,.2,.34,'#F4F1EA','#8A7A4A','#9C7FD6'),
        [O(.3,.62,.44,.1,'#3E8E4A'),O(.7,.6,.44,.1,'#2E7E3A'),O(.5,.77,.43,.09,'#4CA058'),O(.54,.38,.45,.09,'#2E7E3A'),Y(.44,.52,.012,.34,1.3,'#7A5A3D'),O(.44,.52,1.31,.015,'#7A5A3D')]);
      [[.47,.5,1.26],[.55,.45,1.29],[.63,.4,1.25],[.7,.36,1.16],[.75,.33,1.04],[.78,.31,.92],[.8,.3,.8]].forEach(function(q,i){ L.push(O(q[0],q[1],q[2]-.05,.068-i*.004,i%2?'#F4A7CF':'#FDF0F5')); if(i<6) L.push(O(q[0]+.025,q[1]+.025,q[2]-.065,.02,'#C2185B')); });
      return L.concat([O(.81,.3,.7,.028,'#9CCB6E'),O(.63,.68,.2,.035,'#C9A227'),O(.66,.65,.21,.03,'#E2C25A')]); }},
    {id:'d_lavender',n:'薰衣草盆',cat:'植物',w:1,h:1,c:350,act:'water',nw:1,m:function(){
      var k=nW(.72,.28), k2=nW(.6,.28);
      var f=nU(.72,.28,R(0,0,k,100,'#C9A06B')+Ln(0,34,k,34,'#A57C4F',2)+Ln(0,67,k,67,'#A57C4F',2)+R(f1(k/2-48),16,96,66,'#F4ECD8',5,'#8A6A4F',2.4)+Ln(f1(k/2),72,f1(k/2),30,'#6E8E5E',2.4)
        +[0,1,2,3].map(function(i){ return E(k/2+(i%2?5:-5),30+i*9,4.5,6,'#8E6FC9'); }).join('')+C(10,50,3,'#7A5A3D')+C(f1(k-10),50,3,'#7A5A3D'));
      var r=nU(.6,.28,R(0,0,k2,100,'#C9A06B')+Ln(0,34,k2,34,'#A57C4F',2)+Ln(0,67,k2,67,'#A57C4F',2)+Pa('M'+f1(k2/2-40)+' 46 q40 -34 80 0','','#5B4636',5)+C(10,50,3,'#7A5A3D')+C(f1(k2-10),50,3,'#7A5A3D'));
      var L=[d_sh(.5,.52,.44,.36)].concat(legs(.14,.2,.86,.8,.08,'#6B4C33',.09),[B(.14,.2,.86,.8,.08,.36,'#C9A06B',{f:f,rt:r}),B(.12,.18,.88,.82,.36,.4,'#A57C4F',{t:'#5A3E2B',tp:R(6.4,8.8,27.2,22.4,'none',0,'#A57C4F',3.2)}),
        O(.3,.4,.5,.12,'#7E9E6E'),O(.52,.36,.52,.13,'#8BAA7A'),O(.72,.42,.5,.12,'#7E9E6E'),O(.36,.62,.49,.11,'#8BAA7A'),O(.62,.62,.5,.12,'#7E9E6E')]);
      [[.26,.34,.86],[.42,.28,.92],[.6,.3,.9],[.76,.38,.84],[.32,.54,.8],[.5,.5,.94],[.68,.56,.82],[.46,.68,.74]].forEach(function(q,i){ L.push(Y(q[0],q[1],.01,.52,q[2]-.06,'#6E8E5E'),O(q[0],q[1],q[2]-.04,.034,i%2?'#8E6FC9':'#9C7FD6'),O(q[0],q[1],q[2]+.03,.028,'#B9A0E8')); });
      return L.concat([B(.88,.86,.98,.96,0,.08,'#B9A0E8'),O(.93,.91,.1,.022,'#8E6FC9')]); }},
    {id:'d_ume',n:'梅花盆栽',cat:'植物',w:1,h:1,c:900,u:40,act:'water',nw:1,m:function(){
      var k=nW(.56,.15), k2=nW(.4,.15), pf=function(w){ return R(0,0,w,100,'#4F7186')+Ln(0,16,w,16,'#C9D6E2',3)+Ln(0,84,w,84,'#3F5A6A',3)+R(f1(w/2-40),30,80,40,'none',10,'#C9D6E2',3)+C(f1(w/2),50,7,'#F7C6D8')+C(f1(w/2),50,2.5,'#F2C14E'); }, tk='#4A3426';
      var L=[d_sh(.5,.54,.4,.3),B(.24,.32,.76,.68,0,.05,'#3F5A6A'),B(.22,.3,.78,.7,.05,.2,'#4F7186',{f:nU(.56,.15,pf(k)),rt:nU(.4,.15,pf(k2))}),
        B(.2,.28,.8,.72,.2,.23,'#5C8197',{t:'#6B8E4A',tp:R(9,12.4,22,15.2,'none',0,'#5C8197',2)+C(14,25,1.3,'#F7C6D8')+C(29,15,1.3,'#FBE3EC')+C(27,26,1.2,'#F28CB1')+C(20,16,1.6,'#9A9A9A')}),
        Y(.45,.52,.065,.23,.42,tk,tk),Y(.41,.5,.055,.42,.62,tk,tk),Y(.46,.47,.047,.62,.84,tk,tk),Y(.53,.44,.038,.84,1.02,tk,tk)];
      L=L.concat(d_chain(.4,.5,.6,.17,.56,.82,5,.03,tk),d_chain(.52,.45,.9,.8,.38,1.06,5,.028,tk),d_chain(.53,.44,1.0,.48,.36,1.22,3,.026,tk));
      [[.17,.56,.88,.07,'#FBE3EC'],[.22,.61,.8,.06,'#F7C6D8'],[.12,.5,.82,.055,'#F28CB1'],[.29,.53,.75,.055,'#F7C6D8'],[.36,.55,.68,.045,'#FBE3EC'],[.8,.38,1.1,.07,'#F28CB1'],[.74,.43,1.04,.06,'#FBE3EC'],[.85,.43,1.02,.055,'#F7C6D8'],
       [.66,.42,.98,.055,'#FBE3EC'],[.59,.46,.93,.045,'#F7C6D8'],[.48,.36,1.27,.07,'#F7C6D8'],[.54,.4,1.2,.055,'#FBE3EC'],[.5,.5,.86,.045,'#F28CB1'],[.25,.5,.86,.025,'#B0304F'],[.86,.35,1.12,.025,'#B0304F']].forEach(function(q){ L.push(O(q[0],q[1],q[2],q[3],q[4])); });
      return L; }},
    {id:'d_hang',n:'吊蘭架',cat:'植物',w:1,h:1,c:420,act:'water',nw:1,m:function(){
      var m='#3A3D44';
      var L=[d_sh(.5,.55,.4,.3),Y(.5,.5,.27,0,.04,m,'#4A4F57'),Y(.5,.5,.15,.04,.09,'#4A4F57'),Y(.5,.5,.022,.09,1.92,m),B(.1,.477,.9,.523,1.86,1.91,m),O(.5,.5,1.95,.035,'#C9A227'),O(.1,.5,1.885,.025,'#C9A227'),O(.9,.5,1.885,.025,'#C9A227'),
        Y(.2,.5,.005,1.5,1.86,'#C9A06B'),Y(.8,.5,.005,1.34,1.86,'#C9A06B'),
        Y(.2,.5,.09,1.26,1.31,'#9E5540'),Y(.2,.5,.12,1.31,1.46,'#C97B63'),Y(.2,.5,.135,1.46,1.5,'#D98E74','#5A3E2B'),
        Y(.8,.5,.08,1.1,1.15,'#C9C2B6'),Y(.8,.5,.11,1.15,1.3,'#F4F1EA'),Y(.8,.5,.125,1.3,1.34,'#FFFFFF','#5A3E2B'),
        O(.2,.5,1.58,.1,'#6CB36A'),O(.11,.56,1.53,.07,'#A8D47E'),O(.29,.43,1.55,.07,'#A8D47E'),O(.22,.6,1.5,.065,'#8CC46E'),O(.15,.42,1.6,.06,'#8CC46E'),
        Y(.1,.62,.005,1.08,1.5,'#8CC46E'),O(.1,.62,1.06,.045,'#A8D47E'),Y(.3,.62,.005,.92,1.48,'#8CC46E'),O(.3,.62,.9,.045,'#8CC46E'),
        O(.8,.5,1.4,.09,'#3E8E4A'),O(.88,.57,1.3,.06,'#4CA058'),O(.9,.6,1.16,.05,'#3E8E4A'),O(.89,.62,1.03,.045,'#4CA058'),O(.72,.58,1.28,.05,'#4CA058'),O(.7,.6,1.15,.04,'#3E8E4A')];
      return L.concat(d_pot(.8,.82,.1,.17,'#E9C46A','#5A3E2B'),[O(.8,.82,.24,.075,'#5CB467'),O(.75,.86,.22,.045,'#7FC77E')]); }},
    {id:'d_kentia',n:'袖珍椰子',cat:'植物',w:1,h:1,c:450,act:'water',nw:1,m:function(){
      var k=nW(.52,.36), wv=R(0,0,k,100,'#C9A06B');
      for(var r=0;r<4;r++) for(var x=(r%2?8:1);x<k-8;x+=14) wv+=R(x,r*25+3,8,19,'#B58A55',2);
      wv=nU(.52,.36,wv+Ln(0,1.5,k,1.5,'#8A6A4F',3)+R(f1(k/2-14),40,28,20,'#8A5E3C',3)+C(f1(k/2),50,2.4,'#E2C25A'));
      var L=[d_sh(.5,.55,.42,.32),B(.24,.24,.76,.76,0,.36,'#C9A06B',{f:wv,rt:wv}),B(.22,.22,.78,.78,.36,.4,'#A57C4F',{t:'#5A3E2B',tp:R(9.6,9.6,20.8,20.8,'none',0,'#A57C4F',2.4)}),
        Y(.47,.5,.014,.4,1.0,'#7A8E4A'),Y(.55,.45,.014,.4,1.12,'#7A8E4A'),Y(.57,.57,.014,.4,.86,'#7A8E4A')];
      [[.47,.5,1.0,-.3,-.06,'#4CA058'],[.47,.5,1.0,.04,.3,'#3E8E4A'],[.55,.45,1.12,.3,-.12,'#3E8E4A'],[.55,.45,1.12,-.1,-.3,'#4CA058'],[.57,.57,.86,.28,.18,'#5CB467'],[.47,.5,1.0,-.22,.2,'#5CB467']].forEach(function(q){ L=L.concat(d_frond(q[0],q[1],q[2],q[3],q[4],5,.072,q[5])); });
      return L.concat([O(.55,.45,1.18,.06,'#5CB467'),O(.55,.45,1.27,.04,'#7FC77E')]); }},
    {id:'d_bird',n:'天堂鳥',cat:'植物',w:1,h:1,c:780,u:35,act:'water',nw:1,m:function(){
      var k=nW(.56,.42), pf=function(s){ return nU(.56,.42,R(0,0,k,100,'#B8B4AC')+Ln(0,18,k,18,'#9E9A92',2.4)+nDots(k,100,14,s,['#A8A49C','#CCC8C0'],1.8)+(s<5?R(f1(k/2-18),46,36,24,'#F4ECD8',3,'#8A6A4F',1.6)+Ln(f1(k/2-10),58,f1(k/2+10),58,'#8A6A4F',1.6):'')); };
      var L=[d_sh(.5,.56,.38,.28),B(.22,.22,.78,.78,0,.42,'#B8B4AC',{f:pf(3),rt:pf(7)}),B(.2,.2,.8,.8,.42,.45,'#A8A49C',{t:'#5A3E2B',tp:R(9,9,22,22,'none',0,'#A8A49C',2.4)}),
        O(.32,.66,.47,.025,'#F4F1EA'),O(.7,.7,.47,.022,'#E9E4DA'),O(.66,.3,.47,.022,'#F4F1EA')];
      [[.36,.42,.86,-1,-.3],[.64,.38,.98,1,-.4],[.4,.64,.78,-.5,1],[.66,.62,.74,1,.6],[.5,.48,1.08,-.2,-.5]].forEach(function(q,i){ var c=['#2E7E3A','#3E8E4A','#356F3E'][i%3];
        L.push(Y(q[0],q[1],.012,.45,q[2],'#4E7E3A'),O(q[0]+q[3]*.02,q[1]+q[4]*.02,q[2]+.07,.07,c),O(q[0]+q[3]*.04,q[1]+q[4]*.04,q[2]+.19,.09,c),O(q[0]+q[3]*.06,q[1]+q[4]*.06,q[2]+.31,.068,c)); });
      return L.concat([Y(.58,.54,.012,.45,1.22,'#4E7E3A'),B(.55,.52,.78,.56,1.22,1.26,'#5E7E4A'),O(.64,.54,1.31,.034,'#F28C28'),O(.69,.54,1.35,.032,'#F2A33A'),O(.74,.55,1.32,.03,'#F28C28'),O(.68,.56,1.27,.024,'#3B6FD0')]); }},
    {id:'d_terrarium',n:'玻璃生態瓶',cat:'植物',w:1,h:1,c:600,act:'water',nw:1,m:function(){
      var k=nW(.6,.64), ff=function(a){ return R(0,0,k,100,'#E3F4F8')+R(0,84,k,16,'#B8B4AC')+'<g transform="translate(0 85)">'+nDots(k,14,12,a?3:8,['#8E8E8E','#D6D0C4','#6E6A64'],2.2)+'</g>'
          +Pa('M0 66 Q20 58 40 64 T80 62 T'+f1(k)+' 64 V84 H0 Z','#6B4A2E')+Pa('M0 64 Q14 54 28 62 Q40 52 56 60 Q70 52 84 60 Q98 54 '+f1(k)+' 60 V68 H0 Z','#7FB84A')
          +(a?Pa('M30 62 Q26 40 34 22','','#2E7E3A',2.4)+Pa('M29 50 l-8 -4 M28 42 l-7 -5 M30 34 l-6 -6 M30 50 l7 -5 M30 42 l7 -6 M32 30 l6 -5','','#3E8E4A',2)+C(80,52,8,'#7FC7A0')+C(80,52,4,'#A8E0C0')+R(56,48,3,12,'#FFF6E6')+Pa('M50 50 Q57.5 38 65 50 Z','#E0443E')+C(55,46,1.2,'#FFFFFF')+C(60,44,1,'#FFFFFF')
            :Pa('M70 62 Q74 38 66 20','','#2E7E3A',2.4)+Pa('M71 50 l8 -4 M72 42 l7 -5 M70 34 l6 -6 M70 50 l-7 -5 M70 42 l-7 -6','','#3E8E4A',2)+E(28,60,8,5,'#9A9A9A')+C(46,54,6,'#5CB467')+R(88,50,12,10,'#F4ECD8')+Pa('M86 51 L94 43 L102 51 Z','#C0504D'))
          +d_glint(8,14,22)+R(1.2,1.2,f1(k-2.4),97.6,'none',0,'#C9A227',2.4); };
      var kb=nW(.68,.1), bf=nU(.68,.1,R(0,0,kb,100,'#8A6A4F')+Ln(0,45,kb,45,'#6B4C33',4)), kb2=nW(.68,.1);
      return [d_sh(.52,.54,.42,.34),B(.16,.16,.84,.84,0,.1,'#8A6A4F',{f:bf,rt:bf}),
        B(.2,.2,.8,.8,.1,.74,'#D6EFF5',{op:.92,t:'#E8F6FA',f:nU(.6,.64,ff(1)),rt:nU(.6,.64,ff(0)),tp:'<g opacity=".6">'+C(14,24,4.5,'#7FB84A')+C(22,17,3.5,'#5CB467')+C(26,27,3,'#7FC7A0')+'</g>'+R(8.6,8.6,22.8,22.8,'none',0,'#C9A227',1.2)+Ln(11,15,16,10,'#FFFFFF',1.2)}),
        B(.775,.775,.805,.805,.1,.74,'#C9A227'),B(.195,.775,.225,.805,.1,.74,'#C9A227'),B(.775,.195,.805,.225,.1,.74,'#C9A227'),
        Y(.5,.5,.035,.74,.79,'#C9A227'),O(.5,.5,.82,.035,'#E2C25A'),
        Y(.9,.88,.045,0,.15,'#9CD0DF','#BFE3F2'),Y(.9,.88,.02,.15,.2,'#FFFFFF'),B(.885,.92,.915,.95,.16,.19,'#FFFFFF')]; }},
    {id:'d_herb',n:'香草盆栽架',cat:'植物',w:2,h:1,c:640,act:'water',nw:1,m:function(){
      var k=nW(1.92,.22), k2=nW(.68,.22), f=R(0,0,k,100,'#B07F4E')+Ln(0,50,k,50,'#8A5E3C',3), pl='';
      ['羅勒','迷迭香','薄荷','香蔥'].forEach(function(t,i){ var cx=k*(i+.5)/4; f+=R(f1(cx-80),18,160,64,'#3A3F47',8,'#8A6A4F',5)+Tx(f1(cx),64,t,'40','#F4F1EA'); });
      for(var y=10;y<34;y+=8) pl+=Ln(1,y,79,y,'#7A5A3D',.8);
      var L=[d_sh(1,.55,.98,.42)].concat(legs(.08,.2,1.92,.8,.5,'#8A6A4F',.1),[B(.12,.24,1.88,.76,.14,.18,'#A57C4F'),
        Y(1.45,.5,.08,.18,.32,'#7FA88A','#9CC0A6'),B(1.53,.485,1.66,.515,.26,.29,'#7FA88A'),B(.4,.42,.72,.5,.18,.21,'#8E9AA6'),
        B(.04,.16,1.96,.84,.5,.72,'#B07F4E',{f:nU(1.92,.22,f),rt:nU(.68,.22,R(0,0,k2,100,'#B07F4E')+Ln(0,50,k2,50,'#8A5E3C',3))}),B(.02,.14,1.98,.86,.72,.76,'#8A6A4F',{tp:pl})]);
      [.3,.77,1.23,1.7].forEach(function(x){ L.push(Y(x,.5,.16,.76,.96,'#C97B63'),Y(x,.5,.19,.96,1.01,'#D98E74','#5A3E2B')); });
      L.push(O(.3,.5,1.12,.13,'#4E9A45'),O(.2,.57,1.08,.09,'#5DAE52'),O(.4,.43,1.1,.09,'#5DAE52'),O(.3,.46,1.26,.08,'#6CC060'));
      [[.71,.46],[.8,.52],[.74,.58]].forEach(function(q){ L.push(O(q[0],q[1],1.08,.045,'#5E8060'),O(q[0],q[1],1.18,.038,'#6E9070'),O(q[0],q[1],1.27,.03,'#7FA07E')); });
      L.push(O(1.23,.5,1.11,.13,'#7FC77E'),O(1.13,.57,1.07,.09,'#9BD39A'),O(1.33,.44,1.09,.09,'#6CB36A'));
      [[1.64,.47,1.36],[1.7,.54,1.42],[1.76,.47,1.3],[1.69,.42,1.38]].forEach(function(q){ L.push(Y(q[0],q[1],.013,1.01,q[2],'#5DA05A')); });
      return L.concat([O(1.7,.54,1.45,.04,'#B9A0E8'),O(1.69,.42,1.41,.035,'#C3AEE8')]); }},
    {id:'d_lucky',n:'開運竹',cat:'植物',w:1,h:1,c:380,act:'water',nw:1,m:function(){
      var k=nW(.4,.46), vf=function(a){ return R(0,0,k,100,'#E6F5FA')+R(0,18,k,82,'#BFE4EE')+Ln(0,18,k,18,'#FFFFFF',2)+R(a?28:36,18,8,64,'#7FB84A')+R(a?50:58,18,8,64,'#6EA83F')+(a?R(72,18,8,64,'#8AC454'):'')
          +Ln(24,46,84,46,'#5E8E3A',1.6)+Pa('M32 82 q-6 6 -2 12 M54 82 q4 6 0 12 M76 82 q-4 5 2 10','','#F4ECD8',1.6)+'<g transform="translate(0 86)">'+nDots(k,13,10,a?4:9,['#E0443E','#F2C14E','#4F81BD','#FFFFFF'],4)+'</g>'
          +R(0,4,k,9,'#E0443E')+(a?Pa('M'+f1(k/2-14)+' 2 l14 6 l14 -6 v12 l-14 -6 l-14 6 Z','#C62828')+C(f1(k/2),8,3.5,'#F2C14E'):'')+d_glint(8,26,20); };
      var L=[d_sh(.5,.55,.3,.24),B(.26,.26,.74,.74,0,.04,'#6B4C33'),B(.3,.3,.7,.7,.04,.5,'#CFEAF2',{op:.88,t:'#BFE4EE',f:nU(.4,.46,vf(1)),rt:nU(.4,.46,vf(0))})];
      [[.42,.45,1.25,'#7FB84A'],[.56,.42,1.52,'#6EA83F'],[.47,.58,1.05,'#8AC454'],[.6,.57,.86,'#7FB84A']].forEach(function(q){ L.push(Y(q[0],q[1],.034,.5,q[2],q[3],shade(q[3],1.2))); for(var z=.68;z<q[2]-.08;z+=.26) L.push(Y(q[0],q[1],.04,z,z+.025,shade(q[3],.8)));
        L.push(O(q[0]-.05,q[1]+.02,q[2]-.02,.075,'#3E8E4A'),O(q[0]+.05,q[1]-.02,q[2]+.04,.065,'#4CA058')); });
      return L.concat([Y(.84,.82,.075,0,.035,'#C9A227','#E2C25A'),O(.84,.82,.065,.045,'#E2C25A'),B(.1,.8,.24,.92,0,.015,'#E0443E',{tp:C(6.8,34.4,1.6,'#F2C14E')})]); }},
    {id:'d_aloe',n:'蘆薈盆栽',cat:'植物',w:1,h:1,c:260,act:'water',nw:1,m:function(){
      var L=[d_sh(.5,.55,.38,.3)].concat(d_pot(.5,.5,.25,.32,'#C97B63','#6B4A2E','#E8D5B5'));
      for(var i=0;i<6;i++){ var a=i/6*6.2832+.3; L=L.concat(d_horn(.5,.5,Math.cos(a),Math.sin(a),.05,.25,.4,.36,4,.075,i%2?'#7FAE7A':'#6A9E66')); }
      for(i=0;i<2;i++){ var b=i*3.1416+1; L=L.concat(d_horn(.5,.5,Math.cos(b),Math.sin(b),.02,.1,.42,.52,4,.066,'#8CC286')); }
      return L; }},

    {id:'d_gazebo',n:'庭院涼亭',cat:'戶外',w:3,h:3,c:2600,u:60,nw:1,m:function(){
      var w='#F4F1EA', dk='';
      for(var x=4;x<120;x+=8) dk+=Ln(x,0,x,108.8,'#9C7550',.8);
      var fas=function(fw){ var k=nW(fw,.12), s=R(0,0,k,100,'#8A5E3C')+R(0,40,k,22,'#E2C25A'); for(var x=12;x<k;x+=36) s+=C(f1(x),51,7,'#C0504D'); return nU(fw,.12,s); };
      return [d_sh(1.5,1.45,1.5,1.2),B(0,0,3,2.72,0,.14,'#B08559',{tp:dk,t:'#C49468'}),B(1.05,2.72,1.95,2.98,0,.07,'#9C7550'),
        B(.06,.06,.32,.32,.14,.26,'#D9D2C3'),B(2.68,.06,2.94,.32,.14,.26,'#D9D2C3'),B(.06,2.4,.32,2.66,.14,.26,'#D9D2C3'),B(2.68,2.4,2.94,2.66,.14,.26,'#D9D2C3'),
        B(.1,.1,.28,.28,.26,1.86,w),B(2.72,.1,2.9,.28,.26,1.86,w),B(.1,2.44,.28,2.62,.26,1.86,w),B(2.72,2.44,2.9,2.62,.26,1.86,w),
        B(.28,.16,2.72,.22,.14,.62,w,{f:d_bal(2.44,.48,w)}),B(.16,.28,.22,2.44,.14,.62,w,{rt:d_bal(2.16,.48,w)}),B(2.78,.28,2.84,2.44,.14,.62,w,{rt:d_bal(2.16,.48,w)}),
        B(.28,2.48,1.05,2.54,.14,.62,w,{f:d_bal(.77,.48,w)}),B(1.95,2.48,2.72,2.54,.14,.62,w,{f:d_bal(.77,.48,w)}),
        Y(1.5,1.3,.08,.14,.52,'#C9C2B6'),Y(1.5,1.3,.32,.52,.6,'#D9D2C3','#E9E4DA'),Y(.92,1.5,.13,.14,.44,'#C9C2B6','#D9D2C3'),Y(2.08,1.5,.13,.14,.44,'#C9C2B6','#D9D2C3'),
        O(1.42,1.28,.68,.075,'#4F81BD'),Y(1.66,1.36,.035,.6,.66,'#FFFFFF'),Y(1.36,1.42,.035,.6,.66,'#FFFFFF'),
        Y(1.5,1.4,.006,1.56,1.86,'#5B4636'),Y(1.5,1.4,.09,1.36,1.56,'#E0443E','#F2C14E'),Y(1.5,1.4,.012,1.26,1.36,'#F2C14E'),
        B(.04,.04,2.96,2.68,1.86,1.98,'#8A5E3C',{f:fas(2.92),rt:fas(2.64)}),W(0,0,3,3,1.98,2.32,'#B5473F','x'),W(.7,.55,2.3,2.45,2.18,2.5,'#C0504D','y'),O(1.5,1.5,2.52,.045,'#E2C25A'),
        O(.72,2.86,.1,.1,'#5DAE52'),O(2.28,2.86,.1,.1,'#5DAE52'),O(.68,2.84,.16,.03,'#F28CB1'),O(2.32,2.88,.16,.03,'#F2C14E')]; }},
    {id:'d_swing',n:'戶外鞦韆',cat:'戶外',w:2,h:1,c:1500,u:40,act:'sit',nw:1,m:function(){
      var fr='#5B6B7A', k=nW(1.96,.1), val=R(0,0,k,100,'#FFFFFF'), kb=nW(1.28,.48), bk=R(0,0,kb,100,'#F2EDE4'), cu='';
      for(var x=0;x<k;x+=56) val+=R(f1(x),0,28,100,'#E0443E');
      for(var x2=8;x2<kb-8;x2+=22) bk+=R(f1(x2),8,12,84,'#E2D9C6',2);
      for(var x3=18;x3<63;x3+=6) cu+=R(x3,12,3,17.6,'#FFFFFF');
      var L=[d_sh(1,.52,.95,.42)];
      [[.06,.14],[.06,.76],[1.84,.14],[1.84,.76]].forEach(function(p){ L.push(B(p[0],p[1],p[0]+.1,p[1]+.1,.06,1.8,fr)); });
      return L.concat([B(.02,.08,.2,.92,0,.06,shade(fr,.85)),B(1.8,.08,1.98,.92,0,.06,shade(fr,.85)),B(.08,.24,.14,.76,.95,1.01,fr),B(1.86,.24,1.92,.76,.95,1.01,fr),
        B(.04,.45,1.96,.55,1.72,1.8,shade(fr,.85)),B(.02,.9,1.98,.94,1.7,1.8,'#FFFFFF',{f:nU(1.96,.1,val)}),W(0,.06,2,.94,1.8,2.12,'#E0443E','x'),
        Y(.39,.32,.008,.8,1.72,'#9AA3AD'),Y(.39,.72,.008,.8,1.72,'#9AA3AD'),Y(1.61,.32,.008,.8,1.72,'#9AA3AD'),Y(1.61,.72,.008,.8,1.72,'#9AA3AD'),
        B(.36,.24,1.64,.3,.5,.98,'#F2EDE4',{f:nU(1.28,.48,bk)}),B(.36,.3,1.64,.76,.5,.58,'#C9A06B'),B(.42,.3,1.58,.74,.58,.65,'#F2C14E',{tp:cu}),
        B(.36,.3,.42,.76,.58,.8,'#F2EDE4'),B(1.58,.3,1.64,.76,.58,.8,'#F2EDE4'),O(.62,.4,.74,.1,'#E0443E'),O(1.38,.4,.74,.1,'#FFFFFF')]); }},
    {id:'d_slide',n:'兒童溜滑梯',cat:'戶外',w:2,h:3,c:1900,u:50,act:'sport',nw:1,m:function(){
      var p='#E0443E', kp=nW(.76,.4), pan=nU(.76,.4,R(0,0,kp,100,'#4F81BD')+C(f1(kp/2),50,26,'#9CD0DF','#FFFFFF',5)+star(f1(kp*.17),30,10,'#F2C14E')+star(f1(kp*.83),70,10,'#F2C14E'));
      var L=[d_sh(1,1.5,.9,1.35)];
      [[.1,.1],[.98,.1],[.1,.98],[.98,.98]].forEach(function(q){ L.push(B(q[0],q[1],q[0]+.12,q[1]+.12,0,1.9,p)); });
      L.push(B(.1,.1,1.1,1.1,.9,1.0,'#F2C14E',{f:nU(1,.1,R(0,0,nW(1,.1),100,'#F2C14E')+Ln(0,50,nW(1,.1),50,'#D9A93A',10))}),B(.1,.22,.16,.98,1.0,1.4,'#4F81BD',{rt:pan}),B(.22,.1,.98,.16,1.0,1.4,'#4F81BD',{f:pan}),
        W(.04,.04,1.16,1.16,1.9,2.4,'#4BACC6','y'),O(.6,.6,2.44,.05,'#F2C14E'),
        B(1.12,.24,1.18,.3,0,1.45,'#8A6A4F'),B(1.12,.9,1.18,.96,0,1.45,'#8A6A4F'));
      [.3,.62,.94,1.26].forEach(function(z){ L.push(B(1.12,.3,1.18,.9,z,z+.05,'#F2C14E')); });
      for(var i=0;i<10;i++){ var y0=1.1+i*.185, y1=y0+.185, t=1.0-i*.092;
        L.push(B(.36,y0,.84,y1,i===9?0:t-.09,t,'#4BACC6',{t:'#7FD0E4',rt:R(0,0,100,40,'#2E8AA6'),tp:R(14.4,f1(y0*40),2.6,7.4,'#2E8AA6')+R(31,f1(y0*40),2.6,7.4,'#2E8AA6')})); }
      return L; }},
    {id:'d_fence',n:'木籬笆',cat:'戶外',w:3,h:1,c:480,nw:1,m:function(){
      var w='#F4F1EA', L=[d_sh(1.5,.52,1.48,.2),F(R(0,24,120,14,'#BFE3A8',7)),B(.06,.4,2.94,.46,.22,.3,'#E2DCCD'),B(.06,.4,2.94,.46,.6,.68,'#E2DCCD')];
      for(var i=0;i<8;i++){ var x=.23+i*.335; L.push(B(x,.46,x+.2,.52,.04,.82,w,{f:Ln(50,8,50,92,'#E2DCCD',4)}),W(x,.46,x+.2,.52,.82,.96,w,'y')); }
      L.push(B(0,.38,.16,.54,0,1.0,'#E9E4DA'),B(2.84,.38,3,.54,0,1.0,'#E9E4DA'),B(0,.37,.16,.55,1.0,1.04,'#D9D2C3'),B(2.84,.37,3,.55,1.0,1.04,'#D9D2C3'),O(.08,.46,1.1,.05,w),O(2.92,.46,1.1,.05,w),
        O(.6,.76,.12,.12,'#5DAE52'),O(1.5,.78,.13,.13,'#4E9A45'),O(2.4,.75,.12,.12,'#5DAE52'),
        O(.55,.82,.2,.035,'#F28CB1'),O(.68,.72,.22,.035,'#FFFFFF'),O(1.45,.85,.22,.035,'#F2C14E'),O(1.58,.74,.24,.035,'#F28CB1'),O(2.36,.8,.2,.035,'#B9A0E8'),O(2.48,.7,.22,.035,'#FFFFFF'));
      return L; }},
    {id:'d_well',n:'石頭水井',cat:'戶外',w:1,h:1,c:950,u:25,nw:1,m:function(){
      var L=[d_sh(.5,.55,.46,.36)];
      [['#9A9A9A',.38],['#A8A8A8',.4],['#8E8E8E',.38],['#A3A3A3',.4]].forEach(function(q,i){ L.push(Y(.5,.5,q[1],i*.13,i*.13+.13,q[0])); });
      return L.concat([Y(.5,.5,.41,.52,.58,'#BDBDBD','#C9C9C9'),Y(.5,.5,.31,.575,.585,'#3C6E8A','#4A82A0'),
        B(.02,.46,.1,.54,0,1.5,'#8A6A4F'),B(.9,.46,.98,.54,0,1.5,'#8A6A4F'),B(.1,.48,.9,.52,1.2,1.25,'#6B4C33'),B(.4,.47,.6,.53,1.18,1.27,'#C9A06B'),
        B(0,.2,1,.8,1.46,1.5,'#6B4C33'),W(0,.18,1,.82,1.5,1.86,'#C0504D','x'),
        Y(.5,.5,.006,.86,1.18,'#C9A06B'),Y(.5,.5,.07,.74,.86,'#8A6A4F','#6B4C33'),Y(.5,.5,.075,.78,.8,'#5B4636'),
        Y(.86,.88,.07,0,.13,'#8A6A4F','#3C6E8A'),Y(.86,.88,.075,.04,.06,'#5B4636'),O(.15,.86,.08,.08,'#5DAE52'),O(.09,.78,.06,.06,'#4E9A45')]); }},
    {id:'d_picnic',n:'野餐桌椅',cat:'戶外',w:3,h:2,c:1300,act:'sit',nw:1,m:function(){
      var wd='#C9A06B', lg='#8A6A4F', pl='', bp='', ck=R(28,20,64,40,'#E0443E'), cf='';
      for(var y=26;y<58;y+=9) pl+=Ln(8,y,112,y,'#A57C4F',.8);
      for(var x=12;x<112;x+=12) bp+=Ln(x,65,x,76,'#A57C4F',.8);
      for(var i=0;i<8;i++) for(var j=0;j<5;j++) if((i+j)%2) ck+=R(28+i*8,20+j*8,8,8,'#FFFFFF');
      var kc=nW(1.6,.07); for(var x2=0;x2<kc;x2+=40) cf+=R(f1(x2),0,20,100,'#FFFFFF');
      var kw=nW(.4,.16), wv=R(0,0,kw,100,'#C9A06B'); for(var r=0;r<3;r++) for(var x3=(r%2?10:2);x3<kw-8;x3+=16) wv+=R(x3,r*33+4,9,26,'#B58A55',2);
      var L=[d_sh(1.5,1,1.45,.9),B(.2,.55,2.8,1.45,.72,.8,wd,{tp:pl}),B(.7,.5,2.3,1.5,.74,.81,'#E0443E',{tp:ck,f:nU(1.6,.07,R(0,0,kc,100,'#E0443E')+cf)}),
        B(.2,1.62,2.8,1.9,.42,.48,wd,{tp:bp}),B(.2,.1,2.8,.38,.42,.48,wd)];
      [.4,2.5].forEach(function(x0){ L.push(B(x0,.12,x0+.1,1.88,.34,.42,lg),B(x0,.18,x0+.1,.3,0,.34,lg),B(x0,1.7,x0+.1,1.82,0,.34,lg),B(x0,.75,x0+.1,1.25,.42,.72,lg)); });
      return L.concat([B(.85,.8,1.25,1.12,.81,.97,'#C9A06B',{f:nU(.4,.16,wv),rt:nU(.32,.16,wv)}),B(1.03,.82,1.07,.86,.97,1.08,'#8A6A4F'),B(1.03,1.06,1.07,1.1,.97,1.08,'#8A6A4F'),B(1.03,.82,1.07,1.1,1.08,1.11,'#8A6A4F'),
        Y(1.65,.85,.1,.81,.83,'#FFFFFF','#F4F1EA'),B(1.6,.8,1.72,.9,.83,.87,'#F2D8A8'),Y(2.15,1.15,.1,.81,.83,'#FFFFFF','#F4F1EA'),O(2.15,1.15,.86,.045,'#E0443E'),
        Y(1.95,.75,.04,.81,1.0,'#F28C28'),Y(1.95,.75,.02,1.0,1.05,'#FFFFFF'),Y(1.5,1.25,.035,.81,.88,'#4F81BD'),Y(2.45,.8,.035,.81,.88,'#9BBB59')]); }},
    {id:'d_windmill',n:'荷蘭風車',cat:'戶外',w:2,h:2,c:2200,u:60,nw:1,m:function(){
      var kd=nW(.24,.4), door=nU(.24,.4,R(0,0,kd,100,'#5B4636')+Pa('M8 100 V30 Q'+f1(kd/2)+' 2 '+f1(kd-8)+' 30 V100 Z','#A0704A','#F4F1EA',3)+Ln(f1(kd/2),12,f1(kd/2),100,'#6B4C33',2)+C(f1(kd*.7),62,3,'#E2C25A'));
      var win=R(0,0,100,100,'#9CD0DF')+R(5,5,90,90,'none',0,'#FFFFFF',10)+Ln(50,5,50,95,'#FFFFFF',8)+Ln(5,50,95,50,'#FFFFFF',8);
      var sv=(function(){ var k=nW(.16,.9), s=R(0,0,k,100,'#8A5E3C')+R(2.5,2,f1(k-5),96,'#F7F1E3')+Ln(f1(k/2),0,f1(k/2),100,'#8A5E3C',2.4); for(var y=8;y<100;y+=8) s+=Ln(0,y,k,y,'#8A5E3C',1.2); return nU(.16,.9,s); })();
      var sh=(function(){ var k=nW(.87,.16), s=R(0,0,k,100,'#8A5E3C')+R(10,12,f1(k-20),76,'#F7F1E3')+Ln(0,50,k,50,'#8A5E3C',12); for(var x=46;x<k;x+=46) s+=Ln(x,0,x,100,'#8A5E3C',6); return nU(.87,.16,s); })();
      var bd='#5E7466', L=[d_sh(1,1,.88,.78),F(E(26,66,12,6,'#9CCB6E')+E(68,60,9,6,'#9CCB6E')),
        Y(1,1,.6,0,.2,'#8A7A6A','#9A8A7A'),Y(1,1,.53,.2,.82,bd),Y(1,1,.6,.82,.87,'#6B4C33','#8A6A4F'),Y(1,1,.46,.87,1.3,shade(bd,1.08)),Y(1,1,.38,1.3,1.52,bd),
        Y(1,1,.43,1.52,1.6,'#5B4636'),Y(1,1,.33,1.6,1.7,'#6B4C33'),Y(1,1,.22,1.7,1.79,'#5B4636'),Y(1,1,.1,1.79,1.86,'#6B4C33'),
        B(.88,1.5,1.12,1.545,.2,.6,'#5B4636',{f:door}),B(.7,1.37,.86,1.41,.95,1.18,'#F4F1EA',{f:win}),B(1.44,.9,1.48,1.1,.92,1.16,'#F4F1EA',{rt:win}),
        B(.97,1.38,1.03,1.62,1.59,1.65,'#3A2A1E'),
        B(.92,1.62,1.08,1.65,1.68,2.58,'#8A5E3C',{f:sv}),B(.92,1.62,1.08,1.65,.66,1.56,'#8A5E3C',{f:sv}),B(.05,1.62,.92,1.65,1.54,1.7,'#8A5E3C',{f:sh}),B(1.08,1.62,1.95,1.65,1.54,1.7,'#8A5E3C',{f:sh}),
        O(1,1.72,1.62,.07,'#3A2A1E')];
      [[.3,1.7,'#E0443E'],[.46,1.86,'#F2C14E'],[.62,1.94,'#F28CB1'],[1.7,1.56,'#E0443E'],[1.86,1.4,'#F2C14E']].forEach(function(q){ L.push(Y(q[0],q[1],.01,0,.12,'#5DA05A'),O(q[0],q[1],.15,.045,q[2])); });
      return L; }},
    {id:'d_arch',n:'玫瑰花拱門',cat:'戶外',w:2,h:1,c:1100,nw:1,m:function(){
      var w='#F4F1EA', lat=function(fw,fh){ var k=nW(fw,fh), s=R(0,0,k,100,w); for(var y=-k;y<100;y+=14) s+=Ln(0,f1(y),f1(k),f1(y+k),'#CFC4AE',1.6)+Ln(0,f1(y+k),f1(k),f1(y),'#CFC4AE',1.6); return nU(fw,fh,s+R(1.5,1.5,f1(k-3),97,'none',0,'#D9D2C3',3)); };
      var L=[d_sh(1,.55,.95,.35),F(E(40,14,8,3.5,'#D6D0C4')+E(40,25,9,4,'#D6D0C4')+E(40,36,8,3,'#D6D0C4')),
        B(.05,.38,.2,.62,0,1.75,w,{f:lat(.15,1.75),rt:lat(.24,1.75)}),B(1.8,.38,1.95,.62,0,1.75,w,{f:lat(.15,1.75),rt:lat(.24,1.75)})];
      [[.05,.2,1.75,1.88],[.2,.4,1.86,1.99],[.4,.7,1.96,2.08],[.7,1.3,2.03,2.15],[1.3,1.6,1.96,2.08],[1.6,1.8,1.86,1.99],[1.8,1.95,1.75,1.88]].forEach(function(q){ L.push(B(q[0],.4,q[1],.6,q[2],q[3],w)); });
      L.push(B(0,.66,.3,.92,0,.22,'#C97B63',{t:'#6B4A2E'}),B(1.7,.66,2,.92,0,.22,'#C97B63',{t:'#6B4A2E'}),O(.15,.79,.3,.1,'#4E9A45'),O(1.85,.79,.3,.1,'#4E9A45'));
      [[.16,.62,.35,.09,'#3E8E4A'],[.18,.4,.8,.09,'#4CA058'],[.16,.62,1.25,.09,'#3E8E4A'],[.18,.42,1.62,.085,'#4CA058'],[.21,.66,.58,.05,'#E0443E'],[.21,.36,1.02,.05,'#F28CB1'],[.22,.64,1.45,.05,'#E0443E'],[.2,.6,1.86,.05,'#F28CB1'],
       [1.88,.62,.4,.09,'#4CA058'],[1.9,.4,.85,.09,'#3E8E4A'],[1.88,.62,1.3,.09,'#4CA058'],[1.9,.42,1.66,.085,'#3E8E4A'],[1.92,.66,.62,.05,'#F28CB1'],[1.92,.36,1.08,.05,'#E0443E'],[1.93,.64,1.5,.05,'#F28CB1'],[1.9,.62,1.88,.05,'#E0443E'],
       [.35,.5,2.06,.085,'#3E8E4A'],[.62,.5,2.14,.085,'#4CA058'],[.9,.5,2.2,.085,'#3E8E4A'],[1.16,.5,2.2,.085,'#4CA058'],[1.42,.5,2.14,.085,'#3E8E4A'],[1.68,.5,2.06,.085,'#4CA058'],
       [.48,.62,2.12,.05,'#E0443E'],[1.02,.62,2.26,.05,'#F28CB1'],[1.56,.62,2.12,.05,'#E0443E']].forEach(function(q){ L.push(O(q[0],q[1],q[2],q[3],q[4])); });
      return L; }},
    {id:'d_bike',n:'腳踏車架',cat:'戶外',w:2,h:1,c:1050,nw:1,m:function(){
      var k=nW(1.9,1.25), bk=R(0,0,k,100,'#E9DCC4');
      for(var x=0;x<k;x+=19) bk+=Ln(f1(x),0,f1(x),100,'#D6C4A4',1.4);
      var wh=function(cx){ var s=C(cx,66,25,'none','#2B2F36',6)+C(cx,66,20.5,'none','#9AA3AD',1.6)+C(cx,66,3.5,'#9AA3AD'); for(var a=0;a<6;a++){ var t=a*Math.PI/6; s+=Ln(f1(cx+Math.cos(t)*20),f1(66+Math.sin(t)*20),f1(cx-Math.cos(t)*20),f1(66-Math.sin(t)*20),'#BFC5CC',.8); } return s; };
      bk+=R(8,6,22,22,'#3B6FD0',4)+Tx(19,24,'P','18','#FFFFFF',' font-weight="800"')+wh(38)+wh(136)+Pa('M38 66 L82 70 L74 36 Z M82 70 L122 38 L74 36','none','#E0443E',4)+Ln(122,34,136,66,'#E0443E',4)
        +R(64,30,20,5,'#3A3D44',2)+Ln(74,36,72,30,'#3A3D44',2.4)+Pa('M114 28 q8 -4 14 2','','#3A3D44',3.4)+Ln(122,34,121,28,'#3A3D44',2.4)+R(128,26,24,14,'#C9A06B',2,'#8A5E3C',1.4)+C(82,70,5,'#3A3D44')+Ln(82,70,88,78,'#3A3D44',2.4);
      var kr=nW(.1,1.25);
      return [d_sh(1,.52,.96,.32),B(0,.3,2,.72,0,.05,'#8A6A4F'),B(.02,.34,.1,.48,.05,1.36,'#6B4C33'),B(1.9,.34,1.98,.48,.05,1.36,'#6B4C33',{rt:nU(.14,1.31,R(0,0,nW(.14,1.31),100,'#6B4C33')+C(6,20,1.2,'#C9A06B')+C(6,80,1.2,'#C9A06B'))}),
        B(.1,.36,1.9,.46,.05,1.3,'#E9DCC4',{f:nU(1.8,1.25,bk)}),B(.02,.34,1.98,.62,1.3,1.34,'#8A6A4F'),
        B(.42,.46,.48,.58,.76,.8,'#8E9AA6'),B(1.44,.46,1.5,.58,.76,.8,'#8E9AA6'),
        O(1.5,.5,1.43,.1,'#E0443E'),B(1.42,.44,1.58,.56,1.34,1.36,'#3A3D44'),Y(.5,.5,.04,1.34,1.52,'#4F81BD','#9CD0DF'),Y(.5,.5,.02,1.52,1.56,'#FFFFFF'),
        B(.25,.62,1.75,.68,.05,.14,'#8E9AA6'),
        Y(1.86,.84,.025,.05,.58,'#3B6FD0'),B(1.78,.78,1.94,.9,.05,.08,'#2B2F36'),B(1.8,.83,1.92,.85,.58,.61,'#2B2F36')].concat(d_pot(.2,.82,.1,.16,'#C97B63','#5A3E2B'),[O(.2,.82,.24,.08,'#5DAE52'),O(.15,.86,.2,.05,'#7FC77E')]); }},
    {id:'d_stonelantern',n:'石燈籠',cat:'戶外',w:1,h:1,c:1250,u:45,lamp:1,nw:1,m:function(){
      var g='#9A9A9A', k=nW(.36,.32);
      var wf=nU(.36,.32,R(0,0,k,100,'#B0B0B0')+R(f1(k/2-34),16,68,66,'#FFD278',4,'#8E8E8E',3)+E(k/2,50,22,20,'#FFF3C4')+Ln(f1(k/2),16,f1(k/2),82,'#8E8E8E',2.4)+Ln(f1(k/2-34),49,f1(k/2+34),49,'#8E8E8E',2.4));
      var wr=nU(.36,.32,R(0,0,k,100,'#B0B0B0')+C(f1(k/2),50,28,'#FFD278','#8E8E8E',3)+C(f1(k/2),50,16,'#FFF3C4'));
      return [d_sh(.5,.55,.42,.32),F(E(34,37,7,3.5,'#C9C2B6')),Y(.5,.5,.3,0,.08,'#8E8E8E'),Y(.5,.5,.22,.08,.14,g),Y(.5,.5,.1,.14,.62,'#A3A3A3'),Y(.5,.5,.12,.34,.4,'#8E8E8E'),
        B(.24,.24,.76,.76,.62,.7,'#8E8E8E'),B(.3,.3,.7,.7,.7,.74,g),B(.32,.32,.68,.68,.74,1.06,'#B0B0B0',{f:wf,rt:wr}),
        B(.14,.14,.86,.86,1.06,1.12,'#7A7A7A',{tp:'<g opacity=".85">'+C(10,30,2.6,'#7FA65A')+C(30,11,2,'#7FA65A')+C(32,30,1.6,'#7FA65A')+'</g>'}),B(.22,.22,.78,.78,1.12,1.2,'#848484'),B(.3,.3,.7,.7,1.2,1.27,'#8E8E8E'),B(.38,.38,.62,.62,1.27,1.32,g),
        Y(.5,.5,.06,1.32,1.37,g),O(.5,.5,1.44,.07,'#A3A3A3'),O(.5,.5,1.53,.03,'#B0B0B0'),
        O(.16,.84,.06,.06,'#7FA65A'),O(.84,.8,.1,.1,'#4E9A45'),O(.76,.89,.07,.07,'#5DAE52'),O(.9,.7,.17,.03,'#F28CB1')]; }},
    {id:'d_trampoline',n:'彈跳床',cat:'戶外',w:2,h:2,c:1400,u:35,act:'sport',nw:1,m:function(){
      var L=[d_sh(1,1,.97,.87)];
      for(var i=0;i<6;i++){ var a=i/6*6.2832+.5, x=1+Math.cos(a)*.82, y=1+Math.sin(a)*.82; L.push(B(x-.04,y-.04,x+.04,y+.04,0,.32,'#5B6B7A')); }
      return L.concat([Y(1,1,.93,.3,.36,'#8E9AA6','#8E9AA6'),Y(1,1,.92,.36,.43,'#4F81BD','#4F81BD'),Y(1,1,.8,.43,.44,'#F2C14E','#F2C14E'),Y(1,1,.74,.44,.45,'#2A2E35','#2A2E35'),Y(1,1,.14,.45,.455,'#E0443E','#E0443E'),
        O(1.25,.82,.6,.12,'#F28C28'),
        B(.8,1.9,.84,1.98,0,.3,'#5B6B7A'),B(1.16,1.9,1.2,1.98,0,.3,'#5B6B7A'),B(.84,1.91,1.16,1.97,.09,.12,'#8E9AA6'),B(.84,1.91,1.16,1.97,.2,.23,'#8E9AA6'),
        B(1.44,1.8,1.58,1.86,0,.05,'#E0443E'),B(1.46,1.9,1.6,1.96,0,.05,'#E0443E')]); }},
    {id:'d_pergola',n:'花棚架',cat:'戶外',w:3,h:2,c:1750,u:45,nw:1,m:function(){
      var w='#F4F1EA', L=[d_sh(1.5,1,1.45,.95)];
      [[.1,.1],[2.74,.1],[.1,1.74],[2.74,1.74]].forEach(function(q){ L.push(B(q[0],q[1],q[0]+.16,q[1]+.16,0,1.9,w)); });
      var kb=nW(3,.14), bm=R(0,0,kb,100,'#E9E4DA'); for(var x=40;x<kb;x+=135) bm+=R(f1(x),22,26,56,'#D9D2C3',4);
      L.push(B(0,.12,3,.24,1.9,2.04,'#E9E4DA',{f:nU(3,.14,bm)}),B(0,1.76,3,1.88,1.9,2.04,'#E9E4DA',{f:nU(3,.14,bm)}));
      for(var i=0;i<7;i++) L.push(B(.16+i*.42,.02,.26+i*.42,1.98,2.04,2.12,'#C9A06B'));
      [[.5,.6],[1.3,1.1],[2.1,.5],[2.5,1.45],[.9,1.55]].forEach(function(q,i){ L.push(O(q[0],q[1],2.18,.15,i%2?'#5DAE52':'#4E9A45')); });
      [[.55,1.94],[1.15,1.94],[1.75,1.94],[2.35,1.94],[2.93,.9]].forEach(function(q){ L.push(O(q[0],q[1],1.86,.06,'#9C7FD6'),O(q[0],q[1],1.75,.05,'#B9A0E8'),O(q[0],q[1],1.65,.04,'#D2C4F2')); });
      return L.concat([B(.9,.85,2.1,1.15,.4,.46,'#B07F4E',{tp:Ln(36,38,84,38,'#8A5E3C',.8)+Ln(36,42,84,42,'#8A5E3C',.8)}),B(.95,.9,1.05,1.1,0,.4,'#8A6A4F'),B(1.95,.9,2.05,1.1,0,.4,'#8A6A4F'),
        O(2.86,1.86,.5,.08,'#4E9A45'),O(2.84,1.88,1.0,.08,'#5DAE52'),O(2.87,1.85,1.45,.08,'#4E9A45')]); }},
    {id:'d_birdpole',n:'鳥屋立柱',cat:'戶外',w:1,h:1,c:520,nw:1,m:function(){
      var k=nW(.44,.46), ln=Ln(0,33,k,33,'#D9A93A',1.6)+Ln(0,66,k,66,'#D9A93A',1.6);
      var hf=nU(.44,.46,R(0,0,k,100,'#F2C14E')+ln+C(f1(k/2),42,14,'#5B4636','#B07F4E',3)+nHeart(f1(k/2),80,7,'#E0443E'));
      var hr=nU(.44,.46,R(0,0,k,100,'#F2C14E')+ln+R(f1(k/2-14),28,28,28,'#FFE9A8',3,'#B07F4E',2.4)+Ln(f1(k/2),28,f1(k/2),56,'#B07F4E',2)+star(f1(k/2),80,7,'#FFFFFF'));
      return [d_sh(.5,.55,.3,.24),O(.42,.6,.05,.06,'#9A9A9A'),O(.6,.62,.04,.05,'#B0B0B0'),Y(.5,.5,.035,0,.9,'#8A6A4F'),Y(.5,.5,.2,.9,.94,'#8A6A4F','#6B4C33'),Y(.5,.5,.17,.94,.95,'#E6CC8E','#E6CC8E'),Y(.5,.5,.035,.95,1.4,'#8A6A4F'),
        B(.3,.3,.7,.7,1.4,1.46,'#6B4C33'),B(.28,.28,.72,.72,1.46,1.92,'#F2C14E',{f:hf,rt:hr}),B(.47,.72,.53,.8,1.56,1.59,'#8A6A4F'),
        W(.2,.2,.8,.8,1.92,2.2,'#C0504D','x'),B(.2,.46,.8,.54,2.17,2.22,'#8E3B3B'),
        B(.5,.48,.58,.52,2.26,2.29,'#3F6FA8'),O(.64,.5,2.29,.06,'#4F81BD'),O(.7,.52,2.35,.04,'#4F81BD'),O(.735,.535,2.35,.012,'#F28C28'),
        O(.24,.76,.1,.09,'#5DAE52'),O(.28,.8,.17,.035,'#F28CB1'),O(.78,.26,.09,.08,'#4E9A45'),O(.8,.24,.15,.03,'#F2C14E')]; }},
    {id:'d_rockery',n:'庭園假山',cat:'戶外',w:2,h:2,c:1700,u:40,nw:1,m:function(){
      var rk=function(fw,fh,c,s){ var k=nW(fw,fh), hx=f1(k*(s?.4:.62)); return nU(fw,fh,R(0,0,k,100,c)+Pa('M'+f1(k*.2)+' 0 l'+f1(k*.08)+' 30 l-'+f1(k*.05)+' 25 M'+f1(k*.78)+' 100 l-'+f1(k*.06)+' -35 l'+f1(k*.1)+' -20','',shade(c,.7),2.4)
          +E(hx,55,k*.08,14,shade(c,.55))+E(hx,57,k*.05,8,shade(c,.32))+E(k*.15,90,k*.13,9,'#7FA65A')+E(k*.86,14,k*.08,6,'#8DB86A')); };
      return [d_sh(1,1.05,.95,.9),
        B(.15,.2,1.1,1.0,0,.45,'#8E8E8E',{f:rk(.95,.45,'#8E8E8E',1),rt:rk(.8,.45,'#8E8E8E',0)}),B(.3,.3,.95,.85,.45,.9,'#A0A0A0',{f:rk(.65,.45,'#A0A0A0',0),rt:rk(.55,.45,'#A0A0A0',1)}),
        B(.45,.4,.85,.72,.9,1.28,'#929292',{f:rk(.4,.38,'#929292',1),rt:rk(.32,.38,'#929292',0)}),B(1.1,.25,1.65,.85,0,.58,'#9A9A9A',{f:rk(.55,.58,'#9A9A9A',0),rt:rk(.6,.58,'#9A9A9A',1)}),B(1.15,.35,1.5,.7,.58,.76,'#A8A8A8'),
        O(.32,1.2,.16,.18,'#9A9A9A'),O(1.82,.6,.13,.14,'#8E8E8E'),O(.62,1.62,.09,.1,'#A0A0A0'),
        Y(1.2,1.45,.42,0,.1,'#9A9A9A','#6FB7DE'),B(1.2,.85,1.45,.9,.08,.6,'#9CD3EA',{f:nU(.25,.52,R(0,0,nW(.25,.52),100,'#9CD3EA')+Pa('M12 0 V100 M28 0 V100 M44 0 V100','','#FFFFFF',3,' stroke-dasharray="14 8"'))}),B(1.2,.9,1.45,1.1,0,.09,'#8ED2F0'),
        Y(.62,.56,.03,1.28,1.5,'#6B4A2E'),Y(.56,.58,.17,1.48,1.55,'#3E7E4A','#4E9A55'),Y(.76,.5,.14,1.44,1.5,'#3E7E4A','#4E9A55'),Y(.64,.56,.12,1.6,1.66,'#3E7E4A','#5AA860'),
        B(1.24,.44,1.4,.6,.76,.88,'#C0504D'),W(1.2,.4,1.44,.64,.88,1.0,'#3F5A6A','x'),
        O(1.05,1.5,.11,.035,'#F28C28'),O(1.35,1.32,.11,.03,'#FFFFFF'),Y(1.42,1.66,.07,.1,.11,'#5DA05A','#6CB36A'),O(1.44,1.65,.13,.02,'#F7C6D8')]; }},
    {id:'d_wheelbarrow',n:'園藝手推車',cat:'戶外',w:2,h:1,c:680,nw:1,m:function(){
      var gr='#4A9068', kf=nW(1.1,.21), kr=nW(.64,.21), rv=function(k){ var s=R(0,0,k,100,gr)+R(0,0,k,16,shade(gr,1.15)); for(var x=10;x<k;x+=40) s+=C(f1(x),30,3,'#2E6A48'); return s; };
      return [d_sh(1,.55,.9,.36),
        B(.55,.24,.6,.3,0,.42,'#3A3D44'),B(.55,.7,.6,.76,0,.42,'#3A3D44'),
        O(1.74,.5,.16,.15,'#2B2F36'),O(1.8,.53,.17,.05,'#BFC5CC'),B(1.5,.405,1.59,.435,.15,.19,'#3A3D44'),B(1.5,.565,1.8,.595,.15,.19,'#3A3D44'),
        B(.62,.26,1.5,.74,.3,.45,'#3F7E5A'),B(.5,.18,1.6,.82,.45,.66,gr,{f:nU(1.1,.21,rv(kf)),rt:nU(.64,.21,rv(kr))}),B(.48,.16,1.62,.84,.66,.7,'#2E6A48',{t:'#6B4A2E'}),
        B(.04,.24,.62,.3,.42,.47,'#8A6A4F'),B(.04,.7,.62,.76,.42,.47,'#8A6A4F'),B(0,.235,.14,.305,.41,.48,'#2B2F36'),B(0,.695,.14,.765,.41,.48,'#2B2F36'),
        Y(.8,.38,.08,.7,.82,'#C97B63','#6B4A2E'),O(.8,.38,.9,.08,'#5DAE52'),O(.82,.4,.98,.035,'#F28CB1'),
        Y(1.08,.62,.08,.7,.82,'#D98E74','#6B4A2E'),O(1.08,.62,.9,.08,'#4E9A45'),O(1.06,.6,.98,.035,'#F2C14E'),
        Y(1.32,.4,.08,.7,.82,'#C97B63','#6B4A2E'),O(1.32,.4,.9,.08,'#6CC060'),
        B(1.3,.62,1.58,.68,.71,.74,'#8E9AA6'),B(1.18,.63,1.32,.67,.71,.74,'#8A6A4F')]; }},
    {id:'d_flagpole',n:'庭院旗桿',cat:'戶外',w:1,h:1,c:420,nw:1,m:function(){
      var kf=nW(.46,.46), fl=nU(.46,.46,R(0,0,kf,100,'#FFFFFF')+R(0,0,f1(kf),12,'#4F81BD')+R(0,88,f1(kf),12,'#4F81BD')+C(f1(kf*.5),56,21,'#E0443E')+E(kf*.43,50,6,4,'#F28C82')+star(f1(kf*.5),35,9,'#5DAE52')+Tx(f1(kf*.5),84,'FOCUS','11','#4F81BD',' font-weight="800"'));
      return [d_sh(.5,.55,.38,.3),F(C(20,20,15,'#BFE3A8')),B(.3,.3,.7,.7,0,.08,'#B8B4AC'),B(.38,.38,.62,.62,.08,.16,'#C9C2B6'),
        Y(.5,.5,.03,.16,1.4,'#C9CED6'),Y(.5,.5,.022,1.4,2.5,'#D6DBE2'),O(.5,.5,2.54,.045,'#E2C25A'),Y(.535,.5,.004,.45,2.46,'#F4F1EA'),B(.52,.48,.56,.52,.9,.96,'#8E9AA6'),
        B(.53,.48,.99,.5,1.88,2.34,'#FFFFFF',{f:fl,rt:R(0,0,100,100,'#E9E4DA')})].concat(d_ring(.5,.5,.37,.06,6,.065,['#5DAE52','#4E9A45'],.5),d_ring(.5,.5,.37,.13,6,.03,['#F28CB1','#F2C14E','#FFFFFF'],.5)); }},

    {id:'d_bakery',n:'麵包展示櫃',cat:'店面',w:2,h:1,c:1500,u:30,inc:2,nw:1,m:function(){
      var kf=nW(1.8,.48), kr=nW(.63,.48);
      var gl=function(k,side){ var s=R(0,0,k,100,'#F2F9FB')+R(0,48,k,4,'#D9C7A8')+R(0,95,k,5,'#D9C7A8');
          if(!side){ [30,90,150].forEach(function(x){ s+=R(x-22,30,44,14,'#D9A05B',7,'#B07A3A',1.2)+Ln(x-12,33,x-6,41,'#F2D8A8',1.6)+Ln(x,33,x+6,41,'#F2D8A8',1.6); });
            [215,270].forEach(function(x){ s+=Pa('M'+(x-18)+' 44 Q'+x+' 16 '+(x+18)+' 44 Q'+x+' 34 '+(x-18)+' 44 Z','#E0A050','#B07A3A',1.2); });
            [330,380,425].forEach(function(x){ s+=E(x,38,18,10,'#C8873E','#9A6230',1.2)+C(x-5,34,1.4,'#FFF6E6')+C(x+4,32,1.4,'#FFF6E6')+C(x+1,38,1.4,'#FFF6E6'); });
            [40,110,180].forEach(function(x,i){ s+=Pa('M'+(x-22)+' 92 L'+(x+22)+' 92 L'+(x+22)+' 70 Z',['#F7C6D9','#F6E7A8','#E9D6B5'][i],'#B08A5A',1.2)+R(x+2,70,20,5,'#FFFFFF')+C(x+14,66,4,'#E0443E'); });
            [250,310,370,420].forEach(function(x,i){ s+=C(x,80,15,['#F28CB1','#8B5A3C','#F6E7A8','#9BD3A8'][i],'#B07A3A',1.2)+C(x,80,5,'#F2F9FB'); });
            [60,200,330].forEach(function(x){ s+=R(x,52,30,10,'#FFFFFF',1,'#C0504D',.8)+Tx(x+15,60,'$35','8','#C0504D'); }); }
          else s+=R(14,30,40,14,'#D9A05B',7,'#B07A3A',1.2)+E(90,38,18,10,'#C8873E','#9A6230',1.2)+C(40,80,15,'#F28CB1','#B07A3A',1.2)+C(40,80,5,'#F2F9FB')+Pa('M78 92 L118 92 L118 70 Z','#F7C6D9','#B08A5A',1.2);
          return s+d_glint(10,6,20)+d_glint(f1(k-60),56,18); };
      var kc=nW(1.9,.62), cab=R(0,0,kc,100,'#B07F4E'), w3=kc/3;
      for(var i=0;i<3;i++){ var x=i*w3; cab+=R(f1(x+8),10,f1(w3-16),80,'#BC8C5C',4,'#8A5E3C',3)+Ln(f1(x+20),32,f1(x+w3-20),32,'#A57048',1.2)+Ln(f1(x+20),62,f1(x+w3-26),62,'#A57048',1.2)+C(f1(x+w3-20),50,4,'#E2C25A'); }
      var kcr=nW(.7,.62), cabr=R(0,0,kcr,100,'#B07F4E')+R(8,10,f1(kcr-16),80,'#BC8C5C',4,'#8A5E3C',3);
      var ks=nW(.9,.28), sg=R(0,0,ks,100,'#F4ECD8')+R(5,8,f1(ks-10),84,'none',6,'#8A5E3C',3)+Tx(f1(ks/2),66,'BAKERY','46','#8A5E3C',' font-weight="800" letter-spacing="4"')+E(30,50,8,16,'#D9A05B')+E(f1(ks-30),50,8,16,'#D9A05B');
      return [d_sh(1,.58,.96,.42),B(.05,.2,1.95,.9,0,.62,'#B07F4E',{f:nU(1.9,.62,cab),rt:nU(.7,.62,cabr)}),B(.02,.17,1.98,.93,.62,.67,'#8A5E3C'),
        B(.1,.22,1.9,.85,.67,1.15,'#E3F4F8',{op:.93,t:'#F4FAFC',f:nU(1.8,.48,gl(kf,0)),rt:nU(.63,.48,gl(kr,1))}),B(.08,.2,1.92,.87,1.15,1.19,'#8A5E3C'),
        B(.55,.22,1.45,.28,1.19,1.47,'#F4ECD8',{f:nU(.9,.28,sg)}),
        Y(.4,.55,.17,1.19,1.27,'#C9A06B','#B58A55'),O(.35,.52,1.31,.08,'#D9A05B'),O(.47,.6,1.3,.07,'#C8873E'),O(.38,.64,1.29,.06,'#E0A050'),
        Y(1.25,.58,.03,1.19,1.27,'#FFFFFF'),Y(1.25,.58,.17,1.27,1.29,'#FFFFFF','#F4F1EA'),Y(1.25,.58,.13,1.29,1.42,'#F7C6D9','#FDF0F5'),Y(1.25,.58,.135,1.36,1.38,'#FFFFFF'),O(1.25,.58,1.46,.035,'#E0443E'),
        Y(1.72,.72,.05,1.19,1.21,'#8A5E3C'),O(1.72,.72,1.23,.04,'#E2C25A')]; }},
    {id:'d_fruit',n:'水果攤',cat:'店面',w:2,h:1,c:1100,inc:2,nw:1,m:function(){
      var kc=nW(.58,.25), sl=nU(.58,.25,R(0,0,kc,100,'#C9A06B')+Ln(0,33,kc,33,'#A57C4F',3)+Ln(0,66,kc,66,'#A57C4F',3)+R(f1(kc/2-26),28,52,44,'#F4ECD8',3)+Tx(f1(kc/2),60,'$30','26','#C0504D',' font-weight="700"'));
      var kc2=nW(.58,.5), sl2=nU(.58,.5,R(0,0,kc2,100,'#C9A06B')+Ln(0,33,kc2,33,'#A57C4F',2)+Ln(0,66,kc2,66,'#A57C4F',2));
      var kr=nW(.4,.25), slr=nU(.4,.25,R(0,0,kr,100,'#C9A06B')+Ln(0,33,kr,33,'#A57C4F',3)+Ln(0,66,kr,66,'#A57C4F',3)), kr2=nW(.4,.5), slr2=nU(.4,.5,R(0,0,kr2,100,'#C9A06B')+Ln(0,33,kr2,33,'#A57C4F',2)+Ln(0,66,kr2,66,'#A57C4F',2));
      var ks=nW(1.8,.28), sg=R(0,0,ks,100,'#F4ECD8')+R(5,8,f1(ks-10),84,'none',6,'#8A6A4F',3)+Tx(f1(ks/2),68,'新鮮水果','52','#2E7E3A',' font-weight="800"')+C(70,50,18,'#E0443E')+Pa('M70 32 q8 -10 14 -4','','#2E7E3A',3)+C(f1(ks-70),50,18,'#F28C28')+C(f1(ks-66),44,4,'#FFFFFF');
      var st=''; for(var x=0;x<80;x+=10) st+=R(x,.8,5,15.2,'#E0443E');
      var kv=nW(2,.1), sc=''; for(var x2=0,j=0;x2<kv;x2+=60,j++) sc+=Pa('M'+x2+' 0 h60 v50 a30 30 0 0 1 -60 0 Z',j%2?'#FFFFFF':'#E0443E');
      var L=[d_sh(1,.58,.96,.42),B(.05,.12,1.95,.95,0,.22,'#8A6A4F')];
      [.1,.73,1.36].forEach(function(x){ L.push(B(x,.55,x+.58,.95,.22,.47,'#C9A06B',{f:sl,rt:slr,t:'#A57C4F'}),B(x,.14,x+.58,.54,.22,.72,'#C9A06B',{f:sl2,rt:slr2,t:'#A57C4F'})); });
      [[.25,.68,.53,.08,'#E0443E'],[.42,.8,.53,.08,'#C62828'],[.56,.66,.53,.075,'#E0443E'],[.38,.68,.62,.075,'#E0443E'],[.88,.68,.53,.08,'#F28C28'],[1.05,.8,.53,.08,'#F2A33A'],[1.18,.66,.53,.075,'#F28C28'],
       [1.62,.76,.6,.16,'#3E8E4A'],[1.48,.64,.53,.07,'#B5D96A'],[1.85,.66,.53,.07,'#9BC75A'],
       [.95,.3,.78,.06,'#8064A2'],[1.08,.36,.78,.06,'#6E4F92'],[1.0,.43,.78,.06,'#8064A2'],[1.03,.35,.86,.055,'#9C7FD6'],
       [1.55,.3,.78,.07,'#F6D55C'],[1.72,.4,.78,.07,'#F2C14E'],[1.6,.44,.85,.065,'#F28C28']].forEach(function(q){ L.push(O(q[0],q[1],q[2],q[3],q[4])); });
      return L.concat([B(.18,.22,.6,.3,.72,.78,'#F2C14E'),B(.2,.32,.62,.4,.72,.78,'#F6D55C'),B(.16,.24,.2,.38,.72,.79,'#6B4A2E'),
        B(.06,.04,.12,.1,0,1.62,'#8A6A4F'),B(1.88,.04,1.94,.1,0,1.62,'#8A6A4F'),B(.12,.05,1.88,.1,1.22,1.5,'#F4ECD8',{f:nU(1.76,.28,sg)}),
        B(0,.02,2,.4,1.6,1.66,'#FFFFFF',{tp:st}),B(0,.4,2,.44,1.5,1.6,'#E0443E',{f:nU(2,.1,sc)})]); }},
    {id:'d_flowercart',n:'花車',cat:'店面',w:2,h:1,c:1250,u:25,inc:1,nw:1,m:function(){
      var kb=nW(1.6,.5), bf=R(0,0,kb,100,'#F4F1EA')+R(4,4,f1(kb-8),92,'none',6,'#8A6A4F',3)+Pa('M20 30 Q60 10 100 30 T180 30 T260 30 T340 30','','#7FA65A',3);
      [40,120,260,340].forEach(function(x,i){ bf+=C(x,24,6,['#F28CB1','#F2C14E','#E0443E','#B9A0E8'][i])+C(x,24,2.4,'#FFF6C8'); });
      bf+=C(f1(kb/2),64,32,'none','#6B4C33',7)+C(f1(kb/2),64,5,'#6B4C33');
      for(var a=0;a<8;a++){ var t=a*Math.PI/4; bf+=Ln(f1(kb/2),64,f1(kb/2+Math.cos(t)*30),f1(64+Math.sin(t)*30),'#8A6A4F',2.4); }
      bf+=Tx(76,80,'FLOWERS','22','#8A6A4F',' font-weight="700"')+Tx(f1(kb-70),80,'$99','24','#C0504D',' font-weight="700"');
      var kr=nW(.65,.5), rf=R(0,0,kr,100,'#F4F1EA')+R(4,4,f1(kr-8),92,'none',6,'#8A6A4F',3)+Tx(f1(kr/2),66,'花','44','#C0504D',' font-weight="700"');
      var L=[d_sh(1,.55,.92,.38),B(.15,.2,1.75,.85,.12,.62,'#F4F1EA',{f:nU(1.6,.5,bf),rt:nU(.65,.5,rf)}),B(.12,.17,1.78,.88,.62,.66,'#8A6A4F',{t:'#6B4A2E'}),
        B(.2,.25,.28,.33,0,.12,'#8A6A4F'),B(.2,.72,.28,.8,0,.12,'#8A6A4F'),
        B(1.78,.25,1.98,.3,.5,.55,'#8A6A4F'),B(1.78,.75,1.98,.8,.5,.55,'#8A6A4F'),B(1.93,.25,1.98,.8,.5,.56,'#6B4C33')];
      [[.4,.38,'#F28CB1'],[.75,.62,'#F2C14E'],[1.05,.38,'#E0443E'],[1.38,.62,'#B9A0E8'],[1.55,.36,'#FDF6F0']].forEach(function(q){ L.push(Y(q[0],q[1],.12,.66,.84,'#9AA3AD','#7E8A96'),O(q[0]-.05,q[1],.95,.08,q[2]),O(q[0]+.05,q[1]+.03,.93,.075,shade(q[2],.9)),O(q[0],q[1]-.03,1.03,.07,q[2]),O(q[0]+.06,q[1]-.05,.9,.05,'#5DAE52')); });
      return L; }},
    {id:'d_usedbook',n:'二手書攤',cat:'店面',w:2,h:1,c:900,inc:1,act:'idiom',nw:1,m:function(){
      var tpb=function(x0,y0,w,h,seed){ var s='', x=x0, i=0; while(x<x0+w-2){ var bw=3+((seed*7+i*5)%3); s+=R(f1(x),y0,f1(bw-.4),h,BKC[(i+seed)%BKC.length]); x+=bw; i++; } return s; };
      var kc=nW(.7,.15), cf=nU(.7,.15,R(0,0,kc,100,'#8A6A4F')+Ln(0,50,kc,50,'#6B4C33',3)+R(f1(kc/2-56),14,112,72,'#F4ECD8',4)+Tx(f1(kc/2),66,'一本 $50','44','#C0504D',' font-weight="700"'));
      var ku=nW(.5,.28), uf=nU(.5,.28,R(0,0,ku,100,'#C9A06B')+Ln(0,33,ku,33,'#A57C4F',3)+Ln(0,66,ku,66,'#A57C4F',3));
      var ks=nW(1.4,.28), sg=nU(1.4,.28,R(0,0,ks,100,'#3A3F47')+R(6,8,f1(ks-12),84,'none',6,'#C9A06B',4)+Tx(f1(ks/2),68,'二手書・好書交換','46','#F4F1EA',' font-weight="700"'));
      return [d_sh(1,.55,.96,.44),B(.05,.05,1.95,.4,0,1.5,'#8A6A4F',{f:booksFace(4,2,'#6B4C33'),rt:nU(.35,1.5,R(0,0,nW(.35,1.5),100,'#8A6A4F')+Ln(14,0,14,100,'#7A5A3D',1.4))}),
        B(.08,.48,.15,.55,0,.55,'#6B4C33'),B(1.85,.48,1.92,.55,0,.55,'#6B4C33'),B(.08,.85,.15,.92,0,.55,'#6B4C33'),B(1.85,.85,1.92,.92,0,.55,'#6B4C33'),
        B(.05,.45,1.95,.95,.55,.6,'#B07F4E'),
        B(.2,.55,.7,.9,0,.28,'#C9A06B',{f:uf,t:'#8A6A4F',tp:tpb(9,23,18,12,6)}),
        B(1.3,.6,1.7,.88,0,.08,'#4F81BD'),B(1.32,.62,1.66,.86,.08,.15,'#C0504D'),B(1.3,.6,1.68,.88,.15,.21,'#9BBB59'),
        B(.15,.5,.85,.9,.6,.75,'#8A6A4F',{f:cf,tp:tpb(7,21,26,14,1)}),B(1.0,.5,1.5,.9,.6,.72,'#8A6A4F',{tp:tpb(41,21,18,14,4)}),
        B(1.58,.58,1.9,.86,.6,.62,'#FFFFFF',{tp:Ln(69.6,24,69.6,34,'#C9C2B6',.6)+Ln(64,27,68.5,27,'#C9C2B6',.5)+Ln(64,30,68.5,30,'#C9C2B6',.5)+Ln(70.8,27,75,27,'#C9C2B6',.5)+Ln(70.8,30,75,30,'#C9C2B6',.5)}),
        B(.3,.1,1.7,.16,1.5,1.78,'#3A3F47',{f:sg}),Y(1.8,.22,.08,1.5,1.62,'#C97B63','#6B4A2E'),O(1.8,.22,1.7,.09,'#5DAE52')]; }},
    {id:'d_icecream',n:'冰淇淋車',cat:'店面',w:3,h:2,c:2400,u:60,inc:3,nw:1,m:function(){
      var w1=nW(2.2,.8), body=R(0,0,w1,100,'#FDF0F5')+R(0,60,w1,8,'#F28CB1')+R(0,68,w1,32,'#F7C6D9')
        +R(w1*.18,8,w1*.5,46,'#9CD0DF',3,'#7A5A3D',1.6)+Ln(w1*.18,30,w1*.68,30,'#FFFFFF',1.2)+R(w1*.16,52,w1*.54,6,'#E9D6B5',1,'#B08A5A',1)
        +Tx(w1*.43,66,'ICE CREAM','10','#C2185B',' font-weight="700" letter-spacing="1"')
        +C(w1*.12,86,13,'#2B2F36')+C(w1*.12,86,6,'#BFC5CC')+C(w1*.88,86,13,'#2B2F36')+C(w1*.88,86,6,'#BFC5CC')
        +[0,1,2].map(function(i){ return C(w1*(.76+i*.06),30,4,['#F28CB1','#8B5A3C','#9BD3A8'][i]); }).join(''),
        w2=nW(1.6,.8), side=R(0,0,w2,100,'#FDF0F5')+R(0,60,w2,8,'#F28CB1')+R(0,68,w2,32,'#F7C6D9')+C(w2*.2,86,13,'#2B2F36')+C(w2*.2,86,6,'#BFC5CC')+C(w2*.8,86,13,'#2B2F36')+C(w2*.8,86,6,'#BFC5CC'),
        cab=nW(1.6,.42), cabR=R(0,0,cab,100,'#FDF0F5')+R(cab*.1,14,cab*.8,62,'#BFE3F2',6,'#7A5A3D',2)+Ln(cab*.5,14,cab*.5,76,'#7A5A3D',2),
        stripe=''; for(var i=0;i<12;i++) stripe+=R(f1(20+i*4),72,4,8,i%2?'#FFFFFF':'#E0443E');   // tp 是整件家具的座標（一格 40），這塊從 x=.5、y=1.8 開始，所以要加 20、72
      return [F(E(60,40,56,30,'#000000','','',' opacity=".08"')),
        B(.1,.2,2.3,1.8,.15,.95,'#FDF0F5',{f:nU(2.2,.8,body),bk:nU(2.2,.8,body)}),
        B(2.3,.2,2.9,1.8,.15,.95,'#FDF0F5',{rt:nU(1.6,.8,side),f:R(0,0,100,100,'#FDF0F5')+R(0,60,100,8,'#F28CB1')+R(0,68,100,32,'#F7C6D9')}),
        B(2.3,.2,2.9,1.8,.95,1.37,'#FDF0F5',{rt:nU(1.6,.42,cabR),f:R(12,14,76,62,'#BFE3F2',6,'#7A5A3D',2)}),
        B(2.28,.18,2.92,1.82,1.37,1.43,'#F28CB1'),
        B(.08,.18,2.32,1.82,.95,1.03,'#F28CB1'),
        B(.5,1.8,1.7,2.0,.9,.95,'#FFFFFF',{tp:stripe,f:Pa('M0 0 '+[0,1,2,3,4,5].map(function(k){ return 'Q'+f1(k*16.7+8.3)+' 140 '+f1((k+1)*16.7)+' 0'; }).join(' ')+' Z','#E0443E')}),
        Y(1.2,1.0,.07,1.03,1.16,'#C98E4E'),Y(1.2,1.0,.13,1.16,1.34,'#D9A05B'),Y(1.2,1.0,.19,1.34,1.52,'#E0B070'),Y(1.2,1.0,.25,1.52,1.64,'#E8BE80'),
        O(1.2,1.0,1.84,.28,'#F8D4E8'),O(1.2,1.0,2.14,.22,'#8B5A3C'),O(1.2,1.0,2.4,.07,'#D0312D'),
        Y(2.75,1.85,.05,.35,.5,'#FFF6C8'),Y(2.75,.35,.05,.35,.5,'#FFF6C8')]; }},
    {id:'d_awning',n:'遮陽棚小攤',cat:'店面',w:2,h:2,c:1450,inc:1,nw:1,m:function(){
      var kc=nW(1.8,.85), cf=R(0,0,kc,100,'#C9A06B'); for(var x=0;x<kc;x+=22) cf+=Ln(f1(x),0,f1(x),100,'#B58A55',1.4);
      cf+=R(f1(kc/2-80),16,160,58,'#FFF6E6',6,'#8A5E3C',3)+Tx(f1(kc/2),46,'雞蛋糕','28','#C0504D',' font-weight="800"')+Tx(f1(kc/2),66,'一份 $40','16','#8A5E3C');
      var kr=nW(.65,.85), rf=R(0,0,kr,100,'#C9A06B'); for(x=0;x<kr;x+=22) rf+=Ln(f1(x),0,f1(x),100,'#B58A55',1.4);
      var st='', md=''; for(var i=0;i<8;i++) st+=R(i*10,0,5,80,'#E0443E');
      for(i=0;i<4;i++) for(var j=0;j<2;j++) md+=C(13+i*7.6,56+j*8,2.8,'#E8B060','#5B4636',.6);
      var sc=function(fw){ var k=nW(fw,.14), s=''; for(var x=0,j=0;x<k;x+=50,j++) s+=Pa('M'+x+' 0 h50 v50 a25 25 0 0 1 -50 0 Z',j%2?'#FFFFFF':'#E0443E'); return nU(fw,.14,s); };
      return [d_sh(1,1.05,.96,.9)].concat(nPosts(2,2,1.9,'#8A6A4F',.08),[
        B(.1,1.2,1.9,1.85,0,.85,'#C9A06B',{f:nU(1.8,.85,cf),rt:nU(.65,.85,rf)}),B(.06,1.16,1.94,1.89,.85,.9,'#8A5E3C'),
        B(.25,1.28,.95,1.75,.9,.96,'#3A3D44',{tp:md}),
        B(1.1,1.35,1.45,1.7,.9,.94,'#FFFFFF'),O(1.18,1.45,.97,.04,'#E8B060'),O(1.32,1.45,.97,.04,'#E8B060'),O(1.24,1.58,.97,.04,'#E8B060'),O(1.38,1.6,.97,.04,'#E8B060'),
        Y(1.72,1.42,.08,.9,1.1,'#F4F1EA','#E2C25A'),Y(1.72,1.42,.085,1.1,1.13,'#E0443E'),B(1.56,1.62,1.7,1.74,.9,1.06,'#E9D6B5',{f:C(50,45,16,'#E0443E')}),
        B(0,0,2,2,1.9,1.96,'#FFFFFF',{tp:st}),B(0,1.94,2,2,1.76,1.9,'#E0443E',{f:sc(2)}),B(1.94,0,2,1.94,1.76,1.9,'#E0443E',{rt:sc(1.94)}),
        Y(.5,1.92,.006,1.66,1.76,'#5B4636'),Y(.5,1.92,.055,1.48,1.66,'#E0443E','#F2C14E'),Y(1.5,1.92,.006,1.66,1.76,'#5B4636'),Y(1.5,1.92,.055,1.48,1.66,'#E0443E','#F2C14E')]); }},
    {id:'d_boba',n:'手搖飲吧台',cat:'店面',w:2,h:1,c:1700,u:40,inc:3,act:'drink',nw:1,m:function(){
      var kf=nW(1.9,.82), lg=R(0,0,kf,100,'#F4E3C8')+R(0,0,kf,10,'#9BBB59')+R(0,90,kf,10,'#7FA05A');
      lg+=Pa('M40 26 L80 26 L74 82 L46 82 Z','#C8A068','#8A5E3C',2)+R(38,22,44,6,'#FFFFFF',2)+Ln(66,8,62,26,'#E0443E',3)+[0,1,2,3,4].map(function(i){ return C(50+i*5,76-(i%2)*4,3,'#3A2A1E'); }).join('');
      lg+=Tx(175,50,'手搖飲','30','#5E7E3A',' font-weight="800"')+Tx(175,72,'珍珠奶茶 $55','15','#8A5E3C');
      var kr=nW(.65,.82), mr=R(0,0,kr,100,'#F4E3C8')+R(0,0,kr,10,'#9BBB59')+R(8,18,f1(kr-16),66,'#FFFFFF',4,'#C9A06B',1.6);
      for(var y=30;y<80;y+=12) mr+=Ln(16,y,f1(kr-30),y,'#C9A06B',2.4)+C(f1(kr-20),y,2.4,'#E0443E');
      var km=nW(1.08,.68), mn=R(0,0,km,100,'#3A3F47')+R(4,4,f1(km-8),92,'none',4,'#C9A06B',3)+Tx(f1(km/2),22,'MENU','16','#F2C14E',' font-weight="800"');
      for(y=36;y<92;y+=13) mn+=Ln(20,y,110,y,'#F4F1EA',2)+Ln(140,y,170,y,'#F28CB1',2);
      var L=[d_sh(1,.62,.96,.4),B(.05,.3,1.95,.95,0,.82,'#F4E3C8',{f:nU(1.9,.82,lg),rt:nU(.65,.82,mr)}),B(.02,.27,1.98,.98,.82,.87,'#8A5E3C'),B(.12,.27,1.2,.31,.87,1.55,'#3A3F47',{f:nU(1.08,.68,mn)})];
      [[.3,'#A0612E'],[.62,'#7FA05A'],[.94,'#C8A068']].forEach(function(q){ L.push(Y(q[0],.42,.11,.87,1.2,'#E9E4DA','#BFC5CC'),Y(q[0],.42,.115,1.0,1.08,q[1]),B(q[0]-.02,.53,q[0]+.02,.58,.92,.96,'#3A3D44')); });
      [[1.0,'#C8A068','#E0443E'],[1.2,'#F7C6D9','#4F81BD'],[1.4,'#9BD3A8','#F2C14E']].forEach(function(q){ L.push(Y(q[0],.78,.06,.87,1.03,q[1]),Y(q[0],.78,.062,.87,.91,'#3A2A1E'),Y(q[0],.78,.066,1.03,1.05,'#FFFFFF'),Y(q[0]+.02,.77,.012,1.05,1.18,q[2])); });
      var kz=nW(.3,.27);
      return L.concat([B(1.58,.38,1.88,.64,.87,1.14,'#E9E4DA',{f:nU(.3,.27,R(0,0,kz,100,'#E9E4DA')+R(14,14,f1(kz-28),28,'#3A3F47',3)+Tx(f1(kz/2),34,'88','18','#9BE07A')+C(f1(kz*.3),70,8,'#E0443E')+R(f1(kz*.5),62,f1(kz*.3),16,'#BFC5CC',2)),rt:R(0,0,100,100,'#E9E4DA')}),B(1.6,.4,1.86,.62,1.14,1.18,'#BFC5CC')]); }},
    {id:'d_clothes',n:'服飾吊架',cat:'店面',w:2,h:1,c:980,inc:1,nw:1,m:function(){
      var mt='#BFC5CC', gar=function(h,c,ty){ var k=nW(.5,h), s=R(0,0,k,100,c)+R(0,0,k,4,shade(c,.8));
          if(ty===0) s+=Pa('M'+f1(k/2-10)+' 0 Q'+f1(k/2)+' 14 '+f1(k/2+10)+' 0','#FFFFFF')+star(f1(k/2),45,f1(k*.16),'#FFFFFF');
          else if(ty===1){ for(var y=12;y<100;y+=14) s+=R(0,y,k,6,'#FFFFFF'); s+=Ln(f1(k/2),0,f1(k/2),100,shade(c,.75),1.4)+C(f1(k/2),20,1.6,'#FFFFFF')+C(f1(k/2),40,1.6,'#FFFFFF'); }
          else if(ty===2) s+=R(0,38,k,5,shade(c,.75))+nDots(k,52,14,4,['#FFFFFF'],2.6).replace(/cy="/g,'cy="5')+Pa('M'+f1(k/2-8)+' 0 L'+f1(k/2)+' 10 L'+f1(k/2+8)+' 0','#FFFFFF');
          else s+=Pa('M'+f1(k/2-16)+' 0 Q'+f1(k/2)+' 26 '+f1(k/2+16)+' 0','',shade(c,.7),3)+R(f1(k/2-14),58,28,18,shade(c,.85),4)+Ln(f1(k/2-5),12,f1(k/2-5),30,'#FFFFFF',1.4)+Ln(f1(k/2+5),12,f1(k/2+5),30,'#FFFFFF',1.4);
          return nU(.5,h,s+R(f1(k*.7),70,f1(k*.14),10,'#FFFFFF',1)); };
      var L=[d_sh(1,.5,.92,.34),B(.06,.22,.2,.78,.06,.1,mt),B(1.8,.22,1.94,.78,.06,.1,mt),O(.13,.26,.04,.04,'#3A3D44'),O(.13,.74,.04,.04,'#3A3D44'),O(1.87,.26,.04,.04,'#3A3D44'),O(1.87,.74,.04,.04,'#3A3D44'),
        B(.1,.47,.16,.53,.1,1.62,mt),B(1.84,.47,1.9,.53,.1,1.62,mt),B(.1,.47,1.9,.53,1.56,1.62,mt),B(.16,.3,1.84,.7,.28,.31,mt),
        B(.3,.34,.7,.66,.31,.45,'#F4ECD8',{f:nU(.4,.14,R(0,0,nW(.4,.14),100,'#F4ECD8')+R(30,30,f1(nW(.4,.14)-60),40,'#E0443E',6))}),B(1.3,.4,1.5,.5,.31,.37,'#FFFFFF',{f:R(0,60,100,40,'#4F81BD')}),B(1.32,.54,1.52,.64,.31,.37,'#FFFFFF',{f:R(0,60,100,40,'#4F81BD')}),
        B(1.9,.38,1.96,.62,1.1,1.36,'#E0443E',{rt:nU(.24,.26,Tx(f1(nW(.24,.26)/2),64,'SALE','30','#FFFFFF',' font-weight="800"'))})];
      [[.32,'#E0443E',.78,0],[.56,'#4F81BD',.72,1],[.8,'#F2C14E',.86,2],[1.04,'#9BBB59',.62,3],[1.28,'#F28CB1',.52,2],[1.52,'#8064A2',.74,0]].forEach(function(q){ L.push(B(q[0],.25,q[0]+.05,.75,q[2],1.48,q[1],{rt:gar(1.48-q[2],q[1],q[3])}),Y(q[0]+.025,.5,.008,1.48,1.56,'#8E9AA6')); });
      return L; }},
    {id:'d_toyshelf',n:'玩具貨架',cat:'店面',w:2,h:1,c:1050,u:20,inc:2,nw:1,m:function(){
      var kb=nW(1.9,1.5), bp=R(0,0,kb,100,'#FFF4D6')+nDots(kb,100,30,3,['#F7D77A','#F9E3A0','#FBD3E0'],3)+R(0,0,f1(kb),5,'#F2C14E');
      var tag=function(fw,fh,y0,c){ var k=nW(fw,fh), s=R(0,0,k,100,c); for(var x=40;x<k;x+=150) s+=R(x,y0,70,22,'#FFFFFF',3)+Tx(x+35,y0+17,'$99','18','#C0504D',' font-weight="700"'); return nU(fw,fh,s); };
      var kt=nW(1.1,.32), sg=R(0,0,kt,100,'#FFFFFF')+R(4,6,f1(kt-8),88,'none',10,'#F2C14E',5);
      [['T','#E0443E'],['O','#4F81BD'],['Y','#9BBB59'],['S','#F28C28']].forEach(function(q,i){ sg+=Tx(f1(kt/2-84+i*56),76,q[0],'66',q[1],' font-weight="900"'); });
      sg+=star(26,50,12,'#F2C14E')+star(f1(kt-26),50,12,'#F2C14E');
      var kr=nW(.81,.78), sr=nU(.81,.78,R(0,0,kr,100,'#E0443E')+star(20,20,8,'#F2C14E')+star(f1(kr-24),30,7,'#FFFFFF')+star(40,70,7,'#FFFFFF'));
      return [d_sh(1,.55,.96,.44),B(.05,.05,1.95,.14,0,1.5,'#FFF4D6',{f:nU(1.9,1.5,bp)}),B(.45,.06,1.55,.12,1.5,1.82,'#FFFFFF',{f:nU(1.1,.32,sg)}),
        B(.1,.14,1.9,.41,0,.78,'#E0443E',{f:tag(1.8,.78,8,'#E0443E')}),B(.1,.41,1.9,.68,0,.5,'#F2C14E',{f:tag(1.8,.5,10,'#F2C14E')}),B(.1,.68,1.9,.95,0,.22,'#4F81BD',{f:tag(1.8,.22,30,'#4F81BD'),rt:nU(.27,.22,R(0,0,nW(.27,.22),100,'#4F81BD')+star(f1(nW(.27,.22)/2),50,20,'#FFFFFF'))}),
        B(1.86,.14,1.9,.41,0,.78,'#E0443E',{rt:sr}),
        B(.25,.72,.6,.9,.27,.37,'#4F81BD',{f:nU(.35,.1,R(0,0,nW(.35,.1),100,'#4F81BD')+R(20,20,40,40,'#F2C14E',4)+R(110,20,40,40,'#F2C14E',4))}),B(.32,.75,.52,.87,.37,.45,'#9CD0DF'),B(.24,.7,.61,.92,.22,.27,'#2B2F36'),
        O(.85,.82,.31,.09,'#E0443E'),O(1.2,.82,.3,.07,'#F2C14E'),O(1.26,.85,.4,.045,'#F2C14E'),O(1.3,.87,.4,.015,'#F28C28'),
        B(1.5,.72,1.66,.88,.22,.38,'#9BBB59',{f:Tx(50,74,'A','64','#FFFFFF',' font-weight="800"')}),B(1.68,.74,1.84,.9,.22,.38,'#8064A2',{f:Tx(50,74,'B','64','#FFFFFF',' font-weight="800"')}),
        O(.38,.55,.6,.1,'#B07F4E'),O(.38,.57,.76,.08,'#C08B5A'),O(.32,.55,.83,.03,'#B07F4E'),O(.44,.57,.83,.03,'#B07F4E'),O(.41,.64,.76,.022,'#F4E3C8'),
        B(.82,.45,1.0,.63,.5,.7,'#BFC5CC',{f:nU(.18,.2,R(0,0,nW(.18,.2),100,'#BFC5CC')+C(30,40,8,'#E0443E')+C(62,40,8,'#9BE07A')+R(22,64,50,10,'#5B6B7A',3))}),B(.85,.48,.97,.6,.7,.82,'#9AA3AD',{f:C(30,45,12,'#5CE1E6')+C(70,45,12,'#5CE1E6')}),O(.91,.54,.86,.02,'#E0443E'),
        Y(1.45,.55,.07,.5,.76,'#FFFFFF'),Y(1.45,.55,.05,.76,.84,'#E0443E'),Y(1.45,.55,.025,.84,.9,'#E0443E'),
        O(.42,.28,.88,.09,'#FDF6F0'),O(.42,.3,1.01,.07,'#FDF6F0'),B(.38,.28,.41,.31,1.05,1.17,'#FDF6F0'),B(.44,.28,.47,.31,1.05,1.17,'#FDF6F0'),
        Y(.95,.28,.11,.78,.94,'#E0443E','#F4ECD8'),Y(.95,.28,.115,.82,.84,'#F2C14E'),
        Y(1.5,.28,.05,.8,.86,'#4BACC6'),Y(1.5,.28,.09,.86,.92,'#4BACC6','#7FD0E4'),Y(1.5,.28,.015,.92,1.0,'#F2C14E')]; }},
    {id:'d_neon',n:'霓虹招牌',cat:'店面',w:2,h:1,c:1900,u:50,lamp:1,inc:2,nw:1,m:function(){
      var k=nW(1.84,1.2), nf=R(0,0,k,100,'#1F2A4D')+nBricks(k,100,'#2A3760',6);
      nf+=R(8,8,f1(k-16),84,'none',12,'#5CE1E6',7,' opacity=".35"')+R(8,8,f1(k-16),84,'none',12,'#C8FBFF',2.2);
      nf+=Tx(f1(k/2),56,'OPEN','40','none',' stroke="#FF6FB5" stroke-width="6" opacity=".45" font-weight="800"')+Tx(f1(k/2),56,'OPEN','40','none',' stroke="#FFE0F0" stroke-width="1.8" font-weight="800"');
      var cup='M28 66 h20 v10 q0 8 -10 8 q-10 0 -10 -8 Z M48 69 q7 0 7 5 q0 5 -7 5 M33 62 q-3 -4 0 -8 M41 62 q-3 -4 0 -8';
      nf+=Pa(cup,'','#F2C14E',5,' opacity=".4"')+Pa(cup,'','#FFF3B0',1.6)+Tx(f1(k-36),82,'24H','14','none',' stroke="#5CE1E6" stroke-width="1.4" font-weight="800"')+star(f1(k-30),24,4,'#FFFFFF')+star(40,26,3,'#FFFFFF');
      var ks=nW(.16,1.2), sd=nU(.16,1.2,R(0,0,ks,100,'#2A3760')+C(f1(ks/2),12,1.4,'#BFC5CC')+C(f1(ks/2),88,1.4,'#BFC5CC'));
      return [d_sh(1,.52,.92,.3),B(.15,.3,.45,.7,0,.06,'#3A3D44'),B(1.55,.3,1.85,.7,0,.06,'#3A3D44'),B(.27,.47,.33,.53,.06,.55,'#555555'),B(1.67,.47,1.73,.53,.06,.55,'#555555'),
        B(.08,.42,1.92,.58,.5,1.7,'#1F2A4D',{f:nU(1.84,1.2,nf),rt:sd}),B(.06,.4,1.94,.6,1.7,1.74,'#3A3D44'),
        B(.5,.5,.54,.7,1.74,1.78,'#3A3D44'),Y(.52,.74,.04,1.66,1.78,'#3A3D44','#FFF3B0'),B(1.46,.5,1.5,.7,1.74,1.78,'#3A3D44'),Y(1.48,.74,.04,1.66,1.78,'#3A3D44','#FFF3B0'),
        Y(1.82,.62,.008,.08,.5,'#2B2F36'),B(1.74,.66,1.9,.82,0,.1,'#555555',{f:C(50,50,14,'#9BE07A')})]; }},
    {id:'d_tunnel',n:'貓咪隧道',cat:'寵物',w:2,h:1,c:520,act:'pet',nw:1,m:function(){
      var c='#8064A2', c2='#9D86C0', rb=[]; for(var xi=.2;xi<1.72;xi+=.1) rb.push(xi);
      var rib=function(fw,fh,extra){ var k=nW(fw,fh), s=R(0,0,k,100,c); rb.forEach(function(xi){ s+=R(f1((xi-.1)/1.65*k),0,f1(.03/1.65*k),100,c2); }); return nU(fw,fh,s+(extra||'')); };
      var kl=nW(1.65,.42), hole=E(f1((.7-.1)/1.65*kl),50,26,22,'#2A1F3A',c2,4)+C(f1((.7-.1)/1.65*kl+8),56,7,'#F2A33A')+C(f1((.7-.1)/1.65*kl+3),50,2.2,'#FFE0C8')+C(f1((.7-.1)/1.65*kl+13),50,2.2,'#FFE0C8');
      var ko=nW(.6,.42), op=nU(.6,.42,R(0,0,ko,100,c)+Pa('M24 100 V62 A'+f1(ko/2-24)+' 50 0 0 1 '+f1(ko-24)+' 62 V100 Z','#2A1F3A',c2,8));
      var tp=''; rb.forEach(function(xi){ tp+=Ln(f1(xi*40+.6),13.6,f1(xi*40+.6),26.4,c2,1.2); });
      return [F(E(38,22,36,13,'#F4ECD8')),d_sh(.95,.52,.88,.32),B(.1,.2,1.75,.8,0,.42,c,{f:rib(1.65,.42,hole),rt:op}),B(.1,.26,1.75,.74,.42,.54,c,{f:rib(1.65,.12)}),B(.1,.34,1.75,.66,.54,.6,shade(c,1.08),{f:rib(1.65,.06),tp:tp}),
        O(1.82,.5,.17,.12,'#F2A33A'),W(1.76,.37,1.86,.45,.25,.34,'#F2A33A','y'),W(1.76,.55,1.86,.63,.25,.34,'#F2A33A','y'),O(1.93,.5,.13,.035,'#FFFFFF'),O(1.92,.45,.2,.018,'#2A2A2A'),O(1.92,.55,.2,.018,'#2A2A2A'),O(1.955,.5,.155,.012,'#F28CB1'),
        O(.45,.9,.06,.06,'#F28CB1'),O(.28,.88,.05,.05,'#F2C14E'),Y(.36,.9,.006,0,.02,'#8A6A4F')]; }},
    {id:'d_parrot',n:'鸚鵡棲架',cat:'寵物',w:1,h:1,c:640,act:'pet',nw:1,m:function(){
      return [d_sh(.5,.55,.38,.3),Y(.5,.5,.32,0,.06,'#8A6A4F','#A57C4F'),Y(.5,.5,.29,.06,.1,'#F4ECD8','#E6CC8E'),Y(.5,.5,.03,.1,1.46,'#8A6A4F'),
        B(.12,.47,.88,.53,1.44,1.49,'#B07F4E'),Y(.16,.5,.06,1.41,1.5,'#4F81BD','#F2C14E'),Y(.84,.5,.06,1.41,1.5,'#4F81BD','#9CD3EA'),B(.3,.47,.7,.53,.9,.94,'#B07F4E'),
        B(.6,.6,.62,.62,.1,.9,'#C9A06B'),B(.72,.6,.74,.62,.1,.9,'#C9A06B'),B(.62,.6,.72,.62,.3,.32,'#C9A06B'),B(.62,.6,.72,.62,.5,.52,'#C9A06B'),B(.62,.6,.72,.62,.7,.72,'#C9A06B'),
        B(.38,.48,.42,.52,1.2,1.5,'#3B6FD0'),B(.4,.48,.44,.52,1.24,1.5,'#E0443E'),
        O(.42,.5,1.58,.08,'#E0443E'),O(.4,.56,1.6,.06,'#3B6FD0'),O(.38,.59,1.53,.035,'#F2C14E'),O(.44,.5,1.71,.065,'#E0443E'),O(.47,.53,1.73,.03,'#FFFFFF'),O(.5,.5,1.71,.025,'#2A2A2A'),O(.475,.555,1.745,.01,'#2A2A2A'),
        Y(.7,.5,.005,1.2,1.44,'#8A6A4F'),O(.7,.5,1.18,.03,'#F28C28'),O(.7,.5,1.12,.028,'#F2C14E'),O(.7,.5,1.06,.025,'#9BBB59'),O(.7,.5,1.0,.022,'#E2C25A'),
        O(.3,.7,.12,.02,'#E6CC8E'),O(.62,.3,.12,.02,'#C9A06B')]; }},
    {id:'d_turtle',n:'烏龜缸',cat:'寵物',w:2,h:1,c:760,act:'fish',nw:1,m:function(){
      var k=nW(1.8,.55), kr=nW(.6,.55), tf=function(w,a){ var s=R(0,0,w,100,'#E8F6FA')+R(0,28,w,72,'#8ED2F0')+Ln(0,28,w,28,'#FFFFFF',2.4)+R(0,86,w,14,'#C9B79A')+'<g transform="translate(0 87)">'+nDots(w,12,a?24:8,a?5:2,['#A08868','#E6D6B8','#8E7A5A'],2.2)+'</g>';
          if(a){ s+=Pa('M40 88 q-6 -24 4 -44 M54 88 q8 -20 0 -40 M300 88 q-6 -26 6 -50','','#3E9E52',3.4)+E(120,80,26,12,'#8E8E8E')+E(260,82,18,9,'#9A9A9A')
            +E(200,56,22,12,'#5DA05A','#3E7E40',1.6)+Pa('M188 52 l6 -4 M200 50 v-5 M212 52 l-6 -4','','#3E7E40',1.4)+C(226,56,5,'#9BC75A')+E(186,64,6,3,'#9BC75A')+E(214,64,6,3,'#9BC75A')+C(150,40,2.4,'#FFFFFF')+C(156,34,1.8,'#FFFFFF'); }
          else s+=Pa('M30 88 q-6 -22 4 -40','','#3E9E52',3.4)+E(80,82,18,9,'#9A9A9A');
          return s+d_glint(8,6,20)+d_glint(f1(w-50),40,16); };
      var kd=nW(1.9,.4), dr=R(0,0,kd,100,'#8A6A4F')+R(8,10,f1(kd/2-12),80,'none',4,'#6B4C33',3)+R(f1(kd/2+4),10,f1(kd/2-12),80,'none',4,'#6B4C33',3)+C(f1(kd/2-16),50,4,'#E2C25A')+C(f1(kd/2+16),50,4,'#E2C25A');
      return [d_sh(1,.55,.98,.42),B(.05,.15,1.95,.85,0,.4,'#8A6A4F',{f:nU(1.9,.4,dr)}),
        B(.1,.2,1.9,.8,.4,.95,'#BFE4EE',{op:.9,t:'#9CD0DF',f:nU(1.8,.55,tf(k,1)),rt:nU(.6,.55,tf(kr,0)),tp:R(4.4,8.4,71.2,23.2,'none',0,'#3A3D44',1.4)+Pa('M10 16 q4 -2 8 0 M24 26 q4 -2 8 0','','#FFFFFF',.8)}),
        B(1.3,.3,1.85,.7,.95,1.03,'#C9A06B',{tp:Ln(52,14,74,14,'#A57C4F',.6)+Ln(52,20,74,20,'#A57C4F',.6)+Ln(52,26,74,26,'#A57C4F',.6)}),
        Y(1.55,.5,.12,1.03,1.07,'#3E7E40'),O(1.55,.5,1.12,.11,'#5DA05A'),O(1.69,.56,1.1,.04,'#9BC75A'),O(1.47,.62,1.05,.025,'#9BC75A'),O(1.64,.4,1.05,.025,'#9BC75A'),O(1.715,.585,1.115,.008,'#2A2A2A'),
        B(1.87,.46,1.91,.54,.95,1.55,'#3A3D44'),B(1.5,.47,1.91,.53,1.55,1.59,'#3A3D44'),Y(1.55,.5,.11,1.4,1.5,'#F28C28','#FFE7A0'),Y(1.55,.5,.06,1.5,1.56,'#F28C28'),
        Y(1.4,.38,.035,1.03,1.14,'#F2C14E','#E0443E')]; }},
    {id:'d_hutch',n:'兔子屋',cat:'寵物',w:2,h:1,c:900,u:25,act:'pet',nw:1,m:function(){
      var k=nW(1.42,.6), hf=R(0,0,k,100,'#C9A06B')+R(8,10,140,80,'#E9DCC4',3,'#8A5E3C',3);
      for(var x=16;x<148;x+=12) hf+=Ln(x,10,x,90,'#9AA3AD',1);
      for(var y=18;y<90;y+=12) hf+=Ln(8,y,148,y,'#9AA3AD',1);
      hf+=Pa('M10 88 q20 -10 40 0 q20 -12 40 0 q20 -8 40 0 q10 -6 16 0 Z','#E6CC8E')+R(162,10,f1(k-172),80,'#B58A55',3,'#8A5E3C',3)+Pa('M166 84 L'+f1(k-14)+' 16','','#8A5E3C',3)+nHeart(f1((162+k-10)/2),40,9,'#E0443E')+C(170,54,3,'#5B4636');
      var kr=nW(.78,.6), hr=R(0,0,kr,100,'#C9A06B'); for(x=0;x<kr;x+=16) hr+=Ln(x,0,x,100,'#B58A55',1.2); hr+=C(f1(kr/2),46,18,'#FFE9A8','#8A5E3C',3)+Ln(f1(kr/2),28,f1(kr/2),64,'#8A5E3C',2);
      var L=[d_sh(1,.55,.96,.42)].concat(legs(.1,.12,1.5,.86,.4,'#6B4C33',.08),[B(.06,.08,1.52,.9,.36,.4,'#8A6A4F'),B(.08,.1,1.5,.88,.4,1.0,'#C9A06B',{f:nU(1.42,.6,hf),rt:nU(.78,.6,hr)}),
        W(0,.02,1.58,.96,1.0,1.36,'#C0504D','x'),B(0,.46,1.58,.52,1.33,1.38,'#8E3B3B')]);
      for(var i=0;i<4;i++) L.push(B(1.5+i*.11,.55,1.61+i*.11,.8,0,.36-i*.09,'#B58A55',{t:'#C9A06B'}));
      return L.concat([O(1.8,.3,.1,.1,'#FDF6F0'),O(1.87,.34,.2,.065,'#FDF6F0'),B(1.84,.3,1.87,.33,.24,.37,'#FDF6F0'),B(1.88,.34,1.91,.37,.24,.37,'#FDF6F0'),O(1.71,.28,.12,.03,'#FFFFFF'),O(1.92,.37,.21,.01,'#2A2A2A'),
        B(1.6,.88,1.76,.92,0,.04,'#F28C28'),O(1.58,.9,.04,.03,'#5DAE52')]); }},
    {id:'d_petsofa',n:'寵物小沙發',cat:'寵物',w:1,h:1,c:700,act:'sit',nw:1,m:function(){
      var kb=nW(.8,.18), bf=nU(.8,.18,R(0,0,kb,100,'#4F81BD')+Ln(0,12,kb,12,'#F4F1EA',3)), kk=nW(.8,.36), bk=R(0,0,kk,100,'#3F6FA8');
      [[.2,30],[.4,30],[.6,30],[.8,30],[.3,62],[.5,62],[.7,62]].forEach(function(q){ bk+=C(f1(kk*q[0]),q[1],3,'#2F5A8A'); });
      bk+=Pa('M0 46 L'+f1(kk*.2)+' 30 L'+f1(kk*.4)+' 46 L'+f1(kk*.6)+' 30 L'+f1(kk*.8)+' 46 L'+f1(kk)+' 30','','#5A86C0',1.6);
      var pw=C(50,60,16,'#FFFFFF')+C(30,34,7,'#FFFFFF')+C(44,26,7,'#FFFFFF')+C(58,26,7,'#FFFFFF')+C(72,34,7,'#FFFFFF');
      return [d_sh(.5,.55,.44,.36)].concat(legs(.14,.16,.86,.84,.08,'#8A5E3C',.06),[
        B(.1,.12,.9,.88,.08,.26,'#4F81BD',{f:bf,rt:nU(.76,.18,R(0,0,nW(.76,.18),100,'#4F81BD')+Ln(0,12,nW(.76,.18),12,'#F4F1EA',3))}),
        B(.22,.3,.78,.86,.26,.36,'#7FA6D8',{tp:C(20,23,1.2,'#5A86C0')+C(20,31,1.2,'#5A86C0')+Ln(9,27,31,27,'#9CC0E8',.6)}),
        B(.1,.12,.9,.3,.26,.62,'#3F6FA8',{f:nU(.8,.36,bk)}),B(.1,.3,.22,.88,.26,.48,'#3F6FA8'),B(.78,.3,.9,.88,.26,.48,'#3F6FA8'),
        B(.5,.32,.72,.4,.36,.56,'#F2C14E',{f:pw}),
        B(.3,.54,.6,.6,.36,.41,'#FFF6E6'),O(.3,.52,.41,.035,'#FFF6E6'),O(.3,.62,.41,.035,'#FFF6E6'),O(.6,.52,.41,.035,'#FFF6E6'),O(.6,.62,.41,.035,'#FFF6E6'),
        F(Pa('M34 37 q-4 -3 -10 -1 q-6 2 -10 -1','','#E0443E',.8)),O(.86,.9,.06,.06,'#E0443E')]); }},
    {id:'d_hamsterfun',n:'倉鼠遊樂場',cat:'寵物',w:2,h:1,c:880,u:25,act:'pet',nw:1,m:function(){
      var tp=R(2,2,76,36,'#F4E3C8',3)+nDots(80,40,26,9,['#E6CC8E','#D9B98A','#FFFFFF'],1);
      var kh=nW(.5,.32), hf=nU(.5,.32,R(0,0,kh,100,'#C9A06B')+Pa('M'+f1(kh/2-18)+' 100 V58 A18 18 0 0 1 '+f1(kh/2+18)+' 58 V100 Z','#5B3A1E','#8A5E3C',3)+R(12,24,22,22,'#FFE9A8',2,'#8A5E3C',2)+R(f1(kh-34),24,22,22,'#FFE9A8',2,'#8A5E3C',2));
      var khr=nW(.4,.32), hr=nU(.4,.32,R(0,0,khr,100,'#C9A06B')+C(f1(khr/2),48,16,'#FFE9A8','#8A5E3C',3)+nHeart(f1(khr/2),84,6,'#E0443E'));
      var kt=nW(1.9,.1), tf=R(0,0,kt,100,'#F2C14E'); for(var x=40;x<kt;x+=80) tf+=C(x,50,12,'#E0A830');
      return [d_sh(1,.55,.98,.44),B(.05,.05,1.95,.95,0,.1,'#F2C14E',{t:'#F4E3C8',tp:tp,f:nU(1.9,.1,tf)}),
        Y(.45,.5,.05,.1,.22,'#FFFFFF'),Y(.45,.5,.3,.22,.3,'#F28CB1','#FBD3E0'),Y(.45,.5,.06,.3,.32,'#FFFFFF'),
        O(.55,.56,.37,.06,'#FDF6F0'),O(.6,.6,.42,.045,'#FDF6F0'),O(.58,.58,.47,.015,'#F28CB1'),O(.62,.62,.47,.015,'#F28CB1'),
        B(1.2,.15,1.7,.55,.1,.42,'#C9A06B',{f:hf,rt:hr}),W(1.15,.1,1.75,.6,.42,.62,'#E0443E','x'),
        Y(.95,.25,.08,.1,.55,'#9CD0DF','#BFE3F2'),Y(.95,.25,.09,.5,.56,'#4F81BD'),Y(.95,.25,.09,.1,.16,'#4F81BD'),
        Y(1.62,.78,.08,.1,.15,'#4F81BD','#E6CC8E'),O(1.6,.76,.16,.02,'#8A6A4F'),O(1.65,.8,.16,.02,'#5B4636'),
        O(.85,.74,.18,.08,'#F2A33A'),O(.9,.78,.17,.05,'#FFF6E6'),O(.94,.77,.25,.055,'#F2A33A'),O(.92,.73,.3,.018,'#F28CB1'),O(.97,.77,.3,.018,'#F28CB1'),O(.985,.81,.26,.01,'#2A2A2A'),
        B(1.25,.7,1.45,.76,.1,.14,'#C9A06B'),B(1.27,.8,1.47,.86,.1,.14,'#B58A55')]; }},
    {id:'d_tangyuan',n:'冬至湯圓桌',cat:'季節',w:2,h:1,c:880,u:20,mo:[12,1],nw:1,m:function(){
      var ka=nW(1.76,.08), ap=nU(1.76,.08,R(0,0,ka,100,'#9E3B34')+Pa('M0 50 '+(function(){ var d=''; for(var x=0;x<ka;x+=60) d+='q15 -40 30 0 q15 40 30 0 '; return d; })(),'','#E2C25A',8));
      var kr=nW(.62,.08), apr=nU(.62,.08,R(0,0,kr,100,'#9E3B34')+Ln(0,50,kr,50,'#E2C25A',8));
      var ks=nW(.2,.22), sg=nU(.2,.22,R(0,0,ks,100,'#E0443E')+R(6,6,f1(ks-12),88,'none',0,'#E2C25A',3)+Tx(f1(ks/2),46,'冬','30','#F2C14E',' font-weight="800"')+Tx(f1(ks/2),82,'至','30','#F2C14E',' font-weight="800"'));
      var L=[d_sh(1,.52,.96,.4)].concat(legs(.14,.21,1.86,.79,.32,'#7A2E28',.1),[B(.12,.19,1.88,.81,.32,.4,'#9E3B34',{f:ap,rt:apr}),B(.08,.15,1.92,.85,.4,.48,'#B5473F',{f:nU(1.84,.08,R(0,0,nW(1.84,.08),100,'#B5473F')+Ln(0,20,nW(1.84,.08),20,'#D9695F',6))}),
        B(.72,.15,1.28,.86,.42,.49,'#F2C14E',{tp:Ln(32,8,32,34,'#E0443E',.8)+Ln(48,8,48,34,'#E0443E',.8),f:nU(.56,.07,R(0,0,nW(.56,.07),100,'#F2C14E')+Ln(0,50,nW(.56,.07),50,'#E0443E',10))}),
        Y(1,.5,.11,.49,.53,'#FFFFFF','#F4F1EA'),Y(1,.5,.2,.53,.6,'#FFFFFF'),Y(1,.5,.205,.55,.58,'#4F81BD'),Y(1,.5,.24,.6,.66,'#FFFFFF','#F3E2C4'),
        O(.93,.45,.68,.05,'#FFFFFF'),O(1.06,.5,.68,.05,'#F8B8D0'),O(.98,.58,.68,.05,'#FFFFFF'),O(1.08,.39,.68,.045,'#F8B8D0'),O(.89,.56,.675,.045,'#F8B8D0'),
        Y(.45,.55,.1,.49,.56,'#FFFFFF','#F3E2C4'),O(.43,.53,.58,.035,'#FFFFFF'),O(.48,.58,.58,.035,'#F8B8D0'),B(.5,.62,.64,.65,.56,.58,'#FFFFFF'),
        Y(1.55,.42,.1,.49,.56,'#FFFFFF','#F3E2C4'),O(1.53,.4,.58,.035,'#F8B8D0'),O(1.58,.45,.58,.035,'#FFFFFF'),B(1.6,.5,1.74,.53,.56,.58,'#FFFFFF'),
        O(1.68,.7,.57,.07,'#3B6FD0'),B(1.74,.68,1.82,.72,.56,.6,'#3B6FD0'),O(1.68,.7,.66,.025,'#2F5A9A'),
        B(.22,.2,.42,.24,.48,.7,'#E0443E',{f:sg})]);
      return L; }},
    {id:'d_countdown',n:'跨年煙火台',cat:'季節',w:2,h:2,c:2000,u:50,mo:[12,1],nw:1,m:function(){
      var kb=nW(1.76,2.12), bw=function(cx,cy,r,c){ var s=''; for(var i=0;i<12;i++){ var a=i/12*6.2832; s+=Ln(f1(cx+Math.cos(a)*r*.3),f1(cy+Math.sin(a)*r*.3),f1(cx+Math.cos(a)*r),f1(cy+Math.sin(a)*r),c,1.6)+C(f1(cx+Math.cos(a)*r*1.12),f1(cy+Math.sin(a)*r*1.12),1.3,'#FFFFFF'); } return s+C(cx,cy,2.4,'#FFFFFF'); };
      var bd=R(0,0,kb,100,'#1B2440')+R(0,58,kb,42,'#232F55')+nDots(kb,56,18,7,['#FFFFFF','#BFE3F2'],.7)+bw(28,24,17,'#FF6FB5')+bw(72,18,13,'#5CE1E6')+bw(60,42,9,'#F2C14E')+bw(18,48,7,'#9BE07A')
        +R(8,60,f1(kb-16),26,'#111827',3,'#F2C14E',1.4)+Tx(f1(kb/2),80,'2027','19','#FF6FB5',' font-weight="900" letter-spacing="2"')+Tx(f1(kb/2),94,'HAPPY NEW YEAR','7','#5CE1E6',' font-weight="700"')+Tx(f1(kb/2),56,'3 · 2 · 1','6','#FFFFFF');
      var kp=nW(1.9,.18), pf=R(0,0,kp,100,'#3A3D44'); for(var x=20,j=0;x<kp;x+=40,j++) pf+=C(x,50,9,['#F2C14E','#FF6FB5','#5CE1E6'][j%3]);
      var kx=nW(.5,.32), xf=nU(.5,.32,R(0,0,kx,100,'#E0443E')+star(30,40,12,'#F2C14E')+star(f1(kx-30),60,10,'#FFFFFF')+R(0,80,f1(kx),8,'#F2C14E'));
      var L=[d_sh(1,1,.98,.9),B(.05,.05,1.95,1.95,0,.18,'#3A3D44',{f:nU(1.9,.18,pf),rt:nU(1.9,.18,pf)}),
        B(.06,.1,.14,.26,.18,2.36,'#8E9AA6'),B(1.86,.1,1.94,.26,.18,2.36,'#8E9AA6'),B(.14,.12,1.86,.22,.3,2.3,'#1B2440',{f:nU(1.72,2.0,bd)}),B(.06,.1,1.94,.26,2.36,2.42,'#8E9AA6'),
        B(.3,1.2,.8,1.7,.18,.5,'#E0443E',{f:xf,rt:xf}),B(.34,1.24,.76,1.66,.5,.53,'#F2C14E')];
      [[1.15,1.15,'#E0443E'],[1.35,1.15,'#4F81BD'],[1.55,1.15,'#9BBB59'],[1.15,1.4,'#F2C14E'],[1.35,1.4,'#8064A2'],[1.55,1.4,'#F28C28']].forEach(function(q){ L.push(Y(q[0],q[1],.08,.18,.55,q[2],'#2A2E35')); });
      return L.concat([Y(1.35,1.15,.008,.55,1.45,'#FFF3B0'),O(1.35,1.15,1.5,.05,'#FFF3B0'),O(1.28,1.15,1.58,.03,'#FF6FB5'),O(1.42,1.15,1.58,.03,'#5CE1E6'),
        Y(1.15,1.4,.008,.55,1.15,'#FFD1EA'),O(1.15,1.4,1.2,.045,'#FFD1EA'),O(1.09,1.4,1.27,.028,'#F2C14E'),O(1.21,1.4,1.27,.028,'#9BE07A')]); }},
    {id:'d_chunlian',n:'春聯福字門',cat:'季節',w:2,h:1,c:760,u:20,mo:[1,2],nw:1,m:function(){
      var kd=nW(1.4,1.92), df=R(0,0,kd,100,'#B5473F')+Ln(f1(kd/2),0,f1(kd/2),100,'#7A2E28',1.4);
      [0,1].forEach(function(s){ var x0=s?kd/2+3:3, w=kd/2-6, cx=x0+w/2; df+=R(f1(x0),3,f1(w),94,'none',1,'#7A2E28',1.4);
        for(var r=0;r<6;r++) for(var c=0;c<3;c++) df+=C(f1(x0+w*(c+1)/4),f1(10+r*5.4),1,'#E2C25A');
        df+=Pa('M'+f1(cx)+' 46 l11 8 l-11 8 l-11 -8 Z','#E0443E','#E2C25A',1)+Tx(f1(cx),57.5,'福','8','#2A2A2A',' font-weight="800"')+C(f1(s?x0+4:x0+w-4),70,2.6,'none','#E2C25A',1); });
      var cp=function(t){ var k=nW(.16,1.5), s=R(0,0,k,100,'#E0443E')+R(1,1,f1(k-2),98,'none',0,'#E2C25A',.8); t.split('').forEach(function(ch,i){ s+=Tx(f1(k/2),f1(13+i*12.6),ch,'8.5','#2A2A2A',' font-weight="700"'); }); return nU(.16,1.5,s); };
      var kb=nW(1,.18), bn=nU(1,.18,R(0,0,kb,100,'#E0443E')+R(3,6,f1(kb-6),88,'none',0,'#E2C25A',3)+Tx(f1(kb/2),70,'四季平安','56','#2A2A2A',' font-weight="800" letter-spacing="8"'));
      var L=[d_sh(1,.62,.96,.36),B(.15,.55,1.85,.95,0,.08,'#B8B4AC',{tp:Ln(20,30,68,30,'#A8A49C',.6)}),
        B(.1,.4,.3,.6,.08,2.2,'#6B2A2A'),B(1.7,.4,1.9,.6,.08,2.2,'#6B2A2A'),B(.1,.4,1.9,.6,2.0,2.3,'#6B2A2A'),W(0,.3,2,.72,2.3,2.52,'#4A5566','x'),
        B(.3,.45,1.7,.55,.08,2.0,'#B5473F',{f:nU(1.4,1.92,df)}),
        B(.12,.6,.28,.62,.35,1.85,'#E0443E',{f:cp('天增歲月人增壽')}),B(1.72,.6,1.88,.62,.35,1.85,'#E0443E',{f:cp('春滿乾坤福滿門')}),B(.5,.6,1.5,.62,2.06,2.24,'#E0443E',{f:bn})];
      [.05,1.95].forEach(function(x){ L.push(Y(x,.74,.008,1.68,2.3,'#5B4636')); for(var i=0;i<7;i++) L.push(O(x,.74,1.64-i*.075,.028,i%2?'#C62828':'#E0443E')); L.push(O(x,.74,1.08,.02,'#E2C25A')); });
      return L; }},
    {id:'d_lantern',n:'元宵花燈',cat:'季節',w:1,h:1,c:880,u:25,lamp:1,mo:[2,3],nw:1,m:function(){
      var k=nW(.36,.52), pn=function(a){ var s=R(0,0,k,100,'#E0443E')+R(3,3,f1(k-6),94,'none',2,'#E2C25A',2.4)+R(10,10,f1(k-20),80,'#F2665E',2);
          s+=a?Pa('M30 80 Q40 50 62 34','','#5B3A1E',2.4)+C(40,52,6,'#FFFFFF')+C(56,40,5,'#FBD3E0')+C(62,62,5,'#FFFFFF')+C(40,52,2,'#F2C14E')+C(56,40,1.6,'#F2C14E'):Tx(f1(k/2),44,'元','24','#F2C14E',' font-weight="800"')+Tx(f1(k/2),74,'宵','24','#F2C14E',' font-weight="800"');
          return nU(.36,.52,s); };
      var kt=nW(.16,.23), tg=nU(.16,.23,R(0,0,kt,100,'#FFF6C8')+R(3,3,f1(kt-6),94,'none',2,'#E0443E',2)+Tx(f1(kt/2),36,'猜','22','#C0504D',' font-weight="800"')+Tx(f1(kt/2),62,'燈','22','#C0504D',' font-weight="800"')+Tx(f1(kt/2),88,'謎','22','#C0504D',' font-weight="800"'));
      var ke=nW(.48,.06), ev=nU(.48,.06,R(0,0,ke,100,'#8A2A2A')+Ln(0,50,ke,50,'#E2C25A',14));
      var L=[d_sh(.5,.55,.38,.3),B(.12,.3,.36,.7,0,.06,'#6B4C33'),B(.18,.46,.26,.54,.06,2.2,'#8A5E3C'),B(.18,.47,.6,.53,2.12,2.18,'#8A5E3C'),O(.6,.5,2.15,.03,'#E2C25A'),Y(.5,.5,.006,2.04,2.12,'#5B4636'),
        W(.3,.3,.7,.7,1.9,2.02,'#8A2A2A','x'),O(.5,.5,2.04,.03,'#E2C25A'),B(.26,.26,.74,.74,1.84,1.9,'#8A2A2A',{f:ev,rt:ev}),
        B(.32,.32,.68,.68,1.32,1.84,'#E0443E',{f:pn(1),rt:pn(0)}),B(.35,.35,.65,.65,1.26,1.32,'#C9A227'),B(.41,.41,.59,.59,1.2,1.26,'#8A2A2A'),O(.5,.5,1.17,.03,'#E2C25A')];
      [[.28,.72],[.72,.72],[.72,.28]].forEach(function(q){ L.push(Y(q[0],q[1],.01,1.06,1.84,'#E0443E'),O(q[0],q[1],1.05,.022,'#E2C25A')); });
      return L.concat([Y(.5,.5,.004,.95,1.15,'#E0443E'),B(.42,.49,.58,.51,.72,.95,'#FFF6C8',{f:tg})]); }},
    {id:'d_valentine',n:'情人節花束架',cat:'季節',w:1,h:1,c:760,mo:[2],nw:1,m:function(){
      var L=[d_sh(.5,.55,.38,.3),Y(.5,.5,.26,0,.05,'#F4F1EA'),Y(.5,.5,.06,.05,.55,'#F4F1EA'),Y(.5,.5,.32,.55,.6,'#FFFFFF','#FFE0EA'),
        Y(.5,.46,.12,.6,.82,'#F7C6D9','#FBD3E0'),Y(.5,.46,.125,.68,.72,'#E0443E'),
        Y(.5,.46,.1,.82,.9,'#D9B98A'),Y(.5,.46,.15,.9,.98,'#E3C79C'),Y(.5,.46,.2,.98,1.04,'#D9B98A'),
        O(.5,.46,1.15,.075,'#E0443E')].concat(d_ring(.5,.46,.12,1.1,6,.065,['#E0443E','#C62828']),d_ring(.5,.46,.2,1.05,8,.045,['#FFFFFF','#F28CB1'],.3));
      return L.concat([O(.62,.6,.9,.035,'#E0443E'),O(.68,.56,.9,.035,'#E0443E'),B(.56,.66,.76,.82,.6,.65,'#C62828',{tp:nHeart(26.4,29.6,3,'#F2C14E')}),B(.24,.62,.38,.64,.6,.72,'#FFFFFF',{f:nHeart(50,50,22,'#E0443E')}),
        Y(.82,.28,.004,.6,1.48,'#BFC5CC'),O(.78,.26,1.6,.075,'#E0443E'),O(.86,.3,1.6,.075,'#E0443E'),O(.82,.28,1.51,.05,'#E0443E')]); }},
    {id:'d_sapling',n:'植樹節小樹苗',cat:'季節',w:1,h:1,c:520,u:20,act:'water',mo:[3],nw:1,m:function(){
      var ks=nW(.22,.16), sg=nU(.22,.16,R(0,0,ks,100,'#F4ECD8')+R(3,4,f1(ks-6),92,'none',3,'#8A6A4F',3)+Tx(f1(ks/2),44,'植樹節','26','#2E7E3A',' font-weight="800"')+Tx(f1(ks/2),80,'3 / 12','22','#8A6A4F',' font-weight="700"'));
      return [d_sh(.5,.55,.4,.32),F(C(20,20,16,'#C9A06B')+nDots(40,40,14,3,['#A57C4F','#B58A55'],1.2)),Y(.5,.5,.3,0,.05,'#8A6A4F','#6B4A2E'),Y(.5,.5,.2,.05,.09,'#7A5A3D','#6B4A2E'),
        Y(.5,.5,.03,.09,.78,'#7A5A3D'),B(.6,.47,.63,.5,.05,.86,'#C9A06B'),B(.5,.465,.63,.505,.5,.53,'#E0443E'),
        O(.5,.5,.94,.18,'#5CB467'),O(.38,.52,.84,.11,'#4CA058'),O(.62,.46,.86,.11,'#6CC079'),O(.5,.58,1.04,.1,'#7FC77E'),
        B(.17,.75,.2,.78,0,.42,'#8A6A4F'),B(.08,.78,.3,.8,.26,.42,'#F4ECD8',{f:sg}),
        Y(.82,.78,.08,0,.16,'#4F81BD','#6E9BD0'),B(.9,.765,.98,.795,.1,.13,'#4F81BD'),Y(.82,.78,.03,.16,.19,'#3F6FA8'),
        B(.78,.22,.81,.25,.05,.55,'#8A6A4F'),B(.76,.21,.83,.26,0,.12,'#9AA3AD'),B(.76,.22,.83,.25,.55,.58,'#3A3D44'),
        O(.3,.3,.05,.035,'#9BD39A'),O(.72,.62,.07,.03,'#9BD39A')]; }},
    {id:'d_hotpot',n:'冬日火鍋桌',cat:'季節',w:2,h:2,c:1600,u:40,mo:[12,1,2],act:'snack',nw:1,m:function(){
      return [d_sh(1,1,.98,.9),Y(1,1,.4,0,.08,'#8A5E3C'),Y(1,1,.1,.08,.5,'#8A5E3C'),Y(1,1,.85,.5,.58,'#B07F4E','#C89B6D'),
        Y(.22,1.78,.15,0,.35,'#C0504D','#E0443E'),Y(1.78,1.78,.15,0,.35,'#C0504D','#E0443E'),
        Y(1,1,.26,.58,.66,'#3A3D44','#2A2E35'),Y(1,1,.3,.66,.82,'#C9CED6'),Y(1,1,.32,.82,.85,'#BFC5CC','#C0392B'),B(.62,.97,.68,1.03,.76,.8,'#9AA3AD'),B(1.32,.97,1.38,1.03,.76,.8,'#9AA3AD'),
        B(.88,.9,.96,.98,.85,.89,'#FFF6E6'),O(1.08,.95,.87,.04,'#8A5E3C'),O(1.0,1.1,.87,.04,'#8A5E3C'),O(1.12,1.08,.86,.035,'#5DAE52'),O(.92,1.08,.86,.035,'#F28C28'),O(1.05,.85,.86,.03,'#5DAE52'),
        O(1.0,1.0,1.1,.08,'#F4F7FA'),O(.94,.96,1.26,.06,'#F4F7FA'),O(1.05,1.02,1.38,.045,'#F4F7FA'),
        Y(.45,1.0,.14,.58,.6,'#FFFFFF','#F4F1EA'),B(.36,.94,.54,1.06,.6,.62,'#F28C82',{tp:Ln(15,38,21,38,'#FFFFFF',.8)+Ln(15,40.5,21,40.5,'#FFFFFF',.8)}),
        Y(1.55,1.0,.14,.58,.6,'#FFFFFF','#F4F1EA'),O(1.52,.98,.64,.06,'#5DAE52'),O(1.6,1.04,.63,.05,'#7FC77E'),
        Y(1.0,1.55,.09,.58,.64,'#FFFFFF','#F4E3C8'),B(.9,1.62,1.14,1.64,.64,.66,'#8A5E3C'),Y(1.0,.45,.09,.58,.64,'#FFFFFF','#F4E3C8'),B(.9,.38,1.14,.4,.64,.66,'#8A5E3C'),
        Y(1.45,1.45,.05,.58,.72,'#E0443E','#FFFFFF'),Y(.55,.55,.04,.58,.68,'#FFFFFF','#C8A068')]; }},
    {id:'d_gingerbread',n:'薑餅屋',cat:'季節',w:1,h:1,c:960,u:25,mo:[12],nw:1,m:function(){
      var k=nW(.6,.46), hf=R(0,0,k,100,'#B5651D')+Pa('M0 6 '+(function(){ var d=''; for(var x=0;x<k;x+=12) d+='l6 8 l6 -8 '; return d; })(),'','#FFFFFF',3);
      hf+=Pa('M62 100 V62 A16 16 0 0 1 94 62 V100 Z','#6B3A12','#FFFFFF',3)+C(88,80,2.4,'#F2C14E')+R(16,34,30,24,'#FFE9A8',3,'#FFFFFF',3)+Ln(31,34,31,58,'#FFFFFF',2)+R(f1(k-46),34,30,24,'#FFE9A8',3,'#FFFFFF',3)+Ln(f1(k-31),34,f1(k-31),58,'#FFFFFF',2);
      [[20,74,'#E0443E'],[40,84,'#9BBB59'],[f1(k-22),74,'#4F81BD'],[f1(k-40),86,'#F2C14E']].forEach(function(q){ hf+=C(q[0],q[1],4,q[2]); });
      var kr=nW(.5,.46), hr=R(0,0,kr,100,'#B5651D')+Pa('M0 6 '+(function(){ var d=''; for(var x=0;x<kr;x+=12) d+='l6 8 l6 -8 '; return d; })(),'','#FFFFFF',3)+C(f1(kr/2),46,16,'#FFE9A8','#FFFFFF',3)+nHeart(f1(kr/2),80,8,'#E0443E');
      var ki=nW(.72,.06), ic=R(0,0,ki,100,'#FFFFFF'); for(var x=10;x<ki;x+=40) ic+=E(x,100,9,60,'#FFFFFF');
      return [d_sh(.5,.55,.44,.36),Y(.5,.5,.46,0,.04,'#E9E4DA','#FFFFFF'),B(.2,.22,.8,.72,.04,.5,'#B5651D',{f:nU(.6,.46,hf),rt:nU(.5,.46,hr)}),
        B(.14,.74,.86,.79,.46,.52,'#FFFFFF',{f:nU(.72,.06,ic)}),W(.14,.16,.86,.78,.5,.88,'#8A4A1E','x'),B(.14,.44,.86,.5,.86,.9,'#FFFFFF'),
        O(.35,.64,.7,.035,'#E0443E'),O(.6,.68,.67,.035,'#9BBB59'),O(.48,.58,.77,.03,'#F2C14E'),O(.72,.6,.74,.03,'#F28CB1'),
        B(.62,.28,.72,.38,.74,.98,'#B5651D',{f:R(0,0,100,18,'#FFFFFF')}),B(.61,.27,.73,.39,.98,1.01,'#FFFFFF'),
        Y(.12,.84,.02,.04,.12,'#E0443E'),Y(.12,.84,.02,.12,.2,'#FFFFFF'),Y(.12,.84,.02,.2,.28,'#E0443E'),Y(.12,.84,.02,.28,.36,'#FFFFFF'),O(.14,.84,.37,.025,'#E0443E'),
        O(.86,.3,.06,.045,'#9BBB59'),O(.84,.42,.06,.04,'#E0443E'),O(.3,.86,.06,.04,'#F2C14E'),
        O(.64,.86,.1,.05,'#C8873E'),O(.64,.86,.19,.035,'#C8873E'),O(.665,.885,.2,.008,'#FFFFFF')]; }}
  ]);
  // 12-01 家具 400 件：形狀等到要畫才算（以前一打開就算全部 400 件，手機上要將近 1 秒）
  function shOf(it){ if(!it._sh){ it._sh=it.m(); it._zt=it._sh.reduce(function(m,s){ return Math.max(m,s.k==='o'?s.zc+s.r*.9:(s.z1||s.z||0)); },.02); } return it._sh; }
  var ITEM={}; ITEMS.forEach(function(it){ ITEM[it.id]=it;
    Object.defineProperty(it,'sh',{get:function(){ return shOf(it); },configurable:true});
    Object.defineProperty(it,'zt',{get:function(){ shOf(it); return it._zt; },configurable:true}); });
  ['desk1','desk_l','pc'].forEach(function(k){ ITEM[k].desk=1; }); ['chair1','gchair','stool'].forEach(function(k){ ITEM[k].seat=1; });
  var FLOORS=[{id:'wood',n:'木地板',c:0},{id:'oak',n:'淺色木地板',c:300},{id:'tile',n:'白磁磚',c:500},{id:'carpet',n:'灰色地毯',c:600},{id:'tatami',n:'榻榻米',c:800},{id:'check',n:'黑白格',c:900},{id:'herring',n:'人字拼木地板',c:1200,u:30},
    {id:'dark',n:'深色木地板',c:700},{id:'pinkc',n:'粉紅格紋',c:500},{id:'navy',n:'深藍地毯',c:600},{id:'terra',n:'磨石子',c:800},{id:'marble',n:'大理石',c:1500,u:40},{id:'starf',n:'星空地板',c:2000,u:80},
    {id:'lawn',n:'草地',c:0},{id:'deck',n:'木棧板',c:600},{id:'pebble',n:'碎石地',c:500},{id:'sand',n:'沙灘',c:900}];
  var WALLS=[{id:'cream',n:'奶油白',c:0,col:'#EFE6D6'},{id:'mint',n:'薄荷綠',c:200,col:'#CFE8DA'},{id:'sky',n:'天空藍',c:200,col:'#CFE0F2'},{id:'peach',n:'蜜桃粉',c:200,col:'#F6D6CF'},
    {id:'lilac',n:'薰衣草紫',c:300,col:'#DDD3F0'},{id:'navy',n:'深夜藍',c:400,col:'#3B4A6B'},{id:'brick',n:'紅磚牆',c:700,col:'#B5654A',pat:'rmBrick'},
    {id:'lemon',n:'檸檬黃',c:200,col:'#F6EBB5'},{id:'fog',n:'霧灰',c:200,col:'#D9DCE0'},{id:'forest',n:'森林綠',c:400,col:'#6E9A78'},
    {id:'wains',n:'木牆板',c:900,col:'#C89B6D',pat:'rmW-wains'},{id:'stripe',n:'條紋壁紙',c:800,col:'#EFE6D6',pat:'rmW-stripe'},{id:'dots',n:'點點壁紙',c:600,col:'#F6D6CF',pat:'rmW-dots'},{id:'starw',n:'星空壁紙',c:1500,u:60,col:'#2F3C66',pat:'rmW-star'}];
  // 11-29 四個地方：一樓免費，其他要買；SPD 是各地方一開始的地板牆壁（不用另外買）；WINS 窗戶、DOORS 南牆中間有門
  var SPACES=[{id:'f1',n:'一樓',e:'🏠',c:0},{id:'f2',n:'二樓',e:'🛏️',c:12000,u:40},
    // 12-01 他：「做詳細房間，像臥室、客廳、廚房等，每解鎖一個新區域至少都要10000」：每間有自己的牆面裝潢（RDET）和布置目標（GOALS）
    {id:'bed',n:'臥室',e:'🛌',c:10000,u:30},{id:'living',n:'客廳',e:'🛋️',c:12000,u:40},{id:'kitchen',n:'廚房',e:'🍳',c:12000,u:50},
    {id:'dining',n:'餐廳',e:'🍽️',c:10000,u:50},{id:'bath',n:'浴室',e:'🛁',c:10000,u:60},
    {id:'yard',n:'庭院',e:'🌳',c:8000},{id:'shop',n:'店面',e:'🏪',c:15000,u:20},
    // 12-01 讀書的房間：書房看總番茄鐘；圖書館、數學教室、實驗室要那幾科的番茄鐘（ss 科目、sn 顆）夠了才能買
    {id:'study',n:'書房',e:'📖',c:10000,u:20},{id:'lib',n:'圖書館',e:'📚',c:12000,ss:['chi','eng','soc'],sn:15},
    {id:'mathr',n:'數學教室',e:'📐',c:12000,ss:['math','kbm'],sn:15},{id:'labr',n:'實驗室',e:'🧪',c:12000,ss:['sci','kbs'],sn:15}];
  var SUBJN={chi:'國文',eng:'英文',soc:'社會',math:'數學',kbm:'科班資數',sci:'自然',kbs:'科班自然'};
  function subjN(ss){ var P=U.ls('plan.pomo.v1',{})||{}, L=Array.isArray(P.log)?P.log:[]; return L.filter(function(x){ return ss.indexOf(x.s)>=0; }).length; }
  function subjTxt(ss){ return ss.map(function(s){ return SUBJN[s]||s; }).join('、'); }
  function spLock(S2){   // 還不能買的原因（可以買回空字串）
    if(S2.u && pomoN()<S2.u) return '要累積 '+S2.u+' 顆番茄鐘才開放（現在 '+pomoN()+' 顆）';
    if(S2.ss){ var k=subjN(S2.ss); if(k<S2.sn) return '要讀「'+subjTxt(S2.ss)+'」的番茄鐘 '+S2.sn+' 顆才開放（現在 '+k+' 顆）'; }
    return ''; }
  var SPDESC={bed:'有窗簾、掛畫的臥室：擺床、衣櫃、燈、地毯和書桌就布置完成。',living:'有護牆板、大窗戶和掛鐘的客廳，南邊是大門：擺沙發、桌子、電視或音響、地毯、植物。',
    kitchen:'有磁磚牆和吊櫃的廚房：擺爐具、冰箱、水槽，再加滿 4 件廚房家具。',dining:'有木護牆和壁燈的餐廳：擺餐桌、3 件桌椅、燈和植物。',bath:'整面磁磚加鏡櫃的浴室：擺浴缸或淋浴間、馬桶、洗手台，再加滿 5 件浴室家具。',
    study:'專心讀書的地方：擺書桌、大番茄鐘、倒數日曆、獎狀牆。',lib:'安靜的圖書館：書架抽單字、字典架看成語、報紙架看地理小知識。',
    mathr:'數學教室：大黑板看公式、算盤練心算、幾何模型。',labr:'實驗室：實驗台、抽風櫥、骨骼模型、太陽系模型，點一下看理化生地小知識。',
    f2:'買了之後，庭院看到的房子會變成兩層樓。',yard:'可以擺樹、花圃、鞦韆；後面看得到你的房子，房子外觀可以換。',shop:'擺一個收銀台就開門；之後每做完一顆番茄鐘，店面都會幫你多賺點數。'};
  var SPD={bed:{floor:'carpet',wall:'peach'},living:{floor:'herring',wall:'cream'},kitchen:{floor:'check',wall:'cream'},dining:{floor:'oak',wall:'lemon'},bath:{floor:'tile',wall:'sky'},
    study:{floor:'oak',wall:'sky'},lib:{floor:'dark',wall:'wains'},mathr:{floor:'terra',wall:'mint'},labr:{floor:'tile',wall:'fog'},
    f1:{floor:'wood',wall:'cream'},f2:{floor:'oak',wall:'cream'},yard:{floor:'lawn',wall:'cream'},shop:{floor:'tile',wall:'mint'}};
  var WINS={bed:{N:[[2,4],[6,8]],E:[[3,5]]},living:{N:[[1,4],[6,9]],W:[[3,6]]},kitchen:{N:[[4,6]],E:[[6,8]]},dining:{N:[[2,4],[6,8]],W:[[4,6]]},bath:{N:[[6,8]]},
    study:{N:[[3,5],[6,8]],E:[[3,6]]},lib:{N:[[1,3],[7,9]],W:[[3,5],[6,8]]},mathr:{N:[[1,3],[4,6],[7,9]],W:[[2,4]]},labr:{N:[[2,4],[6,8]],E:[[2,4],[6,8]]},
    f1:{N:[[2,4],[6,8]],W:[[2,4]],E:[[4,6]]},f2:{N:[[1,3],[4,6],[7,9]],W:[[5,7]],E:[[2,4]]},shop:{W:[[2,4],[6,8]],E:[[2,4],[6,8]],S:[[.6,3.6],[6.4,9.4]]},yard:{}};
  var DOORS={f1:1,shop:1,living:1};
  var HOUSES=[{id:'cabin',n:'小木屋',c:0,wall:'#B98858',pat:'rmH-log',roof:'#6E4B32',trim:'#5E3F28',door:'#7A5235'},
    {id:'brick',n:'紅磚屋',c:3000,wall:'#B5654A',pat:'rmBrick',roof:'#4E5966',trim:'#F4F1EA',door:'#3E5A86'},
    {id:'white',n:'白色洋房',c:5000,wall:'#F4F1EA',roof:'#3E6FA8',trim:'#FFFFFF',door:'#3E6FA8',flower:1},
    {id:'japan',n:'日式町屋',c:6000,wall:'#E9E2CF',pat:'rmH-plank',roof:'#3A3D44',trim:'#5E4330',door:'#5E4330',lattice:1,low:1},
    {id:'candy',n:'糖果屋',c:8000,u:60,wall:'#F6C6D6',roof:'#E05D5D',trim:'#FFFFFF',door:'#8E5BB5',candy:1},
    {id:'castle',n:'小城堡',c:20000,u:150,wall:'#C9CED6',pat:'rmH-stone',roof:'#5B4A8A',trim:'#8E9AA6',door:'#5E4330',castle:1}];
  var SHOPK=[['book','書店','📚'],['cafe','咖啡店','☕'],['cake','甜點店','🍰'],['stat','文具店','✏️'],['flower','花店','💐'],['toy','玩具店','🧸']];
  var RATE_CAP=20, HD=3;   // 店面每顆番茄鐘最多賺幾點（index.html 的 __shopEarn 也是 20）；庭院後面房子的深度（格）
  var cur='f1';   // 現在看哪個地方（只存這台）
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
    +'<pattern id="rmF-dark" patternUnits="userSpaceOnUse" width="80" height="20">'+R(0,0,80,20,'#7A5235')+Ln(0,19.5,80,19.5,'#5E3F28',1)+Ln(46,0,46,20,'#5E3F28',.8)+'</pattern>'
    +'<pattern id="rmF-pinkc" patternUnits="userSpaceOnUse" width="20" height="20">'+R(0,0,20,20,'#FBE6EA')+R(0,0,10,20,'#F4B9C6','','','',' opacity=".45"')+R(0,0,20,10,'#F4B9C6','','','',' opacity=".45"')+'</pattern>'
    +'<pattern id="rmF-navy" patternUnits="userSpaceOnUse" width="12" height="12">'+R(0,0,12,12,'#4B5F8A')+C(3,3,1,'#43557C')+C(9,8,1,'#56699A')+'</pattern>'
    +'<pattern id="rmF-terra" patternUnits="userSpaceOnUse" width="40" height="40">'+R(0,0,40,40,'#E9E4DA')+C(6,8,1.6,'#B8B0A2')+C(22,5,1.2,'#9BBB59')+C(31,18,1.8,'#C9B79A')+C(12,27,1.3,'#E58C8A')+C(28,33,1.5,'#8E9AA6')+C(36,6,1,'#7A6A5A')+C(4,36,1.2,'#B8B0A2')+'</pattern>'
    +'<pattern id="rmF-marble" patternUnits="userSpaceOnUse" width="80" height="80">'+R(0,0,80,80,'#F3F1EC')+Pa('M0 22 Q20 14 34 30 T80 40','', '#D7D2C8',1)+Pa('M10 80 Q30 58 52 66 T80 52','', '#DDD8CF',.8)+Pa('M0 .5 H80 M.5 0 V80','', '#E2DED6',1)+'</pattern>'
    +'<pattern id="rmF-starf" patternUnits="userSpaceOnUse" width="60" height="60">'+R(0,0,60,60,'#1F2A4D')+star(12,14,3.4,'#F2C14E')+star(44,40,2.6,'#FFE9A8')+C(30,10,1,'#fff')+C(50,18,.8,'#fff')+C(8,46,1,'#fff')+C(24,52,.7,'#fff')+'</pattern>'
    +'<pattern id="rmF-lawn" patternUnits="userSpaceOnUse" width="40" height="40">'+R(0,0,40,40,'#93C47D')+Pa('M6 12 l2 -5 l2 5 M24 30 l2 -5 l2 5 M30 8 l2 -4 l2 4 M12 34 l2 -4 l2 4','', '#6FA65A',1.1)+C(34,22,1.3,'#FFF6C8')+'</pattern>'
    +'<pattern id="rmF-deck" patternUnits="userSpaceOnUse" width="40" height="16">'+R(0,0,40,16,'#B98858')+Ln(0,15.5,40,15.5,'#8E6440',1.2)+C(4,8,.8,'#8E6440')+C(36,8,.8,'#8E6440')+'</pattern>'
    +'<pattern id="rmF-pebble" patternUnits="userSpaceOnUse" width="24" height="24">'+R(0,0,24,24,'#D6CFC2')+E(5,6,3,2,'#BDB3A3')+E(16,4,2.4,1.8,'#C9C0B2')+E(11,15,3.2,2.2,'#B3A998')+E(20,19,2.6,2,'#C4BAAA')+E(3,20,2,1.6,'#BDB3A3')+'</pattern>'
    +'<pattern id="rmF-sand" patternUnits="userSpaceOnUse" width="40" height="40">'+R(0,0,40,40,'#F1DFAE')+Pa('M0 12 q10 -4 20 0 t20 0 M0 30 q10 -4 20 0 t20 0','', '#E3CC8E',1)+C(30,20,1.4,'#F7F1E1')+'</pattern>'
    +'<pattern id="rmW-wains" patternUnits="userSpaceOnUse" width="20" height="112">'+R(0,0,20,112,'#C89B6D')+Ln(.5,0,.5,112,'#A57A4C',1)+R(0,44,20,3,'#A57A4C')+'</pattern>'
    +'<pattern id="rmW-stripe" patternUnits="userSpaceOnUse" width="24" height="24">'+R(0,0,24,24,'#EFE6D6')+R(0,0,10,24,'#CFE8DA')+'</pattern>'
    +'<pattern id="rmW-dots" patternUnits="userSpaceOnUse" width="20" height="20">'+R(0,0,20,20,'#F6D6CF')+C(5,5,2.2,'#FFFFFF')+C(15,15,2.2,'#FFFFFF')+'</pattern>'
    +'<pattern id="rmW-star" patternUnits="userSpaceOnUse" width="50" height="50">'+R(0,0,50,50,'#2F3C66')+star(12,12,3.2,'#F2C14E')+star(36,34,2.4,'#FFE9A8')+C(38,10,.9,'#fff')+C(10,38,.8,'#fff')+C(24,24,.7,'#fff')+'</pattern>'
    +'<pattern id="rmD-ktile" patternUnits="userSpaceOnUse" width="16" height="10">'+R(0,0,16,10,'#F4F1EA')+Pa('M0 .5 H16 M.5 0 V10','','#C9C2B6',.8)+'</pattern>'
    +'<pattern id="rmD-btile" patternUnits="userSpaceOnUse" width="12" height="12">'+R(0,0,12,12,'#DCEFF4')+R(1,1,5,5,'#E9F6F9')+Pa('M0 .5 H12 M.5 0 V12','','#AFCFD8',.8)+'</pattern>'
    +'<pattern id="rmH-log" patternUnits="userSpaceOnUse" width="40" height="14">'+R(0,0,40,14,'#B98858')+R(0,0,40,7,'#C49463','','','',' opacity=".6"')+Ln(0,13.5,40,13.5,'#8E6440',1.2)+'</pattern>'
    +'<pattern id="rmH-stone" patternUnits="userSpaceOnUse" width="40" height="20">'+R(0,0,40,20,'#C9CED6')+Pa('M0 .5 H40 M0 10.5 H40 M.5 0 V10 M20.5 10 V20','', '#A9B0BA',1)+'</pattern>'
    +'<pattern id="rmH-plank" patternUnits="userSpaceOnUse" width="16" height="40">'+R(0,0,16,40,'#E9E2CF')+Ln(.5,0,.5,40,'#CFC6AE',.8)+'</pattern>'
    +'<linearGradient id="rmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE0F5"/><stop offset=".6" stop-color="#E6F3FB" stop-opacity=".5"/><stop offset="1" stop-color="#E6F3FB" stop-opacity="0"/></linearGradient>'
    +'<linearGradient id="rmSkyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2550"/><stop offset=".6" stop-color="#2E3B6E" stop-opacity=".45"/><stop offset="1" stop-color="#2E3B6E" stop-opacity="0"/></linearGradient>'
    +'<pattern id="rmBrick" patternUnits="userSpaceOnUse" width="24" height="12">'+R(0,0,24,12,'#B5654A')+Ln(0,11.5,24,11.5,'#9E5540',1)+Ln(6,0,6,6,'#9E5540',1)+Ln(18,6,18,12,'#9E5540',1)+Ln(0,5.8,24,5.8,'#9E5540',1)+'</pattern>'
    +'<radialGradient id="rmGlow"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".7"/><stop offset="1" stop-color="#FFE7A0" stop-opacity="0"/></radialGradient>'
    +'<filter id="rmDim"><feColorMatrix type="matrix" values=".82 0 0 0 0 0 .82 0 0 0 0 0 .82 0 0 0 0 0 1 0"/></filter>'
    +'</defs></svg>';

  /* ---------- 資料 ---------- */
  function st(){ var r=U.ls(K,null); if(!r||typeof r!=='object') r={}; if(!r.own||typeof r.own!=='object') r.own={}; if(!Array.isArray(r.place)) r.place=[];
    r.place=r.place.filter(function(p){ return p && ITEM[p.it]; }); r.floor=r.floor||'wood'; r.wall=r.wall||'cream';
    if(!r.sp||typeof r.sp!=='object') r.sp={}; r.house=r.house||'cabin'; return r; }
  function save(r){ r.rate=shopRate(r); U.sv(K,r); }
  function dk(){ var d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); }   // 跟 index.html 的 dayKey 一樣
  function spD(id){ return SPACES.filter(function(s){ return s.id===id; })[0]||SPACES[0]; }
  function spOf(p){ return (p && p.rm && SPD[p.rm])?p.rm:'f1'; }
  function here(r){ return r.place.filter(function(p){ return spOf(p)===cur; }); }
  function spOwn(r,id){ return id==='f1' || (+r.own['h:'+id]||0)>0; }
  function curF(r){ return cur==='f1'?r.floor:((r.sp[cur]&&r.sp[cur].floor)||SPD[cur].floor); }
  function curW(r){ return cur==='f1'?r.wall:((r.sp[cur]&&r.sp[cur].wall)||SPD[cur].wall); }
  function house(r){ return HOUSES.filter(function(h){ return h.id===r.house; })[0]||HOUSES[0]; }
  function hasHouse(r,id){ var H=HOUSES.filter(function(h){ return h.id===id; })[0]; return !!H && (!H.c || (+r.own['H:'+id]||0)>0); }
  function shopK(r){ var k=r.sp.shop&&r.sp.shop.kind; return SHOPK.filter(function(x){ return x[0]===k; })[0]||SHOPK[0]; }
  function shopName(r){ var n=r.sp.shop&&r.sp.shop.name; return n?String(n).slice(0,10):'我的'+shopK(r)[1]; }
  // 店面每顆番茄鐘賺幾點：擺了收銀台才算；店面裡有 inc 的家具加起來，最多 RATE_CAP
  function shopRate(r){ if(!spOwn(r,'shop')) return 0; var L=r.place.filter(function(p){ return spOf(p)==='shop'; });
    if(!L.some(function(p){ return p.it==='counter'; })) return 0;
    var n=0; L.forEach(function(p){ n+=+(ITEM[p.it].inc||0); }); return Math.min(RATE_CAP,n); }
  function inSeason(it){ return !it.mo || it.mo.indexOf(new Date().getMonth()+1)>=0; }
  function moTxt(it){ return it.mo.join('、')+' 月限定'; }
  function pomoN(){ var P=U.ls('plan.pomo.v1',{})||{}; return Math.max(+P.total||0, Array.isArray(P.log)?P.log.length:0); }
  function focusing(){ var P=U.ls('plan.pomo.v1',{})||{}, r=P.run; return !!(r && r.running && (r.mode||'work')==='work' && (!r.endAt || r.endAt>Date.now())); }
  function pts(){ return window.__pts?window.__pts():0; }
  function hasLoan(){ try{ var b=window.__petApi&&window.__petApi.bankState(); return !!(b&&b.loan); }catch(e){ return false; } }
  // 讀書時段不能買（跟扭蛋機、夾娃娃機一樣）；擺家具、換位置可以
  function studyLock(){ try{ var a=window.__petApi||{}, b=a.studyBlockNow?a.studyBlockNow():null; return b?'現在是讀書時段（'+b.n+'），下課再買；擺家具、換位置可以。':''; }catch(e){ return ''; } }
  function owns(r,id){ var it=ITEM[id]; return (it&&it.free?1:0)+(+r.own[id]||0); }
  function used(r,id){ return r.place.filter(function(p){ return p.it===id; }).length; }
  function avail(r,id){ return Math.max(0,owns(r,id)-used(r,id)); }
  function hasDeco(r,kind,id){ var L=kind==='f'?FLOORS:WALLS, d=L.filter(function(x){ return x.id===id; })[0]; if(!d) return false;
    if(id===SPD[cur][kind==='f'?'floor':'wall']) return true; return !d.c || (+r.own[kind+':'+id]||0)>0; }
  function dims(it,rot){ return (rot%180)?[it.h,it.w]:[it.w,it.h]; }
  function overDoor(x,y,d){ return !!DOORS[cur] && y+d[1]>N-1 && x<6 && x+d[0]>4; }   // 門口：南牆前那一列的第 5、6 格（一樓、店面）
  function hitP(r,cand,skip){
    var it=ITEM[cand.it], d=dims(it,cand.r);
    return here(r).filter(function(p){ if(p.id===skip) return false; var q=ITEM[p.it]; if(!q || !!q.rug!==!!it.rug) return false; var e=dims(q,p.r);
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
  var mode='play';   // 12-01：'play' 點家具互動、'edit' 擺設（選取、拖曳）；只存這台
  try{ var vs=JSON.parse(localStorage.getItem(VK)||'null'); if(vs){ view=((+vs.v||0)%4+4)%4; zoom=!!vs.z; if(vs.s && SPD[vs.s]) cur=vs.s; if(vs.m==='edit') mode='edit'; } }catch(e){}
  function saveView(){ try{ localStorage.setItem(VK,JSON.stringify({v:view,z:zoom?1:0,s:cur,m:mode})); }catch(e){} }

  /* ---------- 畫房間 ---------- */
  function night(){ var h=new Date().getHours(); return h>=19||h<6; }
  var WALLD={N:{a:[0,0],b:[N,0],out:[0,-1]},S:{a:[0,N],b:[N,N],out:[0,1]},W:{a:[0,0],b:[0,N],out:[-1,0]},E:{a:[N,0],b:[N,N],out:[1,0]}};
  function win(){ return WINS[cur]||{}; }   // 這個地方每面牆的窗戶（沿著牆的格數範圍）
  function backWalls(){ return Object.keys(WALLD).filter(function(k){ var o=vdir(WALLD[k].out[0],WALLD[k].out[1]); return (o[0]===0&&o[1]===-1)||(o[0]===-1&&o[1]===0); }); }
  function along(k,t,off){ var W=WALLD[k], x=W.a[0]+(W.b[0]-W.a[0])*t/N+W.out[0]*(off||0), y=W.a[1]+(W.b[1]-W.a[1])*t/N+W.out[1]*(off||0); return [x,y]; }
  /* ---------- 12-01 詳細房間：每間的牆面裝潢（不能移動、不能點，跟著牆畫）----------
     under＝窗戶底下先畫（磁磚、護牆板），over＝窗戶上面再畫（窗簾、掛畫、吊櫃、鏡櫃、掛鐘、壁燈）。
     掛畫、吊櫃放在那面牆最寬的空位（避開窗戶和門）。 */
  var RDET={
    bed:{cur:'#E89BB0', art:'star'},
    living:{band:[0,.9,'wains'], cur:'#7FA77F', art:'hill', clock:1},
    kitchen:{band:[.9,1.6,'ktile'], cab:1, val:'#E07A5F'},
    dining:{band:[0,.8,'wood'], cur:'#D9A84A', art:'fruit', sconce:1},
    bath:{band:[0,1.7,'btile'], mirror:1}
  };
  function zy(z){ return (WH-z)*S; }
  function gapsOf(k){   // 這面牆沒有窗戶、門的空段（格）
    var bl=(win()[k]||[]).map(function(w){ return [w[0]-.3,w[1]+.3]; }); if(k==='S' && DOORS[cur]) bl.push([3.7,6.3]);
    bl.sort(function(a,b){ return a[0]-b[0]; }); var g=[], x=.3;
    bl.forEach(function(b){ if(b[0]-x>=1.4) g.push([x,b[0]]); x=Math.max(x,b[1]); }); if(N-.3-x>=1.4) g.push([x,N-.3]);
    return g.sort(function(a,b){ return (b[1]-b[0])-(a[1]-a[0]); }); }
  function artSVG(x0,x1,z0,z1,kind){ var X0=x0*S, X1=x1*S, Y0=zy(z1), Y1=zy(z0), w=X1-X0, h=Y1-Y0, o=R(X0-3,Y0-3,w+6,h+6,'#8A6A4F',1.5,OL,.8)+R(X0,Y0,w,h,'#FFFDF6');
    if(kind==='star') o+=R(X0,Y0,w,h,'#2F3C66')+star(X0+w*.3,Y0+h*.4,5,'#F2C14E')+star(X0+w*.7,Y0+h*.62,3.6,'#FFE9A8')+C(X0+w*.55,Y0+h*.28,1.2,'#fff');
    else if(kind==='hill') o+=R(X0,Y0,w,h,'#CFE6F5')+Pa('M'+f1(X0)+' '+f1(Y1)+' Q'+f1(X0+w*.3)+' '+f1(Y0+h*.35)+' '+f1(X0+w*.55)+' '+f1(Y0+h*.7)+' T'+f1(X1)+' '+f1(Y0+h*.55)+' V'+f1(Y1)+' Z','#8FBF7A')+C(X0+w*.78,Y0+h*.28,3.4,'#F6C453');
    else if(kind==='fruit') o+=R(X0,Y0,w,h,'#F6EBD9')+E(X0+w*.5,Y0+h*.78,w*.32,h*.1,'#B9875B')+C(X0+w*.38,Y0+h*.6,4,'#E0443E')+C(X0+w*.55,Y0+h*.58,4.2,'#F2A93B')+C(X0+w*.66,Y0+h*.66,3,'#9BBB59');
    return o; }
  function curtSVG(w,c){ var x0=w[0]*S+6, x1=w[1]*S-6, y0=zy(2.15), y1=zy(1.0), o='';
    [[x0-11,x0+6],[x1-6,x1+11]].forEach(function(q){ o+=R(f1(q[0]),y0-6,q[1]-q[0],y1-y0+16,c,2,shade(c,.75),.8)+Ln(f1(q[0]+5),y0-4,f1(q[0]+5),y1+8,shade(c,.8),1)+Ln(f1(q[0]+11),y0-4,f1(q[0]+11),y1+8,shade(c,.8),1); });
    return o+R(x0-14,y0-14,x1-x0+28,9,shade(c,.9),2,shade(c,.7),.8)+Ln(x0-16,y0-15,x1+16,y0-15,'#8A6A4F',1.6); }
  function rdet(k,ph){ var D=RDET[cur]; if(!D) return ''; var o='';
    if(ph==='under'){ if(D.band){ var b=D.band, y0=zy(b[1]), y1=zy(b[0]), fill=b[2]==='wains'?'#FBF8F2':(b[2]==='wood'?'#B98A5E':'url(#rmD-'+b[2]+')');
        o+=R(0,y0,N*S,y1-y0,fill)+Ln(0,y0,N*S,y0,b[2]==='btile'||b[2]==='ktile'?'#BFB6A6':'#8A6A4F',1.6);
        if(b[2]==='wains'||b[2]==='wood') for(var i=0;i<N;i++) o+=R(i*S+5,y0+5,S-10,y1-y0-12,'none',1.5,b[2]==='wood'?'#8A6A4F':'#D9CFC0',1); }
      return o; }
    (win()[k]||[]).forEach(function(w){ if(D.cur) o+=curtSVG(w,D.cur); else if(D.val){ var x0=w[0]*S+6, x1=w[1]*S-6, y0=zy(2.15); o+=R(x0-8,y0-10,x1-x0+16,12,D.val,2,shade(D.val,.75),.8)+Ln(x0-8,y0+2,x1+8,y0+2,'#FFFFFF',1.2); } });
    var G=gapsOf(k), g=G[0], g2=G[1];
    if(D.art && g){ var c=(g[0]+g[1])/2, hw=Math.min(1,(g[1]-g[0])/2-.2); o+=artSVG(c-hw,c+hw,1.45,2.2,D.art);
      if(D.sconce){ [c-hw-.45,c+hw+.45].forEach(function(x){ var X=x*S, Y=zy(1.95); o+=R(X-2,Y,4,10,'#8A6A4F')+Pa('M'+f1(X-7)+' '+f1(Y)+' L'+f1(X+7)+' '+f1(Y)+' L'+f1(X+4)+' '+f1(Y-9)+' L'+f1(X-4)+' '+f1(Y-9)+' Z','#F6E3A8','#C9A227',.8)+(night()?C(X,Y-4,9,'#FFE9A8','','',' opacity=".35"'):''); }); } }
    if(D.clock && g2){ var cx=((g2[0]+g2[1])/2)*S, cy=zy(2.15); o+=C(cx,cy,9,'#FFFFFF',OL,1.2)+C(cx,cy,1.2,OL)+Ln(cx,cy,cx,cy-6,OL,1.2)+Ln(cx,cy,cx+4,cy,OL,1.2); }
    if(D.cab && g){ var a0=g[0]+.1, a1=g[1]-.1, y0=zy(2.5), y1=zy(1.85), n=Math.max(1,Math.round(a1-a0)); o+=R(a0*S,y0,(a1-a0)*S,y1-y0,'#E9DCC6',2,'#B59A74',1);
      for(var j=0;j<n;j++){ var X0=(a0+(a1-a0)*j/n)*S+3, X1=(a0+(a1-a0)*(j+1)/n)*S-3; o+=R(X0,y0+3,X1-X0,y1-y0-6,'none',1.5,'#B59A74',1)+C(j%2?X0+5:X1-5,y1-8,1.6,'#8A6A4F'); }
      if(g2){ var s0=g2[0]+.2, s1=Math.min(g2[1]-.2,s0+2.4), Ys=zy(1.75); o+=R(s0*S,Ys,(s1-s0)*S,3,'#8A6A4F'); for(var q=0;q<3;q++){ var jx=(s0+.35+q*.6)*S; o+=R(jx-5,Ys-12,10,12,['#F2C14E','#E07A5F','#9BBB59'][q],2,OL,.6)+R(jx-6,Ys-14,12,3,'#8A6A4F'); } } }
    if(D.mirror && g){ var m0=(g[0]+g[1])/2-.75, m1=m0+1.5, y0m=zy(2.15), y1m=zy(1.3); o+=R(m0*S-3,y0m-3,(m1-m0)*S+6,y1m-y0m+6,'#FFFFFF',3,'#AFCFD8',1.2)+R(m0*S,y0m,(m1-m0)*S,y1m-y0m,'#CFE8F0',2)+Ln(m0*S+8,y0m+6,m0*S+20,y0m+18,'#FFFFFF',2)+Ln(m0*S+14,y0m+4,m0*S+28,y0m+18,'#FFFFFF',1.2);
      [m1+.35,m1+.65].forEach(function(x){ o+=C(x*S,zy(1.5),2,'#B8BEC6',OL,.6); }); o+=R((m1+.25)*S,zy(1.48),.5*S,16,'#F7C6D9',2); }
    return o; }
  function wallsSVG(r){
    if(cur==='yard') return yardSVG(r);
    var Wc=wl(curW(r)), bw=backWalls(), o='', nt=night();
    var corner=null; if(bw.length===2){ var a=WALLD[bw[0]], b=WALLD[bw[1]]; [a.a,a.b].forEach(function(p){ [b.a,b.b].forEach(function(q){ if(p[0]===q[0]&&p[1]===q[1]) corner=p; }); }); }
    bw.forEach(function(k){
      var W=WALLD[k], ov=vdir(W.out[0],W.out[1]), kk=ov[1]===-1?1:.86, col=shade(Wc.col,kk);
      var a=W.a, b=W.b, tl=pj(a[0],a[1],WH), tr=pj(b[0],b[1],WH), bl=pj(a[0],a[1],0), br=pj(b[0],b[1],0);
      var face=[tl,tr,br,bl], fm=mat(tl,[(tr[0]-tl[0])/(N*S),(tr[1]-tl[1])/(N*S)],[(bl[0]-tl[0])/(WH*S),(bl[1]-tl[1])/(WH*S)]);
      o+=poly(face,col,shade(Wc.col,.7),.8);
      var g='';
      if(Wc.pat) g+=R(0,0,N*S,WH*S,'url(#'+Wc.pat+')','','','',' opacity="'+(kk<1?.85:1)+'"');
      g+=rdet(k,'under');   // 12-01 詳細房間：磁磚、護牆板
      g+=R(0,WH*S-6,N*S,6,shade(Wc.col,.72));   // 踢腳板
      (win()[k]||[]).forEach(function(w){ var tall=(cur==='shop'&&k==='S'), x0=w[0]*S+6, x1=w[1]*S-6, y0=(WH-(tall?2.25:2.15))*S, y1=(WH-(tall?.32:1.0))*S;
        g+=R(x0-4,y0-4,x1-x0+8,y1-y0+8,'#FFFFFF',2,'#C9B79A',1)+R(x0,y0,x1-x0,y1-y0,nt?'#33406E':'#BFE6F8')+(nt?C(x0+12,y0+12,1.6,'#FFF6C8')+C(x1-16,y0+20,1.2,'#FFF6C8'):R(x0+4,y0+4,(x1-x0)*.35,6,'#E6F7FF'))
          +Ln((x0+x1)/2,y0,(x0+x1)/2,y1,'#FFFFFF',3)+Ln(x0,(y0+y1)/2,x1,(y0+y1)/2,'#FFFFFF',3)+R(x0-8,y1+2,x1-x0+16,5,'#EDE3D3',1,'#C9B79A',.6); });
      g+=rdet(k,'over');    // 12-01 詳細房間：窗簾、掛畫、吊櫃、鏡櫃、掛鐘、壁燈
      if(cur==='shop' && k==='N') g+=signSVG(r);
      if(k==='S' && DOORS[cur]){ var dx0=4*S+4, dx1=6*S-4, dy0=(WH-1.95)*S; g+=R(dx0,dy0,dx1-dx0,WH*S-dy0,'#A9784E',2,OL,1.2)+R(dx0+8,dy0+8,dx1-dx0-16,30,'none',2,'#8A5E38',1.4)+R(dx0+8,dy0+44,dx1-dx0-16,24,'none',2,'#8A5E38',1.4)+C(dx1-12,dy0+42,2.6,'#E7C37A'); }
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
    var F2=fl(curF(r)), o0=pj(0,0,0), ax=pj(1,0,0), ay=pj(0,1,0), WN=win();
    var m=mat(o0,[(ax[0]-o0[0])/S,(ax[1]-o0[1])/S],[(ay[0]-o0[0])/S,(ay[1]-o0[1])/S]);
    var o='<g class="rm-floor" transform="'+m+'">'+R(0,0,N*S,N*S,'url(#rmF-'+F2.id+')');
    if(cur==='yard') for(var i=0;i<N;i++) o+=R(4*S+12,i*S+6,2*S-24,S-12,'#D8CCB6',7,'#BBAE95',1,' pointer-events="none"');   // 庭院：門口到房子的踏腳石
    if(!night()) Object.keys(WN).forEach(function(k){ (WN[k]||[]).forEach(function(w){   // 窗戶照進來的光
      var p1=along(k,w[0],0), p2=along(k,w[1],0), q1=along(k,w[0],-1.7), q2=along(k,w[1],-1.7);
      o+=Pa('M'+p1[0]*S+' '+p1[1]*S+' L'+p2[0]*S+' '+p2[1]*S+' L'+q2[0]*S+' '+q2[1]*S+' L'+q1[0]*S+' '+q1[1]*S+' Z','#FFF3B8','','',' opacity=".28" pointer-events="none"'); }); });
    // 門口：門在前面時標在地板上
    var front=backWalls().indexOf('S')<0;
    if(DOORS[cur]) o+=R(4*S+3,(N-1)*S+3,2*S-6,S-6,'#7FA3B8',6,'','',' opacity="'+(front?.7:.35)+'"')+(front?Tx(5*S,(N-.38)*S,'門口','13','#FFFFFF',' font-weight="700"'):'');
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
    var lbl=esc(it.n)+'，'+posTxt(P.x,P.y)+(P.r?'，轉了 '+P.r+' 度':'')+(mode==='play'?'。按 Enter 互動':'。方向鍵移動、R 轉向、Delete 收回');
    return '<g class="rm-it'+(id===sel?' sel':'')+(e.extra?' '+e.extra:'')+'" data-pid="'+id+'" data-id="'+id+'" tabindex="0" role="button" aria-label="'+lbl+'" aria-pressed="'+(id===sel)+'">'
      +poly(footPoly(P.x,P.y,d,0),'transparent','','',' class="rm-hit"')+itemShapes(P,it)+cageSVG(P.x,P.y,d,it.zt,'foc')+'</g>';
  }
  function petHome(r){ var b=r.place.filter(function(p){ return p.it==='petbed'; })[0]; return b?spOf(b):'f1'; }
  function petSpot(r){
    var bed=here(r).filter(function(p){ return p.it==='petbed'; })[0];
    if(bed){ var d=dims(ITEM.petbed,bed.r); return {x:bed.x+d[0]/2, y:bed.y+d[1]/2, z:.16, bed:1}; }
    var rug=here(r).filter(function(p){ return ITEM[p.it].rug; }).sort(function(a,b){ var A2=dims(ITEM[a.it],a.r), B2=dims(ITEM[b.it],b.r); return B2[0]*B2[1]-A2[0]*A2[1]; });
    var objs=here(r).filter(function(p){ return !ITEM[p.it].rug; });
    function free(x,y){ return !objs.some(function(p){ var e=dims(ITEM[p.it],p.r); return x>=p.x && x<p.x+e[0] && y>=p.y && y<p.y+e[1]; }); }
    for(var i=0;i<rug.length;i++){ var g=rug[i], e=dims(ITEM[g.it],g.r);
      for(var yy=g.y;yy<g.y+e[1];yy++) for(var xx=g.x;xx<g.x+e[0];xx++) if(free(xx,yy)) return {x:xx+.5, y:yy+.5, z:0}; }
    for(var y=4;y<N;y++) for(var x=4;x<N;x++) if(free(x,y)) return {x:x+.5, y:y+.5, z:0};
    return {x:5, y:5, z:0};
  }
  function petEnt(r){
    var api=window.__petApi, s=null; try{ s=api&&api.petState(); }catch(e){}
    var p=s&&s.pet; if(!p || !api || !api.rig || petHome(r)!==cur) return null;
    if(p.trip){ var q=pj(5,N-.5,.2); return {top:'<g transform="translate('+pt(q)+')" aria-hidden="true"><rect x="-96" y="-34" width="192" height="24" rx="12" fill="#fff" opacity=".95" stroke="#E5D3BB"/>'
      +Tx(0,-17,'🧳 '+esc(p.name)+' 去'+esc(p.trip.dest||'旅行')+'旅行了','12','#6b4a32')+'</g>'}; }
    var sp=petSpot(r), h=new Date().getHours(), sleep=(h>=22||h<6), c=pj(sp.x,sp.y,sp.z), rig='';
    try{ rig=api.rig(p.sp,{mood:80, acc:p.wear||'', pose:sleep?'sleep':'stand'}); }catch(e){ return null; }
    var q2=vxy(sp.x,sp.y);
    return {u0:q2[0]-.3,u1:q2[0]+.3,w0:q2[1]-.3,w1:q2[1]+.3,z0:sp.z,
      svg:'<g class="rm-pet" transform="translate('+pt(c)+')" aria-hidden="true" pointer-events="none"><ellipse cx="0" cy="1" rx="15" ry="5" fill="#000" opacity=".16"/><g class="rm-bob"><g transform="scale(.95)">'+rig+'</g></g>'
        +(sleep?'<text class="rm-zz" x="14" y="-36" font-size="12" fill="#5B6B9E">z z</text>':'')+'</g>'};
  }
  function personSVG(x,y,z,shirt,hair,bub){
    var b=pj(x,y,z), hd=pj(x,y,z+.66), rx=.17*TW/Math.SQRT2, ry=.17*TH/Math.SQRT2, bt=pj(x,y,z+.42), bub2=pj(x,y,z+1.25);
    return '<g aria-hidden="true" pointer-events="none">'+E(b[0],b[1]+2,rx*1.1,ry*1.1,'#000','','',' opacity=".15"')
      +Pa('M'+f1(bt[0]-rx)+' '+f1(bt[1])+' L'+f1(b[0]-rx)+' '+f1(b[1])+' A'+f1(rx)+' '+f1(ry)+' 0 0 0 '+f1(b[0]+rx)+' '+f1(b[1])+' L'+f1(bt[0]+rx)+' '+f1(bt[1])+' Z',shirt,OL,.8)
      +E(bt[0],bt[1],rx,ry,shade(shirt,1.15),OL,.8)+E(hd[0],hd[1],10,10,'#F1C9A5',OL,.8)+Pa('M'+f1(hd[0]-10)+' '+f1(hd[1]+1)+' A10 10 0 0 1 '+f1(hd[0]+10)+' '+f1(hd[1]+1)+' Q'+f1(hd[0]+4)+' '+f1(hd[1]-3)+' '+f1(hd[0])+' '+f1(hd[1]-2)+' Q'+f1(hd[0]-6)+' '+f1(hd[1]-3)+' '+f1(hd[0]-10)+' '+f1(hd[1]+1)+' Z',hair)
      +(bub?'<g transform="translate('+pt(bub2)+')"><rect x="-34" y="-12" width="68" height="19" rx="9.5" fill="#fff" opacity=".96" stroke="#C9D2DA"/>'+Tx(0,2,bub,'11','#2F5E9E')+'</g>':'')+'</g>';
  }
  function meEnt(r){
    if(!focusing()) return null;
    var desk=here(r).filter(function(p){ return ITEM[p.it].desk; })[0]; if(!desk) return null;
    var it=ITEM[desk.it], d=dims(it,desk.r), fv=rotR(0,1,desk.r), depth=(desk.r%180?d[0]:d[1]);
    var x=desk.x+d[0]/2+fv[0]*(depth/2+.45), y=desk.y+d[1]/2+fv[1]*(depth/2+.45), z=0;
    if(desk.it==='desk_l'){ x=desk.x+d[0]/2+fv[0]*(depth/2-.4); y=desk.y+d[1]/2+fv[1]*(depth/2-.4); }
    var best=null, bd=1e9;   // 書桌前面有椅子就坐在椅子上
    here(r).forEach(function(p){ if(!ITEM[p.it].seat) return; var e=dims(ITEM[p.it],p.r), qx=p.x+e[0]/2, qy=p.y+e[1]/2, dd=Math.hypot(qx-x,qy-y);
      if(dd<1.1 && dd<bd){ bd=dd; best=[qx,qy]; } });
    if(best){ x=best[0]; y=best[1]; z=.5; }
    var q=vxy(x,y);
    return {u0:q[0]-.22,u1:q[0]+.22,w0:q[1]-.22,w1:q[1]+.22,z0:z+.01,svg:personSVG(x,y,z,'#5B7DB1','#3A2A1E','✏️ 讀書中')};
  }
  // 店面的客人：今天店面賺幾顆番茄鐘的份，就來幾個（最多 4 個），站在空的格子（照日期挑，兩台一樣）
  var CUST=[['#E07A5F','#3A2A1E'],['#9BBB59','#7A4E2E'],['#8E7CC3','#222222'],['#F2C14E','#5E3F28']];
  function hsh(s){ var h=2166136261; for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return (h>>>0)/4294967296; }
  function custEnts(r){
    if(cur!=='shop' || !spOwn(r,'shop')) return [];
    var rt=shopRate(r), day=dk(), sold=+((r.sales||{})[day]||0), n=rt?Math.min(4,Math.ceil(sold/rt)):0; if(!n) return [];
    var objs=here(r).filter(function(p){ return !ITEM[p.it].rug; }), cells=[], out=[], x, y;
    function occ(cx,cy){ return objs.some(function(p){ var e=dims(ITEM[p.it],p.r); return cx>=p.x && cx<p.x+e[0] && cy>=p.y && cy<p.y+e[1]; }); }
    for(y=1;y<N;y++) for(x=0;x<N;x++) if(!occ(x,y)) cells.push([x,y,hsh(day+'|'+x+'|'+y)]);
    cells.sort(function(a,b){ return a[2]-b[2]; });
    cells.slice(0,n).forEach(function(c,i){ var q=vxy(c[0]+.5,c[1]+.5);
      out.push({u0:q[0]-.22,u1:q[0]+.22,w0:q[1]-.22,w1:q[1]+.22,z0:.01,svg:personSVG(c[0]+.5,c[1]+.5,0,CUST[i][0],CUST[i][1],i?'':'🛍️ 來買東西')}); });
    return out;
  }
  /* ---------- 庭院：後面的房子、店面、柵欄 ---------- */
  function r4(v){ return Math.round(v*10000)/10000; }
  function houseIt(r){   // 庭院北邊的房子：當成一件 N×HD 的大家具（家具座標 y=HD 那面對著庭院）
    var H=house(r), two=spOwn(r,'f2'), Ht=WH*(two?2:1), fw=N*S, fh=Ht*S, sw=HD*S, nt=night(), glass=nt?'#FFE7A0':'#BFE6F8', d='', sd='', i;
    function winP(x,y,w,h){ var q;
      if(H.castle) q=Pa('M'+(x-3)+' '+(y+h+3)+' V'+(y+w/2)+' A'+(w/2+3)+' '+(w/2+3)+' 0 0 1 '+(x+w+3)+' '+(y+w/2)+' V'+(y+h+3)+' Z',H.trim)+Pa('M'+x+' '+(y+h)+' V'+(y+w/2)+' A'+(w/2)+' '+(w/2)+' 0 0 1 '+(x+w)+' '+(y+w/2)+' V'+(y+h)+' Z',glass)+Ln(x+w/2,y+5,x+w/2,y+h,H.trim,1.6);
      else { q=R(x-3,y-3,w+6,h+6,H.trim,2)+R(x,y,w,h,glass);
        if(H.lattice){ for(var j=1;j<4;j++) q+=Ln(x+w*j/4,y,x+w*j/4,y+h,H.trim,1.6); q+=Ln(x,y+h/2,x+w,y+h/2,H.trim,1.6); }
        else q+=Ln(x+w/2,y,x+w/2,y+h,H.trim,2)+Ln(x,y+h/2,x+w,y+h/2,H.trim,2)+(nt?'':R(x+3,y+3,w*.3,4,'#E6F7FF')); }
      if(H.flower) q+=R(x-4,y+h+4,w+8,6,'#8A6A4F',1)+C(x+5,y+h+3,3,'#F28CB1')+C(x+w/2,y+h+2,3,'#F2C14E')+C(x+w-5,y+h+3,3,'#E05D5D');
      return q; }
    if(H.pat){ d+=R(0,0,fw,fh,'url(#'+H.pat+')'); sd+=R(0,0,sw,fh,'url(#'+H.pat+')'); }
    if(H.candy){ var sc='M0 10'; for(i=0;i<20;i++) sc+=' q10 16 20 0'; d+=Pa(sc+' V0 H0 Z','#FFFFFF'); for(i=0;i<9;i++) d+=C(30+i*42,fh-104,5,['#F28CB1','#9BE07A','#F2C14E','#8DB8E0'][i%4]);
      d+=R(150,fh-60,5,60,'#FFFFFF')+Pa('M152 '+(fh-60)+' a9 9 0 1 1 18 0','', '#E05D5D',5)+R(245,fh-60,5,60,'#FFFFFF')+Pa('M247 '+(fh-60)+' a9 9 0 1 0 -18 0','', '#E05D5D',5); }
    d+=winP(46,fh-84,70,44)+winP(284,fh-84,70,44);   // 一樓：門在中間（對著小路），兩邊各一扇窗
    d+=R(166,fh-96,68,96,H.trim,3)+R(172,fh-90,56,90,H.door,2)+C(218,fh-44,3,'#E7C37A')+R(184,fh-80,32,22,glass,2,'','',' opacity=".85"');
    d+=R(244,fh-70,30,15,'#FBF4E4',2,H.trim,1)+Tx(259,fh-59,'我家','9','#5B4636');
    sd+=winP(40,fh-84,40,40);
    if(two){ d+=R(0,fh/2-3,fw,6,H.trim)+winP(40,fh/2-88,64,46)+winP(168,fh/2-88,64,46)+winP(296,fh/2-88,64,46); sd+=R(0,fh/2-3,sw,6,H.trim)+winP(40,fh/2-84,40,40); }
    var face='<g transform="scale('+r4(100/fw)+' '+r4(100/fh)+')">'+d+'</g>', side='<g transform="scale('+r4(100/sw)+' '+r4(100/fh)+')">'+sd+'</g>';
    var sh=[B(0,0,N,HD,0,Ht,H.wall,{f:face,l:side,rt:side,t:H.castle?shade(H.wall,.88):shade(H.roof,.9)})];
    if(H.castle){
      for(i=2;i<=8;i+=2) sh.push(B(i+.15,HD-.4,i+.85,HD,Ht,Ht+.45,H.wall));   // 城垛（兩頭讓給塔）
      sh.push(Y(.35,HD-.35,.55,.002,Ht+1.3,shade(H.wall,.95)),Y(N-.35,HD-.35,.55,.002,Ht+1.3,shade(H.wall,.95)),
        W(-.3,HD-.95,1.0,HD+.25,Ht+1.3,Ht+2.5,H.roof,'x'),W(N-1.0,HD-.95,N+.3,HD+.25,Ht+1.3,Ht+2.5,H.roof,'x'));
    } else {
      if(!H.low) sh.push(B(N-2.4,.35,N-1.8,.95,Ht-.02,Ht+2.4,H.candy?'#FFFFFF':shade(H.wall,.8)));   // 煙囪在屋脊後面，先畫，屋頂蓋住下半
      sh.push(W(-.3,-.25,N+.3,HD+.45,Ht,Ht+(H.low?1.3:1.9),H.roof,'x'));
      if(H.candy) sh.push(B(-.3,HD+.3,N+.3,HD+.45,Ht-.3,Ht,'#FFFFFF'));
    }
    return {w:N,h:HD,sh:sh,zt:sh.reduce(function(m,s){ return Math.max(m,s.z1||0); },0)};
  }
  function shopIt(r){   // 庭院西邊的店面：3×8，家具座標 x=3 那面對著庭院
    var K2=shopK(r), nt=night(), glass=nt?'#FFE7A0':'#CFEAF5', fw=8*S, fh=WH*S, d='', i;
    [[16,116],[204,304]].forEach(function(a){ d+=R(a[0],28,a[1]-a[0],74,'#7A5A3D',2)+R(a[0]+4,32,a[1]-a[0]-8,66,glass)+Tx((a[0]+a[1])/2,78,K2[2],'26')+R(a[0]-4,102,a[1]-a[0]+8,6,'#7A5A3D',1); });
    d+=R(136,22,48,90,'#7A5A3D',2)+R(141,27,38,85,glass)+C(173,72,2.4,'#E7C37A')+R(146,40,28,12,'#FFFFFF',2)+Tx(160,49,nt?'休息':'營業中','7','#2E9E5A');
    var face='<g transform="scale('+r4(100/fw)+' '+r4(100/fh)+')">'+d+'</g>';
    var sg='<g transform="scale('+r4(100/272)+' '+r4(100/34)+')">'+R(0,0,272,34,'#FFFFFF')+R(4,4,264,26,'none',3,'#E05D5D',1.6)+Tx(136,24,K2[2]+' '+esc(shopName(r)),'17','#5B4636',' font-weight="700"')+'</g>';
    var aw=''; for(i=0;i<14;i++) aw+=R(120,f1(20+i*20),16,10,'#FFFFFF');
    var sh=[B(0,0,3,8,0,WH,'#F4F1EA',{rt:face,t:'#D9D2C3'}),B(2.75,.6,3,7.4,WH,WH+.85,'#FFFFFF',{rt:sg,t:'#EDE6D8'}),B(3,.5,3.4,7.5,1.95,2.05,'#E05D5D',{tp:aw})];
    return {w:3,h:8,sh:sh,zt:WH+.85};
  }
  function fenceSVG(k){   // 沒有房子的那邊：白色木柵欄（南邊中間是門）
    var Wd=WALLD[k], FH=.8, a=Wd.a, b=Wd.b, tl=pj(a[0],a[1],FH), tr=pj(b[0],b[1],FH), bl=pj(a[0],a[1],0), gate=(k==='S'), g='', x;
    var fm=mat(tl,[(tr[0]-tl[0])/(N*S),(tr[1]-tl[1])/(N*S)],[(bl[0]-tl[0])/(FH*S),(bl[1]-tl[1])/(FH*S)]);
    for(x=3;x<N*S;x+=12){ if(gate && x>4*S-8 && x<6*S) continue; g+=Pa('M'+x+' 32 V5 L'+(x+4)+' 0 L'+(x+8)+' 5 V32 Z','#FBF8F1','#C9B79A',.8); }
    [[0,gate?4*S-6:N*S],[gate?6*S+6:N*S,N*S]].forEach(function(s2){ if(s2[1]>s2[0]) g+=R(s2[0],9,s2[1]-s2[0],4,'#EDE6D8','', '#C9B79A',.6)+R(s2[0],21,s2[1]-s2[0],4,'#EDE6D8','', '#C9B79A',.6); });
    if(gate) g+=R(4*S-8,-12,7,44,'#C9B79A',1)+R(6*S+1,-12,7,44,'#C9B79A',1)+Pa('M'+(4*S-4)+' -8 Q'+(5*S)+' -30 '+(6*S+4)+' -8','', '#C9B79A',3);
    return '<g transform="'+fm+'">'+g+'</g>';
  }
  function yardSVG(r){
    var bw=backWalls(), o='', L=[];
    bw.forEach(function(k){
      if(k==='N') L.push([{x:0,y:-HD,r:0},houseIt(r)]);
      else if(k==='W' && spOwn(r,'shop')) L.push([{x:-3,y:1,r:0},shopIt(r)]);
      else o+=fenceSVG(k); });
    L.forEach(function(e){ o+=itemShapes(e[0],e[1]); });
    return o;
  }
  function topZ(r){ if(cur!=='yard') return WH; var bw=backWalls(), z=1.3;   // 這個視角看得到的最高點（決定畫面上面留多少）
    if(bw.indexOf('N')>=0) z=Math.max(z,houseTop(r)+.3); if(bw.indexOf('W')>=0 && spOwn(r,'shop')) z=Math.max(z,WH+1); return z; }
  function houseTop(r){ var H=house(r), Ht=WH*(spOwn(r,'f2')?2:1); return Ht+(H.castle?2.5:(H.low?1.3:2.4)); }   // 要跟 houseIt 的屋頂、煙囪、塔一樣高
  function oy(r){ return OY0+(topZ(r)-WH)*HZ; }
  function signSVG(r){ var K2=shopK(r), x0=2.2*S, x1=7.8*S, y0=(WH-2.5)*S;   // 店面北牆的大招牌
    return R(x0,y0,x1-x0,34,'#FFFFFF',4,'#E05D5D',2)+Tx((x0+x1)/2,y0+24,K2[2]+' '+esc(shopName(r))+' '+K2[2],'18','#5B4636',' font-weight="700"'); }
  function roomSVG(r){
    CV=view; COX=OX0; COY=oy(r);
    var vbh=Math.round(COY+N*TH+26), o='<svg viewBox="0 0 '+VBW+' '+vbh+'" role="group" aria-label="我的房間・'+spD(cur).n+'（等角視角，'+VIEWN[view]+'）" tabindex="'+(pick?0:-1)+'" class="rm-svg'+(pick?' picking':'')+'">';
    if(cur==='yard') o+=R(0,0,VBW,f1(COY+N*TH*.5),'url(#rmSky'+(night()?'N':'')+')','','','',' pointer-events="none"');
    o+=wallsSVG(r)+floorSVG(r)+gridSVG();
    var ents=[], rugs=[], dragP=null;
    here(r).forEach(function(p){ var it=ITEM[p.it], P=p, ex='';
      if(drag && drag.moved && drag.id===p.id){ P={id:p.id,it:p.it,x:drag.x,y:drag.y,r:p.r}; ex='drag '+(why(r,{it:p.it,x:drag.x,y:drag.y,r:p.r},p.id)?'no':'ok'); dragP=P; }
      if(act && !act.drawn && act.pid===p.id && act.an) ex+=(ex?' ':'')+'an-'+act.an;   // 12-01 點了有反應：動一下（只動一次）
      var e=itemEnt(P,it,ex); (it.rug?rugs:ents).push(e); });
    var pe=petEnt(r), me=meEnt(r), top='';
    if(pe){ if(pe.svg) ents.push(pe); if(pe.top) top+=pe.top; }
    if(me) ents.push(me);
    custEnts(r).forEach(function(e){ ents.push(e); });
    rugs.forEach(function(e){ o+=itemSVG(e); });
    depthSort(ents).forEach(function(e){ o+=e.svg||itemSVG(e); });
    if(night()){ var fp=footPoly(0,0,[N,N],0);
      o+=poly(fp,'#141A38','','',' opacity=".3" pointer-events="none"');
      if(cur!=='yard') backWalls().forEach(function(k){ var W=WALLD[k]; o+=poly([pj(W.a[0],W.a[1],0),pj(W.b[0],W.b[1],0),pj(W.b[0],W.b[1],WH),pj(W.a[0],W.a[1],WH)],'#141A38','','',' opacity=".3" pointer-events="none"'); }); }
    // 燈：晚上預設亮；12-01 起點一下可以開關（白天也能開，光淡一點）
    here(r).forEach(function(p){ var it=ITEM[p.it]; if(!lightable(it) || !lampOn(p)) return; var d=dims(it,p.r), c=pj(p.x+d[0]/2,p.y+d[1]/2,.9);
      o+=E(c[0],c[1],130,72,'url(#rmGlow)','','',' pointer-events="none"'+(night()?'':' opacity=".55"')); });
    if(act && !act.drawn){ var ap=act.e && r.place.filter(function(q){ return q.id===act.pid && spOf(q)===cur; })[0];
      if(ap){ var ai=ITEM[ap.it], ad=dims(ai,ap.r), ac=pj(ap.x+ad[0]/2,ap.y+ad[1]/2,ai.zt+.3);
        o+='<g pointer-events="none" aria-hidden="true" transform="translate('+pt(ac)+')"><text class="rm-pop" text-anchor="middle" font-size="26">'+act.e+'</text></g>'; }
      act.drawn=true; }
    o+=top;
    if(!spOwn(r,cur)){ var lc=pj(N/2,N/2,0); o+='<g transform="translate('+pt(lc)+')" aria-hidden="true" pointer-events="none"><rect x="-92" y="-20" width="184" height="34" rx="17" fill="#fff" opacity=".95" stroke="#E5D3BB"/>'+Tx(0,2,'🔒 '+spD(cur).n+'還沒買','14','#6b4a32',' font-weight="700"')+'</g>'; }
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
    +'.rm-sbar{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:0 auto 8px;max-width:560px}'
    +'.rm-sbar button{font:inherit;font-size:13.5px;padding:6px 10px;border-radius:12px;border:1px solid var(--rule);background:var(--card2,var(--card));color:var(--ink);cursor:pointer;transition:scale .12s ease-out}'
    +'.rm-sbar button[aria-pressed="true"]{background:var(--sci,#4A3DB8);border-color:var(--sci,#4A3DB8);color:#fff}'
    +'.rm-sbar button:active{scale:.96}.rm-sbar button:focus-visible{outline:2px solid var(--warn,#B5620D);outline-offset:2px}'
    +'.rm-tile{position:relative}.rm-new{position:absolute;top:4px;right:5px;font-style:normal;font-size:9.5px;font-weight:700;color:#fff;background:#D64545;border-radius:6px;padding:1px 4px}'
    +'.rm-name{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13px;margin:0 0 12px}.rm-name input{font:inherit;font-size:14px;padding:5px 8px;border-radius:8px;border:1px solid var(--rule);background:var(--card);color:var(--ink);width:11em}'
    +'.rm-name button{font:inherit;font-size:13px;padding:5px 12px;border-radius:999px;border:1px solid var(--rule);background:var(--card2,var(--card));color:var(--ink);cursor:pointer}'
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
    +'@media (pointer:coarse){.rm-bar button,.rm-vbar button{min-height:44px;padding:8px 14px}.rm-chips button{min-height:36px}}'
    // 12-01 互動模式：家具可以點（手機上手指在家具上也能捲畫面）、點了動一下、冒出表情
    +'.rm-mode{display:inline-flex;gap:0;margin-left:6px}.rm-mode button{border-radius:0}.rm-mode button:first-child{border-radius:10px 0 0 10px}.rm-mode button:last-child{border-radius:0 10px 10px 0;margin-left:-1px}'
    +'.rm-mode button[aria-pressed="true"]{background:var(--sci,#4A3DB8);border-color:var(--sci,#4A3DB8);color:#fff}'
    +'.rm-stage.play .rm-it{cursor:pointer;touch-action:auto}.rm-stage.play .rm-it:hover .rm-cage.foc{display:inline}'
    +'.rm-it[class*="an-"]{transform-box:fill-box;transform-origin:50% 100%}'
    +'.rm-it.an-bob{animation:rmBob .55s ease-out}.rm-it.an-shake{animation:rmShake .45s ease-in-out}.rm-it.an-sway{animation:rmSway .9s ease-in-out}'
    +'@keyframes rmBob{0%{transform:translateY(0)}35%{transform:translateY(-7px) scale(1.03,.98)}70%{transform:translateY(1px)}100%{transform:translateY(0)}}'
    +'@keyframes rmShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-3px)}40%{transform:translateX(3px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}'
    +'@keyframes rmSway{0%,100%{transform:rotate(0)}30%{transform:rotate(-2.5deg)}70%{transform:rotate(2.5deg)}}'
    +'.rm-pop{animation:rmPop 1.8s ease-out forwards}@keyframes rmPop{0%{opacity:0;transform:translateY(6px)}15%{opacity:1;transform:translateY(0)}75%{opacity:1}100%{opacity:0;transform:translateY(-26px)}}'
    +'.rm-act{line-height:1.6}.rm-act b{font-weight:700}'
    +'.rm-goal{flex-basis:100%;text-align:center;font-size:12.5px;color:var(--ink-soft);line-height:1.6}.rm-goal.ok{color:#2E9E5A;font-weight:700}.rm-goal b{color:var(--ink)}'
    // 12-01 家具 400 件：家具清單在房間下面（畫面外），第 9 格以後等捲到附近才畫
    +'.rm-grid .rm-tile:nth-child(n+9){content-visibility:auto;contain-intrinsic-size:auto none auto 112px}'
    +'.rm-more{text-align:center;margin:10px 0 0}.rm-more button{font:inherit;padding:8px 16px;border-radius:12px;border:1px solid var(--rule);background:var(--card2,var(--card));color:var(--ink);cursor:pointer}'
    +'@media (prefers-reduced-motion:reduce){.rm-it[class*="an-"]{animation:none}.rm-pop{animation:rmPopR 1.8s forwards}@keyframes rmPopR{0%,80%{opacity:1}100%{opacity:0}}}';
  function injectCss(){ var s=document.getElementById('rm-css'); if(!s){ s=document.createElement('style'); s.id='rm-css'; document.head.appendChild(s); } s.textContent=CSS; }

  var tab='inv', cat='全部', sel=null, pick=null, pickR=0, ghost=null, msg='', msgBad=false, drag=null, tap=null, onlyMiss=false;
  var elHead, elSbar, elVbar, elStage, elBar, elPanel, elMsg;
  (window.__busyFns=window.__busyFns||[]).push(function(){ return (drag&&drag.moved)?'布置房間':''; });
  function say(t,bad){ msg=t; msgBad=!!bad; if(elMsg){ elMsg.textContent=t; elMsg.className='rm-msg'+(bad?' bad':''); } }
  var THC={};   // 12-01：家具縮圖只看家具本身，畫一次就記住（400 件每次重畫太慢）
  function thumb(it){
    if(THC[it.id]) return THC[it.id];
    var sv=[CV,COX,COY]; CV=0; COX=0; COY=0;
    var P={x:0,y:0,r:0}, ps=[[0,0],[it.w,0],[0,it.h],[it.w,it.h]], xs=[], ys=[];
    ps.forEach(function(q){ [0,it.zt].forEach(function(z){ var p=pj(q[0],q[1],z); xs.push(p[0]); ys.push(p[1]); }); });
    var x0=Math.min.apply(null,xs)-4, y0=Math.min.apply(null,ys)-4, w=Math.max.apply(null,xs)-x0+4, h=Math.max.apply(null,ys)-y0+4;
    var o='<svg viewBox="'+[x0,y0,w,h].map(f1).join(' ')+'" aria-hidden="true" focusable="false">'+itemShapes(P,it)+'</svg>';
    CV=sv[0]; COX=sv[1]; COY=sv[2]; THC[it.id]=o; return o;
  }
  function floorThumb(id){
    var sv=[CV,COX,COY]; CV=0; COX=0; COY=0;
    var o0=pj(0,0,0), ax=pj(1,0,0), ay=pj(0,1,0), m=mat(o0,[(ax[0]-o0[0])/S,(ax[1]-o0[1])/S],[(ay[0]-o0[0])/S,(ay[1]-o0[1])/S]);
    var o='<svg viewBox="'+[-2*TW/2-3,-3,2*TW+6,2*TH+6].map(f1).join(' ')+'" aria-hidden="true"><g transform="'+m+'">'+R(0,0,80,80,'url(#rmF-'+id+')')+'</g></svg>';
    CV=sv[0]; COX=sv[1]; COY=sv[2]; return o;
  }
  function houseThumb(H){
    var o='<svg viewBox="0 0 80 70" aria-hidden="true" focusable="false">';
    if(H.castle) o+=R(6,16,14,50,H.wall,'', shade(H.wall,.7),1)+R(60,16,14,50,H.wall,'', shade(H.wall,.7),1)+Pa('M4 17 L13 3 L22 17 Z',H.roof)+Pa('M58 17 L67 3 L76 17 Z',H.roof)+R(20,26,40,40,H.wall,'', shade(H.wall,.7),1)+R(22,20,6,6,H.wall)+R(37,20,6,6,H.wall)+R(52,20,6,6,H.wall);
    else o+=Pa('M4 32 L40 '+(H.low?14:8)+' L76 32 Z',H.roof,shade(H.roof,.7),1)+R(12,32,56,34,H.wall,'', shade(H.wall,.7),1);
    if(H.pat) o+=R(H.castle?20:12,H.castle?26:32,H.castle?40:56,H.castle?40:34,'url(#'+H.pat+')','','','',' opacity=".9"');
    if(H.candy) o+=C(18,34,3,'#F28CB1')+C(30,34,3,'#9BE07A')+C(50,34,3,'#F2C14E')+C(62,34,3,'#8DB8E0');
    return o+R(34,46,12,20,H.door,2)+R(18,40,10,10,'#BFE6F8',1,H.trim,1.4)+R(52,40,10,10,'#BFE6F8',1,H.trim,1.4)+'</svg>';
  }
  function shell(){
    lastPanel='';   // 面板重建了，清單要重畫
    app.innerHTML=DEFS+'<div class="rm-head" id="rm-head"></div><div class="rm-sbar" id="rm-sbar" role="group" aria-label="家裡的哪裡"></div><div class="rm-vbar" id="rm-vbar"></div><div class="rm-stage" id="rm-stage"></div><div class="rm-bar" id="rm-bar"></div>'
      +'<p class="rm-msg" id="rm-msg" role="status" aria-live="polite"></p><div class="rm-panel" id="rm-panel"></div>';
    elHead=document.getElementById('rm-head'); elSbar=document.getElementById('rm-sbar'); elVbar=document.getElementById('rm-vbar'); elStage=document.getElementById('rm-stage'); elBar=document.getElementById('rm-bar'); elPanel=document.getElementById('rm-panel'); elMsg=document.getElementById('rm-msg');
    bindStage();
  }
  /* ---------- 12-01 布置目標：每間擺齊這些就算布置完成（上面一行顯示進度，地方按鈕打 ✅）---------- */
  function gId(L,ids){ return L.some(function(it){ return ids.indexOf(it.id)>=0; }); }
  function gCat(L,c,n){ return L.filter(function(it){ return it.cat===c; }).length>=(n||1); }
  var GOALS={
    bed:[['床',function(L){ return gCat(L,'床'); }],['衣櫃或收納',function(L){ return gCat(L,'收納'); }],['燈',function(L){ return L.some(function(it){ return it.lamp||it.cat==='燈'; }); }],
      ['地毯',function(L){ return gCat(L,'地毯'); }],['書桌',function(L){ return L.some(function(it){ return actOf(it)==='study'; }); }]],
    living:[['沙發',function(L){ return gCat(L,'沙發'); }],['桌子',function(L){ return gId(L,['table','sidetable','dtable','kotatsu','a_table_low','a_table_tri','a_table_marble','a_table_fold','a_table_sq']); }],
      ['電視或音響',function(L){ return gId(L,['tv','screen_m','speaker','record','b_bigtv','b_console','b_radio']); }],['地毯',function(L){ return gCat(L,'地毯'); }],['植物',function(L){ return gCat(L,'植物'); }]],
    kitchen:[['爐具',function(L){ return gId(L,['kitchen','b_stove','b_oven','b_island','microwave']); }],['冰箱',function(L){ return gId(L,['fridge','b_fridge2']); }],
      ['水槽',function(L){ return gId(L,['kitchen','b_sinkcab','b_island']); }],['廚房家具 4 件',function(L){ return gCat(L,'廚房',4); }]],
    dining:[['餐桌',function(L){ return gId(L,['dtable','a_dining_long','a_table_sq','a_table_marble','study_table']); }],['桌椅 3 件',function(L){ return gCat(L,'桌椅',3); }],
      ['燈',function(L){ return L.some(function(it){ return it.lamp||it.cat==='燈'; }); }],['植物',function(L){ return gCat(L,'植物'); }]],
    bath:[['浴缸或淋浴間',function(L){ return gId(L,['b_bathtub','b_showerbox','b_hinoki','b_clawtub']); }],['馬桶',function(L){ return gId(L,['b_toilet']); }],
      ['洗手台',function(L){ return gId(L,['b_basin','b_dbasin']); }],['浴室家具 5 件',function(L){ return gCat(L,'浴室',5); }]],
    study:[['書桌',function(L){ return L.some(function(it){ return actOf(it)==='study'; }); }],['書櫃',function(L){ return L.some(function(it){ return actOf(it)==='vocab'; }); }],
      ['燈',function(L){ return L.some(function(it){ return it.lamp||it.cat==='燈'; }); }],['倒數日曆或時鐘',function(L){ return L.some(function(it){ var a=actOf(it); return a==='count'||a==='clock'; }); }]]
  };
  function goalOf(r,id){ var G=GOALS[id]; if(!G) return null; var L=r.place.filter(function(p){ return spOf(p)===id; }).map(function(p){ return ITEM[p.it]; }).filter(Boolean);
    var res=G.map(function(g){ return [g[0],!!g[1](L)]; }); return {res:res, done:res.filter(function(x){ return x[1]; }).length, all:res.length}; }
  function goalLine(r){ if(!spOwn(r,cur)) return ''; var g=goalOf(r,cur); if(!g) return '';
    return g.done===g.all?'<span class="rm-goal ok">🏅 '+esc(spD(cur).n)+'布置完成！</span>'
      :'<span class="rm-goal">🎯 '+esc(spD(cur).n)+'布置 <b>'+g.done+'</b>／'+g.all+'：'+g.res.map(function(x){ return (x[1]?'✔ ':'○ ')+x[0]; }).join('　')+'</span>'; }
  function paintHead(r){
    var kinds=ITEMS.filter(function(it){ return owns(r,it.id)>0; }).length;
    elHead.innerHTML='<span>錢包 <b>'+pts()+'</b> 點・番茄鐘 <b>'+pomoN()+'</b> 顆</span><span>'+spD(cur).n+'擺了 <b>'+here(r).length+'</b> 件・家具 <b>'+kinds+'</b>／'+ITEMS.length+' 種</span>'+goalLine(r);
  }
  function paintSbar(r){
    elSbar.innerHTML=SPACES.map(function(s){ var g=spOwn(r,s.id)&&goalOf(r,s.id); return '<button type="button" data-rm="sp" data-id="'+s.id+'" aria-pressed="'+(cur===s.id)+'">'+s.e+' '+s.n+(spOwn(r,s.id)?'':' 🔒')+(g&&g.done===g.all?' ✅':'')+'</button>'; }).join('');
  }
  function shopLine(r){
    var rt=shopRate(r), till=tillOf(r), K2=shopK(r), today=+((r.sales||{})[dk()]||0), hasC=here(r).some(function(p){ return p.it==='counter'; });
    return '<span class="lbl">'+K2[2]+' <b>'+esc(shopName(r))+'</b>：'+(hasC?'每顆番茄鐘 +<b>'+rt+'</b> 點'+(rt>=RATE_CAP?'（到上限了）':'')+'・今天賺了 <b>'+today+'</b> 點'+(focusing()?'・🟢 營業中':'')
        :'還沒開門：先到家具店「店面」買一個收銀台擺進來')+'</span><span class="lbl">收銀機裡有 <b>'+till+'</b> 點</span>'
      +(till>0?'<button type="button" class="go" data-rm="collect">💰 收錢</button>':'');
  }
  function paintVbar(){
    elVbar.innerHTML='<button type="button" data-rm="vl" aria-label="視角往左轉（Q）">⟲</button><span>'+VIEWN[view]+'</span><button type="button" data-rm="vr" aria-label="視角往右轉（E）">⟳</button>'
      +'<button type="button" data-rm="zoom" aria-pressed="'+zoom+'">🔍 放大</button>'
      +'<span class="rm-mode" role="group" aria-label="點家具的時候"><button type="button" data-rm="mode" data-v="play" aria-pressed="'+(mode==='play')+'">👆 互動</button>'
      +'<button type="button" data-rm="mode" data-v="edit" aria-pressed="'+(mode==='edit')+'">🛠 擺設</button></span>';
    elStage.classList.toggle('zoom',zoom);
    elStage.classList.toggle('play',mode==='play');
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
    if(!spOwn(r,cur)){ var S2=spD(cur), lk2=spLock(S2);
      elBar.innerHTML='<span class="lbl">'+S2.e+' '+S2.n+'還沒買：'+(lk2?'🔒 '+lk2+'；開放後 '+S2.c+' 點':S2.c+' 點')+'。'+(SPDESC[cur]||'')+'</span>'
        +(lk2?'':'<button type="button" class="go" data-rm="spbuy" data-id="'+cur+'">買下'+S2.n+'（'+S2.c+' 點）</button>'); return; }
    if(!o && act && mode==='play' && Date.now()-act.at<120000){ var ap=r.place.filter(function(q){ return q.id===act.pid; })[0];
      if(ap && spOf(ap)===cur) o='<span class="lbl rm-act" role="status"><b>'+act.e+' '+esc(ITEM[ap.it].n)+'</b>：'+act.t+'</span>'
        +(act.b||[]).map(function(x,i){ return '<button type="button"'+(i?'':' class="go"')+' data-rm="act" data-v="'+x[1]+'">'+x[0]+'</button>'; }).join('')
        +'<button type="button" data-rm="actx" aria-label="關掉">✕</button>'; }
    if(!o && cur==='shop') o=shopLine(r);
    if(!o && cur==='yard') o='<span class="lbl">北邊是你的家（'+esc(house(r).n)+'）'+(spOwn(r,'shop')?'、西邊是店面':'')+'，⟲ ⟳ 轉到看得到的角度。到「🎨 地板牆壁」可以換房子外觀。</span>';
    if(!o && !here(r).length && cur==='f1') o='<span class="lbl">房間還是空的：免費的床、書桌、椅子、小地毯已經在「我的家具」裡。</span><button type="button" class="go" data-rm="starter">一鍵擺好新手家具</button>';
    if(!o && mode==='play') o='<span class="lbl">👆 點家具看看會怎樣：書桌開番茄鐘、書櫃抽單字、植物今天讀過書才能澆水、黑板看公式、算盤練心算、燈可以開關。要移動家具按上面的「🛠 擺設」。</span>';
    if(!o) o='<span class="lbl">點家具可以選起來、拖曳移動；從下面「我的家具」挑一件擺進房間。⟲ ⟳ 可以換個角度看。</span>';
    elBar.innerHTML=o;
  }
  function tile(r,it,mode){
    var own=owns(r,it.id), av=avail(r,it.id), lock=it.u && pomoN()<it.u && !own, off=!!it.mo && !inSeason(it);
    var sz=it.w+'×'+it.h+' 格'+(it.rug?'・地毯':'')+(it.inc?'・店面 +'+it.inc:'');
    if(mode==='inv') return '<button type="button" class="rm-tile own" data-rm="pick" data-id="'+it.id+'" aria-pressed="'+(pick===it.id)+'"'+(av?'':' disabled')+'>'+thumb(it)+'<b>'+esc(it.n)+'</b><small class="c">'+(av?'可以放 '+av+' 件':'都擺出去了')+'</small><small>'+sz+'</small></button>';
    return '<button type="button" class="rm-tile'+(lock||off?' lock':'')+'" data-rm="buy" data-id="'+it.id+'"'+(lock||off?' aria-disabled="true"':'')+'>'+(it.nw?'<i class="rm-new">NEW</i>':'')+thumb(it)+'<b>'+esc(it.n)+'</b>'
      +'<small class="c">'+(lock?'🔒 番茄鐘 '+it.u+' 顆解鎖':(off?'🗓 '+moTxt(it):(it.free?'免費（已經有了）':it.c+' 點'+(it.mo?'・限定':''))))+'</small><small>'+sz+(own?'・有 '+own+' 件':'')+'</small></button>';
  }
  var SHOPSTEP=48, shopN=SHOPSTEP, lastPanel='';
  function paintPanel(r){
    var o='<div class="fp-tabs" role="tablist" aria-label="房間分頁">'+[['inv','🪑 我的家具'],['shop','🛒 家具店'],['deco','🎨 地板牆壁']].map(function(t){ return '<button type="button" role="tab" data-rm="tab" data-v="'+t[0]+'" aria-pressed="'+(tab===t[0])+'" aria-selected="'+(tab===t[0])+'">'+t[1]+'</button>'; }).join('')+'</div><div class="rm-body">';
    if(tab==='inv'){
      var mine=ITEMS.filter(function(it){ return owns(r,it.id)>0; });
      o+='<div class="rm-grid">'+mine.map(function(it){ return tile(r,it,'inv'); }).join('')+'</div>'
        +'<p class="rm-note">已經擺進房間的不會出現在這裡；選房間裡的家具按「收回」就會回來。想要更多家具到「家具店」買。</p>';
    } else if(tab==='shop'){
      o+='<div class="rm-chips" role="group" aria-label="家具分類">'+CATS.map(function(c){ return '<button type="button" data-rm="cat" data-v="'+c+'" aria-pressed="'+(cat===c)+'">'+c+'</button>'; }).join('')
        +'<button type="button" data-rm="miss" aria-pressed="'+onlyMiss+'">只看還沒有的</button></div>';
      var list=ITEMS.filter(function(it){ return !it.free && (cat==='全部'||(cat==='🆕 新到貨'?it.nw:it.cat===cat)) && !(onlyMiss && owns(r,it.id)); });
      var nAll=list.length; list=list.slice(0,shopN);   // 12-01 家具 400 件：一次先畫 48 件，按「再多看」才接著畫（手機一次畫 400 格會卡）
      o+='<div class="rm-grid">'+list.map(function(it){ return tile(r,it,'shop'); }).join('')+'</div>'+(nAll?'':'<p class="rm-note">這一類都買過了。</p>')
        +(nAll>list.length?'<p class="rm-more"><button type="button" data-rm="more">再多看 '+Math.min(SHOPSTEP,nAll-list.length)+' 件（還有 '+(nAll-list.length)+' 件）</button></p>':'')
        +'<p class="rm-note">用錢包的點數買；買到的可以一直擺、收回再擺，哪一層都能擺。🔒 的要累積番茄鐘才開放（現在 '+pomoN()+' 顆）；🗓 季節限定的只有那幾個月買得到。寫「店面 +n」的擺在店面，每顆番茄鐘多賺 n 點。欠銀行錢、讀書時段不能買。超過 1000 點會先問一次。</p>';
    } else {
      var cF=curF(r), cW=curW(r);
      o+='<h4 class="rm-h">'+spD(cur).n+'的地板</h4><div class="rm-grid">'+FLOORS.map(function(f){ var have=hasDeco(r,'f',f.id), lock=f.u&&pomoN()<f.u&&!have;
        return '<button type="button" class="rm-tile'+(lock?' lock':'')+'" data-rm="floor" data-id="'+f.id+'" aria-pressed="'+(cF===f.id)+'">'+floorThumb(f.id)+'<b>'+esc(f.n)+'</b><small class="c">'+(cF===f.id?'使用中':(have?'點一下換上':(lock?'🔒 番茄鐘 '+f.u+' 顆':f.c+' 點')))+'</small></button>'; }).join('')+'</div>';
      if(cur!=='yard') o+='<h4 class="rm-h">'+spD(cur).n+'的牆壁</h4><div class="rm-grid">'+WALLS.map(function(w){ var have=hasDeco(r,'w',w.id), lock=w.u&&pomoN()<w.u&&!have;
        return '<button type="button" class="rm-tile'+(lock?' lock':'')+'" data-rm="wall" data-id="'+w.id+'" aria-pressed="'+(cW===w.id)+'"><svg viewBox="0 0 80 80" aria-hidden="true">'+R(0,0,80,80,w.pat?'url(#'+w.pat+')':w.col,8)+'</svg><b>'+esc(w.n)+'</b><small class="c">'+(cW===w.id?'使用中':(have?'點一下換上':(lock?'🔒 番茄鐘 '+w.u+' 顆':w.c+' 點')))+'</small></button>'; }).join('')+'</div>';
      if(cur==='shop') o+='<h4 class="rm-h">店面賣什麼</h4><div class="rm-chips" role="group" aria-label="店面種類">'+SHOPK.map(function(k2){ return '<button type="button" data-rm="skind" data-id="'+k2[0]+'" aria-pressed="'+(shopK(r)[0]===k2[0])+'">'+k2[2]+' '+k2[1]+'</button>'; }).join('')+'</div>'
        +'<label class="rm-name">店名 <input type="text" id="rm-sname" maxlength="10" value="'+esc(shopName(r))+'" autocomplete="off"><button type="button" data-rm="sname">改名</button></label>';
      o+='<h4 class="rm-h">房子外觀（在庭院看得到）</h4><div class="rm-grid">'+HOUSES.map(function(H){ var have=hasHouse(r,H.id), lock=H.u&&pomoN()<H.u&&!have;
        return '<button type="button" class="rm-tile'+(lock?' lock':'')+'" data-rm="house" data-id="'+H.id+'" aria-pressed="'+(house(r).id===H.id)+'">'+houseThumb(H)+'<b>'+esc(H.n)+'</b><small class="c">'+(house(r).id===H.id?'使用中':(have?'點一下換上':(lock?'🔒 番茄鐘 '+H.u+' 顆':H.c+' 點')))+'</small></button>'; }).join('')+'</div>';
    }
    o+='</div>'; if(o!==lastPanel){ lastPanel=o; elPanel.innerHTML=o; }   // 12-01：內容沒變就不重畫（擺家具、移動時不用重畫 400 件的清單）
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
  function paint(){ if(!elStage) return; var r=st(); paintHead(r); paintSbar(r); paintVbar(); paintRoom(r); paintBar(r); paintPanel(r); say(msg,msgBad); }
  function setSpace(id){ if(!SPD[id] || drag) return; cur=id; sel=null; pick=null; ghost=null; saveView(); var r=st();
    say(spD(id).e+' '+spD(id).n+(spOwn(r,id)?'':'（還沒買）')+'。'); paint(); }
  function setView(v){ view=((v%4)+4)%4; saveView(); say('視角：'+VIEWN[view]+'。'); paintVbar(); paintRoom(); }

  /* ---------- 畫面座標 → 地板格子（考慮目前視角） ---------- */
  function floorAt(e){
    var sv=elStage.querySelector('svg'); if(!sv || !sv.getScreenCTM) return null; var m=sv.getScreenCTM(); if(!m) return null;
    var p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
    CV=view; COX=OX0; COY=oy(st());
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
    if(!spOwn(r,cur)){ pick=null; ghost=null; say(spD(cur).n+'還沒買，先買下來才能擺家具。',true); paint(); return; }
    var id=pid(), np={id:id,it:pick,x:x,y:y,r:pickR}; if(cur!=='f1') np.rm=cur; r.place.push(np);
    var nm=it.n, left=avail(r,pick); if(!left){ pick=null; ghost=null; }
    sel=null; focusPid=id; commit(r,'放好了：'+nm+'（'+posTxt(x,y)+'）。'+(left?'還可以再放 '+left+' 件。':''));
  }
  function startPick(id,m){
    var r=st(), it=ITEM[id]; if(!it || avail(r,id)<1) return;
    if(!spOwn(r,cur)){ say(spD(cur).n+'還沒買，先買下來才能擺家具；也可以換到別的地方擺。',true); return; }
    if(mode!=='edit'){ mode='edit'; act=null; saveView(); }   // 12-01：挑家具來擺＝擺設模式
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
    if(!inSeason(it)){ say(it.n+'是'+moTxt(it)+'，現在買不到；買到的之後一直都能擺。',true); return; }
    if(hasLoan()){ say('欠銀行的錢還清之前不能買家具。',true); return; }
    var lk=studyLock(); if(lk){ say(lk,true); return; }
    var have=pts(); if(have<it.c){ say(it.n+'要 '+it.c+' 點，錢包只有 '+have+' 點。',true); return; }
    if(it.c>1000 && !window.confirm('買「'+it.n+'」要 '+it.c+' 點，確定嗎？')) return;
    window.__award(-it.c,'我的房間：買 '+it.n,true);
    r=st(); r.own[id]=(+r.own[id]||0)+1; save(r);
    tab='inv'; if(spOwn(r,cur)) startPick(id,'買了'+it.n+'（−'+it.c+' 點）。綠框是建議的位置，點地板就放下。'); else { say('買了'+it.n+'（−'+it.c+' 點），換到買好的地方就能擺。'); paint(); }
  }
  function starter(){   // 他自己按的才擺（不會兩台各自擺一次）
    var r=st(); if(cur!=='f1' || here(r).length) return;
    [['bed1',0,0,0],['desk1',6,0,0],['chair1',6,1,0],['rug_s',4,4,0]].forEach(function(a){
      if(avail(r,a[0])<1) return; var c={it:a[0],x:a[1],y:a[2],r:a[3]};
      if(why(r,c)){ var f=firstFit(r,ITEM[a[0]],0); if(!f) return; c.x=f.x; c.y=f.y; }
      r.place.push({id:pid(),it:c.it,x:c.x,y:c.y,r:c.r}); });
    commit(r,'新手家具擺好了。點家具可以選起來、拖曳換位置；⟲ ⟳ 換個角度看。');
  }
  function deco(kind,id){
    var r=st(), L=kind==='f'?FLOORS:WALLS, d=L.filter(function(x){ return x.id===id; })[0]; if(!d) return;
    var field=kind==='f'?'floor':'wall';
    function setIt(rr){ if(cur==='f1') rr[field]=id; else { rr.sp[cur]=rr.sp[cur]||{}; rr.sp[cur][field]=id; } }
    if(!hasDeco(r,kind,id)){
      if(d.u && pomoN()<d.u){ say(d.n+'要累積 '+d.u+' 顆番茄鐘才開放。',true); return; }
      if(hasLoan()){ say('欠銀行的錢還清之前不能買。',true); return; }
      var lk=studyLock(); if(lk){ say(lk,true); return; }
      var have=pts(); if(have<d.c){ say(d.n+'要 '+d.c+' 點，錢包只有 '+have+' 點。',true); return; }
      if(d.c>1000 && !window.confirm('買「'+d.n+'」要 '+d.c+' 點，確定嗎？')) return;
      window.__award(-d.c,'我的房間：買'+(kind==='f'?'地板':'牆色')+' '+d.n,true);
      r=st(); r.own[kind+':'+id]=1; setIt(r); commit(r,'買了'+d.n+'（−'+d.c+' 點），已經換上。'); return;
    }
    if((kind==='f'?curF(r):curW(r))===id) return;
    setIt(r); commit(r,spD(cur).n+'換成'+d.n+'了。');
  }
  function buyChk(n,c,u,S2){   // 買地方、房子外觀共用的檢查；可以買回 true（S2＝地方，12-01 加科目番茄鐘的條件）
    if(u && pomoN()<u){ say(n+'要累積 '+u+' 顆番茄鐘才開放（現在 '+pomoN()+' 顆）。',true); return false; }
    if(S2){ var lk0=spLock(S2); if(lk0){ say(n+lk0+'。',true); return false; } }
    if(hasLoan()){ say('欠銀行的錢還清之前不能買。',true); return false; }
    var lk=studyLock(); if(lk){ say(lk,true); return false; }
    var have=pts(); if(have<c){ say(n+'要 '+c+' 點，錢包只有 '+have+' 點。',true); return false; }
    return window.confirm('買「'+n+'」要 '+c+' 點，確定嗎？');
  }
  function buySpace(id){
    var r=st(), S2=spD(id); if(!SPD[id] || spOwn(r,id)) return;
    if(!buyChk(S2.n,S2.c,S2.u,S2)) return;
    window.__award(-S2.c,'我的房間：買下'+S2.n,true);
    r=st(); r.own['h:'+id]=1; if(id==='shop' && !r.shopAt) r.shopAt=Date.now();
    commit(r,'買下'+S2.n+'了（−'+S2.c+' 點）！'+(id==='shop'?'到家具店「店面」類買收銀台擺進來就開門了。':(id==='f2'?'庭院看到的房子也變兩層樓了。':'')));
  }
  function buyHouse(id){
    var r=st(), H=HOUSES.filter(function(h){ return h.id===id; })[0]; if(!H) return;
    if(!hasHouse(r,id)){ if(!buyChk(H.n,H.c,H.u)) return; window.__award(-H.c,'我的房間：房子換成'+H.n,true); r=st(); r.own['H:'+id]=1; r.house=id; commit(r,'房子換成'+H.n+'了（−'+H.c+' 點），到庭院看看。'); return; }
    if(r.house===id) return; r.house=id; commit(r,'房子換成'+H.n+'了'+(cur==='yard'?'。':'，到庭院看看。'));
  }
  function setShopKind(k){ var r=st(); if(!SHOPK.some(function(x){ return x[0]===k; })) return; r.sp.shop=r.sp.shop||{}; r.sp.shop.kind=k; commit(r,'店面改賣'+shopK(r)[1].replace(/店$/,'')+'了。'); }
  function setShopName(){ var el=document.getElementById('rm-sname'), v=el?String(el.value||'').replace(/\s+/g,' ').trim().slice(0,10):''; var r=st(); r.sp.shop=r.sp.shop||{};
    if(!v){ delete r.sp.shop.name; commit(r,'店名改回「'+shopName(r)+'」。'); return; } r.sp.shop.name=v; commit(r,'店名改成「'+v+'」了。'); }
  function tillOf(r){ return Math.max(0,Math.floor((+r.earn||0)-(+r.outMax||0))); }
  function collect(){   // 收銀機的錢進錢包：outMax 記到 earn（取大）；點數帶編號 T|日期，兩台同時收同一筆只算一次
    var r=st(), n=tillOf(r); if(!n){ say('收銀機是空的，做番茄鐘店面就會賺。'); return; }
    r.outMax=Math.max(+r.outMax||0,+r.earn||0); save(r); window.__award(n,'我的房間：店面收銀機收 '+n+' 點',true,{aid:'T|'+dk()}); say('收了 '+n+' 點，放進錢包了。'); paint();
  }

  function bindStage(){
    app.addEventListener('click',function(e){
      var b=e.target.closest('button[data-rm]'); if(!b || !app.contains(b)) return;
      var k=b.dataset.rm, id=b.dataset.id;
      if(k==='mode'){ setMode(b.dataset.v); return; }
      if(k==='act'){ actBtn(b.dataset.v); return; }
      if(k==='actx'){ act=null; paintBar(st()); return; }
      if(k==='sp'){ setSpace(id); return; }
      if(k==='spbuy'){ buySpace(id); return; }
      if(k==='house'){ buyHouse(id); return; }
      if(k==='skind'){ setShopKind(id); return; }
      if(k==='sname'){ setShopName(); return; }
      if(k==='collect'){ collect(); return; }
      if(k==='miss'){ onlyMiss=!onlyMiss; shopN=SHOPSTEP; paint(); return; }
      if(k==='vl'){ setView(view-1); return; }
      if(k==='vr'){ setView(view+1); return; }
      if(k==='zoom'){ zoom=!zoom; saveView(); paintVbar(); say(zoom?'放大了：房間可以左右上下捲。':'恢復原本大小。'); return; }
      if(k==='tab'){ tab=b.dataset.v; paint(); return; }
      if(k==='cat'){ cat=b.dataset.v; shopN=SHOPSTEP; paint(); return; }
      if(k==='more'){ shopN+=SHOPSTEP; paintPanel(st()); return; }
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
      if(mode==='play'){ tap={sx:e.clientX, sy:e.clientY, moved:false, pid:g.dataset.pid}; return; }   // 12-01 互動模式：放開才算點，不拖曳
      var r=st(), p=r.place.filter(function(q){ return q.id===g.dataset.pid; })[0]; if(!p) return;
      var c2=floorAt(e); if(!c2) return;
      drag={id:p.id, sx:e.clientX, sy:e.clientY, ox:c2.fx-p.x, oy:c2.fy-p.y, x:p.x, y:p.y, moved:false, pointer:e.pointerId};
      try{ elStage.setPointerCapture(e.pointerId); }catch(er){}
    });
    function end(e,cancel){
      if(tap){ var T0=tap; tap=null; if(cancel || T0.moved) return;
        if(T0.pid){ interact(T0.pid); return; }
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
      if(mode==='play' && (key==='Enter'||key===' ')){ e.preventDefault(); focusPid=id; interact(id); return; }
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

  /* ---------- 12-01 點家具互動（他：「要做成可以點一下互動的」「要跟讀書相關」） ----------
     上面「👆 互動／🛠 擺設」切換（只存這台）。互動模式點家具：家具動一下、冒出表情，下面那一列寫它說的話＋按鈕。
     反應照 ACTL（種類 → 家具代號），沒列到的照類別 CACT。跟讀書連在一起的：
       書桌→番茄鐘；書櫃→抽英文單字（vocab.js）；字典→成語；黑板／公式→數學重點；算盤→心算題（先想再看答案）；
       實驗室的東西→理化、生物、地科小知識；地球儀→地理；電視／日曆→倒數初試、會考；白板／電腦→今天的任務；
       植物→今天讀過書（一顆番茄鐘或任務 25 分鐘）才能澆水；樂器、遊戲→讀書時段不能玩；床→該不該睡了。
     燈的開關、今天澆過哪盆只記在這台（plan-room-fx），不同步、不給點數。小知識都是自己寫的、國中課本範圍。 */
  var FXK='plan-room-fx', act=null, lastPick={};
  function fxSt(){ try{ var o=JSON.parse(localStorage.getItem(FXK)||'null'); if(o && typeof o==='object'){ o.lt=o.lt||{}; o.wt=o.wt||{}; return o; } }catch(e){} return {lt:{},wt:{}}; }
  function fxSv(o){ try{ localStorage.setItem(FXK,JSON.stringify(o)); }catch(e){} }
  var ACTL={study:'desk1 desk_l desk_wood desk_stand study_table pomo_big lib_desk mdesk', pc:'pc', vocab:'shelf shelf_big ladder books bookrack bookcart lib_shelf',
    board:'board menu_board notewall', clock:'clock', count:'tv screen_m cal_count', trophy:'trophy trophy_big cabinet_glass showcase certif', geo:'globe rug_map newspaper',
    astro:'telescope planet', bio:'micro skeleton', chem:'lab labbench fumehood', elem:'periodic', phys:'rocket magnet', math:'rug_math blackboard geo_set ruler_set mathposter',
    calc:'abacus', idiom:'dict', safety:'eyewash', music:'speaker record piano guitar drum violin', play:'arcade lego hoop bike seesaw sandbox gacha chess easel pool',
    light:'xmastree lantern pumpkin moonlamp streetlamp fireplace heater candles', water:'flowerbed veggie sakura tangerine tree_big hedge',
    snack:'fridge kitchen microwave cake vending fridge_drink bbq cafe_set', coffee:'coffee', drink:'cooler', sleep:'tent', mirror:'mirror vanity',
    fish:'fishbowl tank tank_big pond fountain birdbath', machine:'washer robot fan', counter:'counter', gift:'gifts chest teddy balloons',
    tidy:'wardrobe drawer shelf_low cube coatrack shoe trash', mail:'mailbox', pet:'petbed cattree petbowl pethouse pettoy scratch hamster birdcage'};
  var CACT={'床':'sleep','桌椅':'sit','沙發':'sit','地毯':'rug','植物':'water','燈':'light','寵物':'pet','廚房':'snack','戶外':'out','季節':'out','讀書':'study','電器':'machine','興趣':'play','收納':'tidy','浴室':'wash'};
  var ACT={}; Object.keys(ACTL).forEach(function(k){ ACTL[k].split(' ').forEach(function(id){ ACT[id]=k; }); });
  function actOf(it){ return (it.act&&H[it.act]?it.act:0)||ACT[it.id]||(it.lamp?'light':CACT[it.cat])||'quote'; }
  function lightable(it){ return !!it.lamp || actOf(it)==='light'; }
  function lampOn(p){ var v=fxSt().lt[p.id]; return v==null?night():!!v; }
  function rnd(key,L){ var i=Math.floor(Math.random()*L.length); if(L.length>1 && i===lastPick[key]) i=(i+1)%L.length; lastPick[key]=i; return L[i]; }
  var FACT={
    chem:['水的化學式是 H₂O：一個水分子有 2 個氫原子、1 個氧原子。','25°C 時，酸性溶液 pH < 7、中性 = 7、鹼性 > 7。','質量守恆：化學反應前後，總質量不變。',
      '鐵生鏽要同時有水和氧氣。','二氧化碳通進澄清石灰水，石灰水會變混濁。','稀釋濃硫酸：要把酸慢慢倒進水裡，不可以把水倒進酸裡。',
      '燃燒三要素：可燃物、助燃物（氧氣）、溫度達到燃點，少一個就燒不起來。','1 莫耳大約有 6×10²³ 個粒子。','活性：鉀 > 鈉 > 鈣 > 鎂 > 鋁 > 鋅 > 鐵 > 錫 > 鉛 > 氫 > 銅 > 汞 > 銀 > 鉑 > 金。'],
    bio:['細胞是生物體構造和功能的基本單位。','植物細胞有細胞壁和葉綠體，動物細胞沒有。','光合作用：二氧化碳 + 水 → 葡萄糖 + 氧氣，需要光和葉綠素。',
      '人體最大的器官是皮膚。','紅血球運送氧氣，白血球負責防禦。','DNA 在細胞核的染色體上。','酵素的活性會受溫度和 pH 影響。','成年人大約有 206 塊骨頭。'],
    phys:['光在真空中的速率約 3×10⁸ 公尺／秒。','聲音不能在真空中傳播。','牛頓第三定律：作用力和反作用力大小相等、方向相反，作用在不同物體上。',
      '功 = 力 × 沿力方向的位移，單位是焦耳。','歐姆定律：V = I × R。','密度 = 質量 ÷ 體積。','浮力等於物體排開液體的重量（阿基米德原理）。','通電的導線周圍會產生磁場（電流的磁效應）。'],
    astro:['地球自轉一圈約 24 小時，公轉一圈約 365 天。','月相變化一輪大約 29.5 天。','太陽系最大的行星是木星。','離太陽最近的行星是水星。',
      '四季是因為地球的自轉軸傾斜（約 23.5°）。','日食時月球在太陽和地球中間；月食時地球在中間。','光年是距離的單位，不是時間的單位。'],
    geo:['臺灣最高峰是玉山，海拔約 3952 公尺。','赤道是 0° 緯線，本初子午線是 0° 經線。','經度每差 15°，時間差 1 小時。','臺灣用的時區是 UTC+8。',
      '北回歸線經過臺灣的嘉義和花蓮。','世界面積最大的海洋是太平洋。','地球表面大約 71% 是水。'],
    math:['(a + b)² = a² + 2ab + b²','(a − b)² = a² − 2ab + b²','a² − b² = (a + b)(a − b)','配方：x² + bx = (x + b/2)² − (b/2)²','y = a(x − h)² + k 的頂點是 (h, k)',
      '相似三角形：周長比 = 相似比，面積比 = 相似比²','直角三角形斜邊上的高：h² = 斜邊被分成的兩段相乘','內角平分線把對邊分成的兩段，比 = 兩鄰邊的比',
      '圓周角 = 同弧所對圓心角的一半','直徑所對的圓周角是 90°','相交弦：PA × PB = PC × PD','從圓外一點畫兩條切線，兩條切線段一樣長','圓內接四邊形對角互補（相加 180°）',
      '畢氏定理：a² + b² = c²','重心把每條中線分成 2 : 1'],
    idiom:['一鼓作氣：趁一開始的勇氣，一口氣把事情做完。','鍥而不捨：雕刻不停下來，比喻有恆心、不放棄。','循序漸進：照順序一步一步前進。',
      '精益求精：已經很好了，還要求更好。','溫故知新：複習學過的，得到新的體會。','聚精會神：集中精神和注意力。','持之以恆：長久堅持下去。',
      '臨渴掘井：口渴了才挖井，比喻事到臨頭才準備。','水滴石穿：水一直滴能穿透石頭，比喻持續努力就會成功。','熟能生巧：練熟了，自然找到巧妙的方法。'],
    safety:['做實驗要戴護目鏡。','聞氣味要用手把氣體搧過來，不能直接湊近聞。','加熱試管時，管口不要對著自己或別人。','酒精燈要用燈帽蓋熄，不能用嘴吹。',
      '實驗室的藥品不能嘗味道。','藥品濺到眼睛，馬上用大量清水沖洗至少 15 分鐘。'],
    quote:['今天的努力，是 3/13 的底氣。','先完成，再完美。','一次只做一件事：現在這一題。','錯題是最好的老師，訂正完就是你的。','累了就休息，但不要放棄。',
      '每天進步一點點，100 天後差很多。','今天弄懂不會的題，考試就會了。','專心 25 分鐘，比分心 2 小時有用。']};
  var ELEM=[[1,'H','氫'],[2,'He','氦'],[3,'Li','鋰'],[4,'Be','鈹'],[5,'B','硼'],[6,'C','碳'],[7,'N','氮'],[8,'O','氧'],[9,'F','氟'],[10,'Ne','氖'],
    [11,'Na','鈉'],[12,'Mg','鎂'],[13,'Al','鋁'],[14,'Si','矽'],[15,'P','磷'],[16,'S','硫'],[17,'Cl','氯'],[18,'Ar','氬'],[19,'K','鉀'],[20,'Ca','鈣']];
  function gcd(a,b){ return b?gcd(b,a%b):Math.abs(a); }
  function calcQ(){ var t=Math.floor(Math.random()*3), a, b, c, d;
    if(t===0){ a=11+Math.floor(Math.random()*15); return [a+'²',String(a*a)]; }
    if(t===1){ a=12+Math.floor(Math.random()*78); b=3+Math.floor(Math.random()*7); return [a+' × '+b,String(a*b)]; }
    b=2+Math.floor(Math.random()*8); d=2+Math.floor(Math.random()*8); if(d===b) d=b+1; a=1+Math.floor(Math.random()*(b-1)); c=1+Math.floor(Math.random()*(d-1));
    var sg=Math.random()<.5?1:-1, n=a*d+sg*c*b, m=b*d, g=gcd(n,m)||1; n/=g; m/=g;
    return [a+'/'+b+(sg>0?' + ':' − ')+c+'/'+d, m===1?String(n):(n<0?'−':'')+Math.abs(n)+'/'+m]; }
  function today(){ var k=dk(), P=U.ls('plan.pomo.v1',{})||{}, L=(Array.isArray(P.log)?P.log:[]).filter(function(x){ return x.k===k; }), s=null;
    try{ s=window.__todayStat?window.__todayStat():null; }catch(e){}
    return {pn:L.length, pm:L.reduce(function(a,x){ return a+(+x.m||0); },0), tm:s?+s.m||0:0, td:s?+s.d||0:0, ta:s?+s.a||0:0, un:(s&&s.un)||[]}; }
  function daysTo(y,m,d){ var t=new Date(), a=new Date(t.getFullYear(),t.getMonth(),t.getDate()); return Math.round((new Date(y,m-1,d)-a)/864e5); }
  function hm(m){ return ('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2); }
  function nextBlk(){ var L=[]; try{ L=(window.__blocks?window.__blocks():[])||[]; }catch(e){} var d=new Date(), n=d.getHours()*60+d.getMinutes();
    var c=L.filter(function(b){ return b.a<=n && n<b.b; })[0], nx=L.filter(function(b){ return b.a>n; })[0];
    return (c?'現在：'+esc(c.n)+'（到 '+hm(c.b)+'）':'')+(nx?(c?'；':'')+'下一個：'+hm(nx.a)+' '+esc(nx.n):(c?'':'今天的日程走完了')); }
  function pomoLeft(){ var P=U.ls('plan.pomo.v1',{})||{}, r=P.run; return r&&r.endAt?Math.max(0,Math.ceil((r.endAt-Date.now())/60000)):0; }
  function withVocab(cb){ if(window.VOCAB && window.VOCAB.w) return cb();
    var s=document.createElement('script'); s.src='vocab.js?v=20261102a'; s.onload=function(){ cb(); }; s.onerror=function(){ cb(); }; document.head.appendChild(s); }
  var H={
    study:function(it){ var T=today();
      if(focusing()) return {e:'✍️',t:'專注中，還有大約 '+pomoLeft()+' 分鐘。手機放遠一點，加油！',an:'bob'};
      return {e:'⏱',t:'坐下來讀書吧！今天番茄鐘 '+T.pn+' 顆（'+T.pm+' 分鐘）。',b:[['⏱ 去開番茄鐘','pomo']],an:'bob'}; },
    pc:function(){ var T=today(); return T.un.length?{e:'💻',t:'今天還沒做：「'+esc(T.un[0])+'」'+(T.un.length>1?'等 '+T.un.length+' 項':'')+'。',b:[['📋 看今天','today']],an:'bob'}
      :{e:'💻',t:'今天的任務都做完了，太強了！',an:'bob'}; },
    vocab:function(){ if(!(window.VOCAB&&window.VOCAB.w)) return {e:'📖',t:'翻書中…',an:'bob',later:'vocab'};
      var w=rnd('vocab',window.VOCAB.w); return {e:'📖',t:'<b lang="en">'+esc(w[0])+'</b>'+(w[1]?'（也作 '+esc(w[1])+'）':'')+'　'+esc(w[2])+'　'+esc(w[3]),b:[['再抽一個','again']],an:'bob'}; },
    board:function(){ var T=today(); return {e:'📝',t:'今天完成 '+T.td+'／'+T.ta+' 項、讀了 '+T.tm+' 分鐘。'+(T.un.length?'下一個：「'+esc(T.un[0])+'」。':'全部清完了！'),b:[['📋 看今天','today']],an:'bob'}; },
    clock:function(){ var d=new Date(); return {e:'🕰',t:'現在 '+hm(d.getHours()*60+d.getMinutes())+'。'+nextBlk()+'。',an:'sway'}; },
    count:function(){ var a=daysTo(2027,3,13), b=daysTo(2027,5,15);
      return {e:'📅',t:(a>0?'科學班初試（3/13）還有 <b>'+a+'</b> 天':(a===0?'今天就是科學班初試，加油！':'科學班初試考完了'))+(b>0?'；會考（5/15）還有 '+b+' 天':'')+'。',an:'bob'}; },
    trophy:function(it,p,r){ var k=ITEMS.filter(function(x){ return owns(r,x.id)>0; }).length;
      return {e:'🏆',t:'番茄鐘累計 '+pomoN()+' 顆，家具收集 '+k+'／'+ITEMS.length+' 種。',b:[['🏆 看成就','ach']],an:'bob'}; },
    geo:function(){ return {e:'🌏',t:rnd('geo',FACT.geo),b:[['再一個','again']],an:'sway'}; },
    astro:function(){ return {e:'🔭',t:rnd('astro',FACT.astro),b:[['再一個','again']],an:'bob'}; },
    bio:function(){ return {e:'🔬',t:rnd('bio',FACT.bio),b:[['再一個','again']],an:'bob'}; },
    chem:function(){ return {e:'🧪',t:rnd('chem',FACT.chem),b:[['再一個','again']],an:'shake'}; },
    phys:function(){ return {e:'⚡',t:rnd('phys',FACT.phys),b:[['再一個','again']],an:'shake'}; },
    elem:function(){ var x=rnd('elem',ELEM); return {e:'⚛️',t:'第 '+x[0]+' 號元素：'+x[2]+'（'+x[1]+'）',b:[['再一個','again']],an:'bob'}; },
    math:function(){ return {e:'📐',t:rnd('math',FACT.math),b:[['再一個','again']],an:'bob'}; },
    calc:function(){ var q=calcQ(); return {e:'🧮',t:'心算：'+q[0]+' = ？（先在心裡算）',ans:q[1],b:[['看答案','ans'],['換一題','again']],an:'shake'}; },
    idiom:function(){ return {e:'📕',t:rnd('idiom',FACT.idiom),b:[['再一個','again']],an:'bob'}; },
    safety:function(){ return {e:'🥽',t:'實驗室安全：'+rnd('safety',FACT.safety),b:[['再一個','again']],an:'bob'}; },
    quote:function(){ return {e:'💬',t:rnd('quote',FACT.quote),an:'bob'}; },
    music:function(){ var lk=studyLock(); return lk?{e:'🔒',t:'現在是讀書時段，下課再來。',an:'shake'}:{e:'🎵',t:'聽首歌放鬆一下，休息 5～10 分鐘就回去讀書喔！',an:'bob'}; },
    play:function(it){ var lk=studyLock(); return lk?{e:'🔒',t:'現在是讀書時段，'+esc(it.n)+'下課再玩。',an:'shake'}:{e:'🎮',t:'玩一下！休息時間到了就收心回書桌。',an:'bob'}; },
    light:function(it,p){ var o=fxSt(), on=lampOn(p); o.lt[p.id]=on?0:1; fxSv(o);
      return {e:on?'🌙':'💡',t:esc(it.n)+(on?'關掉了。':'打開了。讀書要夠亮，眼睛比較不累。'),an:on?'':'bob'}; },
    water:function(it,p,r){ var o=fxSt(), k=dk(), T=today();
      if(o.wt[p.id]===k) return {e:'🌱',t:'今天已經澆過了，明天再來。',an:'sway'};
      if(T.pn<1 && T.tm<25) return {e:'🥀',t:'先讀一顆番茄鐘（或今天的任務做滿 25 分鐘）才能澆水。',b:[['⏱ 去開番茄鐘','pomo']],an:'shake'};
      o.wt[p.id]=k; Object.keys(o.wt).forEach(function(id){ if(o.wt[id]!==k) delete o.wt[id]; }); fxSv(o);
      var n=Object.keys(o.wt).length; return {e:'💧',t:esc(it.n)+'喝飽了！今天澆了 '+n+' 盆。讀書跟植物一樣，每天一點點就會長大。',an:'bob'}; },
    snack:function(){ return {e:'🍎',t:rnd('snack',['補充一點能量，別吃太飽，不然會想睡。','吃點水果，讀書比較有精神。','休息吃東西 10 分鐘以內，再回去讀。']),an:'bob'}; },
    coffee:function(){ var h=new Date().getHours(); return {e:'☕',t:h>=19?'晚上別喝咖啡了，不然 23:00 睡不著。':'來杯咖啡提神，繼續讀！',an:'shake'}; },
    drink:function(){ return {e:'💧',t:'喝杯水。每讀完一顆番茄鐘就喝幾口。',an:'bob'}; },
    sleep:function(){ var h=new Date().getHours(), T=today();
      return (h>=22||h<6)?{e:'😴',t:'晚安！每天 23:00 睡、06:30 起床，睡飽才記得住。',an:'bob'}:{e:'🛏',t:'還沒到睡覺時間。今天讀了 '+(T.tm+T.pm)+' 分鐘，再撐一下！',an:'bob'}; },
    sit:function(){ return {e:'🪑',t:rnd('sit',['坐一下，伸伸懶腰。','看看窗外 20 秒，讓眼睛放鬆。','坐好、背挺直，讀書比較不累。']),an:'bob'}; },
    rug:function(){ return {e:'🧦',t:'踩起來軟軟的。',an:''}; },
    mirror:function(){ var T=today(), m=T.tm+T.pm; return {e:'🪞',t:m>0?'今天讀了 '+m+' 分鐘，鏡子裡的人很努力！':'今天還沒開始讀書，鏡子裡的你在等你行動！',an:'bob'}; },
    fish:function(){ return {e:'🐟',t:'魚游來游去。看看會動的東西，讓眼睛休息一下。',an:'sway'}; },
    machine:function(it){ return {e:'⚙️',t:esc(it.n)+'轟轟轟地動起來了。',an:'shake'}; },
    counter:function(it,p,r){ var t=tillOf(r); if(cur==='shop' && t>0){ collect(); return null; }
      return {e:'🧾',t:'收銀機裡有 '+t+' 點。每做完一顆番茄鐘，店面都會幫你賺點數。',an:'bob'}; },
    gift:function(){ return {e:'🎁',t:'把今天的任務做完，就是送給自己最好的禮物。',an:'bob'}; },
    tidy:function(it){ return {e:'🧹',t:it.id==='trash'?'把讓你分心的東西丟掉！':'東西收好，書桌不亂，比較好專心。',an:'shake'}; },
    mail:function(){ return {e:'📮',t:'寫一句話給 3/13 考完的自己：「我盡力了。」',an:'bob'}; },
    pet:function(){ return {e:'🐾',t:'寵物最喜歡看你認真讀書。',an:'bob'}; },
    out:function(){ return {e:'🌤',t:'到外面走走、呼吸新鮮空氣，再回來讀書。',an:'sway'}; },
    wash:function(){ return {e:'🫧',t:rnd('wash',['洗把臉，清醒一下再讀。','洗手、刷牙、洗澡都別拖太久，23:00 要睡。','泡個熱水澡放鬆，今天辛苦了。']),an:'bob'}; },
    sport:function(){ var lk=studyLock(); return lk?{e:'🔒',t:'現在是讀書時段，下課再運動。',an:'shake'}:{e:'🏃',t:rnd('sport',['讀 50 分鐘就起來動 5 分鐘，頭腦比較清楚。','運動流汗，壓力也一起流掉。','伸展一下脖子和肩膀，坐太久會痠。']),an:'bob'}; }
  };
  function interact(pid,again){
    var r=st(), p=r.place.filter(function(q){ return q.id===pid; })[0]; if(!p) return;
    var it=ITEM[p.it], kind=actOf(it), res=(H[kind]||H.quote)(it,p,r); if(!res) return;
    act={pid:pid, kind:kind, e:res.e, t:res.t, b:res.b, an:res.an, ans:res.ans, at:Date.now(), drawn:false};
    if(res.later==='vocab') withVocab(function(){ if(act && act.pid===pid) interact(pid,true); });
    sel=null; say(''); paintRoom(r); paintBar(r);
  }
  function actBtn(v){
    if(!act) return;
    if(v==='again'){ interact(act.pid,true); return; }
    if(v==='ans'){ act.t=act.t.replace('（先在心裡算）','')+'　答案：<b>'+act.ans+'</b>'; act.b=[['換一題','again']]; paintBar(st()); return; }
    var go={pomo:[0],today:[0],ach:[5,16]}[v]; if(!go || !window.__showTab) return;
    window.__showTab.apply(null,go);
    if(v==='pomo') setTimeout(function(){ var b=document.getElementById('pm-go'); if(b){ b.scrollIntoView({block:'center'}); try{ b.focus({preventScroll:true}); }catch(e){ b.focus(); } } },60);
  }
  function setMode(m){ if(m!=='play' && m!=='edit') return; mode=m; act=null; sel=null; if(m==='play'){ pick=null; ghost=null; } saveView();
    say(m==='play'?'互動模式：點家具看看會發生什麼。':'擺設模式：點家具選起來、拖曳移動。'); paint(); }

  function show(){ if(!onTab()) return; if(drag) return; injectCss(); if(!elStage || !document.getElementById('rm-stage')) shell(); paint(); }
  document.addEventListener('plan:points',function(){ if(onTab() && !drag && elHead) paintHead(st()); });
  document.addEventListener('plan:shop',function(){ if(onTab() && !drag && elHead){ var r=st(); paintBar(r); if(cur==='shop') paintRoom(r); } });
  document.addEventListener('plan:tab',function(){ if(onTab()) U.later(show); });
  // 番茄鐘開始／結束、天黑：一分鐘看一次要不要重畫（只在看得到這頁時）
  var lastSig='';
  setInterval(function(){ if(!onTab() || drag || document.hidden || !elStage) return; var s=focusing()+'|'+night()+'|'+new Date().getHours(); if(s!==lastSig){ lastSig=s; paintRoom(st()); } },60000);
  window.__room={show:show, _test:{setSpace:setSpace, cur:function(){ return cur; }, shopRate:shopRate, collect:collect, buySpace:buySpace, buyHouse:buyHouse, thumb:thumb, here:here, setShopName:setShopName, st:st, why:why, avail:avail, buy:buy, startPick:startPick, placeAt:placeAt, tryMove:tryMove, moveScreen:moveScreen, rotate:rotate, recall:recall, deco:deco, items:ITEMS, pomoN:pomoN,
    setView:setView, studyLock:studyLock, floorAt:floorAt, pj:function(X,Y,z){ CV=view; COX=OX0; COY=oy(st()); return pj(X,Y,z); }, vb:[VBW,VBH],
    interact:interact, setMode:setMode, actOf:actOf, actBtn:actBtn, calcQ:calcQ, spLock:spLock, act:function(){ return act; },
    state:function(){ return {sel:sel, pick:pick, pickR:pickR, ghost:ghost, msg:msg, tab:tab, view:view, zoom:zoom, mode:mode}; }}};
  injectCss(); show();
})();
