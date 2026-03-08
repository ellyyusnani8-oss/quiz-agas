import React, { useState } from "react";

export default function QuizPancasila() {
  const [dark, setDark] = useState(false);
  const [answers, setAnswers] = useState(Array(25).fill(null));
  const [showResult, setShowResult] = useState(false);

  const questions = [
    { q:"Makna Bhineka Tunggal Ika adalah...", options:["Bersatu tanpa perbedaan","Berbeda-beda tetapi tetap satu jua","Semua harus sama","Tidak boleh berbeda agama"], answer:1},
    { q:"Contoh toleransi di sekolah adalah...", options:["Mengejek teman","Menghormati teman berbeda agama","Memilih teman satu suku","Tidak mau kerja kelompok"], answer:1},
    { q:"Sikap tidak menerima perbedaan disebut...", options:["Toleransi","Intoleransi","Solidaritas","Persatuan"], answer:1},
    { q:"Masa jabatan gubernur adalah...", options:["3 tahun","4 tahun","5 tahun","6 tahun"], answer:2},
    { q:"Tugas DPRD provinsi adalah...", options:["Menangkap penjahat","Membuat Perda","Mengadili kasus","Mengatur lalu lintas"], answer:1},
    { q:"Daerah otonomi khusus adalah...", options:["Jawa Tengah","Papua","Bali","Banten"], answer:1},
    { q:"Pulau Samosir berada di...", options:["Sumatera Utara","Riau","Aceh","Lampung"], answer:0},
    { q:"Makanan khas Papua dari sagu adalah...", options:["Gudeg","Papeda","Pempek","Rendang"], answer:1},
    { q:"Keistimewaan Aceh adalah...", options:["Pusat industri","Syariat Islam","Ibukota negara","Wisata laut"], answer:1},
    { q:"Gotong royong berarti...", options:["Kerja sendiri","Kerja bersama","Bermain","Bertengkar"], answer:1},
    { q:"Contoh cinta tanah air adalah...", options:["Merusak fasilitas","Upacara tertib","Malas belajar","Bolos"], answer:1},
    { q:"UUD 1945 Pasal 27 ayat 3 tentang...", options:["Pajak","Bela negara","Sekolah","Hak pilih"], answer:1},
    { q:"Sungai Mahakam berada di...", options:["Kaltim","Kalsel","Sumut","Sulsel"], answer:0},
    { q:"Papeda biasanya disajikan dengan...", options:["Ikan kuah kuning","Ayam goreng","Sate","Bakso"], answer:0},
    { q:"Rumah adat Minangkabau adalah...", options:["Joglo","Gadang","Honai","Limas"], answer:1},
    { q:"Tradisi Subak berasal dari...", options:["Bali","Papua","Aceh","Jabar"], answer:0},
    { q:"Tradisi Yadnya Kasada dilakukan oleh suku...", options:["Tengger","Baduy","Dayak","Asmat"], answer:0},
    { q:"Sikap persatuan adalah...", options:["Tawuran","Saling membantu","Ejekan","Diskriminasi"], answer:1},
    { q:"Batas timur Indonesia adalah...", options:["Malaysia","Thailand","Papua Nugini","India"], answer:2},
    { q:"Keberagaman Indonesia meliputi...", options:["Satu budaya","Satu agama","Beragam suku","Satu bahasa"], answer:2},
    { q:"Partisipasi pelajar dalam pembangunan adalah...", options:["Belajar rajin","Malas","Merusak","Bolos"], answer:0},
    { q:"Sikap intoleran adalah...", options:["Menghargai","Mengejek agama lain","Menolong","Gotong royong"], answer:1},
    { q:"Provinsi tempat Honai berasal adalah...", options:["Papua","Bali","Jawa","Sumatera"], answer:0},
    { q:"Gotong royong di sekolah contohnya...", options:["Kerja bakti","Tawuran","Bolos","Diam saja"], answer:0},
    { q:"Sikap dalam keberagaman adalah...", options:["Rukun","Egois","Marah","Iri"], answer:0}
  ];

  const handleSelect = (qIndex, optIndex) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = optIndex;
    setAnswers(newAnswers);
  };

  const score = answers.reduce((total, ans, i) =>
    ans === questions[i].answer ? total + 1 : total
  , 0);

  return (
    <div className={dark ? "dark" : ""}>
      <style>{`
        body { margin:0 }
        .wrapper {
          min-height:100vh;
          padding:40px 20px;
          font-family:'Segoe UI',sans-serif;
          background:#ffffff;
          color:#111;
          transition:all .4s ease;
        }
        .dark .wrapper {
          background:#0f0f0f;
          color:#f5f5f5;
        }
        .container {
          max-width:850px;
          margin:auto;
          animation:fade .6s ease;
        }
        @keyframes fade {
          from{opacity:0; transform:translateY(15px)}
          to{opacity:1; transform:translateY(0)}
        }
        .header {
          text-align:center;
          margin-bottom:30px;
        }
        .logo {
          font-size:42px;
          margin-bottom:10px;
          animation:pulse 2s infinite;
        }
        @keyframes pulse {
          0%{opacity:.6}
          50%{opacity:1}
          100%{opacity:.6}
        }
        .card {
          background:#f2f2f2;
          padding:20px;
          margin-bottom:18px;
          border-radius:14px;
          transition:all .25s ease;
          box-shadow:0 5px 15px rgba(0,0,0,.05);
        }
        .dark .card {
          background:#1a1a1a;
        }
        .card:hover {
          transform:translateY(-4px);
        }
        .btn {
          width:100%;
          padding:10px;
          margin-top:8px;
          border-radius:8px;
          border:1px solid #ccc;
          background:transparent;
          cursor:pointer;
          transition:all .2s ease;
        }
        .btn:hover { background:#ddd }
        .dark .btn:hover { background:#333 }
        .selected { background:#ccc }
        .dark .selected { background:#333 }
        .toggle {
          padding:8px 15px;
          border-radius:8px;
          border:1px solid #aaa;
          cursor:pointer;
          margin-bottom:25px;
        }
        .result { font-weight:bold; margin-top:8px }
        .scoreBox {
          margin-top:25px;
          padding:25px;
          text-align:center;
          border-radius:14px;
          background:#f2f2f2;
          animation:fade .5s ease;
        }
        .dark .scoreBox { background:#1a1a1a }
      `}</style>

      <div className="wrapper">
        <div className="container">

          <div className="header">
            <div className="logo">🤖</div>
            <h1>Quiz Pendidikan Pancasila</h1>
            <p style={{color:"gray"}}>By ChatGPT and Agastya Izzan Al Ghazi</p>
          </div>

          <button className="toggle" onClick={() => setDark(!dark)}>
            Mode {dark ? "Terang ☀️" : "Gelap 🌙"}
          </button>

          {questions.map((item, qIndex) => (
            <div key={qIndex} className="card">
              <p><b>{qIndex+1}. {item.q}</b></p>

              {item.options.map((opt, optIndex) => (
                <button
                  key={optIndex}
                  className={`btn ${answers[qIndex]===optIndex?"selected":""}`}
                  onClick={()=>handleSelect(qIndex,optIndex)}
                >
                  {opt}
                </button>
              ))}

              {showResult && (
                <div className="result">
                  {answers[qIndex]===item.answer?"Benar ✅":"Salah ❌"}
                </div>
              )}
            </div>
          ))}

          {!showResult ? (
            <button className="toggle" onClick={()=>setShowResult(true)}>
              Lihat Hasil
            </button>
          ) : (
            <div className="scoreBox">
              <h2>Skor Kamu: {score} / {questions.length}</h2>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
