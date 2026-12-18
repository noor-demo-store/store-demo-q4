(function(){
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
