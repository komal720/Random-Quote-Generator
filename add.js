const quotes = [
  "The only way to do great work is to love what you do. – Steve Jobs",
  "Success is not final, failure is not fatal: It is the courage to continue that counts. – Winston Churchill",
  "The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt",
  "Don’t watch the clock; do what it does. Keep going. – Sam Levenson",
  "You miss 100% of the shots you don’t take. – Wayne Gretzky",
  "In the middle of every difficulty lies opportunity. – Albert Einstein",
  "It always seems impossible until it’s done. – Nelson Mandela",
  "The best way to predict the future is to create it. – Peter Drucker",
  "Believe you can and you’re halfway there. – Theodore Roosevelt",
  "The harder I work, the luckier I get. – Gary Player",
  "Don’t be afraid to give up the good to go for the great. – John D. Rockefeller",
  "Opportunities don’t happen, you create them. – Chris Grosser",
  "Your time is limited, so don’t waste it living someone else’s life. – Steve Jobs",
  "If you can dream it, you can do it. – Walt Disney",
  "The secret of getting ahead is getting started. – Mark Twain",
  "Do what you can, with what you have, where you are. – Theodore Roosevelt",
  "Whether you think you can or think you can’t, you’re right. – Henry Ford",
  "Don’t let yesterday take up too much of today. – Will Rogers",
  "Success is walking from failure to failure with no loss of enthusiasm. – Winston Churchill",
  "Strive not to be a success, but rather to be of value. – Albert Einstein",
  "Act as if what you do makes a difference. It does. – William James",
  "The man who moves a mountain begins by carrying away small stones. – Confucius",
  "If you want to lift yourself up, lift up someone else. – Booker T. Washington",
  "Perseverance is not a long race; it is many short races one after another. – Walter Elliot",
  "Everything you’ve ever wanted is on the other side of fear. – George Addair",
  "Don’t count the days, make the days count. – Muhammad Ali",
  "Success usually comes to those who are too busy to be looking for it. – Henry David Thoreau",
  "Fall seven times and stand up eight. – Japanese Proverb",
  "If opportunity doesn’t knock, build a door. – Milton Berle",
  "Keep your face always toward the sunshine—and shadows will fall behind you. – Walt Whitman"
];

const button = document.querySelector('button');
const quoteElement = document.querySelector('h1');

button.addEventListener('click', () => {
  const index = Math.floor(Math.random() * quotes.length);
  quoteElement.textContent = quotes[index];
});
