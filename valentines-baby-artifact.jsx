import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Mail, Gift, Star, Flame } from 'lucide-react';

export default function ValentinesForBABY() {
  const [stage, setStage] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [currentReason, setCurrentReason] = useState(0);
  const [pulseHeart, setPulseHeart] = useState(true);

  // Floating hearts animation
  useEffect(() => {
    if (stage >= 1) {
      const heartInterval = setInterval(() => {
        const newHeart = {
          id: Math.random(),
          left: Math.random() * 100,
          duration: 3 + Math.random() * 3,
          size: 15 + Math.random() * 25,
          rotation: Math.random() * 360
        };
        setHearts(prev => [...prev, newHeart]);
        
        setTimeout(() => {
          setHearts(prev => prev.filter(h => h.id !== newHeart.id));
        }, 7000);
      }, 150);

      return () => clearInterval(heartInterval);
    }
  }, [stage]);

  // Sparkles animation
  useEffect(() => {
    if (stage >= 2) {
      const sparkleInterval = setInterval(() => {
        const newSparkle = {
          id: Math.random(),
          left: Math.random() * 100,
          top: Math.random() * 100,
          duration: 1 + Math.random()
        };
        setSparkles(prev => [...prev, newSparkle]);
        
        setTimeout(() => {
          setSparkles(prev => prev.filter(s => s.id !== newSparkle.id));
        }, 2000);
      }, 300);

      return () => clearInterval(sparkleInterval);
    }
  }, [stage]);

  // Cycle through reasons
  useEffect(() => {
    if (stage === 3) {
      const reasonInterval = setInterval(() => {
        setCurrentReason(prev => (prev + 1) % reasons.length);
      }, 3500);

      return () => clearInterval(reasonInterval);
    }
  }, [stage]);

  // Heart pulse
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setPulseHeart(prev => !prev);
    }, 1000);

    return () => clearInterval(pulseInterval);
  }, []);

  const reasons = [
    "nGi7i m0w aQ pG nKik!7@ k@ 🎵",
    "pR@miz k@ n@ ikAw aNg piN@k@zw3r73 n@ 7@0 z@ bUh@y q0w 🍀",
    "aNg b@w@7 aRaw kAzAmA m0w @y aDv3n7uR3 n@ d! q0 gUz70ng m@7@p0z 🚀",
    "pG 7iNgiN@n m0w @q0 nGiNiNi9@z @nG pUz0 q0w 💓",
    "ikAw @nG b3z7priEnD q0 @7 piN@k@m@h@L q0 👫",
    "aNg y@k@p m0w p@r@Ng m@hiK@ ✨",
    "g!n@g@w@ m0w n@ zp3zy@L @nG b0riNg n@ m9@ aR@w 🌟",
    "b@w@7 aR@w n@h@hUm0g @q0 z@y0 nG m@z l@L0 p@ 🌹",
    "ikAw @nG f0r3v3r q0 @7 aLw@yz q0 💍",
    "k0mpl370 m0w @q0 z@ p@r@@Ng d! q0 @l@m n@ k@iL@nG@n q0 🧩"
  ];

  const loveNotes = [
    "pAr@ z@ @kiNg mAh@L n@ BABY,",
    "b@w@7 z@nD@Li kAzAmA m0w @y r3g@L0 n@ gALiNg z@ diY0z.",
    "piN@bib!LiZ m0w @nG pUz0 q0 @7 piN@p@k@Lm@ @nG k@lULuw@ q0 z@ p@r3h0ng 0r@z.",
    "z@L@m@7 p0 z@ p@giGinG ikAw - p3rp3k70ng d! p3rp3k70 @7 k@mPl370ng @kiN.",
    "mAh@L n@ mAh@L q!7@ nG z0br@ z0br@ 💕",
    "Happy Valentine's Day, my love! 💕"
  ];

  // Stage 0: Initial entrance
  if (stage === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-400 via-pink-500 to-purple-600 flex items-center justify-center p-4">
        <div className="text-center max-w-2xl">
          <div className="mb-8 relative">
            <Heart 
              className={`w-32 h-32 text-white mx-auto fill-current drop-shadow-2xl transition-transform duration-1000 ${pulseHeart ? 'scale-100' : 'scale-110'}`}
            />
            <Sparkles className="w-12 h-12 text-yellow-300 absolute top-0 right-1/3 animate-spin" style={{animationDuration: '3s'}} />
            <Sparkles className="w-12 h-12 text-yellow-300 absolute bottom-0 left-1/3 animate-spin" style={{animationDuration: '3s'}} />
          </div>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 font-serif drop-shadow-lg animate-pulse">
            BABY, My Love
          </h1>
          <p className="text-2xl md:text-3xl text-white mb-8 drop-shadow-md">
            I have something special for you... 💝
          </p>
          <button
            onClick={() => setStage(1)}
            className="bg-white text-rose-600 px-16 py-6 rounded-full text-2xl font-bold hover:bg-rose-50 transform hover:scale-110 transition-all shadow-2xl animate-bounce"
          >
            Open Your Valentine 💖
          </button>
        </div>
      </div>
    );
  }

  // Stage 1: Letter reveal
  if (stage === 1) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-500 via-pink-500 to-rose-600 relative overflow-hidden">
        {/* Floating hearts */}
        {hearts.map(heart => (
          <div
            key={heart.id}
            className="absolute text-white opacity-40 pointer-events-none"
            style={{
              left: `${heart.left}%`,
              bottom: '-60px',
              animation: `float ${heart.duration}s ease-in-out`,
              fontSize: `${heart.size}px`,
              transform: `rotate(${heart.rotation}deg)`
            }}
          >
            ❤️
          </div>
        ))}

        <style>{`
          @keyframes float {
            0% {
              bottom: -60px;
              opacity: 0;
            }
            10% {
              opacity: 0.4;
            }
            90% {
              opacity: 0.4;
            }
            100% {
              bottom: 110vh;
              opacity: 0;
            }
          }
        `}</style>

        <div className="flex items-center justify-center min-h-screen p-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-3xl w-full transform animate-fadeIn relative">
            <div className="absolute -top-6 -right-6">
              <Mail className="w-16 h-16 text-rose-500 fill-current animate-bounce" />
            </div>
            
            <div className="text-center mb-8">
              <h2 className="text-5xl font-bold text-rose-600 mb-4 font-serif">
                A Love Letter for You
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-pink-500 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-6 text-gray-700 text-lg md:text-xl leading-relaxed">
              {loveNotes.map((note, index) => (
                <p 
                  key={index} 
                  className="animate-slideIn"
                  style={{animationDelay: `${index * 0.3}s`}}
                >
                  {note}
                </p>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button
                onClick={() => setStage(2)}
                className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-12 py-5 rounded-full text-xl font-bold hover:from-rose-600 hover:to-pink-700 transform hover:scale-105 transition-all shadow-lg"
              >
                There's More... 💕
              </button>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: scale(0.9);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeIn {
            animation: fadeIn 0.8s ease-out;
          }
          .animate-slideIn {
            animation: slideIn 0.6s ease-out both;
          }
        `}</style>
      </div>
    );
  }

  // Stage 2: Gift box surprise
  if (stage === 2) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 relative overflow-hidden">
        {/* Floating hearts */}
        {hearts.map(heart => (
          <div
            key={heart.id}
            className="absolute text-white opacity-30 pointer-events-none"
            style={{
              left: `${heart.left}%`,
              bottom: '-60px',
              animation: `float ${heart.duration}s ease-in-out`,
              fontSize: `${heart.size}px`
            }}
          >
            💖
          </div>
        ))}

        {/* Sparkles */}
        {sparkles.map(sparkle => (
          <div
            key={sparkle.id}
            className="absolute pointer-events-none"
            style={{
              left: `${sparkle.left}%`,
              top: `${sparkle.top}%`,
              animation: `sparkle ${sparkle.duration}s ease-out`
            }}
          >
            <Sparkles className="w-8 h-8 text-yellow-300" />
          </div>
        ))}

        <style>{`
          @keyframes float {
            0% {
              bottom: -60px;
              opacity: 0;
            }
            10% {
              opacity: 0.3;
            }
            90% {
              opacity: 0.3;
            }
            100% {
              bottom: 110vh;
              opacity: 0;
            }
          }
          @keyframes sparkle {
            0% {
              opacity: 0;
              transform: scale(0) rotate(0deg);
            }
            50% {
              opacity: 1;
            }
            100% {
              opacity: 0;
              transform: scale(1.5) rotate(180deg);
            }
          }
          @keyframes giftShake {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-5deg); }
            75% { transform: rotate(5deg); }
          }
        `}</style>

        <div className="flex items-center justify-center min-h-screen p-4">
          <div className="text-center max-w-2xl">
            <div className="mb-12 animate-bounce">
              <Gift className="w-40 h-40 text-yellow-300 mx-auto drop-shadow-2xl" style={{animation: 'giftShake 0.5s ease-in-out infinite'}} />
            </div>
            
            <h2 className="text-6xl font-bold text-white mb-8 drop-shadow-lg">
              Your Valentine's Gift!
            </h2>
            
            <p className="text-3xl text-white mb-12 drop-shadow-md">
              Click to unwrap all the reasons I love you...
            </p>

            <button
              onClick={() => setStage(3)}
              className="bg-white text-rose-600 px-16 py-6 rounded-full text-2xl font-bold hover:bg-rose-50 transform hover:scale-110 transition-all shadow-2xl"
            >
              Unwrap Now! 🎁
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Stage 3: Reasons I love you
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-rose-500 to-pink-600 relative overflow-hidden">
      {/* Floating hearts */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute text-white opacity-25 pointer-events-none"
          style={{
            left: `${heart.left}%`,
            bottom: '-60px',
            animation: `float ${heart.duration}s ease-in-out`,
            fontSize: `${heart.size}px`
          }}
        >
          💗
        </div>
      ))}

      {/* Sparkles */}
      {sparkles.map(sparkle => (
        <div
          key={sparkle.id}
          className="absolute pointer-events-none z-10"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            animation: `sparkle ${sparkle.duration}s ease-out`
          }}
        >
          <Star className="w-6 h-6 text-yellow-200 fill-current" />
        </div>
      ))}

      <style>{`
        @keyframes float {
          0% {
            bottom: -60px;
            opacity: 0;
          }
          10% {
            opacity: 0.25;
          }
          90% {
            opacity: 0.25;
          }
          100% {
            bottom: 110vh;
            opacity: 0;
          }
        }
        @keyframes sparkle {
          0% {
            opacity: 0;
            transform: scale(0) rotate(0deg);
          }
          50% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: scale(1.5) rotate(180deg);
          }
        }
        @keyframes fadeInOut {
          0% {
            opacity: 0;
            transform: translateY(30px) scale(0.9);
          }
          10% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          90% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-30px) scale(0.9);
          }
        }
      `}</style>

      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <div className="text-center mb-16">
          <Flame className="w-20 h-20 text-yellow-300 mx-auto mb-6 animate-pulse" />
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl">
            Why I Love You, BABY
          </h1>
          <div className="w-32 h-1 bg-white mx-auto rounded-full"></div>
        </div>

        <div className="relative w-full max-w-4xl h-64 flex items-center justify-center">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`absolute text-center transition-all duration-700 ${
                index === currentReason ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{
                animation: index === currentReason ? 'fadeInOut 3.5s ease-in-out' : 'none'
              }}
            >
              <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border-2 border-white border-opacity-30">
                <p className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
                  {reason}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center max-w-3xl">
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-3xl p-10 shadow-2xl border-2 border-white border-opacity-30">
            <Heart className="w-16 h-16 text-red-500 fill-current mx-auto mb-6 animate-pulse" />
            <p className="text-3xl md:text-4xl font-bold text-white mb-6 drop-shadow-lg">
              Happy Valentine's Day, BABY! 💕
            </p>
            <p className="text-2xl text-white drop-shadow-md">
              You mean the absolute world to me.
            </p>
            <p className="text-2xl text-white mt-4 drop-shadow-md">
              I love you more than anything! 💖✨
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
