/*************************************************
 * WORKZY – JavaScript Prototype Code
 * This file handles:
 * 1. Worker data (dummy database)
 * 2. User interaction (button click)
 * 3. Commission calculation
 * 4. Displaying results on screen
 *************************************************/


// Flat commission charged by Workzy per booking
const COMMISSION = 30;


// Dummy worker data (acts like a small database)
const workers = [

  /* ================= NARELA ================= */
  { name: "Raju", skill: "Labourer", rating: 4.1, price: 450, area: "Narela" },
  { name: "Pintu", skill: "Labourer", rating: 3.8, price: 420, area: "Narela" },
  { name: "Mukesh", skill: "Labourer", rating: 4.4, price: 480, area: "Narela" },

  { name: "Ramesh", skill: "Plumber", rating: 4.5, price: 500, area: "Narela" },
  { name: "Sunil", skill: "Electrician", rating: 4.2, price: 490, area: "Narela" },
  { name: "Amit", skill: "Carpenter", rating: 4.6, price: 520, area: "Narela" },
  { name: "Imran", skill: "Painter", rating: 4.3, price: 510, area: "Narela" },
  { name: "Vijay", skill: "Truck Driver", rating: 0, price: 200, area: "Narela" },


  /* ================= ROHINI ================= */
  { name: "Kallu", skill: "Labourer", rating: 3.9, price: 440, area: "Rohini" },
  { name: "Sonu", skill: "Labourer", rating: 4.2, price: 470, area: "Rohini" },
  { name: "Deepak", skill: "Labourer", rating: 4.0, price: 460, area: "Rohini" },

  { name: "Suresh", skill: "Plumber", rating: 4.3, price: 480, area: "Rohini" },
  { name: "Rakesh", skill: "Electrician", rating: 4.1, price: 500, area: "Rohini" },
  { name: "Karan", skill: "Carpenter", rating: 4.4, price: 510, area: "Rohini" },
  { name: "Salman", skill: "Painter", rating: 4.0, price: 490, area: "Rohini" },
  { name: "Aakash", skill: "Truck Driver", rating: 4.1, price: 300, area: "Rohini" },


  /* ================= SONIPAT ================= */
  { name: "Rohit", skill: "Labourer", rating: 4.3, price: 470, area: "Sonipat" },
  { name: "Bittu", skill: "Labourer", rating: 3.7, price: 430, area: "Sonipat" },
  { name: "Manoj", skill: "Labourer", rating: 4.1, price: 460, area: "Sonipat" },

  { name: "Anil", skill: "Plumber", rating: 4.4, price: 510, area: "Sonipat" },
  { name: "Dinesh", skill: "Electrician", rating: 4.5, price: 530, area: "Sonipat" },
  { name: "Ravi", skill: "Carpenter", rating: 4.2, price: 500, area: "Sonipat" },
  { name: "Rahul", skill: "Painter", rating: 4.1, price: 480, area: "Sonipat" },
  { name: "Monty", skill: "Truck Driver", rating: 3.9, price: 320, area: "Sonipat" },


  /* ================= KUNDALI ================= */
  { name: "Sanjay", skill: "Labourer", rating: 4.0, price: 450, area: "Kundali" },
  { name: "Lalit", skill: "Labourer", rating: 3.6, price: 420, area: "Kundali" },
  { name: "Arjun", skill: "Labourer", rating: 4.2, price: 470, area: "Kundali" },

  { name: "Pawan", skill: "Plumber", rating: 4.3, price: 500, area: "Kundali" },
  { name: "Mahesh", skill: "Electrician", rating: 4.0, price: 480, area: "Kundali" },
  { name: "Nitin", skill: "Carpenter", rating: 4.1, price: 495, area: "Kundali" },
  { name: "Faizan", skill: "Painter", rating: 4.4, price: 520, area: "Kundali" },
  { name: "Guddu", skill: "Truck Driver", rating: 3.8, price: 290, area: "Kundali" },


  /* ================= AZADPUR ================= */
  { name: "Chotu", skill: "Labourer", rating: 3.9, price: 440, area: "Azadpur" },
  { name: "Bablu", skill: "Labourer", rating: 4.1, price: 460, area: "Azadpur" },
  { name: "Rinku", skill: "Labourer", rating: 4.3, price: 480, area: "Azadpur" },

  { name: "Naresh", skill: "Plumber", rating: 4.2, price: 500, area: "Azadpur" },
  { name: "Sohan", skill: "Electrician", rating: 4.1, price: 490, area: "Azadpur" },
  { name: "Yogesh", skill: "Carpenter", rating: 4.3, price: 510, area: "Azadpur" },
  { name: "Wasim", skill: "Painter", rating: 4.0, price: 480, area: "Azadpur" },
  { name: "Raju Singh", skill: "Truck Driver", rating: 4.0, price: 310, area: "Azadpur" }

];


 


// This function runs when the user clicks "Find Workers"
function findWorkers() {

  // Get selected service from dropdown
  const service = document.getElementById("service").value;

  // Get selected area from dropdown
  const area = document.getElementById("area").value;

  // Filter workers based on service AND area
  const filteredWorkers = workers.filter(worker => {
    return worker.skill === service && worker.area === area;
  });

  // Send filtered workers to render function
  renderWorkers(filteredWorkers, service, area);
}


// This function displays workers on the screen
function renderWorkers(list, service, area) {

  // Get the div where results will be shown
  const results = document.getElementById("results");

  // Clear previous results and add a heading
  results.innerHTML = `<h3>${service} near ${area}</h3>`;

  // If no workers found, show message
  if (list.length === 0) {
    results.innerHTML += `<p>No workers available in this area.</p>`;
    return;
  }

  // Loop through each worker in the filtered list
  list.forEach(worker => {

    // Calculate total payable amount
    const totalPrice = worker.price + COMMISSION;

    // Create HTML for each worker card
    results.innerHTML += `
      <div class="worker">
        <b>${worker.name}</b><br>
        Rating: ⭐ ${worker.rating}<br>
        Worker Charge: ₹${worker.price}<br>
        Workzy Commission: ₹${COMMISSION}<br>
        <p class="price">Total Payable: ₹${totalPrice}</p>
        <button onclick="bookWorker('${worker.name}')">Book</button>
      </div>
    `;
  });
}


// This function runs when the "Book" button is clicked
function bookWorker(workerName) {

  // Simple confirmation message
  alert(workerName + " booked successfully via Workzy!");
}
// Switch from Home page to Booking page
function openBooking() {
  document.getElementById("home").style.display = "none";
  document.getElementById("booking").style.display = "block";
}
