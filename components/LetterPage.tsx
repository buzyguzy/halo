import React, { useEffect, useRef, useState } from 'react';
import TypingText from './TypingText';
import img1 from '../img/1.png';
import img2 from '../img/2.png';
import img3 from '../img/3.jpg';

const LetterPage: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [showAcknowledgement, setShowAcknowledgement] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    // Total words in the letter (approximately)
    const totalWords = 280;
    // Reading speed: 150 words per minute (slower for emotional reading)
    const wordsPerMinute = 150;
    // Total reading time in milliseconds
    const totalReadTime = (totalWords / wordsPerMinute) * 60 * 1000;

    // Start auto-scroll after initial delay (for typing animation + initial reading)
    const startDelay = 3000;

    const startAutoScroll = () => {
      if (!containerRef.current || !isAutoScrolling) return;

      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const startTime = Date.now();
      const startScrollY = window.scrollY;
      const remainingDistance = documentHeight - startScrollY;

      const animateScroll = () => {
        if (!isAutoScrolling) return;

        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / totalReadTime, 1);

        // Easing function for smooth scroll
        const easeProgress = 1 - Math.pow(1 - progress, 2);

        const newScrollY = startScrollY + (remainingDistance * easeProgress);
        window.scrollTo(0, newScrollY);

        if (progress < 1 && isAutoScrolling) {
          animationRef.current = requestAnimationFrame(animateScroll);
        }
      };

      animationRef.current = requestAnimationFrame(animateScroll);
    };

    const timer = setTimeout(startAutoScroll, startDelay);

    return () => {
      clearTimeout(timer);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isAutoScrolling]);

  // Toggle auto-scroll on click
  const handleClick = () => {
    setIsAutoScrolling(prev => !prev);
  };

  return (
    <div ref={containerRef} onClick={handleClick} className="max-w-2xl mx-auto px-6 py-20 md:py-32 relative animate-fade-in cursor-pointer">
      {/* Auto-scroll indicator */}
      <div className="fixed top-6 right-6 z-20">
        <div className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${isAutoScrolling ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
          {isAutoScrolling ? '▶ Auto-scroll' : '⏸ Paused'}
        </div>
      </div>

      {/* Initial Section */}
      <section className="min-h-[15vh] flex flex-col justify-start">
        <h1 className="text-4xl md:text-6xl font-bold mb-2">
          <TypingText text="Halo, Putri." delay={300} speed={100} />
        </h1>
        <p className="text-lg text-gray-500 font-light italic animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-1000">
          Baca perlahan ya . . .
        </p>
      </section>

      {/* Image Section */}
      <section className="pt-2 pb-16 flex justify-center animate-in fade-in duration-1000 delay-500">
        <img
          src={img1}
          alt="For Putri"
          className="w-1/2 max-w-[200px] rounded-full shadow-lg"
        />
      </section>

      {/* Main Content Sections */}
      <div ref={scrollRef} className="space-y-24 md:space-y-32">
        <section className="animate-in fade-in duration-1000">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">I Just Wanna Say</h2>
          <div className="space-y-6 text-lg md:text-xl text-gray-600 leading-relaxed">
            <p>
              Terima kasih banyak ya, Putri. Kehadiranmu ternyata memberikan kehidupan baru yang sangat indah. Luka-luka yang sembuh
              secara alami, kehadiranmu memberikan pandangan bahwa ternyata aku bisa hidup dengan rasa "berarti" di semesta ini.
            </p>
            <p>
              Kehadiranmu itu seperti cahaya kecil yang menenangkan di tengah kegelapan dan riuhnya duniaku.
              Dan ternyata aku menjadi "hidup" ketika adanya dirimu di sini. Sederhana dan sangat memberi makna.
            </p>
          </div>
        </section>

        <section className="animate-in fade-in duration-1000">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">There`s One Thing You Should Know</h2>
          <div className="space-y-6 text-lg md:text-xl text-gray-600 leading-relaxed">
            <p>
              The first day I saw you, I just clueless. Aku hanya nyeletuk waktu itu, kenapa kita harus bertemu dengan kondisi sudah seperti ini?
              13 Juni 2024, aku hanya bilang "Make me meet her again suatu saat nanti".
            </p>
            <p className="text-gray-400 italic">
              "Dan dengan jalan yang tiba-tiba dan begitu mulus, you are here now."
            </p>
            <p>
              Ternyata aku mengagumimu dari awal, I just let the universe works normally. Dan ternyata, kita bertemu untuk kedua kalinya.
              ABCDev? Adalah sebuah ketidaksengajaan yang sangat membekas. Aku memilih jalan untuk memilihmu bergabung dan memberi apa yang
              sangat membuatku hidup ke dalam dirimu.I can see your potential, I can see the beauty inside of you.
            </p>
          </div>
        </section>

        <section className="animate-in fade-in duration-1000">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">Putri, Maafkan Aku, ya!</h2>
          <div className="space-y-6 text-lg md:text-xl text-gray-600 leading-relaxed">
            <p>
              Maafin aku ya Put. Tapi, aku sangat bahagia ketika hari-hariku bersama orang yang memang
              mempunyai energi yang sama di bidang yang membuatku hidup, kamu.
            </p>
            <p>
              Maafin aku ya Put. Yang ternyata aku sangat bahagia ketika kita diskusi, kita brainstorming, kita pusing bareng,
              kita ngide, kita eksperimen, kita melakukan hal yang sangat seru di ABCDev dan itu membuatku hidup.
            </p>
            <p>
              Maafin aku ya Put. Yang ternyata luka-luka sembuh ketika ada kamu, yang ternyata aku bisa mempunyai kehidupan yang Ive never have before.
            </p>
            <p>
              Maafin aku ya Put. Yang ternyata your soft-positive words itu adalah kehidupan yang aku butuhkan.
            </p>
            <p>
              Maafin aku ya Put. Yang ternyata kamu adalah kehidupan yang aku butuhkan.
            </p>
          </div>
        </section>

        <section className="animate-in fade-in duration-1000">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">Tapi, Put . . . </h2>
          <div className="space-y-6 text-lg md:text-xl text-gray-600 leading-relaxed">
            <p>
              Apapun yang sudah terjadi, apapun yang aku rasakan, jangan jadikan sebuah hambatan buatmu berkembang disini, ya.
              Karena aku tahu betapa kamu bisa menjadi seorang yang luar biasa. Jadilah Putri yang aku kagumi like the first time I saw you.
            </p>
            <p>
              Aku yang akan mengalah, hidup dengan perasaan ini, meskipun hanya one sided, kamu adalah dunia yang aku butuhkan. Maaf sudah membuatmu tidak nyaman, Ill stop doing like this.
            </p>
            <p>
              Aku ingin kamu tahu satu hal: aku akan tetap terus ada buat kamu dan hidup dengan rasa ini di kotak istimewa yang kusimpan di hidupku.
            </p>
            <p>
              Tetap menjadi Putri yang selalu positive vibes, ceria, dan menyegarkan dimanapun kamu berada, ya Put!
            </p>
          </div>
        </section>

        {/* Second Image Section */}
        <section className="flex justify-center animate-in fade-in duration-1000">
          <img
            src={img2}
            alt="For Putri"
            className="w-1/2 max-w-[400px] rounded-full shadow-lg"
          />
        </section>



        <section className="animate-in fade-in duration-1000 pb-12">
          <div className="p-8 md:p-12 bg-white rounded-3xl border border-gray-100 shadow-sm text-center">
            <h2 className="text-3xl font-bold mb-6 text-black">Terima Kasih Banyak, Putri!</h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Di penghujung tahun ini, aku hanya ingin kamu selalu ingat betapa istimewanya kamu di hidupku.

              </p>
              <p className="font-semibold text-black">
                Tetaplah jadi Putri yang luar biasa ya!
              </p>
            </div>
          </div>
        </section>

        {/* Third Image Section */}
        <section className="flex justify-center animate-in fade-in duration-1000 pb-20">
          <img
            src={img3}
            alt="For Putri"
            className="w-1/2 max-w-[400px] rounded-full shadow-lg"
          />
        </section>

        {/* Closing Interaction Section */}
        <section className="pb-32 flex flex-col items-center animate-in fade-in duration-1000 delay-500">
          {!showAcknowledgement ? (
            <button
              onClick={() => setShowAcknowledgement(true)}
              className="px-6 py-2 border border-gray-200 text-gray-400 hover:text-gray-800 hover:border-gray-800 rounded-full text-sm font-medium transition-all duration-300"
            >
              Klik Ini Kalau Kamu Sudah Membaca Sampai Habis
            </button>
          ) : (
            <div className="text-center animate-in zoom-in duration-700">
              <div className="text-4xl mb-4 animate-bounce">❤️</div>
              <p className="text-lg font-medium text-gray-800">Terima kasih sudah membacanya sampai habis, Putri.</p>
              <p className="text-sm text-gray-400 mt-2">Semoga harimu selalu menyenangkan.</p>
            </div>
          )}
        </section>
      </div>

      {/* Floating Home Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-400 hover:text-black transition-colors z-10"
      >
        ↑
      </button>

      {/* Heartbeat Overlay when clicked */}
      {
        showAcknowledgement && (
          <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute text-red-400 opacity-0 animate-[float-up_3s_ease-out_forwards]"
                style={{
                  left: `${Math.random() * 100}%`,
                  bottom: '-20px',
                  animationDelay: `${Math.random() * 2}s`,
                  fontSize: `${Math.random() * 20 + 10}px`
                }}
              >
                ❤️
              </div>
            ))}
          </div>
        )
      }

      <style>{`
        @keyframes float-up {
          0% { transform: translateY(0) scale(0); opacity: 0; }
          20% { opacity: 0.6; }
          100% { transform: translateY(-100vh) scale(1.5); opacity: 0; }
        }
        
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 1.2s ease-out forwards;
        }
        
        * {
          transition: all 0.3s ease;
        }
        
        section {
          opacity: 0;
          animation: fade-in 1s ease-out forwards;
        }
        
        section:nth-child(1) { animation-delay: 0.2s; }
        section:nth-child(2) { animation-delay: 0.4s; }
        section:nth-child(3) { animation-delay: 0.6s; }
        section:nth-child(4) { animation-delay: 0.8s; }
        section:nth-child(5) { animation-delay: 1s; }
        section:nth-child(6) { animation-delay: 1.2s; }
      `}</style>
    </div >
  );
};

export default LetterPage;
