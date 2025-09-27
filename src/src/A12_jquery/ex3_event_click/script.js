// Menangani klik dengan jQuery .on().
$(function(){
  const btn = $('<button>Tombol</button>');
  const out = $('<div id="out"></div>');
  $('#app').append(btn);
  $('#app').append(out);
  btn.on('click', function(){
    out.text('Diklik pada ' + new Date().toLocaleTimeString());
  });
});
