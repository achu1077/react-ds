export const EXTRA_MOVIES = [
  {
    _id: 'featured-squid-game',
    name: 'Squid Game',
    video: 'https://www.youtube.com/watch?v=oqxAJKy0ii4',
    trailer: 'https://www.youtube.com/watch?v=oqxAJKy0ii4',
    desc: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits with deadly high stakes.",
    cast: 'Lee Jung-jae, Park Hae-soo, Wi Ha-joon, HoYeon Jung',
    genre: 'Thriller, Survival Drama, Mystery',
    cover: '/posters/squid-game.jpg',
    poster: '/posters/squid-game.jpg',
    rating: '8.0',
    year: '2021',
    releaseYear: '2021',
  },
  {
    _id: 'featured-alice-in-borderland',
    name: 'Alice in Borderland',
    video: 'https://www.youtube.com/watch?v=49_44FFKZ1M',
    trailer: 'https://www.youtube.com/watch?v=49_44FFKZ1M',
    desc: 'An aimless gamer and his two friends find themselves in a parallel Tokyo, where they are forced to compete in a series of sadistic games to survive.',
    cast: 'Kento Yamazaki, Tao Tsuchiya, Nijiro Murakami, Ayaka Miyoshi',
    genre: 'Sci-Fi, Thriller, Survival Drama',
    cover: '/posters/alice-in-borderland.jpg',
    poster: '/posters/alice-in-borderland.jpg',
    rating: '7.8',
    year: '2020',
    releaseYear: '2020',
  },
  {
    _id: 'featured-game-of-thrones',
    name: 'Game of Thrones',
    video: 'https://youtu.be/bjqEWgDVPe0?si=ygQbpc9gy-Y05LoJ',
    trailer: 'https://youtu.be/bjqEWgDVPe0?si=ygQbpc9gy-Y05LoJ',
    desc: 'Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.',
    cast: 'Kit Harington, Emilia Clarke, Lena Headey, Peter Dinklage',
    genre: 'Action, Adventure, Fantasy Drama',
    cover: '/posters/game-of-thrones.jpg',
    poster: '/posters/game-of-thrones.jpg',
    rating: '9.2',
    year: '2011',
    releaseYear: '2011',
  },
  {
    _id: 'featured-breaking-bad',
    name: 'Breaking Bad',
    video: 'https://youtu.be/HhesaQXLuRY?si=cjGYLQCHqLBE1n4D',
    trailer: 'https://youtu.be/HhesaQXLuRY?si=cjGYLQCHqLBE1n4D',
    desc: 'A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student to secure his family future.',
    cast: 'Bryan Cranston, Anna Gunn, Aaron Paul, Bob Odenkirk',
    genre: 'Crime Drama, Thriller',
    cover: '/posters/breaking-bad.jpg',
    poster: '/posters/breaking-bad.jpg',
    rating: '9.5',
    year: '2008',
    releaseYear: '2008',
  },
  {
    _id: 'featured-dark',
    name: 'Dark',
    video: 'https://youtu.be/ESEUoa-mz2c?si=t5mlSSller2lZmw8',
    trailer: 'https://youtu.be/ESEUoa-mz2c?si=t5mlSSller2lZmw8',
    desc: 'A family saga with a supernatural twist set in a German town where the disappearance of two young children exposes the relationships among four families.',
    cast: 'Louis Hofmann, Lisa Vicari, Oliver Masucci, Jordis Triebel',
    genre: 'Sci-Fi, Mystery, Thriller',
    cover: '/posters/dark.jpg',
    poster: '/posters/dark.jpg',
    rating: '8.7',
    year: '2017',
    releaseYear: '2017',
  },
  {
    _id: 'featured-lost',
    name: 'Lost',
    video: 'https://www.youtube.com/watch?v=KTu8iDynwNc',
    trailer: 'https://www.youtube.com/watch?v=KTu8iDynwNc',
    desc: 'The survivors of a plane crash are forced to work together in order to survive on a seemingly deserted tropical island filled with dark mysteries.',
    cast: "Matthew Fox, Evangeline Lilly, Josh Holloway, Terry O'Quinn",
    genre: 'Adventure, Mystery, Sci-Fi Drama',
    cover: '/posters/lost.jpg',
    poster: '/posters/lost.jpg',
    rating: '8.3',
    year: '2004',
    releaseYear: '2004',
  },
  {
    _id: 'featured-vikings',
    name: 'Vikings',
    video: 'https://www.youtube.com/watch?v=9GgxinPwAGc',
    trailer: 'https://www.youtube.com/watch?v=9GgxinPwAGc',
    desc: 'Vikings transports us to the brutal and mysterious world of Ragnar Lothbrok, a Viking warrior and farmer who yearns to explore and raid distant shores across the ocean.',
    cast: 'Travis Fimmel, Katheryn Winnick, Clive Standen, Gustaf Skarsgard',
    genre: 'Action, Adventure, Historical Drama',
    cover: '/posters/vikings.jpg',
    poster: '/posters/vikings.jpg',
    rating: '8.5',
    year: '2013',
    releaseYear: '2013',
  },
];

export function withExtraMovies(apiMovies, searchQuery = '') {
  const baseList = Array.isArray(apiMovies) ? apiMovies : [];
  const existingNames = new Set(
    baseList.map((m) => String(m?.name || m?.title || '').trim().toLowerCase())
  );
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const missingExtras = EXTRA_MOVIES.filter((movie) => {
    const nameKey = movie.name.toLowerCase();
    if (existingNames.has(nameKey)) return false;
    if (normalizedQuery && !nameKey.includes(normalizedQuery)) return false;
    return true;
  });

  return [...baseList, ...missingExtras];
}
