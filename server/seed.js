const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Movie = require('./models/Movie');
const Show = require('./models/Show');
const Seat = require('./models/Seat');
const { setServers } = require('dns');
setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding...');

    // Clear existing
    await Movie.deleteMany();
    await Show.deleteMany();
    await Seat.deleteMany();

    const movie1 = await Movie.create({
      title: 'Jawan',
      description: 'A high-octane action thriller which outlines the emotional journey of a man who is set to rectify the wrongs in the society.\n\nCast: Shah Rukh Khan, Nayanthara, Vijay Sethupathi',
      language: 'Hindi',
      genre: 'Action / Thriller',
      duration: 169,
      posterUrl: '/images/jawan.jpg',
      releaseDate: new Date('2023-09-07')
    });

    const movie2 = await Movie.create({
      title: 'Animal',
      description: 'The hardened son of a powerful industrialist returns home after years abroad and vows to take bloody revenge on those threatening his father.\n\nCast: Ranbir Kapoor, Anil Kapoor, Bobby Deol, Rashmika Mandanna',
      language: 'Hindi',
      genre: 'Action / Drama',
      duration: 201,
      posterUrl: '/images/animal.jpg',
      releaseDate: new Date('2023-12-01')
    });
    
    const movie3 = await Movie.create({
      title: 'Pathaan',
      description: 'An Indian agent races against a doomsday clock as a ruthless mercenary, with a bitter vendetta, mounts an apocalyptic attack against the country.\n\nCast: Shah Rukh Khan, Deepika Padukone, John Abraham',
      language: 'Hindi',
      genre: 'Action / Spy',
      duration: 146,
      posterUrl: '/images/pathaan.jpg',
      releaseDate: new Date('2023-01-25')
    });

    console.log('Bollywood Movies Created!');

    // Create a show for Jawan
    const show1 = await Show.create({
      movie: movie1._id,
      date: new Date().toISOString().split('T')[0], // Today
      time: '19:00',
      screen: 'Screen 1'
    });
    
    // Create a show for Animal
    const show2 = await Show.create({
      movie: movie2._id,
      date: new Date().toISOString().split('T')[0], // Today
      time: '21:30',
      screen: 'Screen 2'
    });

    console.log('Shows Created!');

    // Generate 30 Seats for the shows
    const createSeatsForShow = async (showId) => {
      const seatsToCreate = [];
      for (let i = 1; i <= 30; i++) {
        let price = 150; // Standard
        if (i >= 11 && i <= 20) price = 180; // Premium
        if (i >= 21 && i <= 30) price = 200; // VIP

        seatsToCreate.push({
          show: showId,
          seatNumber: i,
          price: price,
          status: 'available'
        });
      }
      await Seat.insertMany(seatsToCreate);
    };

    await createSeatsForShow(show1._id);
    await createSeatsForShow(show2._id);
    console.log('30 Seats Created for Show!');

    console.log('Data seeding completed successfully!');
    process.exit();
  } catch (error) {
    console.error('Error during seeding:', error);
    process.exit(1);
  }
};

seedData();
