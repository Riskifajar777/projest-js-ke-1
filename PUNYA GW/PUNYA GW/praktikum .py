jumlahBarang = int(input("Masukkan jumlah barang: "))

subtotal = 0
i = 0
adaNegatif = False                      

while i < jumlahBarang and not adaNegatif:
    hargaBarang = float(input(f"Masukkan harga barang ke-{i + 1}: "))
    if hargaBarang >= 0:
        subtotal = subtotal + hargaBarang
    else:
        print("Harga barang tidak boleh negatif")
        adaNegatif = True
    i = i + 1

if subtotal >= 100000:
    diskon = subtotal * 10 / 100
else:
    diskon = 0

total = subtotal - diskon

print("Subtotal : ", subtotal)
print("Diskon   : ", diskon)
print("Total    : ", total)
