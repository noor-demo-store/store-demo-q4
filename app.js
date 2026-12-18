(function(){
  var PER=36, COLS=6, ROWS=6, FW=400, FH=711;
  var img=new Image(), ready=false;
  var canvas=document.getElementById('tt');
  var idx=0, vel=0.25, dragging=false, lastX=0, spin=0;

  img.onload=function(){ready=true;draw();};
  img.src='sheet.jpg';

  function draw(){
    if(!ready) return;
    var dpr=Math.min(devicePixelRatio||1,2);
    var w=canvas.clientWidth||1, h=canvas.clientHeight||1;
    if(canvas.width!==Math.round(w*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    var ctx=canvas.getContext('2d');
    var k=((Math.round(idx)%PER)+PER)%PER;
    var sx=(k%COLS)*FW, sy=Math.floor(k/COLS)*FH;
    var s=Math.max(canvas.width/FW, canvas.height/FH);
    var dw=FW*s, dh=FH*s;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(img,sx,sy,FW,FH,(canvas.width-dw)/2,(canvas.height-dh)/2,dw,dh);
  }

  (function loop(){
    if(!dragging){ idx+=vel; draw(); }
    requestAnimationFrame(loop);
  })();

  canvas.addEventListener('pointerdown',function(e){dragging=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',function(e){
    if(!dragging) return;
    var dx=e.clientX-lastX; lastX=e.clientX; idx+=dx/9; draw();
  });
  canvas.addEventListener('pointerup',function(){dragging=false;});
  canvas.addEventListener('pointercancel',function(){dragging=false;});
  addEventListener('resize',draw);

  var SIZES=[{id:'30',label:'30 ml',price:48},{id:'50',label:'50 ml',price:56},{id:'100',label:'100 ml',price:78}];
  var state={size:'50', qty:1};
  var sizesEl=document.getElementById('sizes');
  SIZES.forEach(function(s){
    var b=document.createElement('button');
    b.className='chip'+(s.id===state.size?' on':'');
    b.textContent=s.label; b.dataset.id=s.id;
    b.onclick=function(){state.size=s.id;
      [].forEach.call(sizesEl.children,function(c){c.classList.toggle('on',c.dataset.id===s.id);});
      render();};
    sizesEl.appendChild(b);
  });
  function price(){var s=SIZES.filter(function(x){return x.id===state.size})[0];return s.price*state.qty;}
  function render(){
    document.getElementById('qty').textContent=state.qty;
    document.getElementById('total').textContent='$'+price().toFixed(2);
    var label=SIZES.filter(function(x){return x.id===state.size})[0].label;
    var msg='Hello NOOR, I would like to order:\n\n• Aurora — Eau de parfum, '+label+' × '+state.qty+
      '\nTotal: $'+price().toFixed(2)+'\n\n(sent from the demo store)';
    document.getElementById('wa').href='https://wa.me/201092869837?text='+encodeURIComponent(msg);
  }
  document.getElementById('minus').onclick=function(){state.qty=Math.max(1,state.qty-1);render();};
  document.getElementById('plus').onclick=function(){state.qty=Math.min(20,state.qty+1);render();};
  render();
})();
