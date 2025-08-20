// ✅ Simple Anime Landing Page in React + JS + TailwindCSS only (no external libraries)

export default function AnimeLandingPage() {
  const animes = [
    {
      title: "One Piece",
      img: "https://cdn.myanimelist.net/images/anime/6/73245.jpg",
      desc: "Join Luffy and his crew on the quest for the One Piece!",
    },
    {
      title: "Attack on Titan",
      img: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
      desc: "The fight for humanity against the Titans begins!",
    },
    {
      title: "Naruto",
      img: "https://cdn.myanimelist.net/images/anime/13/17405.jpg",
      desc: "Follow Naruto on his journey to become Hokage!",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-black to-black text-white font-sans">
      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-bounce">
          Welcome to <span className="text-pink-500">AnimeVerse</span>
        </h1>

        <p className="text-lg md:text-2xl mb-8 text-gray-300 animate-fadeIn">
          Discover, Watch & Share your favorite anime adventures ✨
        </p>

        <button className="px-6 py-3 text-lg rounded-2xl bg-pink-600 hover:bg-pink-700 shadow-lg transition-transform transform hover:scale-105">
          Explore Now
        </button>
      </section>

      {/* Featured Anime */}
      <section className="px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Trending Anime 🔥
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {animes.map((anime, idx) => (
            <div
              key={idx}
              className="overflow-hidden bg-gray-900 shadow-xl border border-gray-700 rounded-lg transform transition duration-300 hover:scale-105"
            >
              <img
                src={anime.img}
                alt={anime.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">{anime.title}</h3>
                <p className="text-gray-400 text-sm">{anime.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-700">
        <p className="text-gray-400 text-sm">
          © 2025 AnimeVerse. Built with ❤️ for anime fans.
        </p>
      </footer>
    </div>
  );
}