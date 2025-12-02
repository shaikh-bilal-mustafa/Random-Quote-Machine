import React, { useEffect, useState } from 'react';
import "./App.css";
import { FaTwitter, FaWhatsapp } from "react-icons/fa";

function App() {
  const [bgColor, setBgColor] = useState('#FB6964');
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');
  const [quotesArray, setQuotesArray] = useState([]);
  const colors = [
    '#16a085', '#27ae60', '#2c3e50', '#f39c12',
    '#e74c3c', '#9b59b6', '#FB6964', '#342224',
    '#472E32', '#BDBB99', '#77B1A9', '#73A857'
  ];
   useEffect(() => {
    fetch('https://gist.githubusercontent.com/camperbot/5a022b72e96c4c9585c32bf6a75f62d9/raw/e3c6895ce42069f0ee7e991229064f167fe8ccdc/quotes.json')
      .then(response => response.json())
      .then(data => {
        setQuotesArray(data.quotes);
        const randomIndex = Math.floor(Math.random() * data.quotes.length);
        setQuote(data.quotes[randomIndex].quote);
        setAuthor(data.quotes[randomIndex].author);
      })
      .catch(error => console.error('Error fetching quotes:', error));
  }, []);
  const newQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotesArray.length);
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setQuote(quotesArray[randomIndex].quote);
    setAuthor(quotesArray[randomIndex].author);
    setBgColor(randomColor);
  };
  return (
    <div className="App">
      <div className=" min-h-screen flex items-center justify-center p-4 transition-colors duration-500"
  style={{ backgroundColor: bgColor }}>
        <div id="quote-box" className="quote-box bg-white max-w-xl w-full rounded-2xl shadow-2xl p-6 text-center space-y-4 transition-all duration-300 hover:scale-105">
            <div id="text" className="quote">
              <span>
                <p className="text-gray-800 text-xl md:text-2xl font-semibold italic">
                  {quote}
               </p>
              </span>
            </div>
            <div id="author" className="author">
              <span>
                {" "}
                <p className="text-right text-gray-600 font-medium">
                  -{author}
                </p>
              </span>
            </div>
          
          <div className="buttons">
            <div className="share-button">
              <div className="flex justify-center gap-4 mt-6">
                <a
                id="tweet-quote"
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    quote + " — " + author
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full shadow-md transition"
                >
                  <FaTwitter className="text-lg" />
                  Tweet
                </a>

                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                    quote + " — " + author
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full shadow-md transition"
                >
                  <FaWhatsapp className="text-lg" />
                  WhatsApp
                </a>
              </div>
            </div>
            <button id="new-quote" onClick={newQuote} className="mt-4 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-full shadow-md transition duration-200 ease-in-out">
              New Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
