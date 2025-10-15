-- Insert Parent Categories (10 main categories)
INSERT INTO categories (id, name, parent_id) VALUES
                                                 ('ELEC', 'Elektronik', NULL),
                                                 ('FASH', 'Fashion & Pakaian', NULL),
                                                 ('HOME', 'Rumah & Taman', NULL),
                                                 ('BOOK', 'Buku & Pendidikan', NULL),
                                                 ('SPRT', 'Olahraga & Outdoor', NULL),
                                                 ('FOOD', 'Makanan & Minuman', NULL),
                                                 ('HEAL', 'Kesehatan & Kecantikan', NULL),
                                                 ('AUTO', 'Otomotif', NULL),
                                                 ('BABY', 'Bayi & Anak', NULL),
                                                 ('HOBB', 'Hobi & Koleksi', NULL);

-- Insert Children Categories for Elektronik (10 children)
INSERT INTO categories (id, name, parent_id) VALUES
                                                 ('ELEC_PHONE', 'Handphone & Tablet', 'ELEC'),
                                                 ('ELEC_LAPTOP', 'Laptop & Komputer', 'ELEC'),
                                                 ('ELEC_CAMERA', 'Kamera & Fotografi', 'ELEC'),
                                                 ('ELEC_AUDIO', 'Audio & Headphone', 'ELEC'),
                                                 ('ELEC_TV', 'TV & Home Theater', 'ELEC'),
                                                 ('ELEC_GAME', 'Gaming & Konsol', 'ELEC'),
                                                 ('ELEC_ACC', 'Aksesoris Elektronik', 'ELEC'),
                                                 ('ELEC_SMART', 'Smart Home & IoT', 'ELEC'),
                                                 ('ELEC_DRONE', 'Drone & RC', 'ELEC'),
                                                 ('ELEC_POWER', 'Power Bank & Charger', 'ELEC');

-- Insert Children Categories for Fashion & Pakaian (10 children)
INSERT INTO categories (id, name, parent_id) VALUES
                                                 ('FASH_MEN', 'Pakaian Pria', 'FASH'),
                                                 ('FASH_WOMEN', 'Pakaian Wanita', 'FASH'),
                                                 ('FASH_SHOES', 'Sepatu', 'FASH'),
                                                 ('FASH_BAG', 'Tas & Dompet', 'FASH'),
                                                 ('FASH_WATCH', 'Jam Tangan', 'FASH'),
                                                 ('FASH_JEWELRY', 'Perhiasan', 'FASH'),
                                                 ('FASH_EYEWEAR', 'Kacamata', 'FASH'),
                                                 ('FASH_UNDER', 'Pakaian Dalam', 'FASH'),
                                                 ('FASH_MUSLIM', 'Fashion Muslim', 'FASH'),
                                                 ('FASH_TEEN', 'Fashion Remaja', 'FASH');

-- Insert Children Categories for Rumah & Taman (10 children)
INSERT INTO categories (id, name, parent_id) VALUES
                                                 ('HOME_FURN', 'Furniture', 'HOME'),
                                                 ('HOME_DECOR', 'Dekorasi Rumah', 'HOME'),
                                                 ('HOME_KITCHEN', 'Peralatan Dapur', 'HOME'),
                                                 ('HOME_BATH', 'Kamar Mandi', 'HOME'),
                                                 ('HOME_BEDROOM', 'Kamar Tidur', 'HOME'),
                                                 ('HOME_GARDEN', 'Taman & Outdoor', 'HOME'),
                                                 ('HOME_TOOLS', 'Perkakas & Alat', 'HOME'),
                                                 ('HOME_STORAGE', 'Penyimpanan', 'HOME'),
                                                 ('HOME_LIGHT', 'Lampu & Penerangan', 'HOME'),
                                                 ('HOME_CLEAN', 'Pembersih Rumah', 'HOME');

-- Insert Children Categories for Buku & Pendidikan (10 children)
INSERT INTO categories (id, name, parent_id) VALUES
                                                 ('BOOK_NOVEL', 'Novel & Fiksi', 'BOOK'),
                                                 ('BOOK_TEXT', 'Buku Pelajaran', 'BOOK'),
                                                 ('BOOK_CHILD', 'Buku Anak', 'BOOK'),
                                                 ('BOOK_RELIG', 'Buku Agama', 'BOOK'),
                                                 ('BOOK_BIZ', 'Bisnis & Ekonomi', 'BOOK'),
                                                 ('BOOK_HEALTH', 'Kesehatan & Medis', 'BOOK'),
                                                 ('BOOK_COOK', 'Buku Masak', 'BOOK'),
                                                 ('BOOK_ART', 'Seni & Desain', 'BOOK'),
                                                 ('BOOK_STAT', 'Alat Tulis & Kantor', 'BOOK'),
                                                 ('BOOK_MAG', 'Majalah & Koran', 'BOOK');

-- Insert Children Categories for Olahraga & Outdoor (10 children)
INSERT INTO categories (id, name, parent_id) VALUES
                                                 ('SPRT_FITNESS', 'Fitness & Gym', 'SPRT'),
                                                 ('SPRT_SOCCER', 'Sepak Bola', 'SPRT'),
                                                 ('SPRT_BASKET', 'Basket & Volleyball', 'SPRT'),
                                                 ('SPRT_BADMIN', 'Badminton & Tenis', 'SPRT'),
                                                 ('SPRT_SWIM', 'Renang & Olahraga Air', 'SPRT'),
                                                 ('SPRT_BIKE', 'Sepeda', 'SPRT'),
                                                 ('SPRT_RUN', 'Lari & Jogging', 'SPRT'),
                                                 ('SPRT_CAMP', 'Camping & Hiking', 'SPRT'),
                                                 ('SPRT_MOTOR', 'Motor Sport', 'SPRT'),
                                                 ('SPRT_MARTIAL', 'Bela Diri', 'SPRT');

-- Insert Children Categories for Makanan & Minuman (10 children)
INSERT INTO categories (id, name, parent_id) VALUES
                                                 ('FOOD_SNACK', 'Snack & Camilan', 'FOOD'),
                                                 ('FOOD_INSTANT', 'Makanan Instan', 'FOOD'),
                                                 ('FOOD_COFFEE', 'Kopi & Teh', 'FOOD'),
                                                 ('FOOD_DRINK', 'Minuman', 'FOOD'),
                                                 ('FOOD_SPICE', 'Bumbu & Rempah', 'FOOD'),
                                                 ('FOOD_FROZEN', 'Makanan Beku', 'FOOD'),
                                                 ('FOOD_ORGANIC', 'Makanan Organik', 'FOOD'),
                                                 ('FOOD_CANDY', 'Permen & Coklat', 'FOOD'),
                                                 ('FOOD_CEREAL', 'Sereal & Oatmeal', 'FOOD'),
                                                 ('FOOD_SAUCE', 'Saus & Condiment', 'FOOD');

-- Insert Children Categories for Kesehatan & Kecantikan (10 children)
INSERT INTO categories (id, name, parent_id) VALUES
                                                 ('HEAL_SKINCARE', 'Perawatan Kulit', 'HEAL'),
                                                 ('HEAL_MAKEUP', 'Makeup & Kosmetik', 'HEAL'),
                                                 ('HEAL_HAIR', 'Perawatan Rambut', 'HEAL'),
                                                 ('HEAL_BODY', 'Perawatan Tubuh', 'HEAL'),
                                                 ('HEAL_PERFUME', 'Parfum & Fragrance', 'HEAL'),
                                                 ('HEAL_VITAMIN', 'Vitamin & Suplemen', 'HEAL'),
                                                 ('HEAL_MEDICAL', 'Alat Kesehatan', 'HEAL'),
                                                 ('HEAL_HERBAL', 'Obat Herbal', 'HEAL'),
                                                 ('HEAL_DENTAL', 'Perawatan Gigi', 'HEAL'),
                                                 ('HEAL_NAIL', 'Perawatan Kuku', 'HEAL');

-- Insert Children Categories for Otomotif (10 children)
INSERT INTO categories (id, name, parent_id) VALUES
                                                 ('AUTO_CAR_ACC', 'Aksesoris Mobil', 'AUTO'),
                                                 ('AUTO_MOTOR_ACC', 'Aksesoris Motor', 'AUTO'),
                                                 ('AUTO_TIRE', 'Ban & Velg', 'AUTO'),
                                                 ('AUTO_ENGINE', 'Spare Part Mesin', 'AUTO'),
                                                 ('AUTO_AUDIO_CAR', 'Audio Mobil', 'AUTO'),
                                                 ('AUTO_OIL', 'Oli & Pelumas', 'AUTO'),
                                                 ('AUTO_TOOLS_CAR', 'Tools Otomotif', 'AUTO'),
                                                 ('AUTO_EXTERIOR', 'Eksterior Kendaraan', 'AUTO'),
                                                 ('AUTO_INTERIOR', 'Interior Kendaraan', 'AUTO'),
                                                 ('AUTO_SAFETY', 'Safety & Security', 'AUTO');

-- Insert Children Categories for Bayi & Anak (10 children)
INSERT INTO categories (id, name, parent_id) VALUES
                                                 ('BABY_CLOTH', 'Pakaian Bayi & Anak', 'BABY'),
                                                 ('BABY_TOYS', 'Mainan Anak', 'BABY'),
                                                 ('BABY_FOOD', 'Makanan Bayi', 'BABY'),
                                                 ('BABY_CARE', 'Perawatan Bayi', 'BABY'),
                                                 ('BABY_GEAR', 'Perlengkapan Bayi', 'BABY'),
                                                 ('BABY_SHOES', 'Sepatu Anak', 'BABY'),
                                                 ('BABY_BOOK', 'Buku Anak', 'BABY'),
                                                 ('BABY_EDUC', 'Mainan Edukatif', 'BABY'),
                                                 ('BABY_SAFETY', 'Keamanan Anak', 'BABY'),
                                                 ('BABY_STROLLER', 'Stroller & Car Seat', 'BABY');

-- Insert Children Categories for Hobi & Koleksi (10 children)
INSERT INTO categories (id, name, parent_id) VALUES
                                                 ('HOBB_MUSIC', 'Alat Musik', 'HOBB'),
                                                 ('HOBB_ART', 'Seni & Kerajinan', 'HOBB'),
                                                 ('HOBB_COLLECT', 'Koleksi & Antik', 'HOBB'),
                                                 ('HOBB_PUZZLE', 'Puzzle & Board Game', 'HOBB'),
                                                 ('HOBB_MODEL', 'Model Kit & Diecast', 'HOBB'),
                                                 ('HOBB_GARDEN', 'Berkebun', 'HOBB'),
                                                 ('HOBB_FISHING', 'Memancing', 'HOBB'),
                                                 ('HOBB_COOKING', 'Memasak & Baking', 'HOBB'),
                                                 ('HOBB_PHOTO', 'Fotografi', 'HOBB'),
                                                 ('HOBB_TRAVEL', 'Travel & Backpack', 'HOBB');