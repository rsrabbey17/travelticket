<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Book Bus Tickets - TravelTicket Bangladesh</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/bus.css">
</head>
<body>
    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-logo">
                <i class="fas fa-route"></i>
                <span>Travel<span class="logo-highlight">Ticket</span></span>
            </div>
            <ul class="nav-menu" id="navMenu">
                <li class="nav-item"><a href="index.html" class="nav-link"><i class="fas fa-home"></i> Home</a></li>
                <li class="nav-item"><a href="air.html" class="nav-link"><i class="fas fa-plane"></i> Air</a></li>
                <li class="nav-item"><a href="bus.html" class="nav-link active"><i class="fas fa-bus"></i> Bus</a></li>
                <li class="nav-item"><a href="train.html" class="nav-link"><i class="fas fa-train"></i> Train</a></li>
                <li class="nav-item"><a href="booking-history.html" class="nav-link"><i class="fas fa-history"></i> History</a></li>
            </ul>
            <div class="nav-right">
                <span class="user-greeting" id="userGreeting"></span>
                <button class="logout-btn" id="logoutBtn" onclick="logout()"><i class="fas fa-sign-out-alt"></i></button>
                <div class="nav-toggle" id="navToggle">
                    <span class="bar"></span><span class="bar"></span><span class="bar"></span>
                </div>
            </div>
        </div>
    </nav>

    <main class="container">
        <div class="page-header bus-header">
            <h1><i class="fas fa-bus"></i> Book Bus Tickets</h1>
            <p>Travel comfortably across Bangladesh</p>
        </div>

        <section class="search-section">
            <div class="search-card bus-search-card">
                <h2><i class="fas fa-search"></i> Search Buses</h2>
                <form id="busSearchForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-map-marker-alt"></i> From</label>
                            <input type="text" id="busFrom" placeholder="Departure City" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-map-marker-alt"></i> To</label>
                            <input type="text" id="busTo" placeholder="Arrival City" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label><i class="fas fa-calendar-alt"></i> Travel Date</label>
                            <input type="date" id="busTravelDate" required>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-users"></i> Passengers</label>
                            <input type="number" id="busPassengers" min="1" max="20" value="1" required>
                        </div>
                    </div>
                    <button type="submit" class="btn-search bus-btn-search">
                        <i class="fas fa-bus"></i> Search Buses
                    </button>
                </form>
            </div>
        </section>

        <section class="results-section" id="busResultsSection" style="display: none;">
            <div class="results-header">
                <h2><i class="fas fa-list"></i> Available Buses</h2>
                <span id="busResultCount">0 buses found</span>
            </div>
            <div id="busResults"></div>
        </section>
    </main>

    <footer class="footer">
        <div class="footer-content">
            <div class="footer-section">
                <h3><i class="fas fa-route"></i> TravelTicket</h3>
                <p>Your trusted partner for travel across Bangladesh.</p>
            </div>
            <div class="footer-section">
                <h4>Quick Links</h4>
                <ul>
                    <li><a href="air.html">Air Tickets</a></li>
                    <li><a href="bus.html">Bus Tickets</a></li>
                    <li><a href="train.html">Train Tickets</a></li>
                </ul>
            </div>
            <div class="footer-section">
                <h4>Contact</h4>
                <p><i class="fas fa-phone"></i> +880 1XXX-XXXXXX</p>
                <p><i class="fas fa-envelope"></i> support@travelticket.com</p>
            </div>
        </div>
        <div class="footer-bottom"><p>&copy; 2024 TravelTicket Bangladesh. All rights reserved.</p></div>
    </footer>

    <script src="js/utils.js"></script>
    <script src="js/main.js"></script>
    <script src="js/auth.js"></script>
    <script src="js/bus.js"></script>
</body>
</html>