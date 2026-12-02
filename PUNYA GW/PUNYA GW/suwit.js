var tanya = true;
while ( tanya ) {
// menagkap pilihan player
var p = prompt('pilih : gajah, semut, orang');

// menangkap pilihan computer
// membangkitkan bilangan random
var comp = Math.random();

if ( comp < 0.34 ) {
    comp = 'gajah';
} else if ( comp >= 0.34 && comp < 0.67 ) {
    comp = 'orang';
} else {
    comp +'semut';
}
console.log(comp)

var hasil = '';
// mennetukan hasil
if ( p == comp ) {
    hasil = 'SERI';
} else if ( p == 'gajah') {
    if ( comp == 'orang') {
    hasil = 'menang';
    } else {
        hasil = 'kalah';
    }
} else if ( p == 'orang' ) {
    if ( comp == 'semut' ) {
        hasil = 'menang';
    } else {
        hasil = 'kalah';
    }
} else if ( p == 'semut') {
    hasil = ( comp == 'orang' ) ? 'kalah' : 'menang';
}else {
    hasil = 'wrong text';
}

// tampilkan hasil
alert ('kamu memilih : ' + p + ' dan komputer memilih : ' + comp + '\nMaka hasilnya : kamu ' + hasil);

tanya = confirm('lagi?');
}

alert('terima kasih sudah bermain');