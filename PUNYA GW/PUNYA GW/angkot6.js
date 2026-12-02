var jumlahAngkot = 10;
var jumlahAngkotBeroprasi = 6;
for (var namaAngkot = 1; namaAngkot <= jumlahAngkot; namaAngkot++ ) {
    if ( namaAngkot <= 6 && namaAngkot !== 5 ) {
        console.log('Angkot No. ' + namaAngkot + ' Beroprasi Dengan Baik');
    } else if( namaAngkot === 8 || namaAngkot === 10 || namaAngkot === 5 ) {
        console.log('Angkot No. ' + namaAngkot + ' Sedang Lembur');
    } else {
        console.log('Angkot No. ' + namaAngkot + ' Tidak Beroprasi Dengan Baik');
    }

}