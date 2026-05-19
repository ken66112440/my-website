export const sampleMovies = [
  {
    id: 1,
    title: "Alice in Borderland",
    year: 2025,
    poster: new URL("../assets/Alice in Borderland.jpg", import.meta.url).href,
    video: new URL("../assets/AIB.mp4", import.meta.url).href,
    duration: "3SS 22ตอน",
    rating: "7.7",
    genre: "Thriller",
    desc: "เมื่อหนุ่มติดเกมที่ไร้เป้าหมายในโตเกียวถูกฉุดดึงเข้ามาในเกมเอาชีวิตรอด ที่มีฉากหลังเป็นดินแดนรกร้างในโลกคู่ขนาน เขาจึงต้องใช้ทักษะที่มีเพื่อ เอาชนะ... หรือสู้ให้ตายไปข้าง"
  },
  {
    id: 2,
    title: "All Quiet On The Western Front",
    year: 2022,
    poster: new URL("../assets/Drama.png", import.meta.url).href,
    video: new URL("../assets/All Quiet On The Western Front.mp4", import.meta.url).href,
    duration: "2h 28m",
    rating: "7.8",
    genre: "Sci-Fi",
    desc: "พอล หนุ่มคะนองวัย 17 เข้าร่วมแนวรบตะวันตกในสงครามโลกครั้งที่หนึ่ง แต่ไม่นานความตื่นเต้นก็มลายหาย เมื่อต้องเผชิญความจริงอันโหดร้ายในสนามเพลาะ."
  },
  {
    id: 3,
    title: "The Midnight Sky",
    year: 2020,
    poster: new URL("../assets/Sci-fi.png", import.meta.url).href,
    video: new URL("../assets/The Midnight Sky.mp4", import.meta.url).href,
    duration: "1h 58m",
    rating: "5.7",
    genre: "Adventure",
    desc: "หลังจากโลกประสบภัยพิบัติครั้งใหญ่ นักวิทยาศาสตร์ที่อยู่ตัวคนเดียวในแถบขั้วโลกเหนือต้องรีบหาทางแจ้งเตือนทีมนักบินอวกาศที่กำลังเดินทางกลับมายังโลก."
  },
  {
    id: 4,
    title: "Sea Beast",
    year: 2022,
    poster: new URL("../assets/Adven.png", import.meta.url).href,
    video: new URL("../assets/Sea Beast.mp4", import.meta.url).href,
    duration: "1h 59m",
    rating: "7.0",
    genre: "Drama",
    desc: "เมื่อสาวน้อยคนหนึ่งแอบขึ้นไปบนเรือของนักล่าอสูรท้องทะเลเจ้าตำนาน คณะผู้ร่วมทางจึงพากันออกผจญภัยครั้งยิ่งใหญ่สู่น่านน้ำที่ยังไร้ผู้พิชิต และจารึกหน้าประวัติศาสตร์บทใหม่."
  },
  {
    id: 5,
    title: "Stranger Things",
    year: "2016-2025",
    poster: new URL("../assets/Stranger Things.jpg", import.meta.url).href,
    video: new URL("../assets/ST.mp4", import.meta.url).href,
    duration: "5SS 42ตอน",
    rating: "8.6",
    genre: "Sci-Fi",
    desc: "กลุ่มเด็กวัยรุ่นในเมืองเล็กต้องเผชิญภัยเหนือธรรมชาติเมื่อเพื่อนคนหนึ่งหายตัวไป และความลับจากมิติกลับมาท้าทายชีวิตของพวกเขา."
  },
  {
    id: 6,
    title: "The Witcher",
    year: "2019-2025",
    poster: new URL("../assets/The Witcher.jpg", import.meta.url).href,
    video: new URL("../assets/The-Witcher.mp4", import.meta.url).href,
    duration: "4SS 32ตอน",
    rating: "5.4",
    genre: "Fantasy-Drama",
    desc: "นักล่าค่าหัวผู้มีกำเนิดพิเศษเดินทางผ่านโลกแฟนตาซีเพื่อป้องกันมนุษย์จากมอนสเตอร์ พร้อมพบชะตากรรมที่เชื่อมโยงกับราชินี."
  },
  {
    id: 7,
    title: "Black Mirror",
    year: "2011-2025",
    poster: new URL("../assets/Black-Mirror.jpg", import.meta.url).href,
    video: new URL("../assets/Black-Mirror.mp4", import.meta.url).href,
    duration: "7SS 33ตอน",
    rating: "8.6",
    genre: "Sci-Fi",
    desc: "เรื่องราวสะท้อนสังคมในโลกดิจิทัลที่มืดมน แต่ละตอนนำเสนออนาคตใกล้ตัวที่ความก้าวหน้าจะย้อนกลับมาท้าทายมนุษยชาติ."
  },
  {
    id: 8,
    title: "Lupin",
    year: 2021,
    poster: new URL("../assets/lupin-poster.webp", import.meta.url).href,
    video: new URL("../assets/Lupin.mp4", import.meta.url).href,
    duration: "3SS 17ตอน",
    rating: "-",
    genre: "Thriller",
    desc: "โจรผู้วางแผนลวงโลกใช้กลเม็ดความคิดสร้างสรรค์เพื่อแก้แค้นให้พ่อและเปิดโปงความไม่เป็นธรรมในสังคม."
  }
];

export function findMovieById(id) {
  return sampleMovies.find((movie) => movie.id === Number(id));
}
