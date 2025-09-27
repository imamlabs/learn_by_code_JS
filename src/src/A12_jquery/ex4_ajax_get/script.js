// Mengambil konten teks via $.get() ke file lokal.
$(function(){
  const out = $('<pre id="out"></pre>');
  $('#app').append(out);
  $.get('data.txt', function(data){
    out.text(data);
  });
});
