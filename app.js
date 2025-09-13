// Netflix Clone JavaScript - Fully Functional

// Application data
const appData = {
  "featuredContent": [
    {
      "id": "f1",
      "title": "Stranger Things",
      "description": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
      "image": "https://images.unsplash.com/photo-1518991043280-1da61fb69459?w=1200&h=600&fit=crop",
      "year": 2023,
      "rating": "TV-14",
      "duration": "4 Seasons",
      "type": "series",
      "genre": ["Sci-Fi", "Drama", "Horror"],
      "cast": ["Millie Bobby Brown", "Finn Wolfhard", "David Harbour"],
      "episodes": [
        {"title": "The Vanishing of Will Byers", "duration": "47 min"},
        {"title": "The Weirdo on Maple Street", "duration": "55 min"},
        {"title": "Holly, Jolly", "duration": "51 min"}
      ]
    },
    {
      "id": "f2", 
      "title": "The Crown",
      "description": "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
      "image": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop",
      "year": 2023,
      "rating": "TV-MA",
      "duration": "6 Seasons",
      "type": "series",
      "genre": ["Drama", "Biography", "History"],
      "cast": ["Imelda Staunton", "Jonathan Pryce", "Lesley Manville"],
      "episodes": [
        {"title": "Wolferton Splash", "duration": "58 min"},
        {"title": "Hyde Park Corner", "duration": "56 min"},
        {"title": "Windsor", "duration": "59 min"}
      ]
    },
    {
      "id": "f3",
      "title": "Wednesday",
      "description": "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while navigating her years at Nevermore Academy.",
      "image": "https://images.unsplash.com/photo-1509909756405-be0199881695?w=1200&h=600&fit=crop",
      "year": 2024,
      "rating": "TV-14", 
      "duration": "1 Season",
      "type": "series",
      "genre": ["Comedy", "Horror", "Mystery"],
      "cast": ["Jenna Ortega", "Emma Myers", "Hunter Doohan"],
      "episodes": [
        {"title": "Wednesday's Child Is Full of Woe", "duration": "51 min"},
        {"title": "Woe Is the Loneliest Number", "duration": "49 min"},
        {"title": "The Good, The Bad & The Hyde", "duration": "50 min"}
      ]
    }
  ],
  "categories": {
    "trending": {
      "title": "Trending Now",
      "content": [
        {
          "id": "t1",
          "title": "Money Heist",
          "image": "https://images.unsplash.com/photo-1489599763913-2c5b6ded2ade?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Crime", "Drama", "Thriller"],
          "description": "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain.",
          "cast": ["Álvaro Morte", "Itziar Ituño", "Pedro Alonso"],
          "duration": "5 Seasons"
        },
        {
          "id": "t2",
          "title": "Squid Game",
          "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Drama", "Mystery", "Thriller"],
          "description": "Hundreds of cash-strapped players accept a strange invitation to compete in children's games for a tempting prize.",
          "cast": ["Lee Jung-jae", "Park Hae-soo", "Wi Ha-jun"],
          "duration": "1 Season"
        },
        {
          "id": "t3",
          "title": "Ozark",
          "image": "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Crime", "Drama", "Thriller"],
          "description": "A financial advisor drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss.",
          "cast": ["Jason Bateman", "Laura Linney", "Sofia Hublitz"],
          "duration": "4 Seasons"
        },
        {
          "id": "t4",
          "title": "The Witcher",
          "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Action", "Adventure", "Fantasy"],
          "description": "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
          "cast": ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
          "duration": "3 Seasons"
        },
        {
          "id": "t5",
          "title": "Breaking Bad",
          "image": "https://images.unsplash.com/photo-1489599763913-2c5b6ded2ade?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Crime", "Drama", "Thriller"],
          "description": "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine.",
          "cast": ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
          "duration": "5 Seasons"
        }
      ]
    },
    "popular": {
      "title": "Popular on Netflix",
      "content": [
        {
          "id": "p1",
          "title": "The Queen's Gambit",
          "image": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-14",
          "type": "series",
          "genre": ["Drama"],
          "description": "In a 1950s orphanage, a young girl reveals an astonishing talent for chess and begins an unlikely journey to stardom.",
          "cast": ["Anya Taylor-Joy", "Bill Camp", "Marielle Heller"],
          "duration": "1 Season"
        },
        {
          "id": "p2",
          "title": "Bridgerton",
          "image": "https://images.unsplash.com/photo-1509909756405-be0199881695?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Drama", "Romance"],
          "description": "The eight close-knit siblings of the Bridgerton family look for love and happiness in London high society.",
          "cast": ["Nicola Coughlan", "Jonathan Bailey", "Simone Ashley"],
          "duration": "3 Seasons"
        },
        {
          "id": "p3",
          "title": "Dark",
          "image": "https://images.unsplash.com/photo-1518991043280-1da61fb69459?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Drama", "Mystery", "Sci-Fi"],
          "description": "A missing child causes four families to help each other for answers and forcing them to enter a world of mystery.",
          "cast": ["Louis Hofmann", "Oliver Masucci", "Jördis Triebel"],
          "duration": "3 Seasons"
        },
        {
          "id": "p4",
          "title": "Narcos",
          "image": "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Biography", "Crime", "Drama"],
          "description": "A chronicled look at the criminal exploits of Colombian drug lord Pablo Escobar and DEA's pursuit of the cartels.",
          "cast": ["Wagner Moura", "Boyd Holbrook", "Pedro Pascal"],
          "duration": "3 Seasons"
        },
        {
          "id": "p5",
          "title": "House of Cards",
          "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Drama"],
          "description": "A Congressman works with his equally conniving wife to exact revenge on the people who betrayed him.",
          "cast": ["Kevin Spacey", "Robin Wright", "Michael Kelly"],
          "duration": "6 Seasons"
        }
      ]
    },
    "action": {
      "title": "Action Movies",
      "content": [
        {
          "id": "a1",
          "title": "Extraction",
          "image": "https://images.unsplash.com/photo-1489599763913-2c5b6ded2ade?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "R",
          "type": "movie",
          "genre": ["Action", "Thriller"],
          "description": "A black-market mercenary has nothing to lose when his skills are solicited to rescue the kidnapped son of an imprisoned international crime lord.",
          "cast": ["Chris Hemsworth", "Rudhraksh Jaiswal", "Randeep Hooda"],
          "duration": "116 min"
        },
        {
          "id": "a2",
          "title": "The Old Guard",
          "image": "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "R",
          "type": "movie",
          "genre": ["Action", "Adventure"],
          "description": "A covert team of immortal mercenaries are suddenly exposed and must now fight to keep their identity a secret.",
          "cast": ["Charlize Theron", "KiKi Layne", "Matthias Schoenaerts"],
          "duration": "125 min"
        },
        {
          "id": "a3",
          "title": "6 Underground",
          "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "R",
          "type": "movie",
          "genre": ["Action", "Thriller"],
          "description": "Six individuals from all around the globe, each the very best at what they do, have been chosen to work as a team.",
          "cast": ["Ryan Reynolds", "Mélanie Laurent", "Manuel Garcia-Rulfo"],
          "duration": "128 min"
        },
        {
          "id": "a4",
          "title": "Triple Frontier",
          "image": "https://images.unsplash.com/photo-1518991043280-1da61fb69459?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "R",
          "type": "movie",
          "genre": ["Action", "Adventure"],
          "description": "Loyalties are tested when five friends and former special forces operatives reunite to take down a South American drug lord.",
          "cast": ["Ben Affleck", "Oscar Isaac", "Charlie Hunnam"],
          "duration": "125 min"
        },
        {
          "id": "a5",
          "title": "Bright",
          "image": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "movie",
          "genre": ["Action", "Fantasy"],
          "description": "Set in a world where mystical creatures live side by side with humans. A human cop is forced to work with an Orc.",
          "cast": ["Will Smith", "Joel Edgerton", "Noomi Rapace"],
          "duration": "117 min"
        }
      ]
    },
    "comedy": {
      "title": "Comedy Shows",
      "content": [
        {
          "id": "c1",
          "title": "The Good Place",
          "image": "https://images.unsplash.com/photo-1509909756405-be0199881695?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-14",
          "type": "series",
          "genre": ["Comedy", "Fantasy"],
          "description": "A woman struggles to be a good person when she realizes she's been mistakenly sent to the Good Place instead of the Bad Place.",
          "cast": ["Kristen Bell", "Ted Danson", "William Jackson Harper"],
          "duration": "4 Seasons"
        },
        {
          "id": "c2",
          "title": "Brooklyn Nine-Nine",
          "image": "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-14",
          "type": "series",
          "genre": ["Comedy", "Crime"],
          "description": "Comedy series following the exploits of Det. Jake Peralta and his diverse, lovable colleagues as they police Brooklyn's 99th Precinct.",
          "cast": ["Andy Samberg", "Stephanie Beatriz", "Terry Crews"],
          "duration": "8 Seasons"
        },
        {
          "id": "c3",
          "title": "Schitt's Creek",
          "image": "https://images.unsplash.com/photo-1489599763913-2c5b6ded2ade?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-14",
          "type": "series",
          "genre": ["Comedy"],
          "description": "When rich video-store magnate Johnny Rose loses his fortune, he and his family must relocate to a small town they once bought as a joke.",
          "cast": ["Eugene Levy", "Catherine O'Hara", "Dan Levy"],
          "duration": "6 Seasons"
        },
        {
          "id": "c4",
          "title": "The Office",
          "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-14",
          "type": "series",
          "genre": ["Comedy"],
          "description": "A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.",
          "cast": ["Steve Carell", "John Krasinski", "Jenna Fischer"],
          "duration": "9 Seasons"
        },
        {
          "id": "c5",
          "title": "Arrested Development",
          "image": "https://images.unsplash.com/photo-1518991043280-1da61fb69459?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-14",
          "type": "series",
          "genre": ["Comedy"],
          "description": "Level-headed son Michael Bluth takes over family affairs after his father is imprisoned for corporate fraud.",
          "cast": ["Jason Bateman", "Portia de Rossi", "Will Arnett"],
          "duration": "5 Seasons"
        }
      ]
    },
    "documentaries": {
      "title": "Documentaries",
      "content": [
        {
          "id": "d1",
          "title": "Making a Murderer",
          "image": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Documentary", "Crime"],
          "description": "Filmed over a 10-year period, this real-life thriller follows a DNA exoneree who becomes the prime suspect in another murder.",
          "cast": ["Steven Avery", "Dolores Avery", "Brendan Dassey"],
          "duration": "2 Seasons"
        },
        {
          "id": "d2",
          "title": "Tiger King",
          "image": "https://images.unsplash.com/photo-1509909756405-be0199881695?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Documentary", "Biography"],
          "description": "A rivalry between big cat eccentrics takes a dark turn when one tries to hire a hitman to kill her chief rival.",
          "cast": ["Joe Exotic", "Carole Baskin", "Doc Antle"],
          "duration": "2 Seasons"
        },
        {
          "id": "d3",
          "title": "Our Planet",
          "image": "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-G",
          "type": "series",
          "genre": ["Documentary"],
          "description": "Experience our planet's natural beauty and examine how climate change impacts all living creatures.",
          "cast": ["David Attenborough"],
          "duration": "1 Season"
        },
        {
          "id": "d4",
          "title": "Wild Wild Country",
          "image": "https://images.unsplash.com/photo-1489599763913-2c5b6ded2ade?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "TV-MA",
          "type": "series",
          "genre": ["Documentary"],
          "description": "When a controversial guru builds a utopian city in rural Oregon, it leads to conflict with locals over land use and ideology.",
          "cast": ["Ma Anand Sheela", "Bhagwan Shree Rajneesh"],
          "duration": "1 Season"
        },
        {
          "id": "d5",
          "title": "The Social Dilemma",
          "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop",
          "year": 2023,
          "rating": "PG-13",
          "type": "movie",
          "genre": ["Documentary"],
          "description": "Tech experts sound the alarm on the dangerous human impact of social networking, with dramatic programming exploring addiction.",
          "cast": ["Tristan Harris", "Jeff Seibert", "Bailey Richardson"],
          "duration": "94 min"
        }
      ]
    }
  }
};

// Global state management
const appState = {
  currentView: 'home',
  currentFeaturedIndex: 0,
  myList: new Set(),
  likedItems: new Set(),
  dislikedItems: new Set(),
  searchQuery: '',
  currentFilters: {
    genre: '',
    sort: 'default'
  },
  isPlaying: false,
  currentPlayingItem: null,
  heroRotationInterval: null,
  progressInterval: null,
  currentProgress: 0
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing app...');
  
  // Small delay to ensure all elements are rendered
  setTimeout(() => {
    initializeApp();
  }, 100);
});

function initializeApp() {
  console.log('Initializing Netflix Clone...');
  
  try {
    // Initialize hero banner
    initializeHeroBanner();
    
    // Load all content immediately
    loadAllContent();
    
    // Setup all event listeners
    setupEventListeners();
    
    // Add fade-in effect
    document.body.classList.add('fade-in');
    
    console.log('App initialized successfully');
    
    // Show welcome toast
    setTimeout(() => {
      showToast('Welcome to Netflix Clone!', 'success');
    }, 500);
    
  } catch (error) {
    console.error('Error initializing app:', error);
    showToast('Error loading application', 'error');
  }
}

function initializeHeroBanner() {
  updateHeroBanner();
  startHeroRotation();
}

function startHeroRotation() {
  if (appState.heroRotationInterval) {
    clearInterval(appState.heroRotationInterval);
  }
  
  appState.heroRotationInterval = setInterval(() => {
    appState.currentFeaturedIndex = (appState.currentFeaturedIndex + 1) % appData.featuredContent.length;
    updateHeroBanner();
  }, 5000);
}

function updateHeroBanner() {
  const featured = appData.featuredContent[appState.currentFeaturedIndex];
  const heroTitle = document.getElementById('heroTitle');
  const heroDescription = document.getElementById('heroDescription');
  const heroBanner = document.getElementById('heroBanner');
  
  if (heroTitle) heroTitle.textContent = featured.title;
  if (heroDescription) heroDescription.textContent = featured.description;
  if (heroBanner) heroBanner.style.backgroundImage = `url(${featured.image})`;
}

function loadAllContent() {
  console.log('Loading all content...');
  
  const sliderMappings = {
    'trendingSlider': 'trending',
    'popularSlider': 'popular',
    'actionSlider': 'action',
    'comedySlider': 'comedy',
    'documentariesSlider': 'documentaries'
  };
  
  Object.entries(sliderMappings).forEach(([sliderId, categoryKey]) => {
    const category = appData.categories[categoryKey];
    if (category && category.content) {
      console.log(`Loading ${categoryKey} with ${category.content.length} items`);
      loadContentSlider(sliderId, category.content);
    } else {
      console.warn(`Category ${categoryKey} not found or has no content`);
    }
  });
  
  updateMyListDisplay();
}

function loadContentSlider(sliderId, content) {
  const slider = document.getElementById(sliderId);
  if (!slider) {
    console.warn(`Slider ${sliderId} not found`);
    return;
  }
  
  if (!content || content.length === 0) {
    console.warn(`No content provided for ${sliderId}`);
    return;
  }
  
  console.log(`Loading ${content.length} items into ${sliderId}`);
  
  // Clear existing content
  slider.innerHTML = '';
  
  // Create movie cards
  content.forEach((item, index) => {
    try {
      const card = createMovieCard(item);
      slider.appendChild(card);
      console.log(`Added card ${index + 1}: ${item.title}`);
    } catch (error) {
      console.error(`Error creating card for ${item.title}:`, error);
    }
  });
  
  console.log(`Successfully loaded ${slider.children.length} cards into ${sliderId}`);
}

function createMovieCard(item) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  card.style.backgroundImage = `url(${item.image})`;
  card.setAttribute('data-id', item.id);
  
  const overlay = document.createElement('div');
  overlay.className = 'movie-card-overlay';
  
  const title = document.createElement('div');
  title.className = 'movie-card-title';
  title.textContent = item.title;
  
  const meta = document.createElement('div');
  meta.className = 'movie-card-meta';
  meta.textContent = `${item.year} • ${item.rating}`;
  
  const buttons = document.createElement('div');
  buttons.className = 'movie-card-buttons';
  
  // Play button
  const playBtn = document.createElement('button');
  playBtn.className = 'card-btn play-btn';
  playBtn.innerHTML = '▶';
  playBtn.title = 'Play';
  playBtn.onclick = (e) => {
    e.stopPropagation();
    openVideoPlayer(item);
  };
  
  // Add to list button
  const listBtn = document.createElement('button');
  listBtn.className = 'card-btn list-btn';
  listBtn.innerHTML = appState.myList.has(item.id) ? '✓' : '+';
  listBtn.title = appState.myList.has(item.id) ? 'Remove from My List' : 'Add to My List';
  if (appState.myList.has(item.id)) listBtn.classList.add('active');
  listBtn.onclick = (e) => {
    e.stopPropagation();
    toggleMyList(item.id);
  };
  
  // Like button
  const likeBtn = document.createElement('button');
  likeBtn.className = 'card-btn like-btn';
  likeBtn.innerHTML = '👍';
  likeBtn.title = 'Like';
  if (appState.likedItems.has(item.id)) likeBtn.classList.add('liked');
  likeBtn.onclick = (e) => {
    e.stopPropagation();
    toggleLike(item.id);
  };
  
  buttons.appendChild(playBtn);
  buttons.appendChild(listBtn);
  buttons.appendChild(likeBtn);
  
  overlay.appendChild(title);
  overlay.appendChild(meta);
  overlay.appendChild(buttons);
  card.appendChild(overlay);
  
  // Card click opens modal
  card.onclick = () => openModal(item);
  
  return card;
}

function setupEventListeners() {
  console.log('Setting up event listeners...');
  
  // Navigation menu
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', handleNavigation);
  });
  
  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileMenuToggle');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', toggleMobileMenu);
  }
  
  // Search functionality
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClear');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }
  if (searchClear) {
    searchClear.addEventListener('click', clearSearch);
  }
  
  // Profile dropdown
  const profileIcon = document.getElementById('profileIcon');
  const profileDropdown = document.getElementById('profileDropdown');
  if (profileIcon) {
    profileIcon.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleProfileDropdown();
    });
  }
  if (profileDropdown) {
    profileDropdown.addEventListener('click', handleProfileAction);
  }
  
  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (profileDropdown && profileIcon && 
        !profileIcon.contains(e.target) && !profileDropdown.contains(e.target)) {
      profileDropdown.classList.add('hidden');
    }
  });
  
  // Hero buttons
  const heroPlayBtn = document.getElementById('heroPlayBtn');
  const heroInfoBtn = document.getElementById('heroInfoBtn');
  if (heroPlayBtn) {
    heroPlayBtn.addEventListener('click', () => {
      const currentFeatured = appData.featuredContent[appState.currentFeaturedIndex];
      openVideoPlayer(currentFeatured);
    });
  }
  if (heroInfoBtn) {
    heroInfoBtn.addEventListener('click', () => {
      const currentFeatured = appData.featuredContent[appState.currentFeaturedIndex];
      openModal(currentFeatured);
    });
  }
  
  // Content filters
  const genreFilter = document.getElementById('genreFilter');
  const sortFilter = document.getElementById('sortFilter');
  if (genreFilter) genreFilter.addEventListener('change', applyFilters);
  if (sortFilter) sortFilter.addEventListener('change', applyFilters);
  
  // Row navigation
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('row-nav')) {
      handleRowNavigation(e);
    }
  });
  
  // Video player controls
  const playPauseBtn = document.getElementById('playPauseBtn');
  const closePlayerBtn = document.getElementById('closePlayerBtn');
  const volumeSlider = document.getElementById('volumeSlider');
  
  if (playPauseBtn) playPauseBtn.addEventListener('click', togglePlayPause);
  if (closePlayerBtn) closePlayerBtn.addEventListener('click', closeVideoPlayer);
  if (volumeSlider) volumeSlider.addEventListener('input', updateVolume);
  
  // Modal controls
  const modalClose = document.getElementById('modalClose');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalPlayBtn = document.getElementById('modalPlayBtn');
  const modalListBtn = document.getElementById('modalListBtn');
  const modalLikeBtn = document.getElementById('modalLikeBtn');
  const modalDislikeBtn = document.getElementById('modalDislikeBtn');
  
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
  if (modalPlayBtn) modalPlayBtn.addEventListener('click', playFromModal);
  if (modalListBtn) modalListBtn.addEventListener('click', toggleModalList);
  if (modalLikeBtn) modalLikeBtn.addEventListener('click', toggleModalLike);
  if (modalDislikeBtn) modalDislikeBtn.addEventListener('click', toggleModalDislike);
  
  // Confirmation modal
  const confirmCancel = document.getElementById('confirmCancel');
  const confirmOk = document.getElementById('confirmOk');
  if (confirmCancel) confirmCancel.addEventListener('click', closeConfirmModal);
  if (confirmOk) confirmOk.addEventListener('click', handleConfirmAction);
  
  // Keyboard navigation
  document.addEventListener('keydown', handleKeyPress);
  
  // Navbar scroll effect
  window.addEventListener('scroll', handleNavbarScroll);
  
  console.log('Event listeners setup complete');
}

function handleNavigation(e) {
  e.preventDefault();
  const category = e.target.dataset.category;
  
  console.log(`Navigating to: ${category}`);
  
  // Update active state
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  e.target.classList.add('active');
  
  // Close mobile menu
  const navMenu = document.getElementById('navMenu');
  if (navMenu) navMenu.classList.remove('active');
  
  // Switch view
  switchView(category);
}

function switchView(view) {
  console.log(`Switching to view: ${view}`);
  appState.currentView = view;
  
  // Hide all content sections first
  const contentRows = document.querySelectorAll('.content-row');
  const myListRow = document.getElementById('myListRow');
  const contentFilters = document.getElementById('contentFilters');
  
  contentRows.forEach(row => {
    if (row.id !== 'myListRow') {
      row.classList.remove('hidden');
    }
  });
  
  if (myListRow) myListRow.classList.add('hidden');
  if (contentFilters) contentFilters.style.display = 'none';
  
  switch (view) {
    case 'home':
      loadAllContent();
      break;
    case 'series':
      filterContentByType('series');
      if (contentFilters) contentFilters.style.display = 'block';
      break;
    case 'movies':
      filterContentByType('movie');
      if (contentFilters) contentFilters.style.display = 'block';
      break;
    case 'new':
      filterContentByYear(2024);
      if (contentFilters) contentFilters.style.display = 'block';
      break;
    case 'mylist':
      showMyList();
      break;
  }
  
  const viewName = view === 'mylist' ? 'My List' : 
                  view === 'series' ? 'TV Shows' :
                  view === 'movies' ? 'Movies' :
                  view === 'new' ? 'New & Popular' : 'Home';
  
  showToast(`Switched to ${viewName}`);
}

function filterContentByType(type) {
  const allContent = getAllContent();
  const filteredContent = allContent.filter(item => item.type === type);
  updateAllSliders(filteredContent);
}

function filterContentByYear(year) {
  const allContent = getAllContent();
  const filteredContent = allContent.filter(item => item.year >= year);
  updateAllSliders(filteredContent);
}

function getAllContent() {
  let allContent = [...appData.featuredContent];
  Object.values(appData.categories).forEach(category => {
    if (category.content) {
      allContent = allContent.concat(category.content);
    }
  });
  return allContent;
}

function updateAllSliders(content) {
  const sliders = ['trendingSlider', 'popularSlider', 'actionSlider', 'comedySlider', 'documentariesSlider'];
  sliders.forEach(sliderId => {
    loadContentSlider(sliderId, content);
  });
}

function showMyList() {
  const contentRows = document.querySelectorAll('.content-row');
  const myListRow = document.getElementById('myListRow');
  
  contentRows.forEach(row => {
    if (row.id !== 'myListRow') {
      row.classList.add('hidden');
    }
  });
  
  if (myListRow) {
    myListRow.classList.remove('hidden');
    updateMyListDisplay();
  }
}

function updateMyListDisplay() {
  const myListSlider = document.getElementById('myListSlider');
  if (!myListSlider) return;
  
  const allContent = getAllContent();
  const myListContent = allContent.filter(item => appState.myList.has(item.id));
  
  if (myListContent.length === 0) {
    myListSlider.innerHTML = '<div class="empty-list"><p>Your list is empty. Add titles by selecting the + button on shows and movies.</p></div>';
  } else {
    myListSlider.innerHTML = '';
    myListContent.forEach(item => {
      const card = createMovieCard(item);
      myListSlider.appendChild(card);
    });
  }
}

function toggleMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  if (navMenu) {
    navMenu.classList.toggle('active');
  }
}

function handleSearch(e) {
  const query = e.target.value.toLowerCase().trim();
  appState.searchQuery = query;
  
  const searchClear = document.getElementById('searchClear');
  if (searchClear) {
    searchClear.classList.toggle('hidden', query === '');
  }
  
  if (query === '') {
    switchView(appState.currentView);
    return;
  }
  
  const allContent = getAllContent();
  const filteredContent = allContent.filter(item => 
    item.title.toLowerCase().includes(query) ||
    item.description.toLowerCase().includes(query) ||
    item.genre.some(g => g.toLowerCase().includes(query)) ||
    (item.cast && item.cast.some(c => c.toLowerCase().includes(query)))
  );
  
  updateAllSliders(filteredContent);
  
  if (filteredContent.length === 0) {
    showToast('No results found', 'error');
  } else {
    showToast(`Found ${filteredContent.length} results`);
  }
}

function clearSearch() {
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClear');
  
  if (searchInput) searchInput.value = '';
  if (searchClear) searchClear.classList.add('hidden');
  
  appState.searchQuery = '';
  switchView(appState.currentView);
}

function toggleProfileDropdown() {
  const profileDropdown = document.getElementById('profileDropdown');
  if (profileDropdown) {
    profileDropdown.classList.toggle('hidden');
  }
}

function handleProfileAction(e) {
  if (!e.target.classList.contains('profile-option')) return;
  
  const action = e.target.dataset.action;
  const profileDropdown = document.getElementById('profileDropdown');
  if (profileDropdown) profileDropdown.classList.add('hidden');
  
  switch (action) {
    case 'settings':
      showToast('Account Settings - Feature coming soon!');
      break;
    case 'help':
      showToast('Help Center - Feature coming soon!');
      break;
    case 'signout':
      showConfirmDialog('Sign Out', 'Are you sure you want to sign out?', () => {
        showToast('Signed out successfully');
      });
      break;
  }
}

function applyFilters() {
  const genreFilter = document.getElementById('genreFilter');
  const sortFilter = document.getElementById('sortFilter');
  
  if (genreFilter) appState.currentFilters.genre = genreFilter.value;
  if (sortFilter) appState.currentFilters.sort = sortFilter.value;
  
  let allContent = getAllContent();
  
  // Apply current view filter first
  if (appState.currentView === 'series') {
    allContent = allContent.filter(item => item.type === 'series');
  } else if (appState.currentView === 'movies') {
    allContent = allContent.filter(item => item.type === 'movie');
  } else if (appState.currentView === 'new') {
    allContent = allContent.filter(item => item.year >= 2024);
  }
  
  // Apply genre filter
  if (appState.currentFilters.genre) {
    allContent = allContent.filter(item => 
      item.genre.includes(appState.currentFilters.genre)
    );
  }
  
  // Apply sorting
  switch (appState.currentFilters.sort) {
    case 'recent':
      allContent.sort((a, b) => b.year - a.year);
      break;
    case 'popular':
      allContent.sort((a, b) => a.id.localeCompare(b.id));
      break;
    case 'az':
      allContent.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'year':
      allContent.sort((a, b) => b.year - a.year);
      break;
  }
  
  updateAllSliders(allContent);
  showToast(`Applied filters: ${appState.currentFilters.genre || 'All Genres'}, ${appState.currentFilters.sort}`);
}

function handleRowNavigation(e) {
  const sliderId = e.target.dataset.slider;
  const slider = document.getElementById(sliderId);
  if (!slider) return;
  
  const isLeft = e.target.classList.contains('row-nav-left');
  const scrollAmount = 400;
  const currentScroll = slider.scrollLeft;
  
  const newScroll = isLeft ? currentScroll - scrollAmount : currentScroll + scrollAmount;
  
  slider.scrollTo({
    left: newScroll,
    behavior: 'smooth'
  });
}

function openVideoPlayer(item) {
  console.log(`Opening video player for: ${item.title}`);
  
  appState.currentPlayingItem = item;
  appState.isPlaying = true;
  appState.currentProgress = 0;
  
  const playingTitle = document.getElementById('playingTitle');
  const videoPlayerOverlay = document.getElementById('videoPlayerOverlay');
  const playPauseBtn = document.getElementById('playPauseBtn');
  
  if (playingTitle) playingTitle.textContent = item.title;
  if (videoPlayerOverlay) videoPlayerOverlay.classList.remove('hidden');
  if (playPauseBtn) playPauseBtn.textContent = '⏸';
  
  // Pause hero rotation
  if (appState.heroRotationInterval) {
    clearInterval(appState.heroRotationInterval);
  }
  
  // Start progress simulation
  startProgressSimulation();
  
  document.body.style.overflow = 'hidden';
  showToast(`Playing ${item.title}`);
}

function closeVideoPlayer() {
  const videoPlayerOverlay = document.getElementById('videoPlayerOverlay');
  if (videoPlayerOverlay) videoPlayerOverlay.classList.add('hidden');
  
  appState.isPlaying = false;
  appState.currentPlayingItem = null;
  
  // Stop progress simulation
  if (appState.progressInterval) {
    clearInterval(appState.progressInterval);
  }
  
  // Resume hero rotation
  startHeroRotation();
  
  document.body.style.overflow = 'auto';
  showToast('Video player closed');
}

function togglePlayPause() {
  appState.isPlaying = !appState.isPlaying;
  const playPauseBtn = document.getElementById('playPauseBtn');
  if (playPauseBtn) {
    playPauseBtn.textContent = appState.isPlaying ? '⏸' : '▶';
  }
  
  if (appState.isPlaying) {
    startProgressSimulation();
    showToast('Playing');
  } else {
    if (appState.progressInterval) {
      clearInterval(appState.progressInterval);
    }
    showToast('Paused');
  }
}

function startProgressSimulation() {
  if (appState.progressInterval) {
    clearInterval(appState.progressInterval);
  }
  
  appState.progressInterval = setInterval(() => {
    if (appState.isPlaying) {
      appState.currentProgress += 0.1;
      if (appState.currentProgress >= 100) {
        appState.currentProgress = 100;
        clearInterval(appState.progressInterval);
        showToast('Video finished');
      }
      const progressFill = document.getElementById('progressFill');
      if (progressFill) {
        progressFill.style.width = `${appState.currentProgress}%`;
      }
    }
  }, 50);
}

function updateVolume() {
  const volumeSlider = document.getElementById('volumeSlider');
  if (volumeSlider) {
    const volume = volumeSlider.value;
    volumeSlider.style.background = `linear-gradient(to right, #e50914 0%, #e50914 ${volume}%, #333 ${volume}%, #333 100%)`;
    showToast(`Volume: ${volume}%`);
  }
}

function toggleMyList(itemId) {
  if (appState.myList.has(itemId)) {
    appState.myList.delete(itemId);
    showToast('Removed from My List', 'success');
  } else {
    appState.myList.add(itemId);
    showToast('Added to My List', 'success');
  }
  
  // Update all related buttons
  updateMyListButtons(itemId);
  
  // Update My List display if currently viewing it
  if (appState.currentView === 'mylist') {
    updateMyListDisplay();
  }
}

function updateMyListButtons(itemId) {
  document.querySelectorAll(`[data-id="${itemId}"] .list-btn`).forEach(btn => {
    btn.innerHTML = appState.myList.has(itemId) ? '✓' : '+';
    btn.title = appState.myList.has(itemId) ? 'Remove from My List' : 'Add to My List';
    btn.classList.toggle('active', appState.myList.has(itemId));
  });
}

function toggleLike(itemId) {
  if (appState.likedItems.has(itemId)) {
    appState.likedItems.delete(itemId);
    showToast('Removed like');
  } else {
    appState.likedItems.add(itemId);
    appState.dislikedItems.delete(itemId);
    showToast('Added to liked items', 'success');
  }
  updateLikeDislikeButtons(itemId);
}

function toggleDislike(itemId) {
  if (appState.dislikedItems.has(itemId)) {
    appState.dislikedItems.delete(itemId);
    showToast('Removed dislike');
  } else {
    appState.dislikedItems.add(itemId);
    appState.likedItems.delete(itemId);
    showToast('Added to disliked items');
  }
  updateLikeDislikeButtons(itemId);
}

function updateLikeDislikeButtons(itemId) {
  document.querySelectorAll(`[data-id="${itemId}"] .like-btn`).forEach(btn => {
    btn.classList.toggle('liked', appState.likedItems.has(itemId));
    btn.classList.toggle('disliked', appState.dislikedItems.has(itemId));
  });
}

function openModal(item) {
  console.log(`Opening modal for: ${item.title}`);
  
  // Populate modal with item data
  const elements = {
    modalTitle: item.title,
    modalImage: item.image,
    modalYear: item.year,
    modalRating: item.rating,
    modalDuration: item.duration,
    modalDescription: item.description,
    modalCast: item.cast ? item.cast.join(', ') : 'N/A',
    modalGenre: item.genre.join(', ')
  };
  
  Object.entries(elements).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) {
      if (id === 'modalImage') {
        element.src = value;
        element.alt = item.title;
      } else {
        element.textContent = value;
      }
    }
  });
  
  // Update button states
  updateModalButtons(item.id);
  
  // Show episodes if it's a series
  showEpisodes(item);
  
  // Show similar content
  showSimilarContent(item);
  
  const movieModal = document.getElementById('movieModal');
  if (movieModal) {
    movieModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    // Pause hero rotation
    if (appState.heroRotationInterval) {
      clearInterval(appState.heroRotationInterval);
    }
  }
}

function updateModalButtons(itemId) {
  const modalListBtn = document.getElementById('modalListBtn');
  const modalLikeBtn = document.getElementById('modalLikeBtn');
  const modalDislikeBtn = document.getElementById('modalDislikeBtn');
  
  if (modalListBtn) {
    modalListBtn.textContent = appState.myList.has(itemId) ? '✓ In My List' : '+ Add to List';
    modalListBtn.classList.toggle('active', appState.myList.has(itemId));
    modalListBtn.dataset.itemId = itemId;
  }
  
  if (modalLikeBtn) {
    modalLikeBtn.classList.toggle('active', appState.likedItems.has(itemId));
    modalLikeBtn.dataset.itemId = itemId;
  }
  
  if (modalDislikeBtn) {
    modalDislikeBtn.classList.toggle('active', appState.dislikedItems.has(itemId));
    modalDislikeBtn.dataset.itemId = itemId;
  }
}

function showEpisodes(item) {
  const episodesContainer = document.getElementById('modalEpisodes');
  if (!episodesContainer) return;
  
  if (item.episodes && item.episodes.length > 0) {
    episodesContainer.innerHTML = '<h3>Episodes</h3><div class="episode-list"></div>';
    const episodeList = episodesContainer.querySelector('.episode-list');
    
    item.episodes.forEach((episode, index) => {
      const episodeItem = document.createElement('div');
      episodeItem.className = 'episode-item';
      episodeItem.innerHTML = `<strong>Episode ${index + 1}:</strong> ${episode.title} (${episode.duration})`;
      episodeList.appendChild(episodeItem);
    });
  } else {
    episodesContainer.innerHTML = '';
  }
}

function showSimilarContent(item) {
  const allContent = getAllContent();
  const similarContent = allContent.filter(content => 
    content.id !== item.id && 
    content.genre.some(genre => item.genre.includes(genre))
  ).slice(0, 6);
  
  const similarContainer = document.getElementById('similarContent');
  if (!similarContainer) return;
  
  similarContainer.innerHTML = '';
  
  similarContent.forEach(similar => {
    const similarItem = document.createElement('div');
    similarItem.className = 'similar-item';
    similarItem.style.backgroundImage = `url(${similar.image})`;
    similarItem.title = similar.title;
    similarItem.addEventListener('click', () => {
      closeModal();
      setTimeout(() => openModal(similar), 100);
    });
    similarContainer.appendChild(similarItem);
  });
}

function closeModal() {
  const movieModal = document.getElementById('movieModal');
  if (movieModal) {
    movieModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    
    // Resume hero rotation
    startHeroRotation();
  }
}

function playFromModal() {
  const modalListBtn = document.getElementById('modalListBtn');
  if (modalListBtn) {
    const itemId = modalListBtn.dataset.itemId;
    const item = getAllContent().find(content => content.id === itemId);
    if (item) {
      closeModal();
      openVideoPlayer(item);
    }
  }
}

function toggleModalList() {
  const modalListBtn = document.getElementById('modalListBtn');
  if (modalListBtn) {
    const itemId = modalListBtn.dataset.itemId;
    toggleMyList(itemId);
    updateModalButtons(itemId);
  }
}

function toggleModalLike() {
  const modalLikeBtn = document.getElementById('modalLikeBtn');
  if (modalLikeBtn) {
    const itemId = modalLikeBtn.dataset.itemId;
    toggleLike(itemId);
    updateModalButtons(itemId);
  }
}

function toggleModalDislike() {
  const modalDislikeBtn = document.getElementById('modalDislikeBtn');
  if (modalDislikeBtn) {
    const itemId = modalDislikeBtn.dataset.itemId;
    toggleDislike(itemId);
    updateModalButtons(itemId);
  }
}

function showConfirmDialog(title, message, onConfirm) {
  const confirmModal = document.getElementById('confirmModal');
  const confirmTitle = document.getElementById('confirmTitle');
  const confirmMessage = document.getElementById('confirmMessage');
  
  if (confirmTitle) confirmTitle.textContent = title;
  if (confirmMessage) confirmMessage.textContent = message;
  if (confirmModal) {
    confirmModal.classList.remove('hidden');
    confirmModal.onConfirm = onConfirm;
  }
}

function closeConfirmModal() {
  const confirmModal = document.getElementById('confirmModal');
  if (confirmModal) {
    confirmModal.classList.add('hidden');
    confirmModal.onConfirm = null;
  }
}

function handleConfirmAction() {
  const confirmModal = document.getElementById('confirmModal');
  if (confirmModal && confirmModal.onConfirm) {
    confirmModal.onConfirm();
  }
  closeConfirmModal();
}

function showToast(message, type = 'info') {
  const toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  
  toastContainer.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

function handleKeyPress(e) {
  // Close modals with Escape
  if (e.key === 'Escape') {
    const videoPlayerOverlay = document.getElementById('videoPlayerOverlay');
    const movieModal = document.getElementById('movieModal');
    const confirmModal = document.getElementById('confirmModal');
    
    if (videoPlayerOverlay && !videoPlayerOverlay.classList.contains('hidden')) {
      closeVideoPlayer();
    } else if (movieModal && !movieModal.classList.contains('hidden')) {
      closeModal();
    } else if (confirmModal && !confirmModal.classList.contains('hidden')) {
      closeConfirmModal();
    }
  }
  
  // Video player controls
  const videoPlayerOverlay = document.getElementById('videoPlayerOverlay');
  if (videoPlayerOverlay && !videoPlayerOverlay.classList.contains('hidden')) {
    if (e.key === ' ') {
      e.preventDefault();
      togglePlayPause();
    }
  }
  
  // Hero banner navigation
  const movieModal = document.getElementById('movieModal');
  if ((!movieModal || movieModal.classList.contains('hidden')) && 
      (!videoPlayerOverlay || videoPlayerOverlay.classList.contains('hidden'))) {
    if (e.key === 'ArrowLeft') {
      appState.currentFeaturedIndex = appState.currentFeaturedIndex === 0 ? 
        appData.featuredContent.length - 1 : appState.currentFeaturedIndex - 1;
      updateHeroBanner();
      startHeroRotation();
    } else if (e.key === 'ArrowRight') {
      appState.currentFeaturedIndex = (appState.currentFeaturedIndex + 1) % appData.featuredContent.length;
      updateHeroBanner();
      startHeroRotation();
    }
  }
}

function handleNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const scrolled = window.scrollY > 50;
    navbar.style.backgroundColor = scrolled ? 'rgba(0, 0, 0, 0.9)' : 'transparent';
  }
}

// Initialize smooth scrolling for content sliders
function initializeSliderScrolling() {
  document.querySelectorAll('.content-slider').forEach(slider => {
    let isDown = false;
    let startX;
    let scrollLeft;
    
    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
      slider.style.cursor = 'grabbing';
    });
    
    slider.addEventListener('mouseleave', () => {
      isDown = false;
      slider.style.cursor = 'grab';
    });
    
    slider.addEventListener('mouseup', () => {
      isDown = false;
      slider.style.cursor = 'grab';
    });
    
    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2;
      slider.scrollLeft = scrollLeft - walk;
    });
  });
}

// Initialize slider scrolling after content loads
setTimeout(initializeSliderScrolling, 1000);

// Page load complete
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
  console.log('Netflix Clone loaded successfully');
});