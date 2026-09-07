const mongoose = require("mongoose");
const Destination = require("./models/Destination");

const destinations = [
  { name: "Taj Mahal", city: "Agra", price: 700, category: "heritage", wheelchairFriendly: true, medicalSupport: true, image: "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg", description: "Iconic white marble mausoleum." },
  { name: "Kashi Vishwanath Temple", city: "Varanasi", price: 650, category: "religious", wheelchairFriendly: true, medicalSupport: true, image: "https://images.pexels.com/photos/5743165/pexels-photo-5743165.jpeg", description: "Famous Shiva temple." },
  { name: "Bara Imambara", city: "Lucknow", price: 550, category: "heritage", wheelchairFriendly: false, medicalSupport: true, image: "https://images.pexels.com/photos/9175142/pexels-photo-9175142.jpeg", description: "Historic monument with maze." },
  { name: "Ram Mandir", city: "Ayodhya", price: 600, category: "religious", wheelchairFriendly: true, medicalSupport: true, image: "https://images.pexels.com/photos/5856696/pexels-photo-5856696.jpeg", description: "Grand temple." },
  { name: "Fatehpur Sikri", city: "Agra", price: 550, category: "heritage", wheelchairFriendly: true, medicalSupport: true, image: "https://images.pexels.com/photos/9175103/pexels-photo-9175103.jpeg", description: "Historic city." },
  { name: "Sarnath", city: "Varanasi", price: 500, category: "religious", wheelchairFriendly: true, medicalSupport: true, image: "https://images.pexels.com/photos/4220485/pexels-photo-4220485.jpeg", description: "Buddhist site." },
  { name: "Triveni Sangam", city: "Prayagraj", price: 500, category: "religious", wheelchairFriendly: false, medicalSupport: true, image: "https://images.pexels.com/photos/4220488/pexels-photo-4220488.jpeg", description: "Holy confluence." },
  { name: "Jhansi Fort", city: "Jhansi", price: 550, category: "heritage", wheelchairFriendly: false, medicalSupport: true, image: "https://images.pexels.com/photos/9175148/pexels-photo-9175148.jpeg", description: "Historical fort." },
  { name: "Prem Mandir", city: "Vrindavan", price: 600, category: "religious", wheelchairFriendly: true, medicalSupport: true, image: "https://images.pexels.com/photos/5856702/pexels-photo-5856702.jpeg", description: "Beautiful temple." },
  { name: "Mahaparinirvana Temple", city: "Kushinagar", price: 550, category: "religious", wheelchairFriendly: true, medicalSupport: true, image: "https://images.pexels.com/photos/1589308078059-be1415eab4c3.jpeg", description: "Buddhist site." }
];

mongoose.connect("mongodb://127.0.0.1:27017/aaramYatra").then(async () => {
  await Destination.deleteMany({});
  await Destination.insertMany(destinations);
  console.log(`✅ Restored ${destinations.length} destinations!`);
  process.exit();
}).catch(err => console.log(err));