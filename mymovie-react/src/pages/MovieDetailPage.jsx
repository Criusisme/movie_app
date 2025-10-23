import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, ArrowLeft, Star, Calendar, Clock, Heart, Share, User, Film, X } from 'lucide-react';

const movieDatabase = {
  1: {
    id: 1,
    title: "The Dark Knight",
    genre: "Action, Crime, Drama",
    rating: 9.0,
    releaseYear: 2008,
    duration: "152 min",
    director: "Christopher Nolan",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine", "Gary Oldman"],
    description: "When the menace known as the Joker wreaks havoc...",
    posterUrl: "/uploads/images/TheDarkNight.jpg",
    backdropUrl: "/uploads/images/batmanback.jpg",
    trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY"
  },
  2: {
    id: 2,
    title: "Inception",
    genre: "Action, Adventure, Sci-Fi",
    rating: 8.8,
    releaseYear: 2010,
    duration: "148 min",
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page", "Tom Hardy", "Ken Watanabe"],
    description: "A thief who steals corporate secrets...",
    posterUrl: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg",
    backdropUrl: "https://m.media-amazon.com/images/M/MV5BMjExMjkwNTQ0Nl5BMl5BanBnXkFtZTcwNTY0OTk1Mw@@._V1_FMjpg_UX1000_.jpg",
    trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0"
  },
  3: {
    id: 3,
    title: "Interstellar",
    genre: "Adventure, Drama, Sci-Fi",
    rating: 8.6,
    releaseYear: 2014,
    duration: "169 min",
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine", "Matt Damon"],
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    posterUrl: "/uploads/images/interstellar.jpg",
    backdropUrl: "/uploads/images/interstellar.jpg",
    trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E"
  },
  4: {
    id: 4,
    title: "The Godfather",
    genre: "Crime, Drama",
    rating: 9.2,
    releaseYear: 1972,
    duration: "175 min",
    director: "Francis Ford Coppola",
    cast: ["Marlon Brando", "Al Pacino", "James Caan", "Robert Duvall", "Diane Keaton"],
    description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    posterUrl: "/uploads/images/godfather.jpg",
    backdropUrl: "/uploads/images/godfather.jpg",
    trailerUrl: "https://www.youtube.com/embed/sY1S34973zA"
  },
  5: {
    id: 5,
    title: "The Shawshank Redemption",
    genre: "Drama",
    rating: 9.3,
    releaseYear: 1994,
    duration: "142 min",
    director: "Frank Darabont",
    cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler", "Clancy Brown"],
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    posterUrl: "/uploads/images/shawshank.jpg",
    backdropUrl: "/uploads/images/shawshankback.jpg",
    trailerUrl: "https://www.youtube.com/embed/6hB3S9bIaco"
  },
  6: {
    id: 6,
    title: "Fight Club",
    genre: "Drama",
    rating: 8.8,
    releaseYear: 1999,
    duration: "139 min",
    director: "David Fincher",
    cast: ["Brad Pitt", "Edward Norton", "Helena Bonham Carter", "Meat Loaf", "Jared Leto"],
    description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
    posterUrl: "/uploads/images/fightclub.jpg",
    backdropUrl: "/uploads/images/fightclubback.jpg",
    trailerUrl: "https://www.youtube.com/embed/qtRKdVHc-cE"
  },
  7: {
    id: 7,
    title: "Pulp Fiction",
    genre: "Crime, Drama",
    rating: 8.9,
    releaseYear: 1994,
    duration: "154 min",
    director: "Quentin Tarantino",
    cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson", "Bruce Willis", "Harvey Keitel"],
    description: "The lives of two mob hitmen, a boxer, a gangster's wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    posterUrl: "/uploads/images/pulpfiction.jpg",
    backdropUrl: "/uploads/images/pulpfictionback.jpg",
    trailerUrl: "https://www.youtube.com/embed/s7EdQ4FqbhY"
  },
  8: {
    id: 8,
    title: "Gladiator",
    genre: "Action, Adventure, Drama",
    rating: 8.5,
    releaseYear: 2000,
    duration: "155 min",
    director: "Ridley Scott",
    cast: ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen", "Oliver Reed", "Richard Harris"],
    description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
    posterUrl: "/uploads/images/gladiator.jpg",
    backdropUrl: "/uploads/images/gladiatorback.jpg",
    trailerUrl: "https://www.youtube.com/embed/owK1qxDselE"
  },
  9: {
    id: 9,
    title: "The Matrix",
    genre: "Action, Sci-Fi",
    rating: 8.7,
    releaseYear: 1999,
    duration: "136 min",
    director: "Lana Wachowski, Lilly Wachowski",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving", "Joe Pantoliano"],
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    posterUrl: "/uploads/images/martix.jpg",
    backdropUrl: "/uploads/images/martix.jpg",
    trailerUrl: "https://www.youtube.com/embed/vKQi3bBA1y8"
  },
  10: {
    id: 10,
    title: "The Lord of the Rings: The Fellowship of the Ring",
    genre: "Adventure, Drama, Fantasy",
    rating: 8.8,
    releaseYear: 2001,
    duration: "178 min",
    director: "Peter Jackson",
    cast: ["Elijah Wood", "Ian McKellen", "Orlando Bloom", "Viggo Mortensen", "Sean Astin"],
    description: "A meek Hobbit and eight companions set out on a journey to destroy the One Ring and the Dark Lord Sauron.",
    posterUrl: "/uploads/images/lotr1.jpg",
    backdropUrl: "/uploads/images/lotr1.jpg",
    trailerUrl: "https://www.youtube.com/embed/V75dMMIW2B4"
  },
  11: {
    id: 11,
    title:"The Lord of the Rings: The Two Towers",
    genre:"Adventure, Drama, Fantasy",
    rating:8.7,
    releaseYear:2002,
    duration:"179 min",
    director:"Peter Jackson",
    cast:["Elijah Wood", "Ian McKellen", "Orlando Bloom", "Viggo Mortensen", "Sean Astin"],
    description:"While Frodo and Sam edge closer to Mordor with the help of the shifty Gollum, the divided fellowship makes a stand against Sauron's new ally, Saruman, and his hordes of Isengard.",
    posterUrl:"/uploads/images/lotr2.jpg",
    backdropUrl:"/uploads/images/lotr2.jpg",
    trailerUrl:"https://www.youtube.com/embed/LbfMDwc4azU"
  },
  12: {
    id: 12,
    title:"Forrest Gump",
    genre:"Drama, Romance",
    rating:8.8,
    releaseYear:1994,
    duration:"142 min",
    director:"Robert Zemeckis",
    cast:["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field", "Mykelti Williamson"],
    description:"The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama",
    posterUrl:"/uploads/images/forrestgump.jpg",
    backdropUrl:"/uploads/images/forrestgumpback.jpg",
    trailerUrl:"https://www.youtube.com/embed/bLvqoHBptjg"
  },

  13: {
    id: 13,
    title: "The Lion King",
    genre: "Animation, Adventure, Drama",
    rating: 8.5,
    releaseYear: 1994,
    duration: "88 min",
    director: "Roger Allers, Rob Minkoff",
    cast: ["Matthew Broderick", "Jeremy Irons", "James Earl Jones", "Moira Kelly", "Nathan Lane"],
    description: "A young lion prince flees his kingdom after the murder of his father, but learns the true meaning of responsibility and bravery as he seeks to reclaim his rightful throne.",
    posterUrl: "/uploads/images/sambar.jpg",
    backdropUrl: "/uploads/images/sambarback.jpg",
    trailerUrl: "https://www.youtube.com/embed/4sj1MT05lAA"
  },
  14: {
    id: 14,
    title: "The Green Mile",
    genre: "Crime, Drama, Fantasy",
    rating: 8.6,
    releaseYear: 1999,
    duration: "189 min",
    director: "Frank Darabont",
    cast: ["Tom Hanks", "Michael Clarke Duncan", "David Morse", "Bonnie Hunt", "James Cromwell"],
    description: "The lives of guards on Death Row are affected by one of their charges — a black man accused of child murder and rape, yet who has a mysterious gift.",
    posterUrl: "/uploads/images/thegreenmile.jpg",
    backdropUrl: "/uploads/images/thegreenmileback.jpg",
    trailerUrl: "https://www.youtube.com/embed/Ki4haFrqSrw"
  },
  15: {
    id: 15,
    title: "Se7en",
    genre: "Crime, Drama, Mystery",
    rating: 8.6,
    releaseYear: 1995,
    duration: "127 min",
    director: "David Fincher",
    cast: ["Brad Pitt", "Morgan Freeman", "Gwyneth Paltrow", "Kevin Spacey", "R. Lee Ermey"],
    description: "Two detectives, a rookie and a veteran, pursue a serial killer who uses the seven deadly sins as his modus operandi.",
    posterUrl: "/uploads/images/seven.jpg",
    backdropUrl: "/uploads/images/sevenback.jpg",
    trailerUrl: "https://www.youtube.com/embed/znmZoVkCjpI"
  },
  16: {
    id: 16,
    title: "The Silence of the Lambs",
    genre: "Crime, Drama, Thriller",
    rating: 8.6,
    releaseYear: 1991,
    duration: "118 min",
    director: "Jonathan Demme",
    cast: ["Jodie Foster", "Anthony Hopkins", "Scott Glenn", "Ted Levine", "Anthony Heald"],
    description: "A young FBI cadet must confide in an incarcerated and manipulative killer to receive his help on catching another serial killer who skins his victims.",
    posterUrl: "/uploads/images/slofthelamp.jpg",
    backdropUrl: "/uploads/images/slofthelamp.jpg",
    trailerUrl: "https://www.youtube.com/embed/W6Mm8Sbe__o"
  },
  17: {
    id: 17,
    title: "Schindler's List",
    genre: "Drama, History, War",
    rating: 8.9,
    releaseYear: 1993,
    duration: "195 min",
    director: "Steven Spielberg",
    cast: ["Liam Neeson", "Ben Kingsley", "Ralph Fiennes", "Caroline Goodall", "Embeth Davidtz"],
    description: "In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis.",
    posterUrl: "/uploads/images/schindler's.jpg",
    backdropUrl: "/uploads/images/schindler's.jpg",
    trailerUrl: "https://www.youtube.com/embed/gG22XNhtnoY"
  },

  18: {
  id: 18,
  title: "Spider-Man: No Way Home",
  genre: "Action, Adventure, Sci-Fi",
  rating: 8.3,
  releaseYear: 2021,
  duration: "148 min",
  director: "Jon Watts",
  cast: ["Tom Holland", "Zendaya", "Benedict Cumberbatch", "Jacob Batalon", "Willem Dafoe"],
  description: "With Spider-Man's identity now revealed, Peter Parker asks Doctor Strange for help. But when a spell goes wrong, dangerous foes from other worlds start to appear, forcing Peter to discover what it truly means to be Spider-Man.",
  posterUrl: "/uploads/images/Nowayhome.jpg",
  backdropUrl: "/uploads/images/Nowayhomeback.jpg",
  trailerUrl: "https://www.youtube.com/embed/JfVOs4VSpmA"
},
19: {
  id: 19,
  title: "Avengers: Endgame",
  genre: "Action, Adventure, Drama",
  rating: 8.4,
  releaseYear: 2019,
  duration: "181 min",
  director: "Anthony Russo, Joe Russo",
  cast: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Chris Hemsworth", "Scarlett Johansson"],
  description: "After the devastating events of Avengers: Infinity War, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
  posterUrl: "/uploads/images/endgame.jpg",
  backdropUrl: "/uploads/images/endgameback.jpg",
  trailerUrl: "https://www.youtube.com/embed/TcMBFSGVi1c"
},
20: {
  id: 20,
  title: "Titanic",
  genre: "Drama, Romance",
  rating: 7.8,
  releaseYear: 1997,
  duration: "195 min",
  director: "James Cameron",
  cast: ["Leonardo DiCaprio", "Kate Winslet", "Billy Zane", "Kathy Bates", "Frances Fisher"],
  description: "Seventeen-year-old Rose hails from an aristocratic family and is set to be married. When she boards the Titanic, she meets Jack Dawson, an artist, and falls in love, leading to a forbidden romance as disaster looms.",
  posterUrl: "/uploads/images/titanic.jpg",
  backdropUrl: "/uploads/images/titanicback.jpg",
  trailerUrl: "https://www.youtube.com/embed/kVrqfYjkTdQ"
}


};

const teamMembers = [
  { id: 1, name: "Jane Smith", role: "Founder & CEO", bio: "Film enthusiast with 15+ years..." },
  { id: 2, name: "John Doe", role: "Chief Content Officer", bio: "Curates the best collection..." }
];

const TeamPlaceholder = ({ name }) => {
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
  return (
    <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
      <span className="text-white text-2xl font-bold">{initials}</span>
    </div>
  );
};

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const movieData = movieDatabase[id];
      if (movieData) setMovie(movieData);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  const handleWatchNow = () => {
    if (movie?.trailerUrl) {
      setShowTrailer(true);
    } else {
      alert('Trailer not available for this movie');
    }
  };

  // Close trailer when clicking outside or pressing Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setShowTrailer(false);
    };

    const handleClickOutside = (e) => {
      if (e.target.classList.contains('trailer-modal-backdrop')) {
        setShowTrailer(false);
      }
    };

    if (showTrailer) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('click', handleClickOutside);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('click', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [showTrailer]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-red-600"></div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-bold text-white mb-4">Movie Not Found</h1>
        <p className="text-gray-300 mb-6">Sorry, we couldn't find the movie you're looking for.</p>
        <button
          onClick={() => navigate('/movies')}
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Back to Movies
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Trailer Modal */}
      {showTrailer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 trailer-modal-backdrop">
          <div className="relative w-full max-w-4xl mx-4">
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute -top-12 right-0 text-white hover:text-red-500 transition-colors z-10 p-2"
            >
              <X size={32} />
            </button>
            
            <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
              <iframe
                src={`${movie.trailerUrl}?autoplay=1&rel=0`}
                title={`${movie.title} Trailer`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={movie.backdropUrl?.startsWith('/') 
                ? `http://localhost:8080${movie.backdropUrl}` 
                : movie.backdropUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = '/uploads/images/zarni.jpg';}}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
        <button
          onClick={() => navigate('/movies')}
          className="absolute top-4 left-4 bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-75 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      {/* Movie content */}
      <div className="relative z-10 px-4 md:px-8 lg:px-12 -mt-24">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="flex-shrink-0">
            <img
              src={movie.posterUrl?.startsWith('/') 
                    ? `http://localhost:8080${movie.posterUrl}` 
                    : movie.posterUrl}
              alt={movie.title}
              className="w-64 h-96 object-cover rounded-xl shadow-xl"
              onError={(e) => {
               e.target.src = '/uploads/images/zarni.jpg';
              }}
            />
          </div>

          {/* Details */}
          <div className="flex-grow">
            <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <div className="flex items-center bg-yellow-600 px-3 py-1 rounded">
                <Star size={16} className="fill-current text-yellow-200 mr-1" />
                <span>{movie.rating}</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Calendar size={16} className="mr-1" />
                <span>{movie.releaseYear}</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Clock size={16} className="mr-1" />
                <span>{movie.duration}</span>
              </div>
            </div>
            <p className="text-gray-300 mb-6">{movie.genre}</p>
            <div className="flex gap-4 mb-8">
              <button 
                onClick={handleWatchNow}
                className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
              >
                <Play size={20} fill="currentColor" />
                Watch Trailer
              </button>
              <button className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-colors">
                <Heart size={20} />
              </button>
              <button className="bg-gray-800 hover:bg-gray-700 p-3 rounded-full transition-colors">
                <Share size={20} />
              </button>
            </div>
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-2">Overview</h2>
              <p className="text-gray-300 leading-relaxed">{movie.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold mb-2">Director</h3>
                <p className="text-gray-300">{movie.director}</p>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Cast</h3>
                <ul className="text-gray-300">
                  {movie.cast.map((actor, index) => (
                    <li key={index} className="mb-1">{actor}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Similar movies */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">You might also like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Object.values(movieDatabase)
              .filter(m => m.id !== movie.id)
              .map(similarMovie => (
                <div
                  key={similarMovie.id}
                  className="bg-gray-800 rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300"
                  onClick={() => navigate(`/movies/${similarMovie.id}`)}
                >
                  <img
                    src={similarMovie.posterUrl?.startsWith('/') 
                          ? `http://localhost:8080${similarMovie.posterUrl}` 
                          : similarMovie.posterUrl}
                    alt={similarMovie.title}
                    className="w-full h-64 object-cover"
                    onError={(e) => {
                      e.target.src = '/uploads/images/zarni.jpg';
                    }}
                  />
                  <div className="p-3">
                    <h3 className="font-semibold text-sm mb-1 line-clamp-1">{similarMovie.title}</h3>
                    <div className="flex items-center">
                      <Star size={14} className="text-yellow-500 fill-current mr-1" />
                      <span className="text-sm text-gray-300">{similarMovie.rating}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* About the team */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">About Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teamMembers.map(member => (
              <div key={member.id} className="bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-750 transition-colors">
                <TeamPlaceholder name={member.name} />
                <h3 className="text-xl font-bold mb-1 text-white">{member.name}</h3>
                <p className="text-red-400 mb-3">{member.role}</p>
                <p className="text-gray-300 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}