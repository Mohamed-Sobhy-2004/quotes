let API = 'https://dummyjson.com/quotes/random'
let h2 = document.getElementById('quot')
let named = document.getElementById('name')

async function getQuote() {
    const response = await fetch(API);
    const data = await response.json();
  
    h2.innerHTML = data.quote
    named.innerHTML = data.author
  }
  
  getQuote();


function reload(){
  window.location.reload()
}