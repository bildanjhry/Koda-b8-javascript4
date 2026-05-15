# Penjelasan

## Penerapan konsep callbak pada program hitung luas dan keliling

#### Catatan ini dibuat untuk menjelaskan proses dari callback function yang diterapkan pada program hitung luas dan keliling sebuah lingkaran.

#### Proses ini berjalan sama untuk function hitungKeliling() maupun hitungLuas().

Program dimulai dari function hitungLuas(r, validateR, calculateL) yang menerima parameter jari-jari(r), function validasi r dan function kalkulasi luas yang hasilnya akan di-assign ke sebuah variable yang lalu dikirimkan ke function printing(..).

Proses selanjutnya dilakukan pada function calkulateL(...) yang merupakan function callback dan dimana function ini dipanggil di hitungLuas(...). Didalam calkulateL dilakukan pemanggilan 2 function, 1 function callback yaitu validateR(r) yang memvalidasi bahwa input r harus bertipe data number dan tidak boleh kosong (0).

Function berikutnya ialah checkPI(newR) yang mana function ini menerima hasil dari validasi function validateR(r). Didalam checkPi(newR) terdapat program untuk menentuan nilai PI yang tepat berdasarkan nilai jari-jari. Setelah nilai r dan PI telah valid maka program dilanjutkan dengan proses pengkalkulasian mencari luas dan hasilnya akan dikembalikan ke function hitungLuas dan siap untuk ditampilkan di printing(...).
