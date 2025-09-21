const img = document.getElementById("gambar")
const atas = document.getElementById("atas")
const bawah = document.getElementById("bawah")
const ctn = document.getElementById("content")
const musik = document.getElementById("musik")
const ucapan = document.getElementById("ucapan")
const btn = document.getElementById("btn")
const btn_2 = document.getElementById("btn_2")
const btn_3 = document.getElementById("btn_3")
const pesan = document.getElementById("link")
const kotak_pesan = document.getElementById("kotak-pesan")
const nm = document.getElementById("nama")
const nm_2 = document.getElementById("nama2")

// edit data diri kalian di sini harus ada +62 diawal nomornya sebagain ganti 0, misal +62818....
const nomor_hp_yang_ngirim = "+6281999516708"
const nama_yang_ngirim = "PACAR"

// nama 
const nama = "Inda Nuriana"

// yang ini biarin aja
let n = 0
const link_wa = `https://api.whatsapp.com/send?text=Aku udah terima ucapannya, makasih 😊 ya ${nama_yang_ngirim}&phone=${nomor_hp_yang_ngirim}`
nm.textContent = nama
nm_2.textContent = nama_yang_ngirim

// kata katanya tapi perhatiin tanda `` nya biar enggak eror
const kata = [
  `Selamat ulang tahun ${nama} cantik, 🎂 Maaf telat ngucapinnya yaaa soalnya lagi banyak kerjaan. tau sendiri kan gimana kerjaan ku ehehehehehehe 🙃`,
  `Jaga kesehatannyaaa yaaa, jadi manusia yang di umur seperti sekarang harus selalu kuat dan sehat. gausah kebanyakan OVT  🙃`,
  `Selalu sehat dan kuat dalam keadaan apapun karena sudah banyak yang dilewatin sampai saat ini, jadi jangan terlalu mikirin kalau banyak beban di kepala. semuanya bakalan selesai dan baik-baik saja `,
  `mau kasih hadiah (boleh request apapun) dan ini ada kue dikit, tapi kuenya online jadi aku kasih kue lewat sini. Jangan lupa di makan 🍰 nya, walau virtual hehe`,
  `semoga lancar semua urusannya dan semoga kita bisa wisuda sesegera mungkin, Happy Birthday ${nama} cantik, lop sekebon 🙌✨`
]

function gantiGambar(a) {
  atas.style.height = "40%"
  bawah.style.height = "60%"
  btn.style.display = "none"
  btn_2.style.bottom = "10px"
  btn_2.style.left = "10px"
  btn_2.style.width = "30%"
  btn.textContent = "next"
  ctn.style.backgroundColor = "rgba(255,255,255, .1"
  setTimeout(()=> {
    img.src = "kue_2.png"
  }, 100)
  ucapanCetak()
}

function musikPlay() {
  musik.play()
  musik.loop = true

}

function exit() {
  kotak_pesan.style.display = "none"
  musikPlay()
  fullLayar()
}

function ucapanCetak() {
  ucapan.textContent = kata[n]
  btn_2.textContent = "next"
  if (n == 3) {
    btn_3.style.width = "50%"
    btn_3.style.bottom = "20px"
    btn_3.style.display = "block"
    btn_3.textContent = "makan"
    btn_2.style.display = "none"
  } else if (n > kata.length - 1) {
    btn_2.style.display = "none"
    pesan.style.display = "block"
    ucapan.style.display = "none"
    atas.style.height = "70%"
    bawah.style.height = "30%"
    ctn.style.height = "320px"
    atas.style.height = "0"
    bawah.style.height = "100%"
    ctn.style.height = "200px"
    pesan.setAttribute("href", link_wa)
  }
  
  if(n == kata.length - 1){
    atas.style.height = "0"
    bawah.style.height = "100%"
    img.style.display = "none"
    ctn.style.height = "200px"
  }
  n++
}
function hapusKue(){
  btn_2.style.display = "block"
  btn_2.textContent = "Udah 😁"
  btn_3.style.display = "none"
  img.src = "love.gif"
  img.style.width = "200px"
}
function fullLayar() {
			var elem = document.documentElement;

			if (elem.requestFullscreen) {
				elem.requestFullscreen();
			} else if (elem.webkitRequestFullscreen) {
				/* Safari */
				elem.webkitRequestFullscreen();
			} else if (elem.msRequestFullscreen) {
				/* IE11 */
				elem.msRequestFullscreen();
			}

		}