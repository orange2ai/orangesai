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
        ['#e8d6ff','#b188fb','#8260d4','#5842a6','#413581','#21183d'],
        ['#fff2a4','#fcb85b','#d77935','#a9473c','#733040','#261933']][k];
      const leaf='#49b34a',lime='#a7e447',pine='#1d8654',forest='#1f5447';
      // tails
      if(!k){
        p(leaf,[16,42,8,40,4,36,3,29,8,30,14,34]);p(lime,[3,29,9,31,15,36,10,35,6,33]);l(pine,6,34,14,40,2);
        p(pine,[10,39,3,39,6,43,10,45,16,44]);l(lime,4,39,12,41,2)
      }else if(k==1){
        p(mid,[18,43,13,33,8,29,2,30,4,35,9,38,3,41,4,45,10,46]);p(hi,[3,30,9,31,12,35,7,34]);p(skin,[4,41,10,39,15,42,6,45])
      }else if(k==3){
        o(mid,12,42,7,6);o(hi,11,40,5,3);o(skin,12,43,5,3)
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
      }else if(k==3){
        for(const a of [13,47]){o(mid,a,16,8);o(skin,a,14,7);o(hi,a,13,6);o('#a95149',a,15,4);o('#ed8770',a,16,3)}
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
      if(k==3){
        const navy='#28203e',ribbon='#32bba4';
        // Felt pork pie hat with a mint ribbon, matching bow and brass pin.
        p(edge,[12,16,16,8,18,3,40,2,44,13,48,16,39,19,18,18]);
        p('#4c395a',[16,15,19,4,39,3,42,14]);b('#664b6f',20,4,16,2);
        b(navy,25,5,14,4);b('#876682',18,7,2,5);
        p(ribbon,[17,11,41,10,42,14,16,15]);b('#a3f1cf',18,11,5,2);b('#2b8786',29,13,13,2);
        p(edge,[10,14,50,13,47,18,25,20,11,17]);b('#674466',13,15,34);l('#eb8e47',14,17,30,18);
        p(gold,[38,11,45,4,46,8,41,12]);b(ivory,44,6,1,3);
        for(let x of [20,34]){b(edge,x,39,10,7);b(ribbon,x+1,40,8,5);b('#63eec3',x+1,40,6,2)}
        b(edge,29,40,6,5);b(gold,30,41,4,3);b(edge,31,47,2,2);
        b(edge,31,28,4,2);b(hi,32,28)
      }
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
      }else if(name=='vinyl'){
        o('#302540',11,12,9);o('#644b7b',11,12,7);o('#281e41',11,12,6);o('#ec5567',11,12,4);o(gold,11,12,2);b(ivory,11,12);
        l(ivory,4,11,7,6);l('#cc98bd',14,18,17,15);b(gold,19,3,2,9);o('#f17b35',17,12,3,2);b('#fffca9',16,11,2);out(ink)
      }else if(name=='star'){
        star(12,11,9,'#e17a34');star(12,10,8,gold);p('#fff691',[12,3,13,10,6,10,10,8]);b(light,11,7,2,3);out(ink)
      }else if(name=='badge'||name.startsWith('gem')){
        let i=+name.slice(3)||0;
        const cs=[['#50db85','#1e955f'],['#5ccbf8','#326ac1'],['#e0a2fe','#8e4bbc'],['#ffbf86','#c5425b']][Math.floor(i/3)]||[];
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


  function jazzClub(){
    return paint(400,152,({box:b,line:l,poly:p,oval:o,R,r})=>{
      // Behind the stage windows, a distant port at blue hour.
      for(let y=0;y<112;y++)b(['#181a49','#232556','#2e2c6d','#38397b','#514283','#724d88','#995e90','#cf7291','#f79886','#ffbb83','#ffcd83'][Math.min(10,Math.floor(y/9))],0,y,400);
      for(let i=0;i<120;i++)b(i%6?'#fdd9ad':'#9788cf',R(10,390),R(1,68));
      for(let i=0;i<23;i++)b(i%2?'#805e9988':'#d4809999',R(0,350),R(41,77),R(7,55),R(1,2));
      o('#ffca7850',299,40,20);o('#fff09755',299,40,17);o('#ffdd8e',299,40,15);o('#fff2b6',299,39,14);
      b('#ffd479',291,31,3,2);b('#ffdd99',292,34,7,1);b('#ffdd99',303,46,5,3);b('#fff4c6',288,51,7);
      for(let j=0;j<2;j++){
        let u=0;
        while(u<401){
          let w=R(7,21),y=j?R(64,91):R(49,78),a=j?'#20254e':'#4a437b',c=j?'#292f59':'#605083';
          b(a,u,y,w,108-y);b(c,u,y+1,Math.round(.37*w),104-y);
          if(R(0,1)){b(a,u+2,y-4,w-4,4);b(a,u+r(w/2),y-10,1,7);b('#ff7291',u+r(w/2),y-11,1,2)}
          for(let x=u+2;x<u+w-1;x+=4)for(let v=y+3;v<103;v+=5)if(R(0,2))b(['#7e80c2','#ffbb69','#ffda8c','#94beca','#c7819f'][R(0,4)],x,v,2,R(1,3));
          u+=w+R(1,3)
        }
      }
      // Gold-trimmed window, crossing rails and raised wooden floor.
      for(let i of [15,103,199,282,376]){b('#171736',i,0,5,107);b('#514067',i,5,1,100);b('#ad6b62',i,9,1,74)}
      for(let i of [17,84,99]){b('#181b39',0,i,400,3);b('#865363',0,i,400)}
      b('#28172e',0,102,400,5);b('#db8042',0,104,400);b('#ffbf58',0,105,400);
      for(let y=0;y<46;y++)b(['#683345','#8b4145','#a25348','#aa5845','#b85e41','#bd6439'][Math.floor(y/8)],0,y+107,400);
      for(let y of [108,114,123,135,150]){
        b('#622d3a',0,y,400);b('#e38b56',0,y+1,400);
        for(let j=0;j<8;j++){let x=R(3,399);l('#773640',x,y,x+(x-200)*.017,y+(y-108)/4+4)}
      }
      for(let j=0;j<350;j++)b(j%3?'#73304277':'#ffaf6e77',R(0,399),R(107,151),R(2,14));
      // Velvet curtains on both sides and a scalloped valance.
      for(let sign of [-1,1]){
        const f=x=>sign<0?x:399-x;
        for(let y=0;y<132;y++){
          let w=r(17+40*Math.pow(Math.abs(y-85)/85,1.65));
          for(let x=0;x<w;x++)b(['#411d3b','#70213b','#a02b43','#d64443','#df5144','#b9273f','#5d203c'][Math.min(6,Math.floor((x/w*3%1)*7))],f(x),y);
          b('#4c203d',f(w),y,1);b('#ed8c4d',f(w-2),y);
        }
        for(let y=78;y<=83;y++)l(y==79?'#ffe578':'#dda13e',f(0),y,f(19),y+4,2);
        o('#b66f32',f(19),87,3,4);o('#ffdb65',f(19),86,2);
        l('#e99139',f(20),89,f(21),98,2);l('#ffe580',f(20),92,f(24),97);
      }
      for(let i=0;i<5;i++){
        let x=40+i*80;o('#381834',x,-4,47,17);o('#f59944',x,-5,46,16);o('#ffc859',x,-6,46,16);
        o('#83233e',x,-7,46,15);o('#bd2c40',x,-8,46,14);o('#e95442',x,-10,38,12)
      }
      for(let i=0;i<24;i++){
       const x=R(2,12)+16*i,y=9+r(Math.sin(i*.61)*3);
       o('#ffbd5838',x,y,5);o('#ffbf55',x,y,2);b('#fff7b4',x-1,y-1,3,2)
      }
      // A real little grand piano, lid prop, keyboard, pedals and stool.
      const rim='#17162f',lid='#373055',warm='#ffb75d';
      o('#3e203ca8',328,128,56,7);o('#521d3688',302,130,18,4);
      for(const x of [306,332,365]){b(rim,x,101,5,25);b('#64506a',x+1,103,1,19);b('#ffb44d',x,123,5,3);b(rim,x+1,126,3,2)}
      l(rim,354,86,354,58,2);l(warm,355,86,355,58);
      p(rim,[305,78,355,51,365,51,372,56,332,81,305,82]);
      p(lid,[308,78,357,53,365,53,369,56,331,79]);l('#856889',311,76,355,53);l('#e09c63',345,71,369,56);
      p('#ef9845',[304,80,363,80,375,84,375,90,304,90]);
      b(rim,303,81,71,15);b(rim,306,84,72,10);b(lid,305,82,67,4);b('#755175',345,82,20);b('#de924e',304,88,35);
      b('#131329',298,94,44,9);b('#473451',300,95,40,6);
      b('#f9dfac',300,94,39,4);
      for(let x=300;x<340;x+=2){b('#655574',x,97);if((x%14!=2)&&(x%14!=10))b(rim,x,94,1,2)}
      b('#d68044',300,101,39);b('#ffa03d',319,109,2,10);b('#f9c962',315,119,7,2);
      b(rim,280,110,17,4);b('#ff9042',281,109,15,1);b(rim,282,113,2,13);b(rim,293,113,2,13);
      // A standing microphone and a warm pool of footlight.
      o('#ffbd543b',80,129,63,9);o('#ffd76740',80,127,49,6);
      l('#17182e',117,93,117,128,2);b('#b8826f',118,98,1,28);
      l(rim,117,126,110,130,2);l(rim,117,126,124,130,2);b('#ffb451',115,112,5,2);
      o(rim,116,88,5,8);o('#da9462',116,87,4,6);b('#ffe4ac',114,82,4,10);
      for(let i=0;i<4;i++)b('#502945',112,84+i*2,8);
      // Hanging gold lamps.
      for(let a of [69,329]){
       b('#13192f',a,0,2,26);b('#ed8351',a,17,1,6);o(rim,a,25,4);
       p(rim,[a-4,24,a+4,24,a+11,34,a-11,34]);p('#ca6a43',[a-3,24,a+3,24,a+9,33,a-9,33]);
       b('#ffb448',a-10,32,21,2);o('#ffbf44',a,34,5,2);b('#fff4ba',a-7,34,15);
       p('#ffda620f',[a-10,35,a+10,35,a+60,123,a-60,123])
      }
    },413).toDataURL()
  }

  function terrain(k){
    if(k==3)return memo.world3||(memo.world3=jazzClub());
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
      if(k==3){
        for(let j=0;j<4;j++){
          let y=103-(t*9+j*16)%60,xx=321+Math.sin(t*1.4+j)*5+(j%2)*14;
          let c=j%2?'#ffed8f':'#77f9d7';
          b(c,xx,y,4,2);b(c,xx+2,y-5,2,6);b(c,xx+3,y-5,3,2)
        }
        for(let a of [69,329])for(let y=35;y<124;y++){
          let u=y-35,s=u*Math.sin(t*.85+a)*.21;
          b('#ffdc6920',a-s-6-u*.28,y,Math.round(12+u*.56),1)
        }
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

const icons={booklist:'M4 5H6M10 5H21M4 12H6M10 12H21M4 19H6M10 19H21',play:'M6 4L20 12 6 20Z',pause:'M7 5V19M16 5V19',stop:'M5 5H19V19H5Z',sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19',mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9',mic:'M9 5a3 3 0 0 1 6 0V11a3 3 0 0 1-6 0ZM5 10a7 7 0 0 0 14 0M12 17V22M8 22H16',off:'M3 3L21 21M9 5a3 3 0 0 1 6 0V10M5 10a7 7 0 0 0 11 6M19 10V12M12 17V22M8 22H16',next:'M4 12H20M13 5L20 12 13 19',arp:'M3 18H8V12H14V6H21',swap:'M3 8H20L16 4M21 16H4L8 20',wave:'M3 10V14M7 6V18M12 3V21M17 7V17M21 10V14',idea:'M9 17C9 14 5 14 5 9A7 7 0 0 1 19 9C19 14 15 14 15 17ZM10 21H14'};
const icon=k=>`<svg viewBox="0 0 24 24" class="i" fill="${['play','stop'].includes(k)?'currentColor':'none'}" stroke="currentColor" stroke-width="${k=='pause'?4:1.9}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const html=(id,t)=>$(id).innerHTML=t;
const notes='C C♯ D E♭ E F F♯ G A♭ A B♭ B'.split(' '),nameOf=m=>ch=='G7♭5'&&m%12==1?'D♭':ch=='G7♯5'&&m%12==3?'D♯':ch=='G7♯9'&&m%12==10?'A♯':m%12==8&& !['Dm7♭5','G7♭9'].includes(ch)?'G♯':m%12==6&&['Cm7♭5','C°7'].includes(ch)?'G♭':notes[m%12],pitch=m=>440*2**((m-69)/12);
const spell=m=>ch=='C°7'&&m%12==9?'B♭♭':nameOf(m);
const types={M:[[0,4,7],'大三和弦'],m:[[0,3,7],'小三和弦'],s2:[[0,2,7],'挂二和弦'],s4:[[0,5,7],'挂四和弦'],d:[[0,3,6],'减三和弦'],v:[[0,4,7,10],'属七和弦'],J:[[0,4,7,11],'大七和弦'],n:[[0,3,7,10],'小七和弦']};
Object.assign(types,{
 add:[[0,4,7,14],'加九和弦'],aug:[[0,4,8],'增三和弦'],
 half:[[0,3,6,10],'半减七和弦'],dim:[[0,3,6,9],'减七和弦'],mJ:[[0,3,7,11],'小大七和弦'],
 m9:[[0,3,10,14],'小九和弦'],V13:[[0,4,10,21],'属十三和弦'],J9:[[0,4,11,14],'大九和弦'],
 b9:[[0,4,10,13],'属七降九和弦'],m6:[[0,3,7,9],'小六和弦']
});
const chordRoles={
 add:['根音','三音','五音','九音'],aug:['根音','三音','增五音'],
 half:['根音','小三音','减五音','小七音'],dim:['根音','小三音','减五音','减七音'],mJ:['根音','小三音','五音','大七音'],
 m9:['根音','小三音','小七音','九音'],V13:['根音','三音','小七音','十三音'],J9:['根音','三音','大七音','九音'],
 b9:['根音','三音','小七音','降九音'],m6:['根音','小三音','五音','六音']
};
const db={
 Cadd9:[60,'add','x32033','-21034'],Caug:[60,'aug','x32110','-43210'],
 'Cm7♭5':[60,'half','x3434x','-1324-'],'C°7':[60,'dim','x3424x','-2314-'],'Cm(maj7)':[60,'mJ','x35443','-14231'],
 Dm9:[62,'m9','x5355x','-2134-'],G13:[55,'V13','3x345x','1-234-'],Cmaj9:[60,'J9','x3243x','-2143-'],
 'Dm7♭5':[62,'half','xx0111','--0111'],'G7♭9':[55,'b9','3x310x','2-310-'],Cm6:[60,'m6','x3x243','-2-143'],
 C:[60,'M','x32010','-32010'],Cm:[60,'m','x35543','-13421'],Csus2:[60,'s2','x30033','-10034'],Csus4:[60,'s4','x33011','-34011'],C7:[60,'v','x35353','-13141'],
 Dm:[62,'m','xx0231','--0231'],Em:[64,'m','022000','023000'],F:[65,'M','133211','134211'],G:[67,'M','320003','320004'],Am:[69,'m','x02210','-02310'],'B°':[71,'d','x2343x','-1243-'],G7:[67,'v','320001','320001'],
 D:[62,'M','xx0232','--0132'],Bm:[59,'m','x24432','-13421'],'F♯°':[66,'d','xx4212','--4213'],E:[64,'M','022100','023100'],A:[69,'M','x02220','-01230'],Gm:[67,'m','355333','134111'],
 'C/E':[60,'M','032010','032010'],'C/G':[60,'M','332010','432010'],
 Cmaj7:[60,'J','x32000','-32000'],Cm7:[60,'n','x35343','-13121'],Dm7:[62,'n','xx0211','--0211'],D7:[62,'v','xx0212','--0213'],Dmaj7:[62,'J','xx0222','--0111'],
 Gmaj7:[67,'J','320002','320001'],Gm7:[67,'n','353333','131111']

};
const triads=['C','Cm','Csus2','Csus4','C7','Cadd9','Caug'],scales=[['C','Dm','Em','F','G','Am','B°'],['G','Am','Bm','C','D','Em','F♯°']],roman=['I','ii','iii','IV','V','vi','vii°'],colors=['#129577','#ee6138','#386bd9','#8751bf'];
const melody=[[76,79,76,74],[72,76,77,76],[74,77,74,71],[76,74,72,72]],sets=[['C','F','G','C'],['Am','F','Dm','Am']];
let L=0,ch='C',key=0,pos=0,end='C',bars=sets[0].slice(),inst=0,voice=true,previous=68,done=false,quiz=[],q=0,score=0,answered=null,heard=false,example=false,activity=false,solo=false;
const strings=[64,59,55,50,45,40];
const strNote=i=>strings[i]+Number(db[ch][2][5-i]);
let backup=null,voices=null,ac,master,group,speech,samples={},decoded={},timer,paused=false,mode='',token=0,step=-1,waiting=[],progress=null;


const questOrder=[0,1,4,5,2,3,6,7,8,9,10,11];
const worldNames=['风铃草原','回声海湾','星辉山巅','爵士常用和弦'],levelNames=['初级','中级','高级','爵士'],pets=['橘芽','浪团','星羽','麦卷'];
const titles=['和弦构造','调内和弦','和弦进行','旋律配和声','大小听辨','和弦转位','七和弦','副属和弦','七和弦听辨','大调二五一','九与十三','小调二五一'];
const wins=[
 'C 和 Cm 只差一个音。你刚把小三度升回了大三度！',
 '找到了！F♯、A、C 叠出两个小三度，正是 G 大调的第七级减三和弦。',
 '最后落在 Am，低音从 G 上行到 A。这个意料之外的结尾叫阻碍进行。',
 '同一个 E，在 C 里是三音，在 Am 里是五音。旋律没变，伴奏变了。',
 '', 'C 始终是根音。E、G 轮流做最低音，分别得到第一、第二转位。',
 '先把七音降低半音，再把三音降低半音。你听齐了三种基本七和弦！',
 'D7 把耳朵引向 G7，再回到 C。F♯ 这个临时变化音起了作用。','',
 '二五一连起来了！上面两条线是 C → B → B 和 F → F → E，每次只动一个音。',
 '你的二五一多了 E、E、D 这条旋律。前两个 E 分别是九音和十三音。',
 '从半减七走到属七降九，再落到小六和弦。听见 A♭ 往下半音落到 G 了吗？'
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
 '小三度开头的是小七。若开头是大三度，听最高音离上方根音差 1 个还是 2 个半音。',
 '按顺序点 Dm7、G7、Cmaj7。再用「听声部」看看每次是哪个音移动。',
 '从左到右点 Dm9、G13、Cmaj9。点「简繁对比」，试试只跟唱最上面的 E、E、D。',
 '按顺序点 Dm7♭5、G7♭9、Cm6。点「大小对比」听落点从 E 变成 E♭。'
];
const chord7=['Cmaj7','C7','Cm7'],inversions=['C','C/E','C/G'];
const more7=['Cm7♭5','C°7','Cm(maj7)'];
const jazzRoads=[['Dm7','G7','Cmaj7'],['Dm9','G13','Cmaj9'],['Dm7♭5','G7♭9','Cm6']];
const jazz=()=>L>=9&&L<=11;
const index=()=>questOrder.indexOf(L),world=()=>Math.floor(index()/3),isQuiz=()=>L===4||L===8;
const kind=()=>db[ch][1],hide=()=>isQuiz()&&!example&&answered===null;
const seq=()=>['C','F','G7',end],secondary=()=>['C',applied?'D7':'Dm7','G7','C'];
const list=()=>[triads,scales[key],seq(),bars,[],inversions,chord7.concat(more7),secondary(),[],...shelves][altRoad&&jazz()?9:L];
let comparing=false,applied=false,hinting=false,visited=new Set(),lastWorld=-1,stopSky,drag=null,avoid=0,petTimer,prizeTimer,fx=true;
const storageKey='oranges.music.quest.v1';
let saveData={warm:[],wins:[],recent:0,best:{},volume:68,voice:true,fx:true,inst:0,custom:sets[0].slice()},persistent=true;
try{
 const v=JSON.parse(localStorage.getItem(storageKey));
 if(v&&Array.isArray(v.wins)){
   saveData.warm=[5,2,3].filter(i=>Array.isArray(v.warm)&&v.warm.includes(i));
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
 if(jazz()&&c=='G7')n=55;
 if((L==1&&key&&['G','Am'].includes(c))||(isQuiz()&&n>65))n-=12;
 return types[t][0].map(i=>i+n)
}
function tones(c=ch){
 let ns=chordNotes(c);
 if(c=='C/E'||c=='C/G'){let n=c=='C/E'?1:2;ns=ns.slice(n).concat(ns.slice(0,n).map(v=>v+12))}
 return ns
}
const roles=()=>chordRoles[kind()]||['根音',kind()=='s2'?'二音':kind()=='s4'?'四音':'三音',kind()=='d'?'减五音':'五音',kind()=='J'?'大七音':'小七音'];
const roleOf=n=>chordNotes().findIndex(m=>n%12==m%12);
const colorOf=(n,i)=>warming()?colors[i]:voices?colors[roleOf(n)]||colors[i]:colors[roleOf(n)]||colors[i];
const tile=k=>`<i class="tile" style="background-image:url(${pixelArt.icon(k)})" aria-hidden="true"></i>`;
const won=l=>saveData.wins.includes(l);
function task(){
 if(isQuiz()){
   if(comparing)return '先听你的选择，再听正确答案。对比三音与七音的位置。'.replace('三音与七音',L==4?'三音':'三音与七音');
   if(answered&&q==quiz.length-1)return '本轮答对 <b>'+score+' / '+quiz.length+'</b> 题。'+(score>=minimum()?'挑战成功！可以再来一轮，冲击满分。':'再试一轮，答对 '+minimum()+' 题就能得到徽章。');
   if(answered)return (answered==kind()?'答对了！':'正确答案是 '+types[kind()][1]+'。')+'对照图鉴听一遍，再点「下一题」。';
   return '点「'+(heard?'再听':'听题')+'」，从声音判断'+(L==4?'大三或小三':'大七、属七或小七')+'和弦。'+quiz.length+' 题中答对 '+minimum()+' 题可获得徽章。'
 }
 if(L==0&&pos>=2)return [
   '让橙色的 <b>D</b> 向右走一个全音到 E，或点 C。听挂二怎样回到大三和弦。',
   '把 <b>F</b> 向左拖半音回到 E，或点 C。对比挂二，哪一种走得近？',
   '', '点 <b>Csus2</b> 和 Cadd9 轮流听。一个用 D 换掉 E，一个让 D 和 E 一起响。',
   '看看五音 <b>G♯</b>。点 C 把它降半音，再听一次两个大三度叠在一起的声音。'
 ][pos-2]||'C7 比 C 多了 <b>B♭</b>。点「听属七」听它走向 F，或点 C 回到大三和弦。';
 if(L==6&&pos>=3)return ['半减七保留小七音 <b>B♭</b>。点减七，听最后一个音再降半音。','减七的三个间隔全是小三度。最后的 <b>B♭♭</b> 与 A 是同一个琴键。','看小三音 <b>E♭</b> 上方的大七音 B。换成 Cm7 对比，七音会发生什么变化？'][pos-3];
 if(moreJazz())return narration[L][jumpCue()][0];
 if(activity)return wins[L];
 if(jazz())return jazzTask();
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
 html('#place',worldNames[w]);html('#score',saveData.wins.length+' / '+questOrder.length);
 $('#prizes').ariaLabel='徽章册，已获得 '+saveData.wins.length+' 枚，共 '+questOrder.length+' 枚';
 $$('#worlds button').forEach((e,i)=>{e.classList.toggle('active',i==w);e.setAttribute('aria-pressed',i==w)});
 html('#trail',questOrder.slice(w*3,w*3+3).map((n,i)=>`${i?'<span class="road '+(won(questOrder[w*3+i-1])?'passed':'')+'"></span>':''}<button data-course="${n}" class="${n==L?'current':''}" aria-current="${n==L?'step':'false'}"><span class="num">${won(n)?tile('gem'+(w*3+i)):String(w*3+i+1).padStart(2,'0')}</span>${titles[n]}</button>`).join(''));
 if(lastWorld==w)return;
 lastWorld=w;document.body.dataset.world=w;
 $('#terrain').style.backgroundImage='url('+pixelArt.terrain(w)+')';
 ['--normal','--blink','--joy'].forEach((key,i)=>$('#buddy').style.setProperty(key,'url('+pixelArt.monster(w,i)+')'));
 $('#pet').title=pets[w]+' · 点我看提示';$('#pet').ariaLabel=$('#pet').title;
 stopSky?.();stopSky=pixelArt.animate(w,$('#sky'))
}
function mapDialog(){
 html('#mapIntro','已拿到 '+saveData.wins.length+' / '+questOrder.length+' 枚徽章。点任意一关就可以出发。');
 html('#all',worldNames.map((name,w)=>`<div class="mapZone"><img src="${pixelArt.monster(w)}" alt="">${levelNames[w]} · ${name}<em>${questOrder.slice(w*3,w*3+3).filter(won).length} / 3</em></div><div class="worldRow">${questOrder.slice(w*3,w*3+3).map((n,i)=>`<button class="${won(n)?'':'pending'} ${n==L?'current':''}" data-course="${n}">${tile('gem'+(w*3+i))}${titles[n]}<small>${saveData.best[n]!=null?'最高 '+saveData.best[n]+'/'+(n==4?5:6):won(n)?'已获得':'去挑战'}</small></button>`).join('')}</div>`).join(''));
 openDialog('#mapDlg')
}
function openDialog(id){
 if(['guide','warm'].includes(mode)&&!paused)pauseGuide();
 else if(mode&&!['guide','warm'].includes(mode)){cancel();render()}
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
function tip(){
 if(L==0&&pos>1)return ['把 D 往右拖两格，中间会经过 E♭。也可以点「Csus2 → C」先听一遍。','往左走一格，F 就变成 E。点「Csus4 → C」听它落下。','点「听属七」，看 E 和 B♭ 怎样各走半音。','加九把三音留下来了。点「挂二和加九对比」听听 E 在不在。','点「Caug → C」，找出从 G♯ 降到 G 的那一个音。'][pos-2];
 if(L==6&&pos>=3)return pos==5?'保留 E♭。点 Cm7，再点 Cm(maj7)，听 B♭ 升到 B。':'点「对比半减七与减七」。先让 G 降到 G♭，再让 B♭ 降到 B♭♭。';
 if(moreJazz())return '点「听变化」对比和弦，也可以点「分开弹」逐音听。点「回到二五一」继续本关任务。';
 return hints[L]
}
function topbar(){
 if(warming())return warmHeader();
 const guide=mode=='guide',cleared=activity||won(L),w=world(),celebrate=activity&&!moreJazz()&&!(L==0&&pos>1||L==6&&pos>2);
 $('#dialogue').classList.toggle('won',!guide&&celebrate&&!hinting);
 html('#missionLabel',guide?'精灵讲堂':hinting?'伙伴提示':moreJazz()?'爵士加练':celebrate?'获得徽章':'本关任务');
 $('#missionIcon').style.backgroundImage='url('+pixelArt.icon(guide?'note':cleared&&!hinting?'gem'+index():hinting?'book':'flag')+')';
 html('#partner',guide?pets[w]+' · '+(jazz()&&step>=firstExtra()?'加练 '+(step-firstExtra()+1)+' / 3':(step+1)+' / '+(jazz()?firstExtra():narration[L].length)):cleared?'已通关 · '+pets[w]:'伙伴 · '+pets[w]);
 html('#lessonPlay',icon(guide&&!paused?'pause':'play')+(guide?(paused?'继续':'暂停'):moreJazz()?'听这一段':done?'再听讲解':'听讲解'));
 $('#steps').hidden=false;
 html('#steps',icon('booklist')+'选段');
 $('#steps').ariaLabel='本关讲解目录，共 '+narration[L].length+' 段';
 html('#caption',guide&&step>=0?narration[L][step][0]:hinting?tip():task());
 html('#next',(guide?'结束':index()==questOrder.length-1?'徽章册':index()%3==2?'下一站':'下一关')+icon('next'))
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
 const ns=warming()?wNs():voices||tones();
 let i=ns.indexOf(m);
 if(i<0)i=ns.findIndex(n=>n%12==m%12);
 if(i>=0){blink($('#o'+i),'lit',700);if(!$('#k'+m)&&!solo)blink($('#k'+ns[i]),'playing',420)}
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
 restoreView();
 if(warming()){warm.frame=null;warm.label=''}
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
 at(len,()=>{
  let g=mode=='guide',back=g&&soloCue?cueHome:null;
  cancel();
  if(g){
   done=!soloCue;step=done?narration[L].length:-1;
   if(back&&[0,6,9,10,11].includes(L)){
    pos=back.pos;ch=back.ch
   }
   if(isQuiz())ch=quiz[q]
  }
  render()
 });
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
 html('#neck','<g font-size="13" text-anchor="middle">'+svg+'</g>');html('#neckHint',hide()?'选完答案后显示指法':ch=='C6'?'无名指在 5 品小横按 1 至 4 弦　× 不弹':db[ch][3].split('1').length>2?'同品的 1 表示食指横按　○ 空弦　× 不弹':'圆点内为左手指号　○ 空弦　× 不弹');
 $('#record').disabled=$('#strum').disabled=hide()||example;html('#strum',icon('wave')+'扫弦试听')
}
const info={
 C:'从 C 到 E 走 <b>4 个半音</b>，从 E 到 G 再走 3 个。大三度叠小三度，就得到了大三和弦。',
 Cm:'把 E 降半音到 <b>E♭</b>。两个三度的顺序变成小三度在下、大三度在上，根音和五音都没变。',
 Csus2:'把三音 E 换成二音 D。没有三音，和弦就暂时失去了大小之分。听听 D 回到 E 时的变化。',
 Csus4:'用四音 F 替换三音 E。F 离 E 只有半音，试着从 Csus4 弹回 C，听它落下来的感觉。',
 Cadd9:'加九保留 <b>E</b>，额外加入九音 D，没有七音。挂二则用 D 替换 E。二音和九音同名，理论上相差八度。',
 Caug:'把五音 G 升半音为 <b>G♯</b>。C 到 E、E 到 G♯ 都是 4 个半音，两个大三度叠成增三和弦。',
 F:'C7 里的 E 向上半音到 F，B♭ 向下半音到 A。这两个声音都落进了 F 大三和弦。',
 C7:'在 C 大三和弦上加一个小七音 B♭。E 与 B♭ 相隔 6 个半音，形成三全音。这个和弦常常接到 F。'
};


function reason(){
 if(jazz())return jazzNotes[ch];
 if(L==6&&pos>=3)return [
  '小七和弦的五音降半音，得到 <b>C–E♭–G♭–B♭</b>。半减七也写成 Cø7，最上面仍是小七音。',
  '把半减七的 B♭ 再降半音，写成 <b>B♭♭</b>，在这里与 A 同键。三个小三度叠起来，就是减七和弦。',
  'Cm 的 <b>E♭</b> 保持不动，再叠上大七音 B。三音与 Cmaj7 不同，七音与 Cm7 不同。'
 ][pos-3];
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
 if(warming())return wInfo().title+(L==5?' · '+(warm.id+1)+'/3':'');
 if(jazz())return ch+' · '+(voices?'听声部':types[kind()][1].replace('和弦',''));
 if(hide())return '第 '+(q+1)+' 题 · 盲听';
 if(L==1)return (key?'G':'C')+' 大调 · 第 '+(pos+1)+' 级';
 if(L==5)return ['原位','第一转位','第二转位'][pos]+' · 低音 '+nameOf(ns[0]);
 if([2,3,7].includes(L))return (solo?'单音旋律':'第 '+(pos+1)+' 小节')+' · 4/4';
 return (isQuiz()?'答案':'和弦音')+' · '+ns.map(spell).join('  ')
}
function showPitches(){
 const ns=warming()?wNs():hide()?[]:voices||tones(),xy=[];
 $('#scene').className=hide()?'':['m','d','n','m6','half','dim','m9','mJ'].includes(kind())?'minor':['v','V13','b9'].includes(kind())?'seven':'';
 $('#pet').classList.toggle('compact',!!ns.length&&ns[0]<58);
 html('#mask',hide()?'<span>?</span>':'');
 html('#skyBadge span',skyLabel(ns));
 $('#melody').classList.toggle('away',ns.some(m=>m>=69));
 $$('.key').forEach(el=>{
   let m=+el.dataset.midi,i=ns.indexOf(m),c=i>=0?colorOf(m,i):'#e9a32a';
   el.classList.toggle('chosen',i>=0&&!solo);
   el.style.setProperty('--key',c);el.style.setProperty('--tint',c+'55');
   if(el.classList.contains('black')){
     el.textContent=i>=0&&!solo?nameOf(m):'';
     el.title=el.ariaLabel=nameOf(m)+(Math.floor(m/12)-1)
   }
 });
 while($('#dots').children.length>ns.length)$('#dots').lastChild.remove();
 ns.forEach((m,i)=>{
   let x=.6+.988*(+$('#k'+m).dataset.x);
   let y=ns.length==4?[77,58,39,20][i]:[73,48-(m-ns[0]-4)*5,23][i];
   if(ch=='Csus2'&&!voices)y=[79,49,20][i];
   if(ch=='Csus4')y=[74,47,17][i];
   if(voices&&ns.length==2)y=i?(m==65||m==72?27:37):(m==59||m==66?71:61);
   if(L==6&&i==3&&m==70)y+=5;
   if(L==6&&i==1&&m==63)y+=2;
   if(m>=76&&ns.length>2)y=23;
   if(ns.length==1)y=50;
   if(warming()&&ns.length==2)y=[71,32][i];
   if(voices&&ns.length==3)y=[74,47,21][i];
   if(ns.length===4&&i==3&&ns[2]+2>=m)y=15;
   if(m>=73&&jazz()&&ns.length==4)y=21;
   if(m>=72&&ns.length==4&&i==2)y=44;

   if(m>=78)x=Math.min(x,94.35);
   xy.push([x*4,y*1.52]);
   let e=$('#o'+i);
   if(!e){e=document.createElement('button');e.id='o'+i;$('#dots').append(e)}
   let drag=!warming()&&!voices&&restorePos==null&&((L==0&&i==1&&pos<4)||(L==6&&pos<3&&((i==1&&pos!=0)||(i==3&&pos!=2))));
   e.className='orb'+(nameOf(m).length>1?' acc':'')+(drag?' drag':'')+(solo?' dim':'');
   e.style.cssText='left:'+x+'%;top:'+y+'%;--c:'+colorOf(m,i);
   e.classList.toggle('double',ch=='C°7'&&m%12==9);e.innerHTML='<span>'+spell(m)+'</span>';e.dataset.n=i;
   e.title=(warming()?'听音':voices?(ns.length>2?'示范音':i?'高声部':'低声部'):roles()[roleOf(m)])+' '+spell(m)+(drag?' · 左右拖动或按方向键':' · 点击试听');e.ariaLabel=e.title;
 });
 html('#lines',xy.map(([x,y],i)=>`<path d="M${x} ${y}V152" stroke="#213d5266" stroke-width="2.5"/><path d="M${x} ${y}V152" stroke="#fffbe0" stroke-width="1.3"/>${i?`<path d="M${xy[i-1].join(' ')}L${x} ${y}" fill="none" stroke="#164b6980" stroke-width="2.8"/><path d="M${xy[i-1].join(' ')}L${x} ${y}" fill="none" stroke="#fffbd5" stroke-width="1.7" stroke-dasharray="3 2"/>`:''}`).join(''))
}
function side(){
 let ns=tones();
 html('#label',hide()?'听音挑战':'和弦图鉴');
 html('#chord',hide()?'?':ch);html('#quality',hide()?'等待揭晓':ch.length>=7?types[kind()][1].replace('和弦',''):types[kind()][1]);
 $('#record').classList.toggle('wide',ch.length>=5);
 html('#listen',hide()?'':icon('sound'));
 html('#tones',hide()?'':ns.map((n,i)=>(i?`<span class="interval">${n-ns[i-1]} 半音</span>`:'')+`<button class="tone" data-n="${i}" style="--c:${colors[roleOf(n)]}"><b class="${spell(n).length>2?'double':''}"><span>${spell(n)}</span></b><small>${roles()[roleOf(n)]}</small></button>`).join(''));
 html('#reason',reason());neck()
}
const btn=(id,text,cl='btn',ico='',disable=false)=>`<button data-action="${id}" class="${cl}" ${disable?'disabled':''}>${ico?icon(ico):''}${text}</button>`;
function controls(){
 if(warming())return warmView();
 const stop=mode=='sequence',prompts=['一起弹','逐级听','听进行','听合奏','听题','依次听','依次听','听进行','听题','听合奏','听合奏','听合奏'];
 let act=stop?btn('stop','停止','btn hot','stop'):btn('play',moreJazz()?'一起弹':isQuiz()&&heard?'再听':prompts[L],'btn hot','play');
 let separate=btn('arp','分开弹','btn','arp');
 if(isQuiz())act+=btn('arp','分开听','btn','arp')+(answered?btn('more',q==quiz.length-1?'再来一轮':'下一题','btn solid','next'):'');
 else if(jazz())act+=separate+btn('contrast',moreJazz()?'听变化':['听声部','简繁对比','大小对比'][L-9],'flat','swap');
 else act+=[
   separate+btn('compare','大小对比','flat','swap'),
   btn('scale','听音阶','btn','arp')+btn('arp','分开弹','flat','play'),
   btn('resolve','听两个声部')+btn('arp','分开弹','flat','arp'),
   btn('solo','只听旋律')+btn('measure','听本小节','flat','play'),'',
   separate+btn('bass','只听低音','flat','wave'),separate+btn('focus','听三音与七音','flat','wave'),
   btn('appliedPair','听两个声部')+btn('arp','分开弹','flat','arp')
 ][L];
 html('#actions',act+'<div class="pair">'+btn('guitar','吉他',inst?'':'active')+btn('piano','钢琴',inst?'active':'')+'</div>');
 let heading=['切换和弦','七个调内和弦','选择小节','','','切换转位','比较七和弦','选择小节',''][L],
 hint=['点音符或琴键自由弹奏',key?'G　A　B　C　D　E　F♯':'C　D　E　F　G　A　B','C 大调 · 4/4','点小节换和弦','','斜杠后的字母是低音','听一听三音与七音','C 大调 · 4/4',''][L];
 if(jazz()){heading=moreJazz()?shelfTitle[L-9]:altRoad?'A · 基础版':L==11?'小调 iiø–V–i':'大调 ii–V–I';hint=btn('shelf','爵士和弦表 · 18','flat openShelf','booklist')}
 let chips=list().map((c,i)=>{
   let label=[types[db[c][1]][1].slice(0,-2),roman[i],['I','IV','V⁷',end=='C'?'I':'vi'][i],'首音 '+nameOf(melody[i%4][0]),'',['原位','第一转位','第二转位'][i],types[db[c][1]][1].slice(0,-2),['I',applied?'V⁷/V':'ii⁷','V⁷','I'][i]][L];
   if(jazz()&&(moreJazz()!==(i>=3)))return '';
   if(jazz())label=moreJazz()?types[db[c][1]][1].replace('和弦',''):jazzNames[(altRoad?0:L-9)*3+i]+' · '+types[db[c][1]][1].replace('和弦','');
   if(L==6)label=['大七','属七','小七','半减七','减七','小大七'][i];
   return `<button data-action="pick${i}" class="chip ${pos==i&&c==ch?'active':''}" aria-pressed="${pos==i&&c==ch}"><strong>${c}</strong><span>${label}${([5,6].includes(L)&&visited.has(i)||jazz()&&i<jazzCount&&!altRoad)?' ✓':''}</span><i class="meter"></i></button>`
 }).join('');
 let extra='';
 if(L==0||L==6||jazz()){
   const name=L==0?['大三','小三','挂二','挂四','属七','加九','增三'][pos]:L==6?['大七','属七','小七','半减七与减七','半减七与减七','小大七'][pos]:shelves[L-9][pos];
   extra=btn('explain','听'+(jazz()?' ':'')+name,'tutor','mic');
   if(L==0&&[2,3,5,6].includes(pos))extra+=btn('returnC',pos==5?'挂二和加九对比':ch+' → C','extraBtn','play');
   if(L==6)extra+=btn('extras7','对比半减七与减七','extraBtn','play');
   if(jazz())extra+=btn('rate',jazzSlow?'慢速 · 0.7×':'常速 · 1×',jazzSlow?'active':'')+(moreJazz()?btn('toMain','回到二五一','extraBtn','next'):btn('bassLine','只听低音','extraBtn','wave')+btn('toBonus','加练','extraBtn','next'))
 }
 if(L==1)extra='换调 '+btn('key0','C 大调',!key?'active':'')+btn('key1','G 大调',key?'active':'');
 if(L==2)extra='最后一小节 '+btn('endC','回到 C',end=='C'?'active':'')+btn('endA','转到 Am',end=='Am'?'active':'');
 if(L==7)extra='第二小节 '+btn('version0','调内 Dm7',!applied?'active':'')+btn('version1','副属 D7',applied?'active':'');
 if(L==3){
   extra='第 '+(pos+1)+' 小节 '+scales[0].slice(0,-1).map(c=>btn('set'+c,c,ch==c?'active':'')).join('');
   heading=sets.map((s,i)=>btn('preset'+i,i?'B · 小调色彩':'A · 大调色彩','btn '+(s.join()==bars.join()?'active':''))).join('')
 }
 if(world()==1)extra+=btn('warm','回到热身','tutor','wave');
 if(isQuiz()){
   heading='第 '+(q+1)+' / '+quiz.length+' 题';hint=heard?'本轮答对 '+score+' 题':'点击「听题」开始';
   chips=(L==4?['M','m']:['J','v','n']).map(c=>btn('ans'+c,types[c][1],'chip '+(answered&&!example&&db[quiz[q]][1]==c?'correct':answered&&!example&&answered==c?'wrong':''),'',!!answered||example||!heard)).join('');
   if(answered&&!example)extra=btn('review','听正确答案')+(answered!=kind()?btn('wrong','对比我的选择'):'')
 }
 html('#palette',`<div class="legend between"><div class="flex">${heading}</div><span class="hint">${hint}</span></div><div class="chips">${chips}</div><div id="extra">${extra}</div>`);
}
function render(){
 let old=document.activeElement,action=old?.dataset?.action;
 document.body.classList.toggle('warming',warming());
 document.body.dataset.lesson=L;
 $('.log').hidden=warming();$('#warmCard').hidden=!warming();
 if(warming())warmView();else{topbar();showPitches();side();controls()}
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


// Recording IDs are stable even when a new section is inserted in the lesson.
const topics=[
 ['根音是什么','只有根音和五音','C 大三和弦','半音与降号','Cm 小三和弦','全音与两个三度','Csus2 挂二','Csus4 挂四','Cadd9 加九','Caug 增三','C7 属七到 F','动手把 Cm 变回 C'],
 ['C 大调音阶','第一级 C','第二级 Dm','第七级 B°','读懂罗马数字','全全半全全全半','换到 G 大调'],
 ['主和弦','下属和弦','属七和弦','声部与三全音','解决到 C','阻碍进行到 Am'],
 ['只听旋律','伴奏 A','伴奏 B','一个 E，两种身份','和弦外音','自己换伴奏'],
 ['大三和弦','小三和弦','开始听辨'],
 ['原位','第一转位 C/E','第二转位 C/G','只跟低音走','如何读斜杠'],
 ['Cmaj7 大七','C7 属七','Cm7 小七','三种七和弦对比','半减七与减七','小大七和弦'],
 ['调内进行','把 Dm7 变成 D7','两个半音的走向','副属和弦','V⁷/V 的斜杠'],
 ['大七和弦','属七和弦','小七和弦','开始听辨'],
 ['低音的二五一','Dm7 的三音与七音','G7 留住 F','Cmaj7 留住 B','跟上切分节奏','C6 大六','C6/9 六九','G7sus4 属七挂四'],
 ['Dm9 小九','G13 属十三','Cmaj9 和 Cadd9','两版二五一对比','G9 属九','Dm11 小十一','Cmaj7♯11 大七升十一'],
 ['Dm7♭5 半减七','G7♭9 属七降九','落到 Cm6 小六','大调和小调对比','G7♯9 升九','G7♭5 降五','G7♯5 升五']
];
const jumpCue=()=>L==0?[2,4,6,7,10,8,9][pos]:L==6?[0,1,2,4,4,5][pos]:moreJazz()?firstExtra()+pos-3:jazz()?pos+(L==9?1:0):0;
function cueDialog(){
 const title=titles[L];
 html('#cueTitle',title+' · 选段');
 html('#cueStart',jazz()?'从头听主课':'从头听整课');
 html('#cueList',topics[L].map((name,i)=>`${jazz()&&i==firstExtra()?'<h3>加练 · '+shelfTitle[L-9]+'</h3>':''}<button class="excerpt ${(mode=='guide'?step:jumpCue())==i?'active':''}" data-cue="${i}"><em>${String(i+1).padStart(2,'0')}</em><strong>${name}</strong>${icon('play')}</button>`).join(''));
 openDialog('#cueDlg')
}
let restorePos=null,soloCue=false,altRoad=false;
function restoreView(){
 if(restorePos!=null||altRoad){
  pos=restorePos??pos;restorePos=null;altRoad=false;ch=list()[pos]
 }
}
function guideFrame(i){
 restoreView();
 step=i;solo=false;html('#melody','');progress=null;voices=null;
 if(L==0)setPos([0,0,0,1,0,0,2,3,5,6,4,1][i]);
 if(L==1){key=+(i>=5);setPos([0,0,1,6,0,0,0][i])}
 if(L==2){end=i==5?'Am':'C';setPos(Math.min(2,i))}
 if(L==3){solo=i==0;bars=i==5?backup.slice():sets[i==2?1:0].slice();setPos(i==4?1:0)}
 if(L==4){example=i<2;ch=i<2?['C','Cm'][i]:quiz[q];render()}
 if(L==5)setPos([0,1,2,0,1][i]);
 if(L==6)setPos([0,1,2,0,3,5][i]);
 if(L==7){applied=i>0;setPos([0,1,1,0,1][i])}
 if(L==8){example=i<3;ch=i<3?chord7[i]:quiz[q];render()}
 if(jazz())setPos(i>=firstExtra()?i-firstExtra()+3:L==9?[0,0,1,2,0][i]:[0,1,2,0][i]);
 if(L==0&&i<2){$$('.orb').forEach((el,j)=>{if(j==1||i==0&&j==2){el.classList.add('dim');$('#k'+tones()[j]).classList.remove('chosen')}});html('#skyBadge span',i?'根音与五音 · C　G':'根音 · C')}
}
function previewAt(t,c,ns,label=''){
 at(t,()=>{
   if(restorePos==null)restorePos=pos;
   voices=null;ch=c;
   const ix=list().indexOf(c);pos=ix>=0&&(!jazz()||Math.floor(ix/3)==Math.floor(restorePos/3))?ix:restorePos;
   render();html('#melody',label||c);chord(ns||tones(),.59,1.5)
 })
}
function demo(t,i){
 const later=(f,d=0)=>at(t+d,f),strum=()=>chord();
 if(L==0){
   if(i==0)later(()=>note(60));
   if(i==1)later(()=>chord([60,67]));
   if(i==2||i==3){later(()=>note(i==2?64:63));later(strum,.7)}
   if(i==4)return sequence(t,[0,1],false,1.65);
   if(i==5){
    [0,1].forEach((v,j)=>{later(()=>{setPos(v);html('#melody',v?'3 + 4':'4 + 3')},2.55*j);arp(t+2.55*j,v?[60,63,67]:[60,64,67],.4);later(strum,2.55*j+1.26)});return 5.36
   }
   if(i==6||i==7){
    const idx=i==6?2:3;
    later(()=>{setPos(0);chord()});
    later(()=>{setPos(idx);chord();html('#melody',idx==2?'E → D':'E → F')},1.4);
    later(()=>note(idx==2?62:65,.65,inst,.64),2.72);
    later(()=>{setPos(0);chord();html('#melody',idx==2?'D ↗ E':'F ↘ E')},3.47);return 5.29
   }
   if(i==8){
    later(()=>{setPos(2);chord()});
    later(()=>{voices=[60,67,74];showPitches();html('#melody','D ↑ 八度');chord(voices)},1.5);
    later(()=>{voices=null;setPos(5);html('#melody','加入 E');chord()},3.12);return 5
   }
   if(i==9)return sequence(t,[0,6],false,1.7);
   if(i==10){
    later(()=>{voices=[64,70];showPitches();chord(voices);html('#melody','E · B♭')});
    later(()=>{restorePos=4;ch='F';voices=[65,69];render();chord(voices);html('#melody','F · A')},1.35);
    previewAt(t+2.9,'C7');previewAt(t+4.52,'F',[53,60,65,69]);return 6.23
   }
   return [1.45,1.7,2.25,2.25][i]||.25
 }
 if(L==1){
   if(!i){arp(t,[60,62,64,65,67,69,71,72],.34);return 3.4}
   if(i==4)return sequence(t,[0,1,2,3,4,5,6],false,.96);
   if(i==5){[55,57,59,60,62,64,66,67].forEach((n,j)=>later(()=>{html('#melody',(j?([3,7].includes(j)?'半 · ':'全 · '):'')+nameOf(n));note(n,.75,inst,.56)},j*.57));return 4.9}
   if(i==6){later(strum);return 1.5}
   arp(t,tones(scales[0][[0,0,1,6][i]]),.35);later(strum,1.32);return 2.84
 }
 if(L==2){
   if(i<3){later(()=>chord([[48,55,60,64],[53,57,60,65],[55,59,62,65]][i]));return 2.15}
   if(i==3){motion(t,false);return 3.25}
   if(i==4){motion(t,false);motion(t+3);return 6.15}
   motion(t);return 3.12
 }
 if(L==3){
   if(i<3)return phrase(t,i==0,undefined,.405)+.4;
   if(i==3){[0,1].forEach(j=>later(()=>{bars=sets[j].slice();setPos(0);chord(tones().map(n=>n-12),.5);note(76,.75,1)},1.75*j));return 3.65}
   if(i==4)return phrase(t,false,[1],.74)+.5;
   return .3
 }
 if(L==5||L==6){
   if(i==3)return sequence(t,[0,1,2],false,1.7);
   if(L==5&&i==4)return sequence(t,[0,1,2],true,1.36);
   if(L==6&&i>=4)return sequence(t,i==4?[2,3,4]:[2,5],false,1.85);
   later(()=>note(tones()[L==5?0:i==2?1:3]));later(strum,.8);return 2.55
 }
 if(L==7){
   if(i==0||i==3){let variant=i==3;
    let chords=[[48,55,60,64],[50,57,variant?66:65,72],[43,53,67,71],[48,52,67,72]];
    chords.forEach((ns,j)=>later(()=>{setPos(j);progress=[ac.currentTime,1.48];chord(ns,.56,1.45)},j*1.48));return 6.14}
   if(i==1){later(()=>{applied=false;setPos(1);chord(tones(),.55,1.4)});later(()=>{applied=true;setPos(1);chord()},1.5);return 3.3}
   if(i==4)return sequence(t,[2,1,2],false,1.65);
   applyMotion(t);return 3.18
 }
 if(jazz())return jazzDemo(t,i);
 if(i<(L==4?2:3)){later(strum);return 1.8}return .15
}


const jazzNames=['ii⁷','V⁷','Imaj7','ii⁹','V¹³','Imaj9','iiø7','V7♭9','i (6)'];
const jazzNotes={
 Dm7:'<b>D–F–A–C</b>。C 大调第二级的小七和弦。先单听三音 F 和七音 C。下一个和弦会保留 F。',
 G7:'<b>G–B–D–F</b>。C 大调第五级的属七和弦。C 下行到 B，F 留着。接 Cmaj7 时，B 可以留在原位。',
 Cmaj7:'<b>C–E–G–B</b>。主和弦里多了大七音 B。上一个和弦的 F 走到 E，B 不动，两条线就接起来了。',
 Dm9:'完整拼法 <b>D–F–A–C–E</b>。在 Dm7 上加九音 E。这种四音弹法省去五音 A，留下三音 F 和七音 C。',
 G13:'保留 G7 的三音 <b>B</b> 和七音 <b>F</b>，加十三音 E。这里省去五音和中间的扩展音。E 也是下一和弦的三音。',
 Cmaj9:'完整拼法 <b>C–E–G–B–D</b>，这里省去 G。大七音 B 区别于 Cadd9，九音 D 从前一个和弦的 E 走下来。',
 'Dm7♭5':'<b>D–F–A♭–C</b>。也写作 Dø7。把 Dm7 的五音 A 降半音，七音仍为 C。吉他用食指小横按 1 至 3 弦。',
 'G7♭9':'完整拼法 <b>G–B–D–F–A♭</b>，这里省去 D。半减七中的 A♭ 留下来，成为 G7 的降九音，接着下行到 G。',
 Cm6:'<b>C–E♭–G–A</b>。小三和弦加大六度。这里用小六收尾，也可以试试小大七。和弦符号里的 6 指加六音。',
 Cadd9:'C、E、G 加九音 D，没有七音。与下一组的区别是有没有大七音 B。',
 Cm:'C、E♭、G 构成小三和弦。再加 A，就到了小六和弦。'
};
const guidePairs=[[60,65],[59,65],[59,64]];
const tops=[
 [[57,60,65],[59,62,65],[55,59,64]],
 [[60,65,76],[59,65,76],[59,64,74]],
 [[60,65,68],[59,65,68],[57,60,63,67]]
];
let jazzSlow=false,jazzCount=0;
function jazzTask(){
 const road=jazzRoads[L-9];
 const focus=['听两条声部怎样轮流走半音。','最上方的 E、E、D 藏在哪些和弦里？','留意降九音 A♭ 最后怎样走向 G。'][L-9];
 return '依次点 '+road.map((c,i)=>i==jazzCount?'<b>'+c+'</b>':c).join(' → ')+'。'+focus
}
function markJazz(i){
 if(activity)return;
 if(i==jazzCount)jazzCount++;
 else jazzCount=i==0?1:0;
 if(jazzCount==3)win()
}
function jazzAt(t,road,i,tag,only=null){
 at(t,()=>{
  altRoad=road===0&&L!==9;voices=only;setPos(i);
  html('#melody',tag||'')
 })
}
function guideLines(t,ids=[0,1,2],s=1){
 ids.forEach((i,j)=>{
  const z=t+j*1.74*s;
  jazzAt(z,0,i,['C · F','B · F','B · E'][i],guidePairs[i]);
  at(z,()=>{progress=[ac.currentTime,1.74*s];chord(guidePairs[i],.72,1.59*s)})
 });
 return ids.length*1.74*s+.08
}
function groove(t,road=L-9,k=1){
 // Two bars, 2 + 2 + 4 beats. The bass marks the form. Comp on swung offbeats.
 let b=.63*k;
 [0,2,4].forEach((beat,i)=>{
  const atBeat=t+b*beat,d=i===2?4:2;
  jazzAt(atBeat,road,i,(road===0&&L!==9?'A · ':L!==9?'B · ':'')+(road==2?['iiø','V','i']:['ii','V','I'])[i]);
  at(atBeat,()=>{
   progress=[ac.currentTime,b*d];note([50,43,48][i],.82,inst,1.56*b)
  });
  const ns=tops[road][i];
  at(atBeat+(i==2?.06:.66)*b,()=>chord(ns,.56,b*(i==2?1.9:.79)));
  if(i==2){
   at(atBeat+2*b,()=>note(48,.62,inst,1.7*b));
   at(atBeat+2.66*b,()=>chord(ns,.48,1.29*b))
  }else at(atBeat+1.66*b,()=>chord(ns,.36,.30*b))
 });
 return 8*b+.18
}
function jazzCompare(t,k=1){
 const offset=groove(t,0,k)+.55;
 return offset+groove(t+offset,L-9,k)
}
function jazzDemo(t,i){
 if(i>=firstExtra())return extraDemo(t,i-firstExtra()+3);
 if(L==9){
  if(i==0)return sequence(t,[0,1,2],true,1.36);
  if(i==1){at(t,()=>chord());return 1.72+guideLines(t+1.72,[0])}
  if(i<4)return guideLines(t,[i-2,i-1]);
  return groove(t)
 }
 if(i==3)return jazzCompare(t);
 if(L==10){
   const basic=['Dm7','G7','Cadd9'][i],rich=jazzRoads[1][i];
   const ns=[[50,60,65],[43,59,65],[48,64,74]][i];
   previewAt(t,basic,ns,basic);
   previewAt(t+1.95,rich,[[50,60,65,76],[43,59,65,76],[48,59,64,74]][i],rich);
   return 4.08
 }
 if(i==0){previewAt(t,'Dm7');previewAt(t+1.88,'Dm7♭5');return 3.95}
 if(i==1){
   at(t,()=>{voices=[67,68];showPitches();html('#melody','G · A♭');chord(voices)});
   previewAt(t+1.74,'G7♭9');return 3.72
 }
 at(t,()=>{ch='G7♭9';restorePos=2;pos=1;voices=[59,68];render();chord(voices);html('#melody','B · A♭')});
 at(t+1.48,()=>{ch='Cm';pos=2;voices=[60,67];render();chord(voices);html('#melody','C · G')});
 previewAt(t+3,'Cm');previewAt(t+4.54,'Cm6');return 6.55
}
function jazzAction(a){
 if(a=='rate'){jazzSlow=!jazzSlow;controls();return}
 start('sequence');const k=jazzSlow?1.42:1;
 if(moreJazz()){if(a=='play'){chord();run(1.9)}else run(extraDemo(0,pos,k));return}
 if(a=='play')run(groove(0,L-9,k));
 if(a=='contrast')run(L==9?guideLines(0,undefined,k):jazzCompare(0,k));
}


// The symbol, pitch recipe and guitar shape describe the same sounding set.
// Omitted chord members are spelled out in the notes for the player.
Object.assign(types,{
 M6:[[0,4,7,9],'大六和弦'],six9:[[0,4,9,14],'六九和弦'],Vs:[[0,5,7,10],'属七挂四和弦'],
 V9:[[0,4,10,14],'属九和弦'],m11:[[0,3,5,10],'小十一和弦'],J11:[[0,4,11,18],'大七升十一和弦'],
 Vx9:[[0,4,10,15],'属七升九和弦'],Vb5:[[0,4,6,10],'属七降五和弦'],Vx5:[[0,4,8,10],'属七升五和弦']
});
Object.assign(chordRoles,{
 M6:['根音','三音','五音','六音'],six9:['根音','三音','六音','九音'],Vs:['根音','四音','五音','小七音'],
 V9:['根音','三音','小七音','九音'],m11:['根音','小三音','十一音','小七音'],J11:['根音','三音','大七音','升十一音'],
 Vx9:['根音','三音','小七音','升九音'],Vb5:['根音','三音','降五音','小七音'],Vx5:['根音','三音','升五音','小七音']
});
Object.assign(db,{
 C6:[60,'M6','x35555','-13333'],'C6/9':[60,'six9','x3223x','-3124-'],G7sus4:[55,'Vs','3x0011','3-0011'],
 G9:[55,'V9','3x320x','2-310-'],Dm11:[62,'m11','xx0011','--0011'],'Cmaj7♯11':[60,'J11','x324x2','-214-1'],
 'G7♯9':[55,'Vx9','3x330x','2-340-'],'G7♭5':[55,'Vb5','3x342x','2-341-'],'G7♯5':[55,'Vx5','3x344x','1-234-']
});
const addOns=[['C6','C6/9','G7sus4'],['G9','Dm11','Cmaj7♯11'],['G7♯9','G7♭5','G7♯5']];
const shelves=jazzRoads.map((r,i)=>r.concat(addOns[i]));
const shelfTitle=['六和弦与挂留','九与十一','变化属和弦'];
const moreJazz=()=>jazz()&&pos>=3;
const firstExtra=()=>L==9?5:4;
Object.assign(jazzNotes,{
 C:info.C,
 C6:'在 C 大三和弦上加入 <b>A</b>，大六度离根音 9 个半音。C6 和 Am7 的音名一样，低音和上下文能帮助区分。',
 'C6/9':'完整拼法 <b>C–E–G–A–D</b>，这里省去 G。六音 A 和九音 D 同时出现，没有七音。数字间的斜杠连接两个加音。',
 G7sus4:'在 G7 中把 B 换成 <b>C</b>，F 还在。这就是属七挂四。试弹 G7sus4 → G7 → C，听 C 先降到 B 再回来。',
 G9:'完整拼法 <b>G–B–D–F–A</b>，这里省去 D。和大九和弦的关键区别在七音。属九用小七度，大九用大七度。',
 Dm11:'这里弹 <b>D–F–G–C</b>，省去五音 A 和九音 E。十一音 G 在这组排列中降低了八度。F 与 G 同时出现，区别于挂四。',
 'Cmaj7♯11':'在 Cmaj7 上加入 <b>F♯</b>，这里省去五音 G。升十一音和增四度相差一个八度。大三音 E 和大七音 B 都在。',
 'G7♯9':'普通九音 A 升半音为 <b>A♯</b>，与 B♭ 同键。这里省去五音 D。吉他把 A♯ 和 B 排得很近，试试分开弹。',
 'G7♭5':'<b>G–B–D♭–F</b>。这里降的是五音，三音仍是 B。半减七则用小三音，听感不同。',
 'G7♯5':'<b>G–B–D♯–F</b>。也写作 G+7。D♯ 有向上半音到 E 的倾向，可以用在回 C 之前。'
});
function shelfDialog(){
 html('#shelfBody',jazzRoads.map((road,k)=>`<section>
 <div class="shelfHeading"><span>${String(k+10)} · ${titles[k+9]}</span><span>${shelfTitle[k]}</span></div>
 <div class="shelfRow">${shelves[k].map((c,i)=>`<button class="shelfPick ${c==ch?'on':''}" data-shelf="${k*6+i}"><b>${c}</b><small>${types[db[c][1]][1].replace('和弦','')}</small></button>`).join('')}</div>
 </section>`).join(''));
 openDialog('#shelfDlg')
}
function shelfPick(v){
 unpin();$('#shelfDlg').close();const id=9+Math.floor(v/6);
 if(id!=L)lesson(id,false,true);
 cancel();setPos(v%6);single(()=>chord());
}
function extraDemo(t,idx,k=1){
 const id=(L-9)*3+idx-3;
 const path=[['C','C6'],['C6','C6/9'],['G7sus4','G7','C'],['G7','G9','G13'],['Dm7','Dm11'],['Cmaj7','Cmaj7♯11'],['G9','G7♯9'],['G7','G7♭5'],['G7','G7♯5','C']][id];
 let start=t;
 if(id==5){
  at(t,()=>{html('#melody','F → F♯');note(77,.74,inst,.74*k)});
  at(t+.82*k,()=>note(78,.74,inst,.74*k));start+=1.75*k
 }
 const step=1.78*k;
 path.forEach((c,j)=>previewAt(start+j*step,c));
 return start-t+path.length*step+.12
}


// A separate, optional prelude to each intermediate lesson. No score or locked lessons.
const bridgeLessons=[5,2,3];
const warmTracks=[
 {title:'听高低',notes:[60,72],choices:['左边的 C','右边的 C'],markers:['C','C'],tip:'两个都是 C，隔了一个八度。听完后，点较低的那颗音符。',hint:'越往左，声音越低。注意方向，换个音名也一样。',ok:'找到了！两个 C 相隔 12 个半音，也就是一个八度。',bad:'这是右边较高的 C。再试试左边那一个，听听差别。'},
 {title:'跟着弹',notes:[60,64,67],choices:['C','E','G'],markers:['C','E','G'],tip:'从左到右，跟着金色的圈点 C、E、G。最后听它们一起响。',hint:'先点左边的 C，再点 E，最后点 G。也可以弹下面的琴键。',ok:'你刚刚把 C、E、G 一个个弹了出来。这三个音一起响，就是 C 大三和弦。'},
 {title:'换个低音',notes:[64,67,72],choices:['E','G','C'],markers:['E','G','C'],tip:'音名还是 C、E、G。把 C 搬到最上面，试着点出现在的最低音。',hint:'最左边的音最低。听完以后，先找 E 的位置。',ok:'最低音变成了 E，根音依然是 C。把它写成 C/E，读斜杠右边就能找到低音。',bad:'这个音还在 E 上面。往琴键的左边找一找，再试一次。'},
 {title:'听结尾',notes:[60,64,67],choices:['A · 第一句','B · 第二句'],markers:['A','B'],tip:'先听一下 C，再听 A 和 B。哪一句结尾和最开始的 C 一样？',hint:'A 结束时最低音是 A，B 结束时回到了 C。试试单独比较两个落点。',ok:'第二句回到了 C。第一句拐到 Am。接下来把开头拉长，留意同样的两种结尾。',bad:'第一句落在 Am，和 C 共有两个音，确实很像。再听听第二句的低音。'},
 {title:'给 E 配伴奏',notes:[64],choices:['选 C','选 Am'],markers:['C','Am'],tip:'听两种搭配。E 在 C、Am 里都能找到。挑一个喜欢的开头，让它进入下一关。',hint:'两个答案都可以。C 里有 C、E、G，Am 里有 A、C、E。你更喜欢哪一个？'}
];
let warm=null;
const warming=()=>warm!==null;
const wInfo=()=>warmTracks[warm.id];
const wTrack=()=>bridgeLessons.indexOf(L)+12;
const wStage=()=>L==5?warm.id:0;
const wNs=()=>warm.frame||wInfo().notes;
function warmBegin(stage=0){
 cancel();hinting=false;activity=false;visited.clear();
 warm={id:L==5?stage:L==2?3:4,count:0,choice:-1,ok:false,feedback:'',frame:null,label:'',heard:false};
 render()
}
function warmLeave(){
 unpin();
 if(!saveData.warm.includes(L))saveData.warm.push(L);
 let preferred=L==3&&warm.ok?warm.choice:null;
 warm=null;lesson(L,false,true);
 if(preferred!==null){
  bars[0]=preferred?'Am':'C';saveData.custom=bars.slice();persist();setPos(0)
 }
}
function warmHeader(){
 const w=wInfo(),isPlaying=mode=='warm',num=L==5?' · '+(warm.id+1)+'/3':'';
 $('#dialogue').classList.toggle('won',warm.ok);
 html('#missionLabel',warm.ok?'做到了':'关前热身');
 $('#missionIcon').style.backgroundImage='url('+pixelArt.icon(warm.ok?'shell':'note')+')';
 html('#partner','浪团'+num+' · '+w.title);
 html('#lessonPlay',icon(isPlaying&&!paused?'pause':'play')+(isPlaying?(paused?'继续':'暂停'):'听讲解'));
 $('#steps').hidden=true;
 html('#caption',hinting?w.hint:isPlaying&&!warm.label?narration[wTrack()][wStage()][0]:warm.feedback||w.tip);
 html('#next',(warm.ok&&warm.id>=2?'进本关':'跳过热身')+icon('next'))
}
function warmSide(){
 const w=wInfo();
 const label=warm.id==3?['第一句','第二句']:warm.id==4?['亮一点','柔一点']:w.markers;
 const content=[
 ['同名，声音有高低','从一个 C 走到下一个 C。音名相同，左边低，右边高。','低音是这一次实际响起的音中最低的那个。'],
 ['一个个弹，再一起弹','C 在下面垫底，E 在中间，G 在上面。音名和颜色可以帮你找到下一步。','可以重复练。没有倒计时，点错也不用从头来。'],
 ['三个音，换个顺序','原来从低到高是 C、E、G。把 C 搬高一个八度，听见的还是这三个音。','和弦叫什么，由根音决定。最下面弹哪个音，可以另外选。'],
 ['先记住家的声音','把每一句的最后一个和弦，和示范最开始听到的声音比较。','分别点「听 A」「听 B」重听。这里只练最后一步。'],
 ['一条旋律，两种伴奏','注意最上面的 E 不动。下面的和弦换了，旋律听起来会有不同的感觉。','想换个答案也可以。进入本关时只会更新你选的第一小节。']
 ][warm.id];
 const trail=L==5?warmTracks.slice(0,3).map((t,i)=>`<button class="wTrail ${warm.id==i?'here':''}" data-action="ws${i}"><em>${warm.id>i||warm.id==i&&warm.ok?'✓':i+1}</em>${t.title}</button>`).join(''):'';
 html('#warmCard',`<div class="book">${tile('shell')}<h2>${content[0]}</h2></div><p>${content[1]}</p>
 <div class="wDiagram">${w.markers.map((m,i)=>`<button data-action="wa${i}" class="wNote ${(warm.id==1?i<warm.count:i==warm.choice)?'lit':''}" style="--c:${colors[i]}"><b>${m}</b><small>${warm.id<3?(warm.id==0?(i?'高':'低'):(['最低','中间','最高'][i])):label[i]}</small></button>`).join('<i></i>')}</div>
 <p class="wTip">${content[2]}</p>${trail?'<div class="wTrailRow">'+trail+'</div>':''}`)
}
function warmView(){
 const w=wInfo(),isPlaying=mode=='warm',next=warm.id<2?'下一步':'进入本关';
 warmHeader();showPitches();warmSide();
 html('#actions',(isPlaying?btn('wsilence','停止示范','btn hot','stop'):btn('wplay',warm.heard?'再听示范':'听示范','btn hot','play'))+
 (warm.id>=3?[0,1].map(i=>btn('whear'+i,'听 '+(warm.id==3?'AB'[i]:w.markers[i]))).join(''):btn('wslow','慢速示范','btn','wave'))+
 (warm.ok?btn('wgo',next,'btn solid wGo','next'):''));
 const state=warm.ok?'完成 ✓':warm.id==1?'已弹 '+warm.count+' / 3':'不限次数';
 html('#palette',`<div class="between legend"><span>${w.title}${warm.id==1&&!warm.ok?' · 现在弹 '+w.choices[warm.count]:''}</span><span class="hint">${state}</span></div><div class="chips">${w.choices.map((v,i)=>btn('wa'+i,(warm.id==1&&i<warm.count?'✓ ':'')+v,'chip '+((warm.id==1?i==warm.count:i==warm.choice)?'active':''))).join('')}</div>`);
 if(warm.id==1&&!warm.ok&&!isPlaying)$('#o'+warm.count)?.classList.add('targetNote')
}
function wFrame(ns,tag){
 warm.frame=ns;warm.label=tag;showPitches();html('#melody',tag)
}
function wPlay(t,slow=1,part=-1){
 const seq=(s,ns,tag,withE=false)=>at(t+slow*s,()=>{
  wFrame(ns,tag);
  if(ns.length==1)note(ns[0],.82,inst,slow*.9);
  else chord(ns,.54,slow*1.26);
  if(withE)note(76,.82,1,1.75)
 });
 const id=warm.id;
 if(!id){
  [72,60].forEach((n,i)=>at(t+i*1.15*slow,()=>{wFrame(null,'第 '+(i+1)+' 声');note(n,.8,inst,1.07*slow)}));
  return 2.55*slow
 }
 if(id==1){
  [60,64,67].forEach((n,i)=>at(t+i*.9*slow,()=>{wFrame(null,nameOf(n));note(n,.78,inst,.86*slow)}));
  seq(2.9,[60,64,67],'一起弹');return 4.49*slow
 }
 if(id==2){
  seq(0,[60,64,67],'搬动前');seq(1.7,[64,67,72],'搬动后');
  at(t+slow*3.2,()=>{wFrame(null,'找最低音');note(64)});return 4.47*slow
 }
 if(id==3){
  if(part<0)seq(0,[60,64,67],'记住 C');
  let s=part<0?1.88:0;
  for(let i of (part<0?[0,1]:[part])){
   seq(s,[55,59,62,65],i?'B · 开头':'A · 开头');seq(s+1.39,i?[60,64,67]:[57,60,64],i?'B · 结尾':'A · 结尾');s+=3.24
  }
  return s*slow
 }
 if(part<0)seq(0,[76],'旋律 E');
 let s=part<0?1.35:0;
 for(let i of (part<0?[0,1]:[part])){
   seq(s,i?[57,60,64]:[60,64,67],i?'Am + E':'C + E',true);s+=2.23
 }
 return s*slow
}
async function warmDemo(talk=false,slow=1,part=-1){
 start('warm');const now=token,l=wTrack(),i=wStage(),id=l+'-'+i;
 warm.heard=true;let t=0;
 if(talk){
  try{await loadClip(l,i)}catch{if(now==token)html('#err','暂时无法载入语音，示范仍可播放。')}
  if(token!=now)return;
  if(voice&&decoded[id]){say(id);t=decoded[id].duration+.13}
 }
 run(t+wPlay(t,slow,part))
}
function wSelect(i){
 start();const id=warm.id,w=wInfo();
 warm.choice=i;
 if(id<3){
  const n=w.notes[i];if(n!=null)note(n);
  if(id==1){
   if(warm.ok){warm.ok=false;warm.count=0}
   if(i==warm.count){warm.count++;warm.feedback='对了！接着点 '+(w.choices[warm.count]||'')+'。'}
   else warm.feedback='先找 '+w.choices[warm.count]+'，跟着金色的圈继续就好。';
   warm.ok=warm.count==3;
   if(warm.ok){warm.feedback=w.ok;at(.68,()=>chord(w.notes))}
  }else{warm.ok=i===0;warm.feedback=warm.ok?w.ok:w.bad}
  render();if(n!=null)glow(n);run(id==1&&warm.ok?2.39:1.42);return
 }
 if(id==3){warm.ok=i==1;warm.feedback=warm.ok?w.ok:w.bad}
 if(id==4){warm.ok=true;warm.feedback=i?'你选了 Am。E 在这里是五音。下一关的第一小节会用这个和弦。':'你选了 C。E 在这里是三音。下一关的第一小节会用这个和弦。'}
 render();run(wPlay(0,1,i))
}
function wKey(m){
 const i=wInfo().notes.indexOf(m);
 if(warm.id<3&&i>=0){wSelect(i);return}
 single(()=>{note(m);if(warm.id<3&&!warm.ok){warm.feedback='你弹了 '+nameOf(m)+'。试试上方彩色圆球对应的琴键。';warmHeader()}})
}
function warmAction(a){
 if(a=='wplay'||a=='wslow')warmDemo(false,a=='wslow'?1.42:1);
 else if(a=='wsilence'){cancel();render()}
 else if(a=='wgo'){if(warm.id<2)warmBegin(warm.id+1);else warmLeave()}
 else if(a.startsWith('whear'))warmDemo(false,1,+a.slice(-1));
 else if(a.startsWith('wa'))wSelect(+a.slice(-1));
 else if(a.startsWith('ws'))warmBegin(+a.slice(-1))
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
function unpin(){
 if(location.hash)try{history.replaceState(history.state,'',location.href.split('#')[0])}catch{}
}
function lesson(n,scroll=true,skip=false){
 if(scroll)unpin();
 cancel();clearTimeout(prizeTimer);html('#particles','');html('#err','');
 warm=null;L=n;jazzCount=0;applied=false;visited.clear();hinting=false;key=pos=0;step=-1;activity=done=false;end='C';bars=saveData.custom.slice();
 if(isQuiz())newQuiz();else ch=list()[0];
 route();
 if(!skip&&bridgeLessons.includes(L)&&!saveData.warm.includes(L)&&!won(L))warmBegin();
 else render();
 persist();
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
 if(jazz()&&i<3)markJazz(i);
 if((L==5&&i>0)||L==6&&i<3){visited.add(i);if(visited.size==(L==5?2:3))win()}
}
function choose(i){
 if(L==0&&pos!=i)unpin();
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
 if(warming()){warmAction(a);return}
 if(a=='warm'){warmBegin();return}
 if(a=='shelf'){shelfDialog();return}
 if(a=='toMain'||a=='toBonus'){cancel();setPos(a=='toMain'?0:3);return}
 if(a=='explain'){if(altRoad||restorePos!==null){cancel();render()}guide(jumpCue(),true);return}
 if(a=='returnC'||a=='extras7'){
   start('sequence');run(sequence(0,a=='extras7'?[2,3,4]:pos==5?[2,5]:[pos,0],false,1.7));return
 }
 if(jazz()&&['rate','contrast','play'].includes(a)){jazzAction(a);return}
 if(jazz()&&a=='bassLine'){start('sequence');run(sequence(0,[0,1,2],true,jazzSlow?1.85:1.3));return}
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
let cueHome=null;
async function guide(from=0,only=false){
 if(warming())return warmDemo(true);
 soloCue=only;
 start('guide');if(L==3)backup=bars.slice();let now=token,l=L,was=pos;guideFrame(from);
 cueHome=L==6&&from==4&&[3,4].includes(was)?{pos:was,ch:list()[was]}:{pos,ch};
 const cues=narration[l];html('#err','');
 const limit=only?from+1:jazz()&&from<firstExtra()?firstExtra():cues.length;
 const cached=cues.slice(from,limit).map((v,j)=>loadClip(l,from+j).catch(()=>false));
 await cached[0];
 if(now!=token)return;
 if(!decoded[l+'-'+from])html('#err','本段旁白未能载入，字幕和示范仍可使用。');
 let t=0;
 for(let i=from;i<limit;i++){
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
 if(d.shelf!=null){shelfPick(+d.shelf);return}
 if(d.cue!=null){$('#cueDlg').close();guide(+d.cue,true);return}
 if(warming()&&d.n!=null){wKey(wNs()[+d.n]);return}
 if(warming()&&d.midi){wKey(+d.midi);return}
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
$('#steps').onclick=cueDialog;
$('#cueStart').onclick=()=>{$('#cueDlg').close();guide()};
$('#next').onclick=()=>{if(warming())warmLeave();else if(mode=='guide'){cancel();render()}else if(index()==questOrder.length-1)mapDialog();else lesson(questOrder[index()+1])};
$('#lessonPlay').onclick=()=>['guide','warm'].includes(mode)?pauseGuide():moreJazz()?guide(jumpCue(),true):guide();
$('#record').onclick=()=>single(()=>chord());
$('#strum').onclick=()=>{
 if(hide())return;
 const frets=strings.map((_,i)=>strNote(i));start('sequence');
 for(let i=5;i>=0;i--)if(Number.isFinite(frets[i]))at((5-i)*.055,()=>note(frets[i],.56,0,2,i));
 run(2.05)
};
$$('[data-icon]').forEach(e=>e.style.backgroundImage='url('+pixelArt.icon(e.dataset.icon)+')');
html('#worlds',levelNames.map((s,i)=>`<button data-world="${i}" aria-label="${s} · ${worldNames[i]}">${tile(['leaf','shell','star','vinyl'][i])}${s}</button>`).join(''));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&['guide','warm'].includes(mode)){if(!paused)pauseGuide()}else if(document.hidden&&mode){cancel();render()}});
function openRoute(){
 const routes={sus2:[0,2],sus4:[0,3],add9:[0,5],bridge:[5],jazz:[9],jazz9:[10],minor:[11],seven:[6],major:[1],dominant:[7]};
 const dest=routes[location.hash.slice(1)];
 if(!Array.isArray(dest)){lesson(saveData.recent,false);return}
 lesson(dest[0],false,true);
 if(dest[1]!=null)setPos(dest[1]);
 if(location.hash=='#bridge')warmBegin()
}
prefs();keys();openRoute();
window.addEventListener('hashchange',openRoute);
