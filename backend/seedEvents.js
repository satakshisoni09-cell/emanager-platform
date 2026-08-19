const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('./models/Event');

dotenv.config();

const sampleEvents = [
  {
    title: 'Grand Royal Wedding Reception',
    description: 'An elegant evening celebrating love and togetherness with gourmet dining, live orchestra, and luxurious ballroom decor.',
    date: new Date('2026-11-20'),
    time: '06:30 PM',
    venue: 'The Grand Ballroom, Oberoi Hotel, New Delhi',
    category: 'Wedding',
    price: 0,
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    seatsAvailable: 150
  },
  {
    title: 'Milestone 30th Birthday Bash',
    description: 'Join us for a vibrant night of music, cocktails, DJ performances, and celebration for Alex’s 30th Birthday.',
    date: new Date('2026-10-05'),
    time: '08:00 PM',
    venue: 'Skyline Lounge & Rooftop, Mumbai',
    category: 'Birthday Party',
    price: 0,
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
    seatsAvailable: 60
  },
  {
    title: 'AI & Next-Gen Tech Summit 2026',
    description: 'Explore groundbreaking developments in Artificial Intelligence, Cloud Architecture, and Web Development with keynote speakers.',
    date: new Date('2026-09-15'),
    time: '09:30 AM',
    venue: 'Pratinik Infotech Tech Hub, Noida',
    category: 'Technology',
    price: 0,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    seatsAvailable: 200
  },
  {
    title: 'Creative Photography & Lighting Masterclass',
    description: 'A hands-on workshop led by renowned photographers covering portraiture, studio lighting setups, and post-production techniques.',
    date: new Date('2026-09-28'),
    time: '10:00 AM',
    venue: 'Creative Arts Studio, Connaught Place, New Delhi',
    category: 'Workshops',
    price: 0,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
    seatsAvailable: 30
  },
  {
    title: 'Silver 25th Anniversary Gala Dinner',
    description: 'Commemorating 25 years of marriage with a fine dining experience, acoustic musical performance, and champagne toast.',
    date: new Date('2026-12-10'),
    time: '07:00 PM',
    venue: 'Lakeside Pavilion, Udaipur',
    category: 'Anniversary',
    price: 0,
    image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=800&q=80',
    seatsAvailable: 80
  },
  {
    title: 'Annual Corporate Leadership Summit',
    description: 'Connecting industry leaders, venture capitalists, and innovators for strategic networking and panel discussions.',
    date: new Date('2026-10-18'),
    time: '09:00 AM',
    venue: 'ITC Maurya Convention Centre, New Delhi',
    category: 'Corporate',
    price: 0,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    seatsAvailable: 120
  },
  {
    title: 'Sunlit Botanical Baby Shower Celebration',
    description: 'A charming afternoon tea gathering celebrating new beginnings with games, sweet treats, and floral gifts.',
    date: new Date('2026-09-08'),
    time: '03:00 PM',
    venue: 'The Gardenia Courtyard, Gurgaon',
    category: 'Baby Shower',
    price: 0,
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
    seatsAvailable: 45
  },
  {
    title: 'Acoustic Sunset Concert & Cultural Fest',
    description: 'An outdoor musical night featuring indie acoustic artists, food trucks, and art installations under the stars.',
    date: new Date('2026-11-05'),
    time: '05:30 PM',
    venue: 'Amphitheatre Park, Bengaluru',
    category: 'Entertainment',
    price: 0,
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
    seatsAvailable: 300
  }
];

async function seedDatabase() {
  try {
    console.log('[Seed Script] Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('[Seed Script] Connected successfully.');

    console.log('[Seed Script] Clearing existing events...');
    await Event.deleteMany({});

    console.log('[Seed Script] Inserting free events...');
    const createdEvents = await Event.insertMany(sampleEvents);
    console.log(`[Seed Script] Successfully inserted ${createdEvents.length} free events!`);

    await mongoose.disconnect();
    console.log('[Seed Script] Database disconnected cleanly.');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Script Error]:', error);
    process.exit(1);
  }
}

seedDatabase();
