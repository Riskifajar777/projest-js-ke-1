var tanya = true;
while (tanya) {

var p = prompt('masukkan angka antara 1-8');
var comp = Math.random();

if ( comp < 0.34 ) {
    comp = 1;
} else if ( comp >= 0.34 && comp < 0.67 ) {
    comp = 2;
} else if ( comp >= 0.67 && comp < 1 ) {
    comp = 3;
} else if ( comp >= 1 && comp < 1.34 ) {
    comp = 4;
} else if ( comp >= 1.34 && comp < 1.67 ) {
    comp = 5;
} else if ( comp >= 1.67 && comp < 2 ) {
    comp = 6;
}else if ( comp >= 2 && comp < 2.34 ) {
    comp = 7;
}else if ( comp >= 2.34 && comp < 2.67 ) {
} if ( p < 8) {

} else {
    alert('anda memasukkan angka lebih dari 7');
}
alert('komputer memasukkan angka ' + comp );

if ( p == comp ) {
    alert('jawabanmu sama');
} else {
    alert('jawabanmu tidak sama')
}

tanya = confirm('lagi?');
}


alert('makasih ws main')

