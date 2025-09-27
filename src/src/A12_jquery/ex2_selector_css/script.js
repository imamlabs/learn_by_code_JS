// Memilih elemen CSS dan mengubah gaya.
$(function(){
  const box = $('<div class="box">kotak</div>');
  $('#app').append(box);
  $('.box').css('padding', '8px');
  $('.box').css('background', '#e2e8f0');
});
