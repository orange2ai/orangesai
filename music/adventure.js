/* Original sprites and landscapes. Integer-pixel drawing surface. */
const pixelArt=(()=>{
  function paint(w,h,draw,seed=87){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const x=c.getContext('2d',{willReadFrequently:true});
    x.imageSmoothingEnabled=false;
    const rnd=()=>((seed=seed*16807%2147483647)-1)/2147483646;
    const R=(a,b)=>Math.floor(a+rnd()*(b-a+1)),r=Math.round;
    function box(color,a,b,width=1,height=1){
      x.fillStyle=color;x.fillRect(r(a),r(b),r(width),r(height));
    }
    function line(c,a,b,d,e,weight=1){
      const n=Math.max(Math.abs(d-a),Math.abs(e-b));
      for(let i=0;i<=n;i++)box(c,a+(d-a)*i/(n||1),b+(e-b)*i/(n||1),weight,weight);
    }
    function oval(c,a,b,rx,ry=rx){
      for(let y=-ry;y<=ry;y++){
        let v=Math.floor((rx+.28)*Math.sqrt(1-(y/(ry+.35))**2));
        box(c,a-v,b+y,2*v+1)
      }
    }
    function poly(c,coords){
      const Y=coords.filter((_,i)=>i%2),n=coords.length;
      for(let y=Math.min(...Y);y<=Math.max(...Y);y++){
        let xs=[];
        for(let i=0;i<n;i+=2){
          let j=(i+2)%n,ay=coords[i+1],by=coords[j+1];
          if((ay<=y&&by>y)||(by<=y&&ay>y))xs.push(coords[i]+(y-ay)/(by-ay)*(coords[j]-coords[i]));
        }
        xs.sort((a,b)=>a-b);
        for(let i=0;i<xs.length-1;i+=2)box(c,r(xs[i]),y,r(xs[i+1])-r(xs[i])+1);
      }
      for(let i=0;i<n;i+=2)line(c,coords[i],coords[i+1],coords[(i+2)%n],coords[(i+3)%n])
    }
    function outline(color,thick=1){
      const bmp=x.getImageData(0,0,w,h);
      x.globalCompositeOperation='destination-over';
      for(let i=0;i<bmp.data.length;i+=4)if(bmp.data[i+3]){
        let a=(i>>2)%w,b=Math.floor((i>>2)/w);
        box(color,a-thick,b,thick*2+1,1);box(color,a,b-thick,1,thick*2+1)
      }
      x.globalCompositeOperation='source-over'
    }
    draw({x,box,line,oval,poly,outline,rnd,R,r,w,h});
    return c
  }
  const dark='#252942',ivory='#fff8d9',light='#fffdf8',peach='#f6744c',gold='#ffbd38';
  const memo={};
  function monster(k,face=0){
    const id='pet'+k+face;
    if(memo[id])return memo[id];
    return memo[id]=paint(60,56,({box:b,line:l,oval:o,poly:p,outline:out})=>{
      const [hi,skin,mid,shade,deep,edge]=[
        ['#ffe47b','#ffb333','#f37c24','#d74d26','#993625','#352035'],
        ['#a6ffeb','#40dacf','#1cacc8','#3474bd','#23568b','#1a294b'],
        ['#e8d6ff','#b188fb','#8260d4','#5842a6','#413581','#21183d']][k];
      const leaf='#49b34a',lime='#a7e447',pine='#1d8654',forest='#1f5447';
      // tails
      if(!k){
        p(leaf,[16,42,8,40,4,36,3,29,8,30,14,34]);p(lime,[3,29,9,31,15,36,10,35,6,33]);l(pine,6,34,14,40,2);
        p(pine,[10,39,3,39,6,43,10,45,16,44]);l(lime,4,39,12,41,2)
      }else if(k==1){
        p(mid,[18,43,13,33,8,29,2,30,4,35,9,38,3,41,4,45,10,46]);p(hi,[3,30,9,31,12,35,7,34]);p(skin,[4,41,10,39,15,42,6,45])
      }else{
        p(shade,[24,41,5,34,7,39,4,40,11,44,8,45,19,49]);p(mid,[6,35,18,39,12,40]);l(hi,8,41,13,43)
      }
      out(edge);
      // feet and compact lower body
      for(let a of [21,39]){o(edge,a,49,7,4);o(k==2?'#ffac42':shade,a,49,6,3);o(k==2?gold:mid,a+1,48,5,2);b(hi,a+3,49,2,2)}
      o(edge,29,40,14,11);o(shade,29,40,13,10);o(skin,30,38,12,10);
      o('#f4be80',32,43,8,6);o(ivory,32,42,8,5);
      // scarf tails
      p(edge,[23,41,8,45,10,41,6,39,15,36,21,36]);
      p('#d63836',[23,39,10,43,12,40,8,39,17,37]);l('#ff7f40',11,39,17,38)
      for(let a of [18,43]){
        o(edge,a,43,4,4);o(mid,a,43,3,3);o(skin,a+1,42,2,2);b(hi,a,41,2,1)
      }
      o(edge,30,37,14,5);o('#b62d39',30,37,13,4);b('#ed4332',20,36,22,4);b('#fe7950',23,38,16,1);
      o(edge,32,41,3);o(gold,32,41,2);b(ivory,31,40,2);b('#a45435',32,42);
      if(k==0){
        // orange blossom's upright and folded leaf ears
        p(forest,[14,22,9,17,8,10,10,3,17,5,23,10,26,18]);
        p(leaf,[14,20,10,14,10,5,16,6,21,10,24,17]);
        p(lime,[11,5,15,6,20,10,23,16,18,13,14,12]);l(pine,13,9,19,17,2);
        p(pine,[31,16,34,9,40,5,48,4,54,5,51,10,47,14,40,17]);
        p(leaf,[33,15,37,9,44,6,53,5,48,11,43,14]);p(lime,[36,12,40,8,46,6,52,6,43,9]);l(forest,36,15,46,10);
        p(skin,[24,16,23,10,28,12,30,8,33,14]);b(hi,26,13,4);
      }else if(k==1){
        for(let a of [13,46]){o(mid,a,19,7,8);o(hi,a,18,5);o(shade,a,19,3)}
        p(hi,[21,15,27,9,37,6,43,7,45,10,44,13,41,14,38,13,41,11,37,10,33,15]);
        p(skin,[22,16,27,11,37,8,41,8,33,11,32,16]);
      }else{
        p(shade,[13,28,9,5,21,11,31,16,49,6,48,25]);
        p(mid,[13,20,10,6,25,16]);p(mid,[34,16,48,7,45,22]);
        p(gold,[13,10,20,15,15,17]);p(gold,[46,11,38,16,44,18]);
        b(gold,27,6,2,6);b('#fff29c',25,8,6,2);b(ivory,28,8)
      }
      out(edge);
      o(edge,30,25,20,14);o(deep,30,25,19,13);o(mid,30,24,19,13);o(skin,30,23,18,12);o(skin,31,19,15,7);
      b(hi,22,14,11,2);b(hi,18,16,5,2);b(hi,16,18,3,2);
      b(hi,37,15,4);b(hi,40,16,3);
      if(k==2){
        o(shade,25,27,10,9);o(shade,40,27,8,9);o(ivory,25,27,9,8);o(ivory,40,27,7,8);
        p(gold,[28,15,33,17,37,15,33,22]);b('#fff8b3',32,17,2,2)
      }else{
        o('#ffce91',32,32,12,5);o(ivory,32,31,12,5);o(ivory,28,29,5,4);o(ivory,38,29,5,4);
        if(!k){b('#dc6527',29,17,2,3);b('#dc6527',33,16,2,3);b('#dc6527',37,18,2,2)}
        if(k==1){o(hi,31,18,4,2);b(light,31,17,2)}
      }
      for(let a of [24,41]){
        if(face==1){l(dark,a-2,26,a+1,26,2);b(dark,a-2,25);b(dark,a+2,25)}
        else if(face==2){l(dark,a-2,26,a,24,2);l(dark,a,24,a+2,26,2)}
        else{
          o(edge,a,25,2,3);b(light,a-1,23,2,2);b('#765049',a,27,2)
        }
        o('#fa7760',a+(a==24?-4:3),30,3,1);b('#ffb693',a+(a==24?-5:2),29,2)
      }
      if(k==2){p('#e47624',[30,29,35,29,33,32]);b(gold,31,29,4)}
      else if(face==2){o(edge,33,31,3,3);b('#ff6c73',31,32,5,1);b('#ff9a91',32,33,3)}
      else{b(edge,32,28,3,1);b(edge,33,29);b(edge,30,30);b(edge,36,30);b(edge,31,31,2);b(edge,34,31,2)}
      // a pair of fin-like tufts
      if(k==1){p(edge,[17,30,10,35,11,32,7,33,9,29,6,29,11,24]);p(hi,[15,30,10,32,12,29,9,29,12,26]);b(skin,11,30,3)}
    }).toDataURL()
  }
  function icon(name){
    if(memo[name])return memo[name];
    return memo[name]=paint(24,24,({box:b,line:l,oval:o,poly:p,outline:out})=>{
      const ink=dark,blue='#3b91e9',sky='#94ebf7',teal='#1c9d8f',q='#f75448';
      function star(x,y,r,c){
        p(c,[x,y-r,x+2,y-2,x+r,y-2,x+3,y+1,x+4,y+r,x,y+3,x-4,y+r,x-3,y+1,x-r,y-2,x-2,y-2])
      }
      if(name=='orange'){
        o('#eb5a23',10,14,8,7);o('#ff9b28',10,13,8,6);o('#ffca3c',9,12,6,4);b(ivory,5,11,2,2);
        p('#189866',[10,7,5,7,3,4,3,2,8,3,11,6]);l('#a5e94b',4,3,8,4,2);
        l(ink,11,7,13,4);b(ink,15,4,2,10);p(ink,[15,4,20,2,21,5,16,7]);o(ink,13,14,3,2);
        out(ink);b(ivory,9,15);b(ink,5,15,2,2);b(peach,4,17,3)
      }else if(name=='leaf'){
        p('#168449',[5,17,4,12,6,8,12,6,16,6,20,3,20,12,16,17,10,19,7,18]);
        p('#6ac847',[5,15,5,11,9,8,17,6,19,5,16,13,11,16]);p('#caed59',[6,12,8,9,16,7,12,9]);
        l('#184d41',3,20,15,10,2);out(ink)
      }else if(name=='shell'){
        p(blue,[10,21,3,13,2,8,5,5,8,5,10,3,14,3,16,5,19,5,21,9,20,13,14,21]);
        p(sky,[3,9,5,6,9,6,12,4,16,6,19,6,20,10,12,17]);l('#eefbff',6,7,10,15,2);l(blue,9,6,11,15);b(light,12,5,2,10);l(blue,17,6,14,15);l(light,19,8,15,15);b('#fffcc6',10,18,5,2);out(ink)
      }else if(name=='star'){
        star(12,11,9,'#e17a34');star(12,10,8,gold);p('#fff691',[12,3,13,10,6,10,10,8]);b(light,11,7,2,3);out(ink)
      }else if(name=='badge'||name.startsWith('gem')){
        let i=+name.slice(3)||0;
        const cs=[['#50db85','#1e955f'],['#5ccbf8','#326ac1'],['#e0a2fe','#8e4bbc']][Math.floor(i/3)]||[];
        p(q,[5,13,11,14,9,21,6,19,3,20]);p(q,[13,14,18,13,21,20,18,19,15,21]);out(ink);
        o('#a34e27',12,11,8);o(gold,12,10,8);o('#feef86',12,9,7);o('#e49524',12,10,6);o(name=='badge'?'#ffc742':cs[1],12,10,5);
        if(name=='badge'){b('#fff5a3',11,6,2,8);b('#fff5a3',8,9,8,2);b(light,10,8,4,4)}
        else{p(cs[0],[8,9,11,6,14,6,16,10,13,14,10,13]);if(i%3==0){b(light,11,7,2,6);b(light,9,9,6,2)}else if(i%3==1){l(light,10,9,12,12,1);l(light,12,12,15,8,1)}else{o(light,12,10,3);o(cs[1],12,10,1)}}
        b(light,7,4,3);out(ink)
      }else if(name=='book'){
        b('#a83c35',4,3,15,18);b('#fa6a43',5,3,14,15);b('#d24835',6,3,2,14);b(ink,5,17,15);b(ivory,6,18,14,2);b(ink,19,3,1,14);b(gold,14,6,2,7);b(gold,14,6,3,2);o('#fff199',12,13,2,1);out(ink)
      }else if(name=='flag'){
        b('#ab693d',6,3,2,18);b(gold,5,2,4,3);p('#d23934',[8,5,19,5,16,9,19,13,8,13]);b('#ff684f',8,5,8,6);b(ivory,11,7,3,3);out(ink)
      }else if(name=='note'){
        b('#344378',9,6,2,11);b('#344378',18,4,2,11);p('#374483',[9,6,19,4,19,7,9,9]);o(blue,6,17,4,3);o(blue,15,15,4,3);b(sky,4,16,3);b(sky,13,14,3);out(ink)
      }else if(name=='map'){
        p('#f6d894',[2,5,9,3,14,6,21,3,21,18,14,20,9,17,2,20]);p('#fff5c7',[3,6,9,4,9,16,3,18]);p('#fff5c7',[15,7,20,5,20,17,15,19]);l(teal,4,14,11,9,2);b(q,15,10,4,4);out(ink)
      }
    }).toDataURL()
  }


  function terrain(k){
    if(memo['world'+k])return memo['world'+k];
    return memo['world'+k]=paint(400,152,({box:b,line:l,poly:p,oval:o,rnd,R,r,w,h})=>{
      let day=k==0,bay=k==1,night=k==2;
      const a=(...s)=>s[k];
      const grad=(Y,H,from,to,n)=>{
        const rgb=c=>c.match(/../g).map(z=>parseInt(z,16));
        let A=rgb(from),B=rgb(to);
        for(let i=0;i<n;i++){
          let color='rgb('+A.map((v,j)=>r(v+(B[j]-v)*i/(n-1))).join(',')+')';
          b(color,0,Y+i*H/n,w,Math.ceil(H/n)+1)
        }
      };
      grad(0,98,...[['54bfef','d0f9ee'],['9880ec','ffd280'],['20245a','d88dce']][k],23);
      if(night){
        for(let i=0;i<380;i++){let x=R(0,399),y=R(0,75);b(['#84b5ff','#feeaf8','#ffffff','#a478da'][R(0,3)],x,y);if(i%28==0){b('#bfc8fa',x-1,y,3);b('#fffcdc',x,y-1,1,3)}}
        for(let i=0;i<330;i++){let y=R(0,65);b('#ac7ae33d',y*3+R(-35,50),y,R(1,6),R(1,2))}
        for(let y=14;y<=48;y++)for(let x=285;x<=319;x++)if(Math.hypot(x-302,y-31)<17&&Math.hypot(x-309,y-25)>17)b('#fff1bf',x,y)
      }else if(bay){
        o('#ffbe8290',299,62,36);o('#ffdb8c',299,62,29);o('#fff3a6',299,62,25);b('#ffcb7e',273,72,52,2);b('#ffa977',282,78,39)
      }
      function cloud(X,Y,W,H){
        const cs=[['#a2dff6','#d3f5ff','#fffde9'],['#ec839e','#ffaf9b','#ffe3ae'],['#6b57ad','#a069cc','#d58dcf']][k];
        let bulbs=[[.01,.22],[.18,.49],[.38,.75],[.5,1],[.65,.71],[.77,.48],[.93,.28]];
        for(let i=0;i<3;i++){
          for(let [rx,ry] of bulbs){
            let Y0=Y-ry*H*.45-i*H*.12;
            o(cs[i],X+W*rx,r(Y0),r((H*.95)*ry),r((.55-.065*i)*H*ry))
          }
          b(cs[i],X-i*4,Y-i*3,W+8,1)
        }
        for(let j=0;j<18;j++)b(cs[R(0,1)],X+R(-19,W),Y+R(-3,3),R(5,23))
      }
      for(let i=0;i<24;i++)b(a('#dcfafb90','#ffd5949c','#aca2f034'),R(-15,397),R(3,76),R(3,40));
      if(day){cloud(9,60,109,33);cloud(79,46,32,10);cloud(298,51,95,27);cloud(354,31,60,26);cloud(194,72,80,16)}
      if(bay){cloud(14,51,78,24);cloud(87,58,55,12);cloud(339,47,84,21);cloud(283,67,94,10)}
      if(night){cloud(-10,69,110,16);cloud(328,67,64,9);cloud(92,83,134,13)}
      function mountain(X,Y,S,c1,c2,c3,snow){
        const bottom=105;
        let path=[X-S,Y+S*.86,X-S*.69,Y+S*.55,X-S*.55,Y+S*.5,X-S*.26,Y+S*.18,X-S*.18,Y+S*.17,X,Y,X+S*.17,Y+S*.12,X+S*.33,Y+S*.35,X+S*.4,Y+S*.36,X+S*.59,Y+S*.6,X+S,Y+S*.85,X+S,bottom,X-S,bottom].map(r);
        p(c1,path);
        const coords=(...arr)=>arr.map((v,i)=>r((i%2?Y:X)+v*S));
        p(c2,coords(0,0,.14,.12,.33,.35,.42,.39,.76,.74,.3,.59,.13,.42,.14,.57,-.03,.33,-.21,.42,-.03,.18,-.07,.19));
        p(c3,coords(-.05,.12,-.28,.33,-.57,.54,-.26,.17,-.19,.17,0,0));
        if(snow){
          p('#edf9ff',coords(-.28,.21,-.24,.17,-.19,.16,0,0,.13,.13,.22,.26,.08,.19,.06,.24,-.04,.14,-.2,.25,-.16,.19));
          p(night?'#c198f2':'#b6def9',coords(0,0,.14,.12,.23,.27,.04,.13,-.07,.19))
        }
      }
      if(!bay){
        let palette=day?['#84d2df','#6bb9d4','#a6e1dc']:['#8566bb','#6954ac','#db95e0'];
        for(let [X,Y,S] of [[-5,34,92],[83,52,63],[123,36,76],[142,49,55],[171,62,52],[283,58,57],[342,41,76],[391,27,83]])mountain(X,Y,S,...palette,S>70)
      }
      function rolling(base,amp,far,c,shadow,scale,trees=true){
        let ys=[];
        for(let i=0;i<405;i++){
          let y=r(base+Math.sin((i+far)*.029)*amp+Math.cos(i*.063)*amp/3-((i-204)/200)**2*amp*1.4);
          ys.push(y);
          b(c,i,y,1,120-y);
          if(i%2==0&&trees){
            let t=R(1,scale);o(c,i,y-1,r(t*.56),t);
            if(rnd()>.3)o(shadow,i,y+1,r(t*.65),r(t*.7))
          }
        }
        return ys
      }
      if(!bay){
        rolling(83,8,60,a('#56c3bd',0,'#4d4c91'),a('#63c7b6',0,'#594a96'),4);
        rolling(94,9,103,a('#329fa2',0,'#413d79'),a('#268994',0,'#383670'),6)
      }
      if(bay){
        for(let xx of [2,59,166,335]){
          let s=xx==166?1:2;
          p('#ad659a',[xx-26,89,xx+1,86-s*8,xx+11,85-s*8,xx+17,85-s*5,xx+25,86-s*6,xx+36,89])
        }
      }
      const waterTop=bay?87:102;
      grad(waterTop,48,...[['65e1eb','2389c2'],['ffa876','2364b7'],['b881e0','51428d']][k],14);
      for(let i=0;i<500;i++){
        let xx=R(-5,400),yy=R(waterTop,143),ww=R(1,17);
        let sun=bay&&Math.abs(xx-289)<R(4,48);
        b(sun?(i%2?'#ffe9ac':'#ffc681'):a('#b3fbfd9e','#fdb6cb90','#f2c9fa7d'),xx,yy,ww)
      }
      function cliff(X,Y,W,H,c1,c2,c3){
        for(let i=0;i<W;i+=4){
          let top=Y+R(-2,3)+r(Math.cos(i*.1)*2);
          b(c2,X+i,top,4,H+Y-top-R(0,4));
          b(c3,X+i,top+3,R(1,3),H+Y-top-R(6,12));
          b(c1,X+i,top-1,5,3)
        }
        b(c2,X+3,Y+H-4,W-4,4)
      }
      if(day){
        cliff(0,75,101,33,'#9cde4d','#447c83','#76afb0');
        for(let i=0;i<50;i++){let xx=R(0,95),yy=R(68,74);o('#3baa69',xx,yy,5,R(3,7));o('#7ad959',xx-2,yy-3,4,3)}
        for(let i=0;i<20;i++){
          let xx=58+i,yy=75;
          b(i%4?'#8eeefa':'#eafdff',xx,yy,1,33);
          b(i%3?'#fffad8':'#62d4ff',xx,R(74,93),1,R(4,15));o('#e3fffb',xx,107+R(0,2),R(2,4),R(1,4));
        }
        b('#fffaec',56,75,22,2);
        for(let i=0;i<30;i++)b('#dcfff5',R(46,90),R(95,111),1,1)
      }
      if(night){
        cliff(0,79,122,27,'#a7b8ec','#44386f','#7461ae');
        for(let i=0;i<46;i++){
          let X=R(-2,110),Y=R(76,83),H=R(8,26);
          for(let j=0;j<4;j++){
            let y=Y-H+r(j*H*.18),d=3+j;
            p('#283265',[X,y,X-d,y+8,X+d,y+8]);l('#9295da',X,y,X-d,y+7);
          }
        }
      }
      let rock=a('#286875','#534883','#302554'),turf=a('#a9e54e','#ffbc70','#a3bbf1'),bank=a('#6dc644','#ed8867','#8171c2');
      function ground(X,Y,W,land){
        o(rock,X,Y+3,W,8);o(bank,X,Y,W+2,9);o(land,X,Y-2,W,8);
        for(let i=0;i<W;i++)b(bank,X+R(-W+9,W-9),Y+R(-4,5),R(1,5))
      }
      if(!bay){
        cliff(281,88,122,24,turf,rock,a('#548682',0,'#53518b'));ground(348,88,69,turf);
      }else{
        cliff(316,76,90,25,'#c66e8e',rock,'#9e5785');ground(364,77,54,'#e38780')
      }
      function house(X,Y,z){
        const wall=night?'#9999c9':'#fff0bf',shade=night?'#544b7d':'#c28352',red=night?'#3c3168':'#c34236',sun=night?'#6451a7':'#fc7c39';
        b(shade,X,Y-11*z,17*z,11*z);b(wall,X+1,Y-11*z,9*z,11*z);
        b(rock,X+3*z,Y-6*z,3*z,6*z);b('#ffdb5d',X+4*z,Y-5*z,z,z*2);b(rock,X+12*z,Y-7*z,3*z,3*z);b('#ffc352',X+13*z,Y-6*z,z,z);
        b(rock,X+12*z,Y-19*z,2*z,6*z);
        p(red,[X-2*z,Y-10*z,X+4*z,Y-18*z,X+14*z,Y-18*z,X+19*z,Y-10*z]);b(red,X-z,Y-10*z,20*z,2);
        p(sun,[X+4*z,Y-18*z,X+13*z,Y-18*z,X+18*z,Y-11*z,X+9*z,Y-11*z]);
        b('#ffbe64',X+4*z,Y-18*z,10*z);
      }
      if(!bay){house(298,94,1);house(314,90,1);house(366,89,1)}
      if(day){
        // windmill on the right headland
        p('#965133',[333,91,337,56,348,56,353,91]);p('#f5c891',[335,90,338,56,347,56,351,90]);p('#fff7cc',[336,89,338,57,344,57,345,89]);
        b('#7e4331',340,82,5,9);b('#438695',340,70,4,5);b('#965035',334,78,17,2);
        p('#ba3933',[332,57,342,45,353,57]);p('#ff6936',[334,56,342,45,345,56]);b('#793633',332,57,22,2);b('#654037',342,41,1,5);b('#f04836',343,41,6,3)
      }
      if(bay){
        house(353,80,1);
        p('#784679',[326,79,330,35,341,35,345,79]);p('#fff3cd',[328,78,331,37,340,37,342,78]);p('#f4a590',[338,37,340,37,343,78,339,78]);
        for(let y of [42,58])p('#ed5149',[330,y,341,y-5,342,y+3,329,y+8]);
        b('#522e60',326,32,19,4);b('#583459',329,22,13,10);b('#ffec9f',331,23,9,8);b('#fff9dc',334,24,4,6);
        p('#cc335b',[326,22,335,14,344,22]);b('#5a3b67',334,12,2,4);b('#793c58',333,69,5,10);
        p('#f4b0c246',[330,26,160,18,100,31,330,28]);
        for(let [x,y,s] of [[145,106,1],[266,97,.6],[94,94,.42]]){
          p('#4d3c6a',[x-11*s,y,x+12*s,y,x+7*s,y+4*s,x-7*s,y+4*s].map(r));
          p('#fff1c1',[x,y-s*24,x,y-1,x-s*10,y-1].map(r));p('#ff8f5c',[x+2,y-s*19,x+2,y-1,x+10*s,y-1].map(r))
        }
      }
      if(night){
        b('#36264f',324,62,37,30);b('#afa8e0',326,60,33,29);b('#7864ac',347,61,12,30);
        o('#241f53',342,59,18,18);o('#7671d0',342,59,16,17);o('#abadf1',337,57,11,14);
        p('#332759',[339,42,345,42,348,58,342,58]);
        p('#2c2253',[343,53,365,28,372,35,347,58]);l('#ae80ee',346,50,364,30,4);l('#fec682',363,27,371,35,3);
        b('#493169',321,58,42,5);b('#fda873',322,59,40,2);
        for(let x of [329,336,343,350]){b('#282658',x,67,5,11);b('#ffd879',x+1,68,3,8);b('#fffeb5',x+2,69,1,5)}
      }


      const bushes=[['#155c55','#25834f','#3db34e','#80d348','#c9ed54'],['#433968','#71476d','#be5264','#f78358','#ffbe68'],['#24214b','#3a3479','#5853aa','#6c88c4','#aecbf8']][k];
      function bush(X,Y,S){
        let [a,b1,c,d,e]=bushes;
        o(a,X,Y,S,r(S*.75));o(b1,X-1,Y-2,S-1,r(S*.67));
        for(let i=0;i<S*1.7;i++){
          let xx=R(-S+2,S-2),y=Y-R(1,3)-r(Math.sqrt(S*S-xx*xx)*.6);
          o(c,X+xx,y,3,R(2,4));o(d,X+xx-1,y-2,2,R(1,3));
          if(rnd()>.38)b(e,X+xx-2,y-4,R(1,3))
        }
        for(let i=0;i<S;i++)b(c,X+R(-S,S),Y+R(-3,2),R(1,3))
      }
      for(let i=0;i<12;i++)bush(R(371,414),R(80,100),R(4,12));
      for(let x of [1,9,21,30,108,117,132,177,354,375,365,320,307,272,286,296,401]){
        if(bay&&x>30&&x<315)continue;
        bush(x,R(109,119),R(5,13))
      }
      const [grass,medium,lite,shadow,glint]=[
        ['#95d440','#7bc442','#c0ea4a','#4da851','#e6fc84'],
        ['#f3b573','#ed905e','#ffd993','#b1646d','#ffecae'],
        ['#6962b1','#524a92','#8a85db','#383e85','#a3c0ff']
      ][k];
      for(let x=0;x<400;x++){
        let yy=r(112+9*Math.sin(x*.021+3.1)+6*Math.sin(x*.009))+R(-1,1);
        b(shadow,x,yy,1,50);b(medium,x,yy,1,35);b(grass,x,yy,1,22);b(lite,x,yy,1,5);b(glint,x,yy,1,R(1,2));
      }
      for(let i=0;i<760;i++){
        let X=R(0,400),Y=R(119,152);if(Y<133&&X>150&&X<316)continue;
        b([lite,grass,medium,shadow][i%4],X,Y,R(1,6));
        if(i%6==0){l(lite,X,Y,X-1,Y-2);l(lite,X,Y,X+2,Y-3)}
      }
      if(day){
        for(let i=0;i<37;i++){
          let y=119+i,x=r(253+37*Math.sin(i*.111+1.1)),ww=r(i*.76)+4;
          b('#f2bd65',x-ww,y,2*ww);b('#ffe491',x-ww+R(1,4),y,ww*2-R(3,6));b('#fecb7f',x+R(-ww,ww),y,R(1,6))
        }
      }
      if(!bay){
        for(let [X,W] of [[0,33],[400,23]]){
          const e=X?-1:1;if(night&&X)X+=18;
          p(a('#574044',0,'#251e40'),[X,119,X+e*W,119,X+e*(W-7),110,X+e*(W-13),61,X+e*(W+9),42,X+e*(W+15),22,X,8]);
          for(let j=0;j<7;j++){let u=X+e*R(1,W-12);l(a('#87503a',0,'#4b3472'),u,42,u+e*R(-6,6),111,R(1,3))}
          for(let j=0;j<13;j++)bush(X+e*R(0,31),R(26,55),R(9,22));
          for(let i=0;i<13;i++)bush(X+e*R(0,52),R(-5,22),R(12,23));
          for(let i=0;i<5;i++)bush(X+e*R(0,68),R(-3,6),R(8,18));
          for(let i=0;i<20;i++)b(bushes[3],X+e*R(14,50),R(30,75),2,2)
        }
      }else{
        function palm(X,Y,s){
          for(let i=0;i<86;i++){
            let x=X+r(s*i*i*.0025);
            b('#592e62',x-3,Y-i,8);b('#9f4f6b',x,Y-i,i%6?3:1)
          }
          X+=r(s*86*86*.0025);Y-=86;
          for(let side of [-1,1])for(let j=0;j<4;j++){
            let A=R(29,47);
            for(let d=0;d<A;d++){
              let x=X+d*side,y=r(Y-(1.2-j*.41)*d+.026*d*d);
              if(d>7&&d%7==0)continue;
              let n=r(Math.sin(Math.PI*d/A)*8)+3;b('#422c60',x,y,1,n);b('#8b4374',x,y,1,r(n/2))
            }
          }
          for(let u=0;u<3;u++)o('#612e55',X+R(-7,7),Y+R(1,8),4)
        }
        palm(8,119,1);palm(406,128,-1)
      }
      for(let [x,y,s] of [[5,105,19],[13,126,22],[38,128,9],[86,116,7],[126,116,6],[371,120,14],[389,126,24],[396,89,14],[8,142,18],[21,148,13],[370,151,15],[343,153,9],[400,148,24]])bush(x,y,s);
      function flower(x,y,size,c){
        let u=bushes[1];l(u,x,y,x-1,y+5);b(u,x-3,y+3,3);b(bushes[3],x+1,y+3,2);
        b(c,x-size,y,size*2+1);b(c,x,y-size,1,size*2+1);b('#ffba25',x,y);
      }
      for(let i=0;i<90;i++){
        let x=R(1,399),y=R(120,151);if(x>=199&&x<298||x>=42&&x<=110&&y<142)continue;
        flower(x,y,y>137?2:1,[ivory,a('#ff6555','#fff8be','#f5acfb'),a('#fff765','#ff7061','#89e4ff')][i%3])
      }
    },510+k*120).toDataURL()
  }
  function animate(k,canvas){
    const X=canvas.getContext('2d');
    let last=-1,stop=false,raf=0;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function frame(t){
      if(stop)return;
      if(!reduced)raf=requestAnimationFrame(frame);
      if(t-last<80||document.hidden)return;last=t;
      X.clearRect(0,0,400,152);t*=.001;
      function b(c,x,y,w=1,h=1){X.fillStyle=c;X.fillRect(Math.round(x),Math.round(y),w,h)}
      if(!k){
        for(let i=0;i<4;i++){
          let a=i*Math.PI/2+t*.46,cs=Math.cos(a),sn=Math.sin(a);
          for(let j=0;j<28;j++){
            for(let u=j<9?-1:-5;u<=1;u++){
              b(u==0||j<9||u==-5||j==27?'#743d2d':u==-4||u==1||j%6==0?'#d2965b':'#fff8d5',342+j*cs-u*sn,57+j*sn+u*cs,2,2)
            }
          }
        }
        b('#492e2a',340,55,6,6);b('#f8bc64',341,56,4,4);b('#875234',342,57,2,2);
        for(let j=0;j<15;j++)b('#fffde1',58+(j*7)%19,75+(t*28+j*5)%31,1,3)
      }
      if(k<2){
        for(let j=0;j<4;j++){
          let x=80+(j*13+t*4)%198,y=31+Math.sin(t+j)*1.5+Math.cos(j*4)*6;
          for(let u=-3;u<4;u++)b(k?'#94396c':'#305677',x+u,y-Math.abs(u)*.68*Math.sin(t*4+j))
        }
      }
      for(let i=0;i<27;i++){
        let x=(i*93+Math.sin(i*1.6+t)*8+400)%400,y=5+((i*53+Math.cos(i+t*.6)*5)%128);
        if(Math.sin(t*1.55+i*9)<.3)continue;
        let size=Math.sin(t*1.55+i*9)>.94?2:1;
        b('#ffffc6',x-size,y,size*2+1);b('#fffff1',x,y-size,1,size*2+1)
      }
      if(k==2&&t%6<1.3)for(let i=0;i<24;i++)b(i<9?'#fffcca':'#ffffff66',226-(t%6)*124+i,4+(t%6)*54-i*.45);
      if(k==1)for(let i=0;i<25;i++)b('#ffefa4',170+(i*17+t*5)%146,88+(i*43)%22,Math.round((Math.sin(i+t*3)+1)*3));
    }
    frame(120);return ()=>{stop=true;cancelAnimationFrame(raf)}
  }
  return {monster,terrain,icon,animate}
})();



'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));

const icons={play:'M6 4L20 12 6 20Z',pause:'M7 5V19M16 5V19',stop:'M5 5H19V19H5Z',sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19',mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9',mic:'M9 5a3 3 0 0 1 6 0V11a3 3 0 0 1-6 0ZM5 10a7 7 0 0 0 14 0M12 17V22M8 22H16',off:'M3 3L21 21M9 5a3 3 0 0 1 6 0V10M5 10a7 7 0 0 0 11 6M19 10V12M12 17V22M8 22H16',next:'M4 12H20M13 5L20 12 13 19',arp:'M3 18H8V12H14V6H21',swap:'M3 8H20L16 4M21 16H4L8 20',wave:'M3 10V14M7 6V18M12 3V21M17 7V17M21 10V14',idea:'M9 17C9 14 5 14 5 9A7 7 0 0 1 19 9C19 14 15 14 15 17ZM10 21H14'};
const icon=k=>`<svg viewBox="0 0 24 24" class="i" fill="${['play','stop'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="${k=='pause'?4:1.9}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const html=(id,t)=>$(id).innerHTML=t;
const notes='C C♯ D E♭ E F F♯ G A♭ A B♭ B'.split(' '),nameOf=m=>m%12==8?'G♯':notes[m%12],pitch=m=>440*2**((m-69)/12);
const types={M:[[0,4,7],'大三和弦'],m:[[0,3,7],'小三和弦'],s2:[[0,2,7],'挂二和弦'],s4:[[0,5,7],'挂四和弦'],d:[[0,3,6],'减三和弦'],v:[[0,4,7,10],'属七和弦'],J:[[0,4,7,11],'大七和弦'],n:[[0,3,7,10],'小七和弦']};
const db={
 C:[60,'M','x32010','-32010'],Cm:[60,'m','x35543','-13421'],Csus2:[60,'s2','x30033','-10034'],Csus4:[60,'s4','x33011','-34011'],C7:[60,'v','x35353','-13141'],
 Dm:[62,'m','xx0231','--0231'],Em:[64,'m','022000','023000'],F:[65,'M','133211','134211'],G:[67,'M','320003','320004'],Am:[69,'m','x02210','-02310'],'B°':[71,'d','x2343x','-1243-'],G7:[67,'v','320001','320001'],
 D:[62,'M','xx0232','--0132'],Bm:[59,'m','x24432','-13421'],'F♯°':[66,'d','xx4212','--4213'],E:[64,'M','022100','023100'],A:[69,'M','x02220','-01230'],Gm:[67,'m','355333','134111'],
 'C/E':[60,'M','032010','032010'],'C/G':[60,'M','332010','432010'],
 Cmaj7:[60,'J','x32000','-32000'],Cm7:[60,'n','x35343','-13121'],Dm7:[62,'n','xx0211','--0211'],D7:[62,'v','xx0212','--0213'],Dmaj7:[62,'J','xx0222','--0111'],
 Gmaj7:[67,'J','320002','320001'],Gm7:[67,'n','353333','131111']

};
const triads=['C','Cm','Csus2','Csus4','C7'],scales=[['C','Dm','Em','F','G','Am','B°'],['G','Am','Bm','C','D','Em','F♯°']],roman=['I','ii','iii','IV','V','vi','vii°'],colors=['#129577','#ee6138','#386bd9','#8751bf'];
const melody=[[76,79,76,74],[72,76,77,76],[74,77,74,71],[76,74,72,72]],sets=[['C','F','G','C'],['Am','F','Dm','Am']];
let L=0,ch='C',key=0,pos=0,end='C',bars=sets[0].slice(),inst=0,voice=true,previous=68,done=false,quiz=[],q=0,score=0,answered=null,heard=false,example=false,activity=false,solo=false;
const strings=[64,59,55,50,45,40];
const strNote=i=>strings[i]+Number(db[ch][2][5-i]);
let backup=null,voices=null,ac,master,group,speech,samples={},decoded={},timer,paused=false,mode='',token=0,step=-1,waiting=[],progress=null;



const questOrder=[0,1,4,5,2,3,6,7,8];
const worldNames=['风铃草原','回声海湾','星辉山巅'],levelNames=['初级','中级','高级'],pets=['橘芽','浪团','星羽'];
const titles=['和弦构造','调内和弦','和弦进行','旋律配和声','大小听辨','和弦转位','七和弦','副属和弦','七和弦听辨'];
const wins=[
 'C 和 Cm 只差一个音。你刚把小三度升回了大三度！',
 '找到了！F♯、A、C 叠出两个小三度，正是 G 大调的第七级减三和弦。',
 '最后落在 Am，低音从 G 上行到 A。这个意料之外的结尾叫阻碍进行。',
 '同一个 E，在 C 里是三音，在 Am 里是五音。旋律没变，伴奏变了。',
 '', 'C 始终是根音。E、G 轮流做最低音，分别得到第一、第二转位。',
 '先把七音降低半音，再把三音降低半音。你听齐了三种七和弦！',
 'D7 把耳朵引向 G7，再回到 C。F♯ 这个临时变化音起了作用。',''
];
const hints=[
 '试试先点 Cm，再点 C。也可以选中橙色音符，用 ← → 移动半音。',
 '切换到 G 大调，然后点最右边的 F♯°。小圆圈代表减三和弦。',
 '选「转到 Am」，让音乐完整播放到第 4 小节。留意低音 G 往哪里走。',
 '点第一个小节，再在下方选择 Am。若已是 Am，先切回 C。',
 '分开听，更容易分辨三音。先听根音，数到三音是 3 个还是 4 个半音。',
 '先点 C/E，再点 C/G。斜杠后的音名就是最低音，听听它们的区别。',
 '依次点 Cmaj7、C7、Cm7，找找是谁降了半音。自己点过的和弦会打勾。',
 '选择 D7 版，听完 4 个小节。第二个和弦里的 F♯ 会带你走向 G。',
 '小三度开头的是小七。若开头是大三度，听最高音离上方根音差 1 个还是 2 个半音。'
];
const chord7=['Cmaj7','C7','Cm7'],inversions=['C','C/E','C/G'];
const index=()=>questOrder.indexOf(L),world=()=>Math.floor(index()/3),isQuiz=()=>L===4||L===8;
const kind=()=>db[ch][1],hide=()=>isQuiz()&&!example&&answered===null;
const seq=()=>['C','F','G7',end],secondary=()=>['C',applied?'D7':'Dm7','G7','C'];
const list=()=>[triads,scales[key],seq(),bars,[],inversions,chord7,secondary(),[]][L];
let comparing=false,applied=false,hinting=false,visited=new Set(),lastWorld=-1,stopSky,drag=null,avoid=0,petTimer,prizeTimer,fx=true;
const storageKey='oranges.music.quest.v1';
let saveData={wins:[],recent:0,best:{},volume:68,voice:true,fx:true,inst:0,custom:sets[0].slice()},persistent=true;
try{
 const v=JSON.parse(localStorage.getItem(storageKey));
 if(v&&Array.isArray(v.wins)){
   saveData.wins=questOrder.filter(i=>v.wins.includes(i));
   if(questOrder.includes(v.recent))saveData.recent=v.recent;
   if(Array.isArray(v.custom)&&v.custom.length===4&&v.custom.every(c=>scales[0].slice(0,6).includes(c)))saveData.custom=v.custom;
   if(Number.isInteger(v.volume)&&v.volume>=0&&v.volume<=100)saveData.volume=v.volume;
   for(let k of ['voice','fx'])if(typeof v[k]=='boolean')saveData[k]=v[k];
   if(v.inst===1)saveData.inst=1;
   for(let l of [4,8])if(Number.isInteger(v.best?.[l])&&v.best[l]>=0&&v.best[l]<=(l==4?5:6))saveData.best[l]=v.best[l];
 }
}catch{persistent=false}
function persist(){
 saveData.recent=L;saveData.volume=+$('#vol').value;saveData.voice=voice;saveData.fx=fx;saveData.inst=inst;
 try{localStorage.setItem(storageKey,JSON.stringify(saveData))}catch{persistent=false}
 html('#save',persistent?'进度已保存在本浏览器':'当前浏览器仅保留本次进度')
}
function chordNotes(c=ch){
 let [n,t]=db[c];
 if((L==1&&key&&['G','Am'].includes(c))||(isQuiz()&&n>65))n-=12;
 return types[t][0].map(i=>i+n)
}
function tones(c=ch){
 let ns=chordNotes(c);
 if(c=='C/E'||c=='C/G'){let n=c=='C/E'?1:2;ns=ns.slice(n).concat(ns.slice(0,n).map(v=>v+12))}
 return ns
}
const roles=()=>['根音',kind()=='s2'?'二音':kind()=='s4'?'四音':'三音',kind()=='d'?'减五音':'五音',kind()=='J'?'大七音':'小七音'];
const roleOf=n=>chordNotes().findIndex(m=>n%12==m%12);
const colorOf=(n,i)=>voices?colors[i]:colors[roleOf(n)]||colors[i];
const tile=k=>`<i class="tile" style="background-image:url(${pixelArt.icon(k)})" aria-hidden="true"></i>`;
const won=l=>saveData.wins.includes(l);
function task(){
 if(isQuiz()){
   if(comparing)return '先听你的选择，再听正确答案。对比三音与七音的位置。'.replace('三音与七音',L==4?'三音':'三音与七音');
   if(answered&&q==quiz.length-1)return '本轮答对 <b>'+score+' / '+quiz.length+'</b> 题。'+(score>=minimum()?'挑战成功！可以再来一轮，冲击满分。':'再试一轮，答对 '+minimum()+' 题就能得到徽章。');
   if(answered)return (answered==kind()?'答对了！':'正确答案是 '+types[kind()][1]+'。')+'对照图鉴听一遍，再点「下一题」。';
   return '点「'+(heard?'再听':'听题')+'」，从声音判断'+(L==4?'大三或小三':'大七、属七或小七')+'和弦。'+quiz.length+' 题中答对 '+minimum()+' 题可获得徽章。'
 }
 if(activity)return wins[L];
 if(L==0&&ch=='C7')return 'C7 多了一个 B♭。点下方的 <b>C</b> 回到三和弦，再试着拖动三音。';
 return [
   (ch=='Cm'||visited.has('flat'))?'把中间音拖回 <b>E</b>，或点下方的 C，听听大三和弦是怎样回来的。':'把橙色的 <b>E</b> 往左拖半音，变成 <b>E♭</b>，再拖回来。听听 C 和 Cm 的区别。',
   '切到 <b>G 大调</b>，找出第七级减三和弦。它由哪三个音组成？',
   '先听 C → F → G7 → C。把结尾改成 <b>Am</b>，听完一遍，看看还像不像回家。',
   '点第 1 小节，在 <b>C 和 Am</b> 之间换一次伴奏，听听旋律的第一个 E。','',
   '分别点 <b>C/E 和 C/G</b>。同样是 C、E、G，听最低音换成了谁。'+(visited.size?'（已听 '+visited.size+'/2）':''),
   '分别点 <b>Cmaj7、C7 和 Cm7</b>，听三音和七音怎样变化。'+(visited.size?'（已听 '+visited.size+'/3）':''),
   '先听调内版本，再把第二个和弦换成 <b>D7</b> 并听完。是哪个音把你带向了 G7？'
 ][L]
}
const minimum=()=>L==4?3:4;
function route(){
 let w=world();
 html('#place',worldNames[w]);html('#score',saveData.wins.length+' / 9');
 $('#prizes').ariaLabel='徽章册，已获得 '+saveData.wins.length+' 枚，共九枚';
 $$('#worlds button').forEach((e,i)=>{e.classList.toggle('active',i==w);e.setAttribute('aria-pressed',i==w)});
 html('#trail',questOrder.slice(w*3,w*3+3).map((n,i)=>`${i?'<span class="road '+(won(questOrder[w*3+i-1])?'passed':'')+'"></span>':''}<button data-course="${n}" class="${n==L?'current':''}" aria-current="${n==L?'step':'false'}"><span class="num">${won(n)?tile('gem'+(w*3+i)):'0'+(w*3+i+1)}</span>${titles[n]}</button>`).join(''));
 if(lastWorld==w)return;
 lastWorld=w;document.body.dataset.world=w;
 $('#terrain').style.backgroundImage='url('+pixelArt.terrain(w)+')';
 ['--normal','--blink','--joy'].forEach((key,i)=>$('#buddy').style.setProperty(key,'url('+pixelArt.monster(w,i)+')'));
 $('#pet').title=pets[w]+' · 点我看提示';$('#pet').ariaLabel=$('#pet').title;
 stopSky?.();stopSky=pixelArt.animate(w,$('#sky'))
}
function mapDialog(){
 html('#mapIntro','已拿到 '+saveData.wins.length+' / 9 枚徽章。点任意一关就可以出发。');
 html('#all',worldNames.map((name,w)=>`<div class="mapZone"><img src="${pixelArt.monster(w)}" alt="">${levelNames[w]} · ${name}<em>${questOrder.slice(w*3,w*3+3).filter(won).length} / 3</em></div><div class="worldRow">${questOrder.slice(w*3,w*3+3).map((n,i)=>`<button class="${won(n)?'':'pending'} ${n==L?'current':''}" data-course="${n}">${tile('gem'+(w*3+i))}${titles[n]}<small>${saveData.best[n]!=null?'最高 '+saveData.best[n]+'/'+(n==4?5:6):won(n)?'已获得':'去挑战'}</small></button>`).join('')}</div>`).join(''));
 openDialog('#mapDlg')
}
function openDialog(id){
 if(mode=='guide'&&!paused)pauseGuide();
 else if(mode&&mode!='guide'){cancel();render()}
 $(id).showModal()
}
function win(){
 if(mode=='guide'||activity)return;
 activity=true;hinting=false;
 if(!won(L))saveData.wins.push(L);
 persist();route();topbar();blink($('#pet'),'jump',600);
 html('#particles',Array.from({length:32},(_,i)=>{
 let x=(Math.random()-.5)*360;
 return `<i style="left:22%;bottom:33%;--c:${['#ffe991','#fb9142','#f85a63','#59e7d5','#fffcce'][i%5]};--x:${x}px;--xx:${x*1.6}px;--y:-${50+Math.random()*180}px;animation-delay:${i*.01}s"></i>`
 }).join(''));
 clearTimeout(prizeTimer);const id=L;
 if(ac&&fx)prizeTimer=setTimeout(()=>{
   if(L!=id||!activity||ac.state!='running')return;
   [72,76,79,84].forEach((n,i)=>emit(sample(n,1),master,.25,.52,.1*i))
 },1490);
}
function topbar(){
 const guide=mode=='guide',cleared=activity||won(L),w=world();
 $('#dialogue').classList.toggle('won',!guide&&activity&&!hinting);
 html('#missionLabel',guide?'精灵讲堂':hinting?'伙伴提示':activity?'获得徽章':'本关任务');
 $('#missionIcon').style.backgroundImage='url('+pixelArt.icon(guide?'note':cleared&&!hinting?'gem'+index():hinting?'book':'flag')+')';
 html('#partner',guide?pets[w]+' · '+(step+1)+' / '+narration[L].length:cleared?'已通关 · '+pets[w]:'伙伴 · '+pets[w]);
 html('#lessonPlay',icon(guide&&!paused?'pause':'play')+(guide?(paused?'继续':'暂停'):done?'再听讲解':'听讲解'));
 $('#steps').hidden=activity&&!guide;
 html('#steps',narration[L].map(([t],i)=>`<button data-cue="${i}" class="${step==i?'now':step>i?'done':''}" title="${t}" aria-label="讲解第 ${i+1} 步"></button>`).join(''));
 html('#caption',guide&&step>=0?narration[L][step][0]:hinting?hints[L]:task());
 html('#next',(guide?'结束':index()==8?'徽章册':index()%3==2?'下一站':'下一关')+icon('next'))
}
function volume(){
 let v=+$('#vol').value;html('#audio',icon(v?'sound':'mute'));html('#vOut',v+'%');html('#mute',v?'静音':'恢复声音');
 if(master)master.gain.setTargetAtTime(v/100,ac.currentTime,.012)
}
function setAudio(open){$('#audioPanel').hidden=!open;$('#audio').setAttribute('aria-expanded',open)}
function prefs(){
 $('#vol').value=saveData.volume;voice=$('#voice').checked=saveData.voice;inst=saveData.inst;fx=$('#fx').checked=saveData.fx;
 volume();
 $('#vol').oninput=()=>{volume();persist()};
 $('#mute').onclick=()=>{let v=$('#vol');if(+v.value){previous=v.value;v.value=0}else v.value=previous;volume();persist()};
 $('#audio').onclick=()=>setAudio($('#audioPanel').hidden);
 $('#fx').onchange=e=>{fx=e.target.checked;persist()};
 $('#voice').onchange=e=>{voice=e.target.checked;if(group)speech.gain.setTargetAtTime(voice?1.2:0,ac.currentTime,.02);persist()};
}



function sound(){
 if(!ac){
 ac=new (window.AudioContext||window.webkitAudioContext)();
 master=ac.createGain();let limiter=ac.createDynamicsCompressor();limiter.threshold.value=-10;limiter.ratio.value=5;master.connect(limiter);limiter.connect(ac.destination);volume()
 }
 if(ac.state!='running')ac.resume();
}
function connect(){
 group=ac.createGain();group.connect(master);speech=ac.createGain();speech.gain.value=voice?1.2:0;speech.connect(group)
}
function sample(m,t){
 const id=m+'_'+t;if(samples[id])return samples[id];
 const sr=ac.sampleRate,b=ac.createBuffer(1,Math.ceil(sr*2.45),sr),a=b.getChannelData(0),f=pitch(m),amps=t?[1,.44,.24,.09,.06,.026]:[1,.55,.19,.13,.2,.085,.05,.022];
 for(let j=0;j<amps.length;j++){
 let w=2*Math.PI*f*(j+1)*(1+(t?.00014:.00002)*j*j)/sr,d=Math.exp(-(1.75+j*(t?.64:1.08)+f/1900)/sr),amp=amps[j]*.245;
 for(let i=0;i<a.length;i++){a[i]+=amp*(Math.sin(w*i)+(t?.36*Math.sin(w*i*1.0017):0));amp*=d}
 }
 for(let i=0;i<a.length;i++){let s=i/sr;a[i]=(a[i]+(Math.random()-.5)*.043*Math.exp(-165*s))*Math.min(s*310,1,(2.45-s)*6)}
 return samples[id]=b
}
function emit(b,target,v=1,len=b.duration,delay=0){
 let a=ac.createBufferSource(),g=ac.createGain(),s=ac.currentTime+delay;a.buffer=b;a.connect(g);g.connect(target);g.gain.value=v;g.gain.setValueAtTime(v,s+Math.max(0,len-.09));g.gain.linearRampToValueAtTime(0,s+len);a.start(s);a.stop(s+len)
}
function blink(el,cls,ms=520){
 if(!el)return;clearTimeout(el['timer'+cls]);el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);el['timer'+cls]=setTimeout(()=>el.classList.remove(cls),ms)
}
function glow(m,string=-1){
 if(hide())return;
 blink($('#k'+m),'playing',420);
 let i=(voices||tones()).findIndex(n=>n%12==m%12);
 if(i>=0){blink($('#o'+i),'lit',700);if(!$('#k'+m)&&!solo)blink($('#k'+(voices||tones())[i]),'playing',420)}
 $$('.str').forEach((e,j)=>{if(j==string||string<0&&strNote(j)%12==m%12)blink(e,'ring')})
}
function note(m,v=.76,t=inst,len=1.95,string=-1){
 emit(sample(m,t),group,v,len);glow(m,string);
}
function chord(ns=tones(),v=.56,len=1.9){
 blink($('#pet'),'jump',560);
 ns.forEach((m,i)=>{emit(sample(m,inst),group,v,len,.013*i);glow(m)})
}
function cancel(){
 if(comparing){ch=quiz[q];comparing=false}html('#err','');voices=null;token++;waiting=[];progress=null;cancelAnimationFrame(timer);
 if(ac&&group){let old=group;old.gain.setTargetAtTime(0,ac.currentTime,.008);setTimeout(()=>old.disconnect(),130);group=null}
 if(paused)ac.resume();paused=false;document.body.classList.remove('paused');
 if(mode=='guide'){if(L==3&&backup){bars=backup;backup=null;ch=bars[pos]}step=-1;example=false;done=false;if(isQuiz())ch=quiz[q]}
 mode='';solo=false;
 $$('.playing,.lit,.ring,.dim').forEach(el=>el.classList.remove('playing','lit','ring','dim'));
 html('#melody','');$('#record').classList.remove('turn');$('#skyBadge').classList.remove('on');
}
function start(type='single'){
 cancel();clearTimeout(prizeTimer);hinting=false;sound();connect();mode=type;$('#record').classList.add('turn');$('#skyBadge').classList.add('on');
 if(isQuiz()&&!example)ch=quiz[q];
 render()
}
const at=(s,fn)=>waiting.push([ac.currentTime+s,fn]);
function tick(){
 if(paused||!mode)return;
 const u=token;
 while(waiting.length&&waiting[0][0]<=ac.currentTime+.003){waiting.shift()[1]();if(u!=token||paused)return}
 if(progress){let e=$('.chip.active .meter');if(e)e.style.width=Math.min(100,100*(ac.currentTime-progress[0])/progress[1])+'%'}
 timer=requestAnimationFrame(tick)
}
function run(len){
 at(len,()=>{let g=mode=='guide';cancel();if(g){done=true;step=narration[L].length;ch=isQuiz()?quiz[q]:ch}render()});
 waiting.sort((a,b)=>a[0]-b[0]);tick()
}
function say(cue){
 if(decoded[cue])emit(decoded[cue],speech)
}


function neck(){
 let svg='<rect x="52" y="2" width="336" height="153" fill="#27384f" rx="6"/><rect x="52" y="2" width="6" height="153" rx="2" fill="#f5cc8c"/>';
 for(let j=1;j<=5;j++)svg+=`<path d="M${58+j*66} 3v151" stroke="#bac7b7" stroke-width="2"/><text x="${25+j*66}" y="176" fill="#435069">${j}</text>`;
 for(let i=0;i<6;i++){
 let y=16+25*i,f=db[ch][2][5-i],n=strNote(i),k=chordNotes().findIndex(m=>m%12==n%12),x=25+66*f;
 svg+=`<g class="str" data-str="${i}" ${hide()||f=='x'?'':'tabindex="0" role="button" aria-label="'+(i+1)+' 弦 '+nameOf(n)+'"'}><text x="9" y="${y+4}" fill="#536c61">${i+1}</text><line x1="54" x2="388" y1="${y}" y2="${y}" stroke="#edddbf" stroke-width="${.85+i*.29}"/>`;
 if(!hide()){
 if(+f>0)svg+=`<circle cx="${x}" cy="${y}" r="11.3" stroke="#fff8de" stroke-width="1.4" fill="${colors[k]}"/><text x="${x}" y="${y+4.5}" fill="white" font-weight="700">${db[ch][3][5-i]}</text>`;
 else svg+=`<text x="34" y="${y+5}" font-size="17" fill="${colors[k]||'#6c786c'}">${f=='x'?'×':'○'}</text>`;
 }
 svg+=`<rect x="0" y="${y-12}" width="390" height="24" fill="transparent"/></g>`
 }
 html('#neck','<g font-size="13" text-anchor="middle">'+svg+'</g>');html('#neckHint',hide()?'选完答案后显示指法':db[ch][3].split('1').length>2?'同品的 1 表示食指横按　○ 空弦　× 不弹':'圆点内为左手指号　○ 空弦　× 不弹');
 $('#record').disabled=$('#strum').disabled=hide()||example;html('#strum',icon('wave')+'扫弦试听')
}
const info={
 C:'从 C 到 E 走 <b>4 个半音</b>，从 E 到 G 再走 3 个。大三度叠小三度，就得到了大三和弦。',
 Cm:'把 E 降半音到 <b>E♭</b>。两个三度的顺序变成小三度在下、大三度在上，根音和五音都没变。',
 Csus2:'把三音 E 换成二音 D。没有三音，和弦就暂时失去了大小之分。听听 D 回到 E 时的变化。',
 Csus4:'用四音 F 替换三音 E。F 离 E 只有半音，试着从 Csus4 弹回 C，听它落下来的感觉。',
 C7:'在 C 大三和弦上加一个小七音 B♭。E 与 B♭ 相隔 6 个半音，形成三全音。这个和弦常常接到 F。'
};


function reason(){
 if(L==0&&mode=='guide'&&step==0)return '根音是我们给和弦命名的依据。这里的根音是 <b>C</b>，你也可以叫它 Do（在 C 大调中）。';
 if(L==0&&mode=='guide'&&step==1)return 'C 到 G 相隔 <b>7 个半音</b>，是纯五度。单靠这两个音，还听不出是大三和弦还是小三和弦。';
 if(L==0)return info[ch];
 if(L==1)return `从 <b>${nameOf(tones()[0])}</b> 出发，沿着 ${key?'G':'C'} 大调音阶隔一个取一个，得到 ${tones().map(nameOf).join('、')}。`+['第 I、IV、V 级都是大三和弦。','第 ii、iii、vi 级都是小三和弦。','两个小三度叠在一起，根音与五音之间只有 6 个半音。'][['M','m','d'].indexOf(kind())];
 if(L==2)return ['C 是主和弦，给耳朵一个落点。记住这个声音，再听它离开和返回时的差别。','F 是下属和弦。C 和 F 两个和弦里都有音名 C，另外两种音名由 E、G 变成了 F、A。','G7 是属七和弦。<b>B 和 F</b> 形成三全音。只听这两个音，再听它们分别向 C 和 E 靠拢。',end=='C'?'B 上行到 C，F 下行到 E，两个声部都只走了半音。这就是属七和弦到主和弦的<b>解决</b>。':'Am 里也有 C 和 E，但根音换成了 A。属七和弦走向第六级，这是<b>阻碍进行</b>。'][pos];
 if(L==3){
 const m=melody[pos][0],i=tones().findIndex(n=>n%12==m%12);
 return `第 ${pos+1} 小节的旋律是 <b>${melody[pos].map(nameOf).join(' · ')}</b>。首音 ${nameOf(m)} `+(i<0?`不在 ${ch} 和弦里。和弦外音也能用，听听它怎样接向下一个音。`:`是 ${ch} 的<b>${roles()[i]}</b>。换个和弦，看看它的角色会不会改变。`)
 }

 if(L==5)return [
  'C、E、G 由低到高排列。根音 C 也是最低音，这是<b>原位</b>。注意听最先弹出的音。',
  '把原位的 C 移高八度。现在 <b>E 是低音</b>，C 仍是根音。第一转位写作 C/E。',
  '把 E 再移高八度。五音 <b>G 成为低音</b>，这就是第二转位 C/G。斜杠右边标记的是低音。'
 ][pos];
 if(L==7)return [
  '在 C 大调中，从主和弦出发。比较第二个和弦，听一听它怎样走向 G7。',
  applied?'D7 是 G 的属七和弦。在 C 大调里，它是<b>副属和弦 V⁷/V</b>。F♯ 到 G 只差半音。':'Dm7 是 C 大调的二级七和弦，所有音都在调内。把三音 F 升高半音，就变成 D7。',
  applied?'D7 的 <b>F♯ 上行到 G，C 下行到 B</b>。现在回到 C 大调的属七和弦 G7。':'从 Dm7 来到 G7。两个和弦都有 D 和 F。G7 中的 B 和 F 会怎样解决？',
  applied?'D7 先指向 G7，G7 再回到 C。这个短暂强调 G 的过程叫<b>离调</b>，这里并没有长期转到 G 大调。':'这是常见的 ii⁷ → V⁷ → I。第二级准备，第五级制造张力，最后回到主和弦。'
 ][pos];
 if(hide())return L==4?'先听三个音一起响。还拿不准？试试分开听，留意根音到三音的距离。':'先听根音到三音，再辨最高的七音。可以点「分开听」，选好答案才会显示音符和指法。';
 const intro=(!isQuiz()||example||comparing?'':answered==kind()?'<b>答对了！</b> ':'<b>正确答案是 '+types[kind()][1]+'。</b> ');
 if(L==6||L==8){
  let ns=tones().map(nameOf);
  return intro+({J:`在大三和弦上加大七度。${ns[3]} 距根音 <b>11 个半音</b>，比高八度的 ${ns[0]} 低半音。`,v:`大三和弦加小七度。${ns[3]} 距根音 10 个半音。${ns[1]} 和 ${ns[3]} 相隔 <b>6 个半音</b>，构成三全音。`,n:`小三和弦加小七度。三音 ${ns[1]} 和七音 ${ns[3]} 距根音分别是 <b>3 和 10 个半音</b>。`})[kind()]
 }
 return intro+`${ch} 的根音 ${nameOf(tones()[0])} 和三音 ${nameOf(tones()[1])} 相距 ${kind()=='M'?4:3} 个半音，构成${kind()=='M'?'大':'小'}三度。`
}




function keys(){
 let k='',w=0;
 for(let i=48;i<=79;i++){
   const black=nameOf(i).length>1,x=(black?w:w+.5)*100/19;
   const label=nameOf(i)+(Math.floor(i/12)-1);
   k+=`<button id="k${i}" class="key${black?' black':''}" data-midi="${i}" data-x="${x}" aria-label="${label}" title="${label}" ${black?'style="left:'+x+'%;translate:-50% 0"':''}>${black?'':nameOf(i)}</button>`;
   if(!black)w++
 }
 html('#keyboard',k)
}
function skyLabel(ns){
 if(hide())return '第 '+(q+1)+' 题 · 盲听';
 if(L==1)return (key?'G':'C')+' 大调 · 第 '+(pos+1)+' 级';
 if(L==5)return ['原位','第一转位','第二转位'][pos]+' · 低音 '+nameOf(ns[0]);
 if([2,3,7].includes(L))return (solo?'单音旋律':'第 '+(pos+1)+' 小节')+' · 4/4';
 return (isQuiz()?'答案':'和弦音')+' · '+ns.map(nameOf).join('  ')
}
function showPitches(){
 const ns=hide()?[]:voices||tones(),xy=[];
 $('#scene').className=hide()?'':['m','d','n'].includes(kind())?'minor':kind()=='v'?'seven':'';
 $('#pet').classList.toggle('compact',!!ns.length&&ns[0]<58);
 html('#mask',hide()?'<span>?</span>':'');
 html('#skyBadge span',skyLabel(ns));
 $$('.key').forEach(el=>{
   let m=+el.dataset.midi,i=ns.indexOf(m),c=i>=0?colorOf(m,i):'#e9a32a';
   el.classList.toggle('chosen',i>=0&&!solo);
   el.style.setProperty('--key',c);el.style.setProperty('--tint',c+'55');
   if(el.classList.contains('black'))el.textContent=i>=0&&!solo?nameOf(m):''
 });
 while($('#dots').children.length>ns.length)$('#dots').lastChild.remove();
 ns.forEach((m,i)=>{
   let x=.6+.988*(+$('#k'+m).dataset.x);
   let y=ns.length==4?[77,58,39,20][i]:[73,48-(m-ns[0]-4)*5,23][i];
   if(ch=='Csus2')y=[79,49,20][i];
   if(ch=='Csus4')y=[74,47,17][i];
   if(voices)y=i?(m==65||m==72?27:37):(m==59||m==66?71:61);
   if(L==6&&i==3&&m==70)y+=5;
   if(L==6&&i==1&&m==63)y+=2;
   if(m>=76&&ns.length>2)y=23;
   if(m>=73&&$('#melody').textContent)y=Math.max(y,32);
   xy.push([x*4,y*1.52]);
   let e=$('#o'+i);
   if(!e){e=document.createElement('button');e.id='o'+i;$('#dots').append(e)}
   let drag=(L==0&&i==1&&ch!='C7')||(L==6&&((i==1&&pos!=0)||(i==3&&pos!=2)));
   e.className='orb'+(drag?' drag':'')+(solo?' dim':'');
   e.style.cssText='left:'+x+'%;top:'+y+'%;--c:'+colorOf(m,i);
   e.textContent=nameOf(m);e.dataset.n=i;
   e.title=(voices?(i?'高声部':'低声部'):roles()[roleOf(m)])+' '+nameOf(m)+(drag?' · 左右拖动或按方向键':' · 点击试听');e.ariaLabel=e.title;
 });
 html('#lines',xy.map(([x,y],i)=>`<path d="M${x} ${y}V152" stroke="#213d5266" stroke-width="2.5"/><path d="M${x} ${y}V152" stroke="#fffbe0" stroke-width="1.3"/>${i?`<path d="M${xy[i-1].join(' ')}L${x} ${y}" fill="none" stroke="#164b6980" stroke-width="2.8"/><path d="M${xy[i-1].join(' ')}L${x} ${y}" fill="none" stroke="#fffbd5" stroke-width="1.7" stroke-dasharray="3 2"/>`:''}`).join(''))
}
function side(){
 let ns=tones();
 html('#label',hide()?'听音挑战':'和弦图鉴');
 html('#chord',hide()?'?':ch);html('#quality',hide()?'等待揭晓':types[kind()][1]);
 html('#listen',hide()?'':icon('sound'));
 html('#tones',hide()?'':ns.map((n,i)=>(i?`<span class="interval">${n-ns[i-1]} 半音</span>`:'')+`<button class="tone" data-n="${i}" style="--c:${colors[roleOf(n)]}"><b>${nameOf(n)}</b><small>${roles()[roleOf(n)]}</small></button>`).join(''));
 html('#reason',reason());neck()
}
const btn=(id,text,cl='btn',ico='',disable=false)=>`<button data-action="${id}" class="${cl}" ${disable?'disabled':''}>${ico?icon(ico):''}${text}</button>`;
function controls(){
 const stop=mode=='sequence',prompts=['一起弹','逐级听','听进行','听合奏','听题','依次听','依次听','听进行','听题'];
 let act=stop?btn('stop','停止','btn hot','stop'):btn('play',isQuiz()&&heard?'再听':prompts[L],'btn hot','play');
 let separate=btn('arp','分开弹','btn','arp');
 if(isQuiz())act+=btn('arp','分开听','btn','arp')+(answered?btn('more',q==quiz.length-1?'再来一轮':'下一题','btn solid','next'):'');
 else act+=[
   separate+btn('compare','大小对比','flat','swap'),
   btn('scale','听音阶','btn','arp')+btn('arp','分开弹','flat','play'),
   btn('resolve','听两个声部')+btn('arp','分开弹','flat','arp'),
   btn('solo','只听旋律')+btn('measure','听本小节','flat','play'),'',
   separate+btn('bass','只听低音','flat','wave'),separate+btn('focus','听三音与七音','flat','wave'),
   btn('appliedPair','听两个声部')+btn('arp','分开弹','flat','arp')
 ][L];
 html('#actions',act+'<div class="pair">'+btn('guitar','吉他',inst?'':'active')+btn('piano','钢琴',inst?'active':'')+'</div>');
 let heading=['切换和弦','调内七和弦','选择小节','','','切换转位','比较七和弦','选择小节',''][L],
 hint=['点音符或琴键自由弹奏',key?'G　A　B　C　D　E　F♯':'C　D　E　F　G　A　B','C 大调 · 4/4','点小节换和弦','','斜杠后的字母是低音','听一听三音与七音','C 大调 · 4/4',''][L];
 let chips=list().map((c,i)=>{
   let label=[types[db[c][1]][1].slice(0,-2),roman[i],['I','IV','V⁷',end=='C'?'I':'vi'][i],'首音 '+nameOf(melody[i%4][0]),'',['原位','第一转位','第二转位'][i],types[db[c][1]][1].slice(0,-2),['I',applied?'V⁷/V':'ii⁷','V⁷','I'][i]][L];
   return `<button data-action="pick${i}" class="chip ${pos==i?'active':''}" aria-pressed="${pos==i}"><strong>${c}</strong><span>${label}${[5,6].includes(L)&&visited.has(i)?' ✓':''}</span><i class="meter"></i></button>`
 }).join('');
 let extra='';
 if(L==1)extra='换调 '+btn('key0','C 大调',!key?'active':'')+btn('key1','G 大调',key?'active':'');
 if(L==2)extra='最后一小节 '+btn('endC','回到 C',end=='C'?'active':'')+btn('endA','转到 Am',end=='Am'?'active':'');
 if(L==7)extra='第二小节 '+btn('version0','调内 Dm7',!applied?'active':'')+btn('version1','副属 D7',applied?'active':'');
 if(L==3){
   extra='第 '+(pos+1)+' 小节 '+scales[0].slice(0,-1).map(c=>btn('set'+c,c,ch==c?'active':'')).join('');
   heading=sets.map((s,i)=>btn('preset'+i,i?'B · 小调色彩':'A · 大调色彩','btn '+(s.join()==bars.join()?'active':''))).join('')
 }
 if(isQuiz()){
   heading='第 '+(q+1)+' / '+quiz.length+' 题';hint=heard?'本轮答对 '+score+' 题':'点击「听题」开始';
   chips=(L==4?['M','m']:['J','v','n']).map(c=>btn('ans'+c,types[c][1],'chip '+(answered&&!example&&db[quiz[q]][1]==c?'correct':answered&&!example&&answered==c?'wrong':''),'',!!answered||example||!heard)).join('');
   if(answered&&!example)extra=btn('review','听正确答案')+(answered!=kind()?btn('wrong','对比我的选择'):'')
 }
 html('#palette',`<div class="legend between"><div class="flex">${heading}</div><span class="hint">${hint}</span></div><div class="chips">${chips}</div><div id="extra">${extra}</div>`);
}
function render(){
 let old=document.activeElement,action=old?.dataset?.action;topbar();showPitches();side();controls();
 if(action&&!old.isConnected)document.querySelector('[data-action="'+action+'"]:not(:disabled)')?.focus({preventScroll:true});
}
function setPos(i){pos=i;ch=list()[i];render()}



function arp(start=0,ns=tones(),gap=.4){ns.forEach((m,i)=>at(start+gap*i,()=>note(m)))}
function playBar(i,alone=false,beat=.46){
 solo=alone;setPos(i);progress=[ac.currentTime,beat*4];
 const ns=tones().map(n=>n-12);
 if(!alone){chord(ns,.45,beat*3.85)}
}
function phrase(t,alone=false,indices=[0,1,2,3],beat=.46){
 indices.forEach((i,j)=>{
 const s=t+j*4*beat;
 at(s,()=>playBar(i,alone,beat));
 melody[i].forEach((m,k)=>at(s+k*beat,()=>{
 html('#melody','♪　'+nameOf(m)+'　·　'+(k+1)+' / 4');note(m,.78,1,beat*.96);
 if(!alone&&k>0)note(tones()[[0,1,2,1][k]]-12,.39,inst,beat*.95)
 }))
 });return indices.length*4*beat
}
function motion(t,full=true){
 at(t,()=>{voices=full?null:[59,65];setPos(2);chord(full?[55,59,62,65]:[59,65],.64,1.27);html('#melody','B　·　F')});
 at(t+1.36,()=>{voices=full?null:[60,64];setPos(3);chord(full?[end=='C'?48:45,60,64,end=='C'?67:69]:[60,64]);html('#melody','B ↗ C　 F ↘ E')})
}
function progression(t){
 [[48,55,60,64],[53,57,60,65],[55,59,62,65],end=='C'?[48,60,64,67]:[45,60,64,69]].forEach((ns,i)=>at(t+i*1.55,()=>{
 setPos(i);progress=[ac.currentTime,1.55];chord(ns,.61,1.53);
 if(i==3&&end=='Am'&&mode!='guide'){win()}
 }))
}
function single(fn,len=1.65){start();fn();run(len)}
function hearQuestion(split=false){
 start('query');heard=true;controls();if(split)arp();else chord();run(split?2.6:1.75)
}


function guideFrame(i){
 step=i;solo=false;html('#melody','');progress=null;
 voices=null;if(L==0)setPos([0,0,0,1,0,1][i]);
 if(L==1){key=i==4?1:0;setPos([0,0,1,6,0][i])}
 if(L==2){end=i==4?'Am':'C';setPos(Math.min(2,i))}
 if(L==3){solo=i==0;bars=i==4?backup.slice():sets[i==2?1:0].slice();setPos(0)}
 if(L==4){example=i<2;ch=i<2?['C','Cm'][i]:quiz[q];render()}
 if(L==5||L==6)setPos(i%3);
 if(L==7){applied=i>0;setPos([0,1,1,0][i])}
 if(L==8){example=i<3;ch=i<3?chord7[i]:quiz[q];render()}
 if(L==0&&i<2){$$('.orb').forEach((el,j)=>{if(j==1||i==0&&j==2){el.classList.add('dim');$('#k'+tones()[j]).classList.remove('chosen')}});html('#skyBadge span',i?'根音与五音 · C　G':'根音 · C')}
}
function demo(t,i){
 const later=(f,d=0)=>at(t+d,f),strum=()=>chord();
 if(L==0){
 if(i==0)later(()=>note(60));
 if(i==1)later(()=>chord([60,67]));
 if(i==2||i==3){later(()=>note(i==2?64:63));later(strum,.7)}
 if(i==4){later(strum);later(()=>{setPos(1);chord()},1.65)}
 return [1.45,1.7,2.25,2.25,3.45,.22][i]
 }
 if(L==1){
 if(!i){arp(t,[60,62,64,65,67,69,71,72],.34);return 3.4}
 if(i==4){later(strum);return 1.5}
 arp(t,tones(scales[0][[0,0,1,6][i]]),.35);later(strum,1.32);return 2.84
 }
 if(L==2){
 if(i<3){later(()=>chord([[48,55,60,64],[53,57,60,65],[55,59,62,65]][i]));return 2.15}
 if(i==3){motion(t,false);motion(t+3);return 6.15}
 motion(t);return 3.12
 }
 if(L==3){
 if(i<3)return phrase(t,i==0,undefined,.405)+.4;
 if(i==3){[0,1].forEach(j=>later(()=>{bars=sets[j].slice();setPos(0);chord(tones().map(n=>n-12),.5);note(76,.75,1)},1.75*j));return 3.65}
 return .3
 }
 if(L==5||L==6){
   if(i==3)return sequence(t,[0,1,2],false,1.7);
   later(()=>note(tones()[L==5?0:i==2?1:3]));later(strum,.8);return 2.55
 }
 if(L==7){
   if(i==0||i==3){let variant=i==3;
    let chords=[[48,55,60,64],[50,57,variant?66:65,72],[43,53,67,71],[48,52,67,72]];
    chords.forEach((ns,j)=>later(()=>{setPos(j);progress=[ac.currentTime,1.48];chord(ns,.56,1.45)},j*1.48));return 6.14}
   if(i==1){later(()=>{applied=false;setPos(1);chord(tones(),.55,1.4)});later(()=>{applied=true;setPos(1);chord()},1.5);return 3.3}
   applyMotion(t);return 3.18
 }
 if(i<(L==4?2:3)){later(strum);return 1.8}return .15
}



function shuffle(s){
 let out=s.slice();for(let i=out.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out
}
function newQuiz(){
 q=score=0;activity=heard=false;answered=null;
 let roots=shuffle(L==4?['C','D','E','G','A']:['C','G','D','C','D','G']);
 let labels=shuffle(L==4?['','m','','m',Math.random()<.5?'m':'']:['maj7','7','m7','maj7','7','m7']);
 quiz=roots.map((r,i)=>r+labels[i]);ch=quiz[0]
}
function lesson(n,scroll=true){
 cancel();clearTimeout(prizeTimer);html('#particles','');html('#err','');
 L=n;applied=false;visited.clear();hinting=false;key=pos=0;step=-1;activity=done=false;end='C';bars=saveData.custom.slice();
 if(isQuiz())newQuiz();else ch=list()[0];
 route();render();persist();
 if(scroll)window.scrollTo({top:0,behavior:'instant'})
}
function applyMotion(t){
 at(t,()=>{voices=[66,72];setPos(1);chord(voices,.7,1.26);html('#melody','F♯ · C')});
 at(t+1.4,()=>{voices=[67,71];setPos(2);chord(voices);html('#melody','F♯ ↗ G　C ↘ B')})
}
function applySequence(t){
 const ns=[[48,55,60,64],[50,57,applied?66:65,72],[43,53,67,71],[48,52,67,72]];
 ns.forEach((notes,i)=>at(t+i*1.54,()=>{setPos(i);progress=[ac.currentTime,1.54];chord(notes,.58,1.52)}));
 if(applied&&mode!='guide')at(t+5.68,()=>win())
}
function sequence(t,steps,low=false,delay=1.42){
 steps.forEach((i,j)=>at(t+j*delay,()=>{
   setPos(i);progress=[ac.currentTime,delay];if(low)note(tones()[0],.78,inst,delay);else chord(tones(),.6,delay-.03)
 }));return steps.length*delay+.05
}
function visit(i){
 if(L==0&&i==1)visited.add('flat');
 if(L==0&&i==0&&visited.has('flat'))win();
 if(L==1&&key&&i==6)win();
 if((L==5&&i>0)||L==6){visited.add(i);if(visited.size==(L==5?2:3))win()}
}
function choose(i){
 if(L==0&&ch=='Cm')visited.add('flat');
 start();setPos(i);visit(i);topbar();controls();
 if(L==3){run(phrase(0,false,[i]));return}
 if(L==5){arp(0,tones(),.18);run(1.95);return}
 chord();run(1.72)
}
function answer(a){
 if(answered||!heard||example)return;
 start();answered=a;if(a==kind())score++;
 render();chord();run(1.68);
 if(q==quiz.length-1){
   saveData.best[L]=Math.max(saveData.best[L]||0,score);
   persist();if(score>=minimum())win()
 }
}
function act(a){
 if(a=='stop'){cancel();render();return}
 if(a=='guitar'||a=='piano'){
   inst=+(a=='piano');persist();
   if(mode=='guide'||mode=='sequence'){controls();return}
   if(hide()){hearQuestion();return}
   single(()=>chord());return
 }
 if(a=='more'){
   if(q==quiz.length-1)newQuiz();else{q++;ch=quiz[q];answered=null;heard=false}
   hearQuestion();return
 }
 if(a.startsWith('ans')){answer(a.slice(3));return}
 if(a=='wrong'&&answered&&!comparing){
   start('sequence');
   const root=tones()[0];
   const alt=Object.keys(db).find(c=>db[c][0]%12==root%12&&db[c][1]==answered);
   ch=alt;comparing=true;render();html('#melody','你的选择');chord(tones(),.6,1.57);
   at(1.65,()=>{ch=quiz[q];comparing=false;render();html('#melody','正确答案');chord()});run(3.37);return
 }
 if(a.startsWith('pick')){choose(+a.slice(4));return}
 if(a.startsWith('set')){
   const c=a.slice(3);if(mode=='guide')cancel();
   const achieved=pos==0&&[bars[0],c].sort().join()=='Am,C';
   bars[pos]=c;saveData.custom=bars.slice();persist();start();run(phrase(0,false,[pos]));if(achieved)win();return
 }
 if(a.startsWith('key')){key=+a.slice(3);choose(pos);return}
 if(a.startsWith('end')){end=a=='endC'?'C':'Am';pos=0;ch='C';a='play'}
 if(a.startsWith('version')){applied=a=='version1';pos=0;ch='C';a='play'}
 if(a.startsWith('preset')){cancel();bars=sets[+a.slice(-1)].slice();saveData.custom=bars.slice();persist();a='play'}
 if(isQuiz()){hearQuestion(a=='arp');return}
 start('sequence');
 if(a=='arp'){arp();run(tones().length*.4+1)}
 else if(a=='compare'){run(sequence(0,[0,1],false,1.7))}
 else if(a=='scale'){arp(0,scales[key].map(c=>tones(c)[0]).concat(key?67:72),.38);run(3.65)}
 else if(a=='resolve'){motion(0,false);run(3.18)}
 else if(a=='appliedPair'){applied=true;applyMotion(0);run(3.2)}
 else if(a=='focus'){let ns=tones();note(ns[1]);note(ns[3]);run(1.75)}
 else if(L==0){chord();run(1.75)}
 else if(L==1){run(sequence(0,[0,1,2,3,4,5,6],false,1.2))}
 else if(L==2){progression(0);run(6.3)}
 else if(L==3)run(phrase(0,a=='solo',a=='measure'?[pos]:undefined)+.15)
 else if(L==7){applySequence(0);run(6.3)}
 else run(sequence(0,[0,1,2],a=='bass'))
}
function pauseGuide(){
 paused=!paused;document.body.classList.toggle('paused',paused);
 if(paused){ac.suspend();cancelAnimationFrame(timer)}
 else{ac.resume();tick()}
 $('#record').classList.toggle('turn',!paused);$('#skyBadge').classList.toggle('on',!paused);topbar()
}
const preload={};
function loadClip(l,i){
 let id=l+'-'+i;
 if(decoded[id])return Promise.resolve();
 if(preload[id])return preload[id];
 let data=narration[l][i][1];
 preload[id]=(async()=>{
   let bytes;
   if(data.endsWith('.mp3')){
     const res=await fetch('voice/'+data,{signal:AbortSignal.timeout(11000)});
     if(!res.ok)throw Error('voice '+res.status);bytes=await res.arrayBuffer()
   }else bytes=Uint8Array.from(atob(data),x=>x.charCodeAt(0)).buffer;
   decoded[id]=await ac.decodeAudioData(bytes)
 })().finally(()=>delete preload[id]);
 return preload[id]
}
async function guide(from=0){
 start('guide');if(L==3)backup=bars.slice();let now=token,l=L;guideFrame(from);
 const cues=narration[l];html('#err','');
 const cached=cues.slice(from).map((v,j)=>loadClip(l,from+j).catch(()=>false));
 await cached[0];
 if(now!=token)return;
 if(!decoded[l+'-'+from])html('#err','本段旁白未能载入，字幕和示范仍可使用。');
 let t=0;
 for(let i=from;i<cues.length;i++){
   let id=l+'-'+i;at(t,()=>{guideFrame(i);html('#err',decoded[id]||!voice?'':'旁白暂时不可用，请跟随字幕和示范音。');say(id)});
   t+=(decoded[id]?.duration||cues[i][2])+.08;
   t+=demo(t,i)+.26
 }
 run(t)
}
function shift(d,delta){
 if(L==0){
   let idx=Math.max(0,Math.min(3,d.origin+delta)),target=[2,1,0,3][idx];if(target!=pos)choose(target)
 }else if(L==6){
   let p=d.origin;
   if(d.n==3){if(delta<0)p=Math.max(1,p);if(delta>0)p=0}
   else{if(delta<0)p=2;if(delta>0&&p==2)p=1}
   if(p!=pos)choose(p)
 }
}
function anchor(el){return {n:+el.dataset.n,origin:L==0?[2,1,0,3][pos]:pos}}
$('#dots').onpointerdown=e=>{
 if(!e.target.matches('.drag'))return;
 e.target.setPointerCapture(e.pointerId);
 drag={x:e.clientX,p:e.pointerId,...anchor(e.target),moved:false}
};
$('#dots').onpointermove=e=>{
 if(!drag||drag.p!=e.pointerId)return;
 let dx=e.clientX-drag.x,space=Math.max(16,$('#keyboard').clientWidth/38);
 if(Math.abs(dx)>space*.46)drag.moved=true;
 if(drag.moved)shift(drag,Math.round(dx/space))
};
$('#dots').onpointercancel=$('#dots').onpointerup=()=>{if(drag?.moved)avoid=performance.now()+200;drag=null};
document.addEventListener('keydown',e=>{
 if(e.key=='Escape')setAudio(false);
 if(e.target.matches('.drag')&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();shift(anchor(e.target),e.key=='ArrowLeft'?-1:1)
 }
 if(e.target.matches('.str')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
});
document.addEventListener('click',e=>{
 if(!e.target.closest('.audioBox'))setAudio(false);
 const b=e.target.closest('button,.str');if(!b||b.disabled)return;
 const d=b.dataset;
 if(b.matches('.close')){b.closest('dialog').close();return}
 if(d.world!=null){let courses=questOrder.slice(+d.world*3,+d.world*3+3);lesson(courses.find(i=>!won(i))??courses[0]);return}
 if(d.course!=null){$('#mapDlg').close();lesson(+d.course);return}
 if(d.cue!=null){guide(+d.cue);return}
 if(d.action){act(d.action);return}
 if(d.n!=null&&performance.now()>=avoid){
   const m=(b.matches('.orb')&&voices?voices:tones())[+d.n];single(()=>note(m))
 }
 if(d.midi){
   let m=+d.midi;single(()=>{note(m);html('#melody',nameOf(m)+(Math.floor(m/12)-1)+' · '+pitch(m).toFixed(1)+' Hz')},1.45)
 }
 if(d.str!=null&&!hide()&&!example){
   let i=+d.str,m=strNote(i);
   if(Number.isFinite(m))single(()=>{note(m,.88,0,1.9,i);html('#melody',(i+1)+' 弦 · '+nameOf(m))})
 }
});
$('#pet').onclick=()=>{cancel();hinting=!hinting;blink($('#pet'),'jump',600);render()};
$('#prizes').onclick=mapDialog;
$('#help').onclick=()=>openDialog('#helpDlg');
$('#next').onclick=()=>{if(mode=='guide'){cancel();render()}else if(index()==8)mapDialog();else lesson(questOrder[index()+1])};
$('#lessonPlay').onclick=()=>mode=='guide'?pauseGuide():guide();
$('#record').onclick=()=>single(()=>chord());
$('#strum').onclick=()=>{
 if(hide())return;
 const frets=strings.map((_,i)=>strNote(i));start('sequence');
 for(let i=5;i>=0;i--)if(Number.isFinite(frets[i]))at((5-i)*.055,()=>note(frets[i],.56,0,2,i));
 run(2.05)
};
$$('[data-icon]').forEach(e=>e.style.backgroundImage='url('+pixelArt.icon(e.dataset.icon)+')');
html('#worlds',levelNames.map((s,i)=>`<button data-world="${i}" aria-label="${s} · ${worldNames[i]}">${tile(['leaf','shell','star'][i])}${s}</button>`).join(''));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode=='guide'&&!paused)pauseGuide();else if(document.hidden&&mode){cancel();render()}});
prefs();keys();lesson(saveData.recent,false);
