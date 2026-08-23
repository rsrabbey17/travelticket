// ===== TRAIN MODULE - ALL 8 DIVISIONS CONNECTED =====

const trainDatabase = [
    // ============================================
    // DHAKA → ALL DIVISIONS
    // ============================================
    { id: 1, name: "Suborno Express", class: "AC", from: "Dhaka", to: "Chittagong", departTime: "06:30", arriveTime: "11:00", duration: "4h 30m", price: 850 },
    { id: 2, name: "Mohanagar Express", class: "AC", from: "Dhaka", to: "Chittagong", departTime: "08:00", arriveTime: "12:30", duration: "4h 30m", price: 800 },
    { id: 3, name: "Parabat Express", class: "Non-AC", from: "Dhaka", to: "Chittagong", departTime: "10:00", arriveTime: "14:30", duration: "4h 30m", price: 650 },
    
    { id: 4, name: "Silk City Express", class: "Non-AC", from: "Dhaka", to: "Rajshahi", departTime: "08:00", arriveTime: "14:30", duration: "6h 30m", price: 550 },
    { id: 5, name: "Padma Express", class: "AC", from: "Dhaka", to: "Rajshahi", departTime: "10:00", arriveTime: "16:30", duration: "6h 30m", price: 700 },
    { id: 6, name: "Rangpur Express", class: "AC", from: "Dhaka", to: "Rajshahi", departTime: "12:00", arriveTime: "18:30", duration: "6h 30m", price: 720 },
    
    { id: 7, name: "Sundarban Express", class: "AC", from: "Dhaka", to: "Khulna", departTime: "09:00", arriveTime: "15:00", duration: "6h", price: 800 },
    { id: 8, name: "Chitra Express", class: "Non-AC", from: "Dhaka", to: "Khulna", departTime: "11:00", arriveTime: "17:00", duration: "6h", price: 640 },
    { id: 9, name: "Suborno Express", class: "AC", from: "Dhaka", to: "Khulna", departTime: "13:00", arriveTime: "19:00", duration: "6h", price: 850 },
    
    { id: 10, name: "Joyontika Express", class: "AC", from: "Dhaka", to: "Sylhet", departTime: "07:00", arriveTime: "12:30", duration: "5h 30m", price: 750 },
    { id: 11, name: "Parabat Express", class: "AC", from: "Dhaka", to: "Sylhet", departTime: "09:00", arriveTime: "14:30", duration: "5h 30m", price: 720 },
    { id: 12, name: "Tista Express", class: "Non-AC", from: "Dhaka", to: "Sylhet", departTime: "11:00", arriveTime: "16:30", duration: "5h 30m", price: 580 },
    
    { id: 13, name: "Sundarban Express", class: "AC", from: "Dhaka", to: "Barishal", departTime: "08:30", arriveTime: "14:30", duration: "6h", price: 720 },
    { id: 14, name: "Chitra Express", class: "Non-AC", from: "Dhaka", to: "Barishal", departTime: "10:30", arriveTime: "16:30", duration: "6h", price: 580 },
    { id: 15, name: "Suborno Express", class: "AC", from: "Dhaka", to: "Barishal", departTime: "12:30", arriveTime: "18:30", duration: "6h", price: 750 },
    
    { id: 16, name: "Tista Express", class: "Non-AC", from: "Dhaka", to: "Rangpur", departTime: "07:30", arriveTime: "14:30", duration: "7h", price: 500 },
    { id: 17, name: "Rangpur Express", class: "AC", from: "Dhaka", to: "Rangpur", departTime: "09:30", arriveTime: "16:30", duration: "7h", price: 650 },
    { id: 18, name: "Silk City Express", class: "AC", from: "Dhaka", to: "Rangpur", departTime: "11:30", arriveTime: "18:30", duration: "7h", price: 680 },
    
    { id: 19, name: "Suborno Express", class: "AC", from: "Dhaka", to: "Mymensingh", departTime: "08:00", arriveTime: "10:30", duration: "2h 30m", price: 400 },
    { id: 20, name: "Parabat Express", class: "Non-AC", from: "Dhaka", to: "Mymensingh", departTime: "10:00", arriveTime: "12:30", duration: "2h 30m", price: 320 },
    { id: 21, name: "Tista Express", class: "AC", from: "Dhaka", to: "Mymensingh", departTime: "12:00", arriveTime: "14:30", duration: "2h 30m", price: 450 },

    // ============================================
    // CHITTAGONG → ALL DIVISIONS
    // ============================================
    { id: 22, name: "Mohanagar Express", class: "AC", from: "Chittagong", to: "Dhaka", departTime: "07:00", arriveTime: "11:30", duration: "4h 30m", price: 850 },
    { id: 23, name: "Suborno Express", class: "AC", from: "Chittagong", to: "Dhaka", departTime: "09:00", arriveTime: "13:30", duration: "4h 30m", price: 800 },
    { id: 24, name: "Parabat Express", class: "Non-AC", from: "Chittagong", to: "Dhaka", departTime: "11:00", arriveTime: "15:30", duration: "4h 30m", price: 650 },
    
    { id: 25, name: "Joyontika Express", class: "AC", from: "Chittagong", to: "Sylhet", departTime: "08:00", arriveTime: "11:30", duration: "3h 30m", price: 550 },
    { id: 26, name: "Parabat Express", class: "Non-AC", from: "Chittagong", to: "Sylhet", departTime: "10:00", arriveTime: "13:30", duration: "3h 30m", price: 450 },
    
    { id: 27, name: "Padma Express", class: "AC", from: "Chittagong", to: "Rajshahi", departTime: "08:00", arriveTime: "16:00", duration: "8h", price: 1000 },
    { id: 28, name: "Silk City Express", class: "Non-AC", from: "Chittagong", to: "Rajshahi", departTime: "10:00", arriveTime: "18:00", duration: "8h", price: 800 },
    
    { id: 29, name: "Sundarban Express", class: "AC", from: "Chittagong", to: "Khulna", departTime: "07:00", arriveTime: "14:00", duration: "7h", price: 900 },
    { id: 30, name: "Chitra Express", class: "Non-AC", from: "Chittagong", to: "Khulna", departTime: "09:00", arriveTime: "16:00", duration: "7h", price: 720 },
    
    { id: 31, name: "Tista Express", class: "AC", from: "Chittagong", to: "Barishal", departTime: "08:00", arriveTime: "12:30", duration: "4h 30m", price: 650 },
    { id: 32, name: "Rangpur Express", class: "Non-AC", from: "Chittagong", to: "Barishal", departTime: "10:00", arriveTime: "14:30", duration: "4h 30m", price: 520 },
    
    { id: 33, name: "Suborno Express", class: "AC", from: "Chittagong", to: "Rangpur", departTime: "07:00", arriveTime: "16:00", duration: "9h", price: 1100 },
    { id: 34, name: "Parabat Express", class: "Non-AC", from: "Chittagong", to: "Rangpur", departTime: "09:00", arriveTime: "18:00", duration: "9h", price: 880 },
    
    { id: 35, name: "Silk City Express", class: "AC", from: "Chittagong", to: "Mymensingh", departTime: "08:30", arriveTime: "12:00", duration: "3h 30m", price: 550 },
    { id: 36, name: "Tista Express", class: "Non-AC", from: "Chittagong", to: "Mymensingh", departTime: "10:30", arriveTime: "14:00", duration: "3h 30m", price: 440 },

    // ============================================
    // RAJSHAHI → ALL DIVISIONS
    // ============================================
    { id: 37, name: "Padma Express", class: "AC", from: "Rajshahi", to: "Dhaka", departTime: "08:00", arriveTime: "14:30", duration: "6h 30m", price: 700 },
    { id: 38, name: "Silk City Express", class: "Non-AC", from: "Rajshahi", to: "Dhaka", departTime: "10:00", arriveTime: "16:30", duration: "6h 30m", price: 550 },
    { id: 39, name: "Rangpur Express", class: "AC", from: "Rajshahi", to: "Dhaka", departTime: "12:00", arriveTime: "18:30", duration: "6h 30m", price: 720 },
    
    { id: 40, name: "Suborno Express", class: "AC", from: "Rajshahi", to: "Chittagong", departTime: "08:00", arriveTime: "16:00", duration: "8h", price: 1000 },
    { id: 41, name: "Parabat Express", class: "Non-AC", from: "Rajshahi", to: "Chittagong", departTime: "10:00", arriveTime: "18:00", duration: "8h", price: 800 },
    
    { id: 42, name: "Sundarban Express", class: "AC", from: "Rajshahi", to: "Khulna", departTime: "07:00", arriveTime: "10:30", duration: "3h 30m", price: 500 },
    { id: 43, name: "Chitra Express", class: "Non-AC", from: "Rajshahi", to: "Khulna", departTime: "09:00", arriveTime: "12:30", duration: "3h 30m", price: 400 },
    
    { id: 44, name: "Tista Express", class: "AC", from: "Rajshahi", to: "Rangpur", departTime: "08:00", arriveTime: "11:00", duration: "3h", price: 400 },
    { id: 45, name: "Rangpur Express", class: "Non-AC", from: "Rajshahi", to: "Rangpur", departTime: "10:00", arriveTime: "13:00", duration: "3h", price: 320 },
    
    { id: 46, name: "Joyontika Express", class: "AC", from: "Rajshahi", to: "Sylhet", departTime: "07:00", arriveTime: "14:00", duration: "7h", price: 900 },
    { id: 47, name: "Parabat Express", class: "Non-AC", from: "Rajshahi", to: "Sylhet", departTime: "09:00", arriveTime: "16:00", duration: "7h", price: 720 },
    
    { id: 48, name: "Suborno Express", class: "AC", from: "Rajshahi", to: "Barishal", departTime: "08:00", arriveTime: "13:00", duration: "5h", price: 600 },
    { id: 49, name: "Silk City Express", class: "Non-AC", from: "Rajshahi", to: "Barishal", departTime: "10:00", arriveTime: "15:00", duration: "5h", price: 480 },
    
    { id: 50, name: "Padma Express", class: "AC", from: "Rajshahi", to: "Mymensingh", departTime: "07:30", arriveTime: "11:00", duration: "3h 30m", price: 500 },
    { id: 51, name: "Tista Express", class: "Non-AC", from: "Rajshahi", to: "Mymensingh", departTime: "09:30", arriveTime: "13:00", duration: "3h 30m", price: 400 },

    // ============================================
    // KHULNA → ALL DIVISIONS
    // ============================================
    { id: 52, name: "Sundarban Express", class: "AC", from: "Khulna", to: "Dhaka", departTime: "08:00", arriveTime: "14:00", duration: "6h", price: 800 },
    { id: 53, name: "Chitra Express", class: "Non-AC", from: "Khulna", to: "Dhaka", departTime: "10:00", arriveTime: "16:00", duration: "6h", price: 640 },
    { id: 54, name: "Suborno Express", class: "AC", from: "Khulna", to: "Dhaka", departTime: "12:00", arriveTime: "18:00", duration: "6h", price: 850 },
    
    { id: 55, name: "Sundarban Express", class: "AC", from: "Khulna", to: "Rajshahi", departTime: "07:00", arriveTime: "10:30", duration: "3h 30m", price: 500 },
    { id: 56, name: "Chitra Express", class: "Non-AC", from: "Khulna", to: "Rajshahi", departTime: "09:00", arriveTime: "12:30", duration: "3h 30m", price: 400 },
    
    { id: 57, name: "Mohanagar Express", class: "AC", from: "Khulna", to: "Chittagong", departTime: "08:00", arriveTime: "15:00", duration: "7h", price: 900 },
    { id: 58, name: "Parabat Express", class: "Non-AC", from: "Khulna", to: "Chittagong", departTime: "10:00", arriveTime: "17:00", duration: "7h", price: 720 },
    
    { id: 59, name: "Suborno Express", class: "AC", from: "Khulna", to: "Barishal", departTime: "07:00", arriveTime: "09:00", duration: "2h", price: 350 },
    { id: 60, name: "Tista Express", class: "Non-AC", from: "Khulna", to: "Barishal", departTime: "09:00", arriveTime: "11:00", duration: "2h", price: 280 },
    
    { id: 61, name: "Joyontika Express", class: "AC", from: "Khulna", to: "Sylhet", departTime: "07:00", arriveTime: "14:30", duration: "7h 30m", price: 950 },
    { id: 62, name: "Parabat Express", class: "Non-AC", from: "Khulna", to: "Sylhet", departTime: "09:00", arriveTime: "16:30", duration: "7h 30m", price: 760 },
    
    { id: 63, name: "Rangpur Express", class: "AC", from: "Khulna", to: "Rangpur", departTime: "08:00", arriveTime: "15:30", duration: "7h 30m", price: 900 },
    { id: 64, name: "Silk City Express", class: "Non-AC", from: "Khulna", to: "Rangpur", departTime: "10:00", arriveTime: "17:30", duration: "7h 30m", price: 720 },
    
    { id: 65, name: "Suborno Express", class: "AC", from: "Khulna", to: "Mymensingh", departTime: "08:30", arriveTime: "12:30", duration: "4h", price: 550 },
    { id: 66, name: "Parabat Express", class: "Non-AC", from: "Khulna", to: "Mymensingh", departTime: "10:30", arriveTime: "14:30", duration: "4h", price: 440 },

    // ============================================
    // SYLHET → ALL DIVISIONS
    // ============================================
    { id: 67, name: "Joyontika Express", class: "AC", from: "Sylhet", to: "Dhaka", departTime: "07:00", arriveTime: "12:30", duration: "5h 30m", price: 750 },
    { id: 68, name: "Parabat Express", class: "AC", from: "Sylhet", to: "Dhaka", departTime: "09:00", arriveTime: "14:30", duration: "5h 30m", price: 720 },
    { id: 69, name: "Tista Express", class: "Non-AC", from: "Sylhet", to: "Dhaka", departTime: "11:00", arriveTime: "16:30", duration: "5h 30m", price: 580 },
    
    { id: 70, name: "Mohanagar Express", class: "AC", from: "Sylhet", to: "Chittagong", departTime: "08:00", arriveTime: "11:30", duration: "3h 30m", price: 550 },
    { id: 71, name: "Parabat Express", class: "Non-AC", from: "Sylhet", to: "Chittagong", departTime: "10:00", arriveTime: "13:30", duration: "3h 30m", price: 450 },
    
    { id: 72, name: "Padma Express", class: "AC", from: "Sylhet", to: "Rajshahi", departTime: "07:00", arriveTime: "14:00", duration: "7h", price: 900 },
    { id: 73, name: "Silk City Express", class: "Non-AC", from: "Sylhet", to: "Rajshahi", departTime: "09:00", arriveTime: "16:00", duration: "7h", price: 720 },
    
    { id: 74, name: "Sundarban Express", class: "AC", from: "Sylhet", to: "Khulna", departTime: "07:00", arriveTime: "14:30", duration: "7h 30m", price: 950 },
    { id: 75, name: "Chitra Express", class: "Non-AC", from: "Sylhet", to: "Khulna", departTime: "09:00", arriveTime: "16:30", duration: "7h 30m", price: 760 },
    
    { id: 76, name: "Suborno Express", class: "AC", from: "Sylhet", to: "Barishal", departTime: "08:00", arriveTime: "13:30", duration: "5h 30m", price: 750 },
    { id: 77, name: "Tista Express", class: "Non-AC", from: "Sylhet", to: "Barishal", departTime: "10:00", arriveTime: "15:30", duration: "5h 30m", price: 600 },
    
    { id: 78, name: "Rangpur Express", class: "AC", from: "Sylhet", to: "Rangpur", departTime: "08:00", arriveTime: "16:00", duration: "8h", price: 1000 },
    { id: 79, name: "Silk City Express", class: "Non-AC", from: "Sylhet", to: "Rangpur", departTime: "10:00", arriveTime: "18:00", duration: "8h", price: 800 },
    
    { id: 80, name: "Joyontika Express", class: "AC", from: "Sylhet", to: "Mymensingh", departTime: "08:30", arriveTime: "11:30", duration: "3h", price: 500 },
    { id: 81, name: "Parabat Express", class: "Non-AC", from: "Sylhet", to: "Mymensingh", departTime: "10:30", arriveTime: "13:30", duration: "3h", price: 400 },

    // ============================================
    // BARISHAL → ALL DIVISIONS
    // ============================================
    { id: 82, name: "Sundarban Express", class: "AC", from: "Barishal", to: "Dhaka", departTime: "08:00", arriveTime: "14:00", duration: "6h", price: 720 },
    { id: 83, name: "Chitra Express", class: "Non-AC", from: "Barishal", to: "Dhaka", departTime: "10:00", arriveTime: "16:00", duration: "6h", price: 580 },
    { id: 84, name: "Suborno Express", class: "AC", from: "Barishal", to: "Dhaka", departTime: "12:00", arriveTime: "18:00", duration: "6h", price: 750 },
    
    { id: 85, name: "Tista Express", class: "AC", from: "Barishal", to: "Chittagong", departTime: "08:00", arriveTime: "12:30", duration: "4h 30m", price: 650 },
    { id: 86, name: "Rangpur Express", class: "Non-AC", from: "Barishal", to: "Chittagong", departTime: "10:00", arriveTime: "14:30", duration: "4h 30m", price: 520 },
    
    { id: 87, name: "Padma Express", class: "AC", from: "Barishal", to: "Rajshahi", departTime: "08:00", arriveTime: "13:00", duration: "5h", price: 600 },
    { id: 88, name: "Silk City Express", class: "Non-AC", from: "Barishal", to: "Rajshahi", departTime: "10:00", arriveTime: "15:00", duration: "5h", price: 480 },
    
    { id: 89, name: "Suborno Express", class: "AC", from: "Barishal", to: "Khulna", departTime: "07:00", arriveTime: "09:00", duration: "2h", price: 350 },
    { id: 90, name: "Tista Express", class: "Non-AC", from: "Barishal", to: "Khulna", departTime: "09:00", arriveTime: "11:00", duration: "2h", price: 280 },
    
    { id: 91, name: "Joyontika Express", class: "AC", from: "Barishal", to: "Sylhet", departTime: "08:00", arriveTime: "13:30", duration: "5h 30m", price: 750 },
    { id: 92, name: "Parabat Express", class: "Non-AC", from: "Barishal", to: "Sylhet", departTime: "10:00", arriveTime: "15:30", duration: "5h 30m", price: 600 },
    
    { id: 93, name: "Mohanagar Express", class: "AC", from: "Barishal", to: "Rangpur", departTime: "08:00", arriveTime: "15:30", duration: "7h 30m", price: 900 },
    { id: 94, name: "Parabat Express", class: "Non-AC", from: "Barishal", to: "Rangpur", departTime: "10:00", arriveTime: "17:30", duration: "7h 30m", price: 720 },
    
    { id: 95, name: "Suborno Express", class: "AC", from: "Barishal", to: "Mymensingh", departTime: "08:30", arriveTime: "12:00", duration: "3h 30m", price: 480 },
    { id: 96, name: "Silk City Express", class: "Non-AC", from: "Barishal", to: "Mymensingh", departTime: "10:30", arriveTime: "14:00", duration: "3h 30m", price: 380 },

    // ============================================
    // RANGPUR → ALL DIVISIONS
    // ============================================
    { id: 97, name: "Tista Express", class: "Non-AC", from: "Rangpur", to: "Dhaka", departTime: "07:00", arriveTime: "14:00", duration: "7h", price: 500 },
    { id: 98, name: "Rangpur Express", class: "AC", from: "Rangpur", to: "Dhaka", departTime: "09:00", arriveTime: "16:00", duration: "7h", price: 650 },
    { id: 99, name: "Silk City Express", class: "AC", from: "Rangpur", to: "Dhaka", departTime: "11:00", arriveTime: "18:00", duration: "7h", price: 680 },
    
    { id: 100, name: "Padma Express", class: "AC", from: "Rangpur", to: "Rajshahi", departTime: "08:00", arriveTime: "11:00", duration: "3h", price: 400 },
    { id: 101, name: "Silk City Express", class: "Non-AC", from: "Rangpur", to: "Rajshahi", departTime: "10:00", arriveTime: "13:00", duration: "3h", price: 320 },
    
    { id: 102, name: "Sundarban Express", class: "AC", from: "Rangpur", to: "Khulna", departTime: "08:00", arriveTime: "15:30", duration: "7h 30m", price: 900 },
    { id: 103, name: "Chitra Express", class: "Non-AC", from: "Rangpur", to: "Khulna", departTime: "10:00", arriveTime: "17:30", duration: "7h 30m", price: 720 },
    
    { id: 104, name: "Mohanagar Express", class: "AC", from: "Rangpur", to: "Chittagong", departTime: "07:00", arriveTime: "16:00", duration: "9h", price: 1100 },
    { id: 105, name: "Parabat Express", class: "Non-AC", from: "Rangpur", to: "Chittagong", departTime: "09:00", arriveTime: "18:00", duration: "9h", price: 880 },
    
    { id: 106, name: "Joyontika Express", class: "AC", from: "Rangpur", to: "Sylhet", departTime: "08:00", arriveTime: "16:00", duration: "8h", price: 1000 },
    { id: 107, name: "Tista Express", class: "Non-AC", from: "Rangpur", to: "Sylhet", departTime: "10:00", arriveTime: "18:00", duration: "8h", price: 800 },
    
    { id: 108, name: "Suborno Express", class: "AC", from: "Rangpur", to: "Barishal", departTime: "08:00", arriveTime: "15:30", duration: "7h 30m", price: 900 },
    { id: 109, name: "Parabat Express", class: "Non-AC", from: "Rangpur", to: "Barishal", departTime: "10:00", arriveTime: "17:30", duration: "7h 30m", price: 720 },
    
    { id: 110, name: "Silk City Express", class: "AC", from: "Rangpur", to: "Mymensingh", departTime: "08:30", arriveTime: "11:30", duration: "3h", price: 450 },
    { id: 111, name: "Tista Express", class: "Non-AC", from: "Rangpur", to: "Mymensingh", departTime: "10:30", arriveTime: "13:30", duration: "3h", price: 360 },

    // ============================================
    // MYMENSINGH → ALL DIVISIONS
    // ============================================
    { id: 112, name: "Suborno Express", class: "AC", from: "Mymensingh", to: "Dhaka", departTime: "08:00", arriveTime: "10:30", duration: "2h 30m", price: 400 },
    { id: 113, name: "Parabat Express", class: "Non-AC", from: "Mymensingh", to: "Dhaka", departTime: "10:00", arriveTime: "12:30", duration: "2h 30m", price: 320 },
    { id: 114, name: "Tista Express", class: "AC", from: "Mymensingh", to: "Dhaka", departTime: "12:00", arriveTime: "14:30", duration: "2h 30m", price: 450 },
    
    { id: 115, name: "Silk City Express", class: "AC", from: "Mymensingh", to: "Chittagong", departTime: "08:30", arriveTime: "12:00", duration: "3h 30m", price: 550 },
    { id: 116, name: "Tista Express", class: "Non-AC", from: "Mymensingh", to: "Chittagong", departTime: "10:30", arriveTime: "14:00", duration: "3h 30m", price: 440 },
    
    { id: 117, name: "Padma Express", class: "AC", from: "Mymensingh", to: "Rajshahi", departTime: "07:30", arriveTime: "11:00", duration: "3h 30m", price: 500 },
    { id: 118, name: "Tista Express", class: "Non-AC", from: "Mymensingh", to: "Rajshahi", departTime: "09:30", arriveTime: "13:00", duration: "3h 30m", price: 400 },
    
    { id: 119, name: "Suborno Express", class: "AC", from: "Mymensingh", to: "Khulna", departTime: "08:30", arriveTime: "12:30", duration: "4h", price: 550 },
    { id: 120, name: "Parabat Express", class: "Non-AC", from: "Mymensingh", to: "Khulna", departTime: "10:30", arriveTime: "14:30", duration: "4h", price: 440 },
    
    { id: 121, name: "Joyontika Express", class: "AC", from: "Mymensingh", to: "Sylhet", departTime: "08:30", arriveTime: "11:30", duration: "3h", price: 500 },
    { id: 122, name: "Parabat Express", class: "Non-AC", from: "Mymensingh", to: "Sylhet", departTime: "10:30", arriveTime: "13:30", duration: "3h", price: 400 },
    
    { id: 123, name: "Suborno Express", class: "AC", from: "Mymensingh", to: "Barishal", departTime: "08:30", arriveTime: "12:00", duration: "3h 30m", price: 480 },
    { id: 124, name: "Silk City Express", class: "Non-AC", from: "Mymensingh", to: "Barishal", departTime: "10:30", arriveTime: "14:00", duration: "3h 30m", price: 380 },
    
    { id: 125, name: "Silk City Express", class: "AC", from: "Mymensingh", to: "Rangpur", departTime: "08:30", arriveTime: "11:30", duration: "3h", price: 450 },
    { id: 126, name: "Tista Express", class: "Non-AC", from: "Mymensingh", to: "Rangpur", departTime: "10:30", arriveTime: "13:30", duration: "3h", price: 360 },
];

// ============================================
// TRAIN SEARCH FUNCTIONS
// ============================================

let selectedTrainPassengers = 1;

function searchTrainRoutes() {
    console.log("🔍 Searching trains...");
    
    const fromInput = document.getElementById('trainFrom');
    const toInput = document.getElementById('trainTo');
    const passengersInput = document.getElementById('trainPassengers');
    
    if (!fromInput || !toInput || !passengersInput) {
        console.error("❌ Input elements not found!");
        return;
    }
    
    const from = fromInput.value.trim();
    const to = toInput.value.trim();
    const passengers = parseInt(passengersInput.value) || 1;
    
    console.log(`From: ${from}, To: ${to}, Passengers: ${passengers}`);
    
    if (!from || !to) {
        showAlert('Please enter both departure and arrival stations.', 'error');
        return;
    }
    
    if (from === to) {
        showAlert('Departure and arrival stations must be different.', 'error');
        return;
    }

    selectedTrainPassengers = passengers;

    const results = trainDatabase.filter(train => {
        const fromMatch = train.from.toLowerCase().includes(from.toLowerCase());
        const toMatch = train.to.toLowerCase().includes(to.toLowerCase());
        return fromMatch && toMatch;
    });
    
    console.log(`Found ${results.length} trains`);
    displayTrainResults(results, passengers);
}

function displayTrainResults(trains, passengers) {
    const section = document.getElementById('trainResultsSection');
    const container = document.getElementById('trainResults');
    const count = document.getElementById('trainResultCount');

    if (!section || !container || !count) {
        console.error("❌ Result elements not found!");
        return;
    }

    section.style.display = 'block';

    if (trains.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-train"></i>
                <h3>No Trains Found</h3>
                <p>We couldn't find any trains matching your search.</p>
                <p style="font-size:0.9rem;color:var(--gray);margin-top:0.5rem;">
                    <i class="fas fa-lightbulb"></i> Try different stations.
                </p>
            </div>
        `;
        count.textContent = '0 trains found';
        return;
    }

    count.textContent = `${trains.length} trains found`;

    let html = '';
    trains.forEach((train, index) => {
        const totalPrice = train.price * passengers;
        const classColor = train.class === 'AC' ? '#3b82f6' : '#f59e0b';
        html += `
            <div class="train-card" style="animation-delay: ${index * 0.1}s">
                <div class="train-header-info">
                    <div>
                        <div class="train-name">
                            <i class="fas fa-train"></i>
                            <span>${train.name}</span>
                            <span style="font-size:0.8rem;padding:0.2rem 0.8rem;border-radius:12px;background:${classColor}20;color:${classColor};font-weight:600;">
                                ${train.class}
                            </span>
                        </div>
                        <div class="train-number">
                            <i class="fas fa-hashtag"></i> Train #${String(train.id).padStart(3, '0')}
                        </div>
                    </div>
                </div>
                <div class="train-route">
                    <div class="route-point">
                        <div class="time">${train.departTime}</div>
                        <div class="station">${train.from}</div>
                    </div>
                    <div class="duration">
                        <i class="fas fa-arrow-right"></i>
                        ${train.duration}
                        <i class="fas fa-arrow-right"></i>
                    </div>
                    <div class="route-point">
                        <div class="time">${train.arriveTime}</div>
                        <div class="station">${train.to}</div>
                    </div>
                </div>
                <div class="train-details">
                    <div></div>
                    <div style="display:flex;align-items:center;gap:1rem;">
                        <div>
                            <div class="price">${formatCurrency(totalPrice)}</div>
                            <small>for ${passengers} passenger${passengers > 1 ? 's' : ''}</small>
                        </div>
                        <button class="btn-select-train" onclick="bookTrain(${train.id})">
                            <i class="fas fa-check"></i> Book Now
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

function bookTrain(trainId) {
    const user = getCurrentUser();
    if (!user) {
        showAlert('Please login first to book a train.', 'error');
        return;
    }

    const train = trainDatabase.find(t => t.id === trainId);
    if (!train) {
        showAlert('Train not found.', 'error');
        return;
    }

    const totalPrice = train.price * selectedTrainPassengers;

    const booking = {
        type: 'train',
        trainName: train.name,
        trainClass: train.class,
        from: train.from,
        to: train.to,
        departTime: train.departTime,
        arriveTime: train.arriveTime,
        duration: train.duration,
        passengers: selectedTrainPassengers,
        totalPrice: totalPrice,
        passengerName: user.fullName,
        passengerEmail: user.email,
        passengerPhone: user.phone,
        userId: user.id,
        bookingDate: new Date().toISOString()
    };

    saveBooking(booking);
    showAlert(`✅ Train booked successfully! ${train.name} - ${train.from} to ${train.to}`, 'success');
}

// Setup
document.addEventListener('DOMContentLoaded', function() {
    console.log("🚂 Train module initializing...");
    
    const today = new Date().toISOString().split('T')[0];
    const travelDate = document.getElementById('trainTravelDate');
    if (travelDate) {
        travelDate.min = today;
        travelDate.value = today;
    }

    const form = document.getElementById('trainSearchForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            searchTrainRoutes();
        });
    }
});

console.log('🚂 Train Module loaded with', trainDatabase.length, 'routes');