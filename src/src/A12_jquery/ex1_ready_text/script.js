// Mengubah teks saat DOM siap.
$(function(){
  const p = $('<p></p>');
  p.text('DOM siap – teks diubah dengan jQuery .text()');
  $('#app').append(p);
});
