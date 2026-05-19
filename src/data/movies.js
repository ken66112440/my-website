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
    episodes: [
      { id: 101, title: "ตอนที่ 1: เกมเริ่มต้น", duration: "42m", desc: "อาริสะและเพื่อนๆ ตื่นขึ้นมาในโตเกียวร้างและต้องเผชิญกับเกมอันโหดร้ายครั้งแรก." },
      { id: 102, title: "ตอนที่ 2: ไพ่องู", duration: "44m", desc: "กลุ่มต้องรวมตัวกันเพื่อเอาชนะเกมเป้าหมายที่เป็นกับดักของศัตรู." },
      { id: 103, title: "ตอนที่ 3: สงครามกฎเกณฑ์", duration: "43m", desc: "ความลับของเกมค่อยๆ ปรากฏเมื่อพวกเขาเดินหน้าเพื่อเอาชีวิตรอด." },
      { id: 104, title: "ตอนที่ 4: กระจกแห่งโชคชะตา", duration: "45m", desc: "เผชิญหน้ากับการตัดสินใจยากเมื่อความหวังและการทรยศมาบรรจบกัน." }
    ],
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
    episodes: [
      { id: 501, title: "ตอนที่ 1: เด็กปริศนา", duration: "50m", desc: "สตาร์คเด็กหายไปท่ามกลางเหตุการณ์เหนือธรรมชาติที่เมืองฮอว์กินส์." },
      { id: 502, title: "ตอนที่ 2: มิติกลับ", duration: "48m", desc: "เพื่อนๆ ของเขาพยายามเอาชนะพลังลึกลับจากด้านมืด." },
      { id: 503, title: "ตอนที่ 3: ฝันร้าย", duration: "51m", desc: "การค้นพบที่แปลกประหลาดทำให้โลกของพวกเขาเปลี่ยนไปตลอดกาล." },
      { id: 504, title: "ตอนที่ 4: ที่ลับสุดท้าย", duration: "47m", desc: "ความจริงเริ่มเผยออกจากมิติที่ซ่อนอยู่ในเมืองเล็กๆ แห่งนี้." }
    ],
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
    episodes: [
      { id: 601, title: "ตอนที่ 1: นักล่าค่าหัว", duration: "48m", desc: "เกอรัลท์ออกตามหามอนสเตอร์แรกในสายลมอันมืดมิด." },
      { id: 602, title: "ตอนที่ 2: แม่มดแห่งป่า", duration: "46m", desc: "เขาพบแม่มดผู้ทรงพลังและต้องเดิมพันชีวิตกับชะตากรรม." },
      { id: 603, title: "ตอนที่ 3: คำสาป", duration: "49m", desc: "ความลับของคำสาปโบราณทำให้ทุกฝ่ายต้องร่วมมือกัน." }
    ],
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
    episodes: [
      { id: 701, title: "ตอนที่ 1: จุดเปลี่ยน", duration: "55m", desc: "เทคโนโลยีล้ำหน้าเปิดเผยด้านมืดที่มนุษย์ไม่เคยเห็น." },
      { id: 702, title: "ตอนที่ 2: กระจกบาดลึก", duration: "52m", desc: "เรื่องราวสะท้อนสังคมด้วยภาพลวงตาที่น่าหวาดหวั่น." },
      { id: 703, title: "ตอนที่ 3: ความทรงจำ", duration: "48m", desc: "หุ่นยนต์และมนุษย์ปะทะกันในเกมความเป็นจริงใหม่." }
    ],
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
    episodes: [
      { id: 801, title: "ตอนที่ 1: ขโมยแผน", duration: "47m", desc: "ลูแปงเริ่มภารกิจขโมยแผนการครั้งแรกด้วยความเฉียบแหลม." },
      { id: 802, title: "ตอนที่ 2: ซ่อนตัวในเงา", duration: "45m", desc: "การแทรกซึมเข้าไปในองค์กรลับเผยให้เห็นความเสี่ยงใหม่." },
      { id: 803, title: "ตอนที่ 3: หัวใจแห่งการแก้แค้น", duration: "49m", desc: "เกมจิตวิทยาเริ่มขึ้นเมื่ออดีตและปัจจุบันผสานกัน." }
    ],
    desc: "โจรผู้วางแผนลวงโลกใช้กลเม็ดความคิดสร้างสรรค์เพื่อแก้แค้นให้พ่อและเปิดโปงความไม่เป็นธรรมในสังคม."
  }
];

export function findMovieById(id) {
  return sampleMovies.find((movie) => movie.id === Number(id));
}
