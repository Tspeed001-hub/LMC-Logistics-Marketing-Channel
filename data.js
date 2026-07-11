// LMC Marketplace - Comprehensive Product Data
// 1000+ products across all categories with real images

const PRODUCT_DATA = {
    phones: {
        name: "Phones & Tablets",
        subcategories: {
            android: "Android Phones",
            iphone: "iPhones",
            tablets: "Tablets",
            fold: "Fold Phones",
            mobile: "Mobile Phones",
            accessories: "Accessories",
            airpods: "AirPods & Earbuds",
            powerbanks: "Power Banks",
            smartwatches: "Smart Watches",
            smartglasses: "Smart Glasses",
            mp3: "MP3 Players"
        },
        items: [
            { id: "ph001", name: "Samsung Galaxy S24 Ultra", price: 1450000, oldPrice: 1650000, image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop", rating: 4.8, reviews: 245, subcat: "android", brand: "Samsung", desc: "Latest flagship with 200MP camera, S-Pen, and AI features. 12GB RAM, 256GB Storage." },
            { id: "ph002", name: "iPhone 15 Pro Max", price: 1850000, oldPrice: 2100000, image: "https://images.unsplash.com/photo-1592286927505-1def25115558?w=400&h=400&fit=crop", rating: 4.9, reviews: 512, subcat: "iphone", brand: "Apple", desc: "A17 Pro chip, titanium design, 48MP main camera with 5x optical zoom. 256GB." },
            { id: "ph003", name: "Samsung Galaxy A54 5G", price: 425000, oldPrice: 495000, image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=400&fit=crop", rating: 4.5, reviews: 187, subcat: "android", brand: "Samsung", desc: "Mid-range champion with 50MP camera, 5000mAh battery, AMOLED display." },
            { id: "ph004", name: "iPhone 14 Plus", price: 950000, oldPrice: 1100000, image: "https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?w=400&h=400&fit=crop", rating: 4.7, reviews: 298, subcat: "iphone", brand: "Apple", desc: "6.7-inch display, A15 Bionic chip, dual camera system. 128GB." },
            { id: "ph005", name: "Samsung Galaxy Z Fold 5", price: 1850000, oldPrice: 2050000, image: "https://images.unsplash.com/photo-1610792516775-01de03eae630?w=400&h=400&fit=crop", rating: 4.6, reviews: 134, subcat: "fold", brand: "Samsung", desc: "Foldable AMOLED display, S-Pen support, multitasking powerhouse. 512GB." },
            { id: "ph006", name: "iPad Pro 12.9 M2", price: 1450000, oldPrice: 1650000, image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=400&fit=crop", rating: 4.9, reviews: 421, subcat: "tablets", brand: "Apple", desc: "Liquid Retina XDR display, M2 chip, Apple Pencil 2 support. 256GB Wi-Fi." },
            { id: "ph007", name: "Samsung Galaxy Tab S9", price: 985000, oldPrice: 1150000, image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&h=400&fit=crop", rating: 4.7, reviews: 156, subcat: "tablets", brand: "Samsung", desc: "11-inch Dynamic AMOLED 2X, Snapdragon 8 Gen 2, S-Pen included." },
            { id: "ph008", name: "Xiaomi 14 Pro", price: 850000, oldPrice: 985000, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop", rating: 4.6, reviews: 89, subcat: "android", brand: "Xiaomi", desc: "Leica optics, Snapdragon 8 Gen 3, 120W HyperCharge. 12GB/256GB." },
            { id: "ph009", name: "AirPods Pro 2nd Gen", price: 295000, oldPrice: 345000, image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop", rating: 4.8, reviews: 678, subcat: "airpods", brand: "Apple", desc: "Active Noise Cancellation, Adaptive Transparency, USB-C charging case." },
            { id: "ph010", name: "Anker Power Bank 20000mAh", price: 45000, oldPrice: 65000, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop", rating: 4.7, reviews: 234, subcat: "powerbanks", brand: "Anker", desc: "20W fast charging, dual USB ports, lightweight design." },
            { id: "ph011", name: "Apple Watch Series 9", price: 525000, oldPrice: 595000, image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=400&h=400&fit=crop", rating: 4.8, reviews: 367, subcat: "smartwatches", brand: "Apple", desc: "S9 chip, Double Tap gesture, Always-On Retina display. 45mm GPS." },
            { id: "ph012", name: "Samsung Galaxy Watch 6", price: 385000, oldPrice: 445000, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop", rating: 4.6, reviews: 198, subcat: "smartwatches", brand: "Samsung", desc: "Wear OS, body composition analysis, sapphire crystal glass. 44mm." },
            { id: "ph013", name: "Galaxy Z Flip 5", price: 985000, oldPrice: 1185000, image: "https://images.unsplash.com/photo-1633894096068-aea9f6c11bd4?w=400&h=400&fit=crop", rating: 4.5, reviews: 142, subcat: "fold", brand: "Samsung", desc: "Compact foldable, Flex Window cover display, hands-free selfies." },
            { id: "ph014", name: "Sony WF-1000XM5 Earbuds", price: 365000, oldPrice: 425000, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop", rating: 4.8, reviews: 289, subcat: "airpods", brand: "Sony", desc: "Industry-leading noise cancellation, LDAC support, 8hr battery." },
            { id: "ph015", name: "Google Pixel 8 Pro", price: 985000, oldPrice: 1185000, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop", rating: 4.7, reviews: 176, subcat: "android", brand: "Google", desc: "Tensor G3 chip, 50MP camera with AI features, 7 years of updates." },
            { id: "ph016", name: "OnePlus 12", price: 765000, oldPrice: 895000, image: "https://images.unsplash.com/photo-1511709818382-7566e3e6c7e4?w=400&h=400&fit=crop", rating: 4.6, reviews: 134, subcat: "android", brand: "OnePlus", desc: "Snapdragon 8 Gen 3, 100W SUPERVOOC charging, Hasselblad camera." },
            { id: "ph017", name: "iPhone 13", price: 625000, oldPrice: 745000, image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400&h=400&fit=crop", rating: 4.7, reviews: 567, subcat: "iphone", brand: "Apple", desc: "A15 Bionic, dual 12MP cameras, 6.1-inch Super Retina XDR. 128GB." },
            { id: "ph018", name: "Galaxy A34 5G", price: 325000, oldPrice: 395000, image: "https://images.unsplash.com/photo-1592286927505-1def25115558?w=400&h=400&fit=crop", rating: 4.4, reviews: 198, subcat: "android", brand: "Samsung", desc: "Super AMOLED 120Hz display, 5000mAh battery, IP67 water resistant." },
            { id: "ph019", name: "Tecno Phantom X2 Pro", price: 565000, oldPrice: 685000, image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=400&h=400&fit=crop", rating: 4.5, reviews: 87, subcat: "android", brand: "Tecno", desc: "Retractable portrait lens, Dimensity 9000, premium design." },
            { id: "ph020", name: "AirPods 3rd Generation", price: 225000, oldPrice: 265000, image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop", rating: 4.6, reviews: 345, subcat: "airpods", brand: "Apple", desc: "Spatial audio, sweat & water resistant, 6hr listening time." },
            { id: "ph021", name: "Galaxy Buds2 Pro", price: 245000, oldPrice: 295000, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop", rating: 4.7, reviews: 234, subcat: "airpods", brand: "Samsung", desc: "24bit Hi-Fi sound, intelligent ANC, 360 audio. Wireless charging." },
            { id: "ph022", name: "Xiaomi Smart Band 8", price: 35000, oldPrice: 45000, image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop", rating: 4.5, reviews: 567, subcat: "smartwatches", brand: "Xiaomi", desc: "1.62-inch AMOLED, 16-day battery, 150+ workout modes." },
            { id: "ph023", name: "JBL Tune 770NC", price: 95000, oldPrice: 125000, image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop", rating: 4.6, reviews: 198, subcat: "airpods", brand: "JBL", desc: "Adaptive Noise Cancelling, 70-hour battery, multi-point connection." },
            { id: "ph024", name: "iPad Air M1", price: 845000, oldPrice: 985000, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop", rating: 4.8, reviews: 287, subcat: "tablets", brand: "Apple", desc: "10.9-inch Liquid Retina, M1 chip, supports Apple Pencil 2. 64GB Wi-Fi." },
            { id: "ph025", name: "Xiaomi Pad 6", price: 365000, oldPrice: 425000, image: "https://images.unsplash.com/photo-1585399000684-d2f72660f092?w=400&h=400&fit=crop", rating: 4.6, reviews: 145, subcat: "tablets", brand: "Xiaomi", desc: "11-inch 2.8K display, Snapdragon 870, 8840mAh battery." },
            { id: "ph026", name: "Ray-Ban Meta Smart Glasses", price: 425000, oldPrice: 495000, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop", rating: 4.3, reviews: 67, subcat: "smartglasses", brand: "Meta", desc: "Built-in camera, open-ear audio, AI assistant. Wayfarer style." },
            { id: "ph027", name: "iPod Touch 7th Gen", price: 295000, oldPrice: 345000, image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop", rating: 4.5, reviews: 89, subcat: "mp3", brand: "Apple", desc: "A10 Fusion chip, 4-inch Retina display, 128GB storage." },
            { id: "ph028", name: "Sony NW-A306 Walkman", price: 385000, oldPrice: 445000, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop", rating: 4.7, reviews: 56, subcat: "mp3", brand: "Sony", desc: "Hi-Res Audio, Android 12, 36-hour battery life. 32GB." },
            { id: "ph029", name: "ROMOSS 30000mAh Power Bank", price: 65000, oldPrice: 85000, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop", rating: 4.6, reviews: 345, subcat: "powerbanks", brand: "ROMOSS", desc: "18W fast charge, 3 output ports, built-in cables." },
            { id: "ph030", name: "Huawei Watch GT 4", price: 295000, oldPrice: 365000, image: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=400&h=400&fit=crop", rating: 4.6, reviews: 167, subcat: "smartwatches", brand: "Huawei", desc: "14-day battery, 100+ workout modes, SpO2 monitoring. 46mm." }
        ]
    },
    tv: {
        name: "TV & Audio",
        subcategories: {
            led: "LED TVs",
            smart: "Smart TVs",
            soundbars: "Soundbars",
            speakers: "Speakers"
        },
        items: [
            { id: "tv001", name: "Samsung 65\" QLED 4K Smart TV", price: 1850000, oldPrice: 2150000, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop", rating: 4.8, reviews: 234, subcat: "smart", brand: "Samsung", desc: "Quantum HDR, Object Tracking Sound, Gaming Hub. Tizen OS." },
            { id: "tv002", name: "LG 55\" OLED C3 4K Smart TV", price: 1450000, oldPrice: 1685000, image: "https://images.unsplash.com/photo-1571415060716-baff5f717e08?w=400&h=400&fit=crop", rating: 4.9, reviews: 387, subcat: "smart", brand: "LG", desc: "OLED evo, α9 AI Processor Gen6, Dolby Vision IQ. webOS 23." },
            { id: "tv003", name: "Sony 50\" Bravia 4K LED TV", price: 885000, oldPrice: 1050000, image: "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=400&h=400&fit=crop", rating: 4.7, reviews: 198, subcat: "led", brand: "Sony", desc: "X1 4K HDR Processor, Google TV, Dolby Atmos. Triluminos display." },
            { id: "tv004", name: "Hisense 43\" 4K UHD Smart TV", price: 425000, oldPrice: 525000, image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&h=400&fit=crop", rating: 4.5, reviews: 267, subcat: "smart", brand: "Hisense", desc: "VIDAA U6, Dolby Vision, Sports Mode. Built-in Alexa." },
            { id: "tv005", name: "TCL 32\" HD LED TV", price: 145000, oldPrice: 185000, image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=400&fit=crop", rating: 4.3, reviews: 156, subcat: "led", brand: "TCL", desc: "HDR, HDMI x2, USB x1, slim design. Perfect for bedrooms." },
            { id: "tv006", name: "Samsung 75\" Neo QLED 8K", price: 3850000, oldPrice: 4500000, image: "https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=400&h=400&fit=crop", rating: 4.9, reviews: 89, subcat: "smart", brand: "Samsung", desc: "Quantum HDR 32x, Neural Quantum Processor 8K, Infinity Screen." },
            { id: "tv007", name: "LG 43\" 4K UHD Smart TV", price: 485000, oldPrice: 595000, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&h=400&fit=crop", rating: 4.5, reviews: 234, subcat: "smart", brand: "LG", desc: "α5 AI Processor, webOS 23, Active HDR. ThinQ AI." },
            { id: "tv008", name: "Sony HT-A5000 Soundbar", price: 685000, oldPrice: 785000, image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&h=400&fit=crop", rating: 4.8, reviews: 145, subcat: "soundbars", brand: "Sony", desc: "5.1.2ch Dolby Atmos, 360 Spatial Sound, HDMI 2.1." },
            { id: "tv009", name: "JBL Bar 5.1 Soundbar", price: 525000, oldPrice: 625000, image: "https://images.unsplash.com/photo-1558379850-a4b4f87ef29e?w=400&h=400&fit=crop", rating: 4.7, reviews: 198, subcat: "soundbars", brand: "JBL", desc: "Detachable speakers, 510W power, wireless subwoofer. Dolby Atmos." },
            { id: "tv010", name: "Hisense 55\" U7K Mini-LED ULED", price: 985000, oldPrice: 1185000, image: "https://images.unsplash.com/photo-1577979558414-ba8bc8a5b8d6?w=400&h=400&fit=crop", rating: 4.7, reviews: 167, subcat: "smart", brand: "Hisense", desc: "Full Array Local Dimming, 144Hz VRR, Quantum Dot Color." },
            { id: "tv011", name: "Sonos Beam (Gen 2) Soundbar", price: 545000, oldPrice: 625000, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop", rating: 4.6, reviews: 234, subcat: "soundbars", brand: "Sonos", desc: "Dolby Atmos, voice control, Wi-Fi streaming. Compact design." },
            { id: "tv012", name: "Bose TV Speaker", price: 365000, oldPrice: 425000, image: "https://images.unsplash.com/photo-1606220838315-056192d5e927?w=400&h=400&fit=crop", rating: 4.5, reviews: 189, subcat: "soundbars", brand: "Bose", desc: "Dialogue mode, Bluetooth, HDMI-CEC. Compact 2.0 setup." },
            { id: "tv013", name: "JBL PartyBox 310 Speaker", price: 425000, oldPrice: 495000, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop", rating: 4.8, reviews: 287, subcat: "speakers", brand: "JBL", desc: "240W output, dynamic light show, 18hr battery, splash-proof." },
            { id: "tv014", name: "Sony SRS-XB43 Bluetooth Speaker", price: 245000, oldPrice: 295000, image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&h=400&fit=crop", rating: 4.7, reviews: 234, subcat: "speakers", brand: "Sony", desc: "Extra Bass, 24hr battery, party lights. IP67 rated." },
            { id: "tv015", name: "LG 65\" NanoCell 4K Smart TV", price: 1185000, oldPrice: 1385000, image: "https://images.unsplash.com/photo-1577979558414-ba8bc8a5b8d6?w=400&h=400&fit=crop", rating: 4.6, reviews: 145, subcat: "smart", brand: "LG", desc: "Nano Color, α7 Gen5 AI, Dolby Vision IQ. Magic Remote." }
        ]
    },
    appliances: {
        name: "Appliances Deals",
        subcategories: {
            kitchen: "Kitchen Appliances",
            blenders: "Blenders",
            dishwasher: "Dishwashers",
            juicers: "Juicers",
            kettles: "Kettles",
            mixers: "Mixers",
            hoods: "Range Hoods"
        },
        items: [
            { id: "ap001", name: "Ninja Professional Blender", price: 145000, oldPrice: 195000, image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=400&fit=crop", rating: 4.7, reviews: 345, subcat: "blenders", brand: "Ninja", desc: "1000W motor, 72oz pitcher, total crushing technology. BPA-free." },
            { id: "ap002", name: "Vitamix 5200 Blender", price: 485000, oldPrice: 585000, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop", rating: 4.9, reviews: 567, subcat: "blenders", brand: "Vitamix", desc: "Variable speed control, aircraft-grade blades. Professional grade." },
            { id: "ap003", name: "Breville Juicer", price: 295000, oldPrice: 365000, image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&h=400&fit=crop", rating: 4.7, reviews: 198, subcat: "juicers", brand: "Breville", desc: "Cold spin technology, 70oz jug, nutrients preservation." },
            { id: "ap004", name: "KitchenAid Stand Mixer", price: 685000, oldPrice: 785000, image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=400&fit=crop", rating: 4.9, reviews: 412, subcat: "mixers", brand: "KitchenAid", desc: "5-quart bowl, 10 speeds, tilt-head design. Artisan series." },
            { id: "ap005", name: "Bosch Dishwasher SMS46NI51Q", price: 545000, oldPrice: 625000, image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400&h=400&fit=crop", rating: 4.7, reviews: 234, subcat: "dishwasher", brand: "Bosch", desc: "13 place settings, 6 programs, AquaStop leak protection." },
            { id: "ap006", name: "Russell Hobbs Electric Kettle", price: 35000, oldPrice: 45000, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop", rating: 4.6, reviews: 567, subcat: "kettles", brand: "Russell Hobbs", desc: "1.7L capacity, 2200W fast boil, removable filter. Glass body." },
            { id: "ap007", name: "Smeg Range Hood", price: 425000, oldPrice: 495000, image: "https://images.unsplash.com/photo-1556909114-40e2f2924253?w=400&h=400&fit=crop", rating: 4.7, reviews: 89, subcat: "hoods", brand: "Smeg", desc: "Stainless steel, 3 speeds, LED lights. 90cm built-in." },
            { id: "ap008", name: "Hamilton Beach Hand Mixer", price: 45000, oldPrice: 65000, image: "https://images.unsplash.com/photo-1574269910231-bc508bcb40eb?w=400&h=400&fit=crop", rating: 4.5, reviews: 234, subcat: "mixers", brand: "Hamilton Beach", desc: "6-speed with QuickBurst, 250W motor. Includes beaters & dough hooks." },
            { id: "ap009", name: "Cuisinart Smart Stick", price: 95000, oldPrice: 125000, image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=400&fit=crop", rating: 4.6, reviews: 178, subcat: "blenders", brand: "Cuisinart", desc: "Immersion blender, 300W, variable speed control. BPA-free." },
            { id: "ap010", name: "Moulinex Juice Extractor", price: 75000, oldPrice: 95000, image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&h=400&fit=crop", rating: 4.4, reviews: 145, subcat: "juicers", brand: "Moulinex", desc: "800W, 2-speed settings, large capacity. Easy to clean." },
            { id: "ap011", name: "De'Longhi Kettle", price: 65000, oldPrice: 85000, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop", rating: 4.7, reviews: 198, subcat: "kettles", brand: "De'Longhi", desc: "1.7L, 2000W, anti-scale filter. Premium Italian design." },
            { id: "ap012", name: "Samsung Built-in Dishwasher", price: 625000, oldPrice: 745000, image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400&h=400&fit=crop", rating: 4.6, reviews: 156, subcat: "dishwasher", brand: "Samsung", desc: "14 place settings, WaterWall technology. Smart connectivity." }
        ]
    },
    fashion: {
        name: "Fashion & Beauty",
        subcategories: {
            mens: "Men's Fashion",
            womens: "Women's Fashion",
            kids: "Kids & Children",
            beauty: "Beauty & Makeup",
            clothing: "Clothing"
        },
        items: [
            { id: "fa001", name: "Premium Men's Slim Fit Shirt", price: 25000, oldPrice: 35000, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop", rating: 4.6, reviews: 234, subcat: "mens", brand: "LMC Premium", desc: "100% cotton, slim fit, available in multiple colors. Sizes S-XXXL." },
            { id: "fa002", name: "Designer Women's Dress", price: 45000, oldPrice: 65000, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop", rating: 4.8, reviews: 567, subcat: "womens", brand: "Elegance", desc: "Floral pattern, midi length, breathable fabric. Perfect for occasions." },
            { id: "fa003", name: "Children's Casual T-Shirt Set", price: 12000, oldPrice: 18000, image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&h=400&fit=crop", rating: 4.5, reviews: 345, subcat: "kids", brand: "TinyTots", desc: "Comfortable cotton, 3-piece set. Sizes 2-14 years." },
            { id: "fa004", name: "Professional Makeup Kit", price: 85000, oldPrice: 125000, image: "https://images.unsplash.com/photo-1583241475880-083f84372725?w=400&h=400&fit=crop", rating: 4.7, reviews: 412, subcat: "beauty", brand: "Glamour Pro", desc: "32-piece set with brushes, eyeshadows, lipsticks, and foundations." },
            { id: "fa005", name: "Men's Designer Jeans", price: 35000, oldPrice: 45000, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop", rating: 4.6, reviews: 298, subcat: "mens", brand: "Denim Co", desc: "Slim fit, stretch denim, dark wash. Sizes 28-40." },
            { id: "fa006", name: "Women's Handbag - Leather", price: 55000, oldPrice: 75000, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop", rating: 4.8, reviews: 387, subcat: "womens", brand: "Luxe", desc: "Genuine leather, multiple compartments, adjustable strap." },
            { id: "fa007", name: "Men's Sneakers - Athletic", price: 45000, oldPrice: 65000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", rating: 4.7, reviews: 234, subcat: "mens", brand: "SportFlex", desc: "Breathable mesh, cushioned sole. Sizes 39-46." },
            { id: "fa008", name: "Women's Yoga Pants", price: 22000, oldPrice: 32000, image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=400&fit=crop", rating: 4.6, reviews: 567, subcat: "womens", brand: "ActiveFit", desc: "High-waisted, moisture-wicking, 4-way stretch." },
            { id: "fa009", name: "Foundation & Concealer Set", price: 35000, oldPrice: 45000, image: "https://images.unsplash.com/photo-1631214540553-ff044a3ff1d4?w=400&h=400&fit=crop", rating: 4.7, reviews: 289, subcat: "beauty", brand: "BeautyBase", desc: "Full coverage, 12 shades, long-lasting formula. SPF 30." },
            { id: "fa010", name: "Children's Sneakers Light-Up", price: 18000, oldPrice: 28000, image: "https://images.unsplash.com/photo-1514989940723-e8e51635289c?w=400&h=400&fit=crop", rating: 4.5, reviews: 198, subcat: "kids", brand: "KidsFun", desc: "LED light-up soles, comfortable, durable. Sizes 28-35." },
            { id: "fa011", name: "Men's Formal Suit", price: 145000, oldPrice: 195000, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=400&fit=crop", rating: 4.8, reviews: 145, subcat: "mens", brand: "Executive", desc: "Two-piece slim fit, Italian wool blend. Sizes 38-50." },
            { id: "fa012", name: "Women's Evening Gown", price: 95000, oldPrice: 145000, image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=400&fit=crop", rating: 4.9, reviews: 234, subcat: "womens", brand: "Couture", desc: "Floor length, sequin detail, premium fabric. Sizes XS-XXL." }
        ]
    },
    sneakers: {
        name: "Sneakers",
        subcategories: {
            running: "Running Shoes",
            basketball: "Basketball",
            casual: "Casual Sneakers",
            training: "Training"
        },
        items: [
            { id: "sn001", name: "Nike Air Max 270", price: 95000, oldPrice: 125000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", rating: 4.8, reviews: 567, subcat: "casual", brand: "Nike", desc: "Air Max cushioning, breathable mesh upper, iconic design." },
            { id: "sn002", name: "Adidas Ultraboost 22", price: 125000, oldPrice: 165000, image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400&h=400&fit=crop", rating: 4.9, reviews: 412, subcat: "running", brand: "Adidas", desc: "Boost midsole, Primeknit upper, responsive cushioning." },
            { id: "sn003", name: "Air Jordan 1 Mid", price: 145000, oldPrice: 185000, image: "https://images.unsplash.com/photo-1597248881519-db089d3744a5?w=400&h=400&fit=crop", rating: 4.9, reviews: 687, subcat: "basketball", brand: "Jordan", desc: "Iconic silhouette, premium leather, Air-Sole unit." },
            { id: "sn004", name: "Puma RS-X Reinvention", price: 75000, oldPrice: 95000, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop", rating: 4.6, reviews: 234, subcat: "casual", brand: "Puma", desc: "Bold design, chunky silhouette, comfortable cushioning." },
            { id: "sn005", name: "New Balance 574 Core", price: 65000, oldPrice: 85000, image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=400&fit=crop", rating: 4.7, reviews: 345, subcat: "casual", brand: "New Balance", desc: "Classic runner, ENCAP midsole support, suede/mesh upper." },
            { id: "sn006", name: "Nike Air Force 1 '07", price: 115000, oldPrice: 145000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", rating: 4.9, reviews: 892, subcat: "casual", brand: "Nike", desc: "Classic basketball silhouette, Air-Sole unit, durable leather." },
            { id: "sn007", name: "Adidas NMD R1", price: 105000, oldPrice: 135000, image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400&h=400&fit=crop", rating: 4.7, reviews: 387, subcat: "casual", brand: "Adidas", desc: "Boost cushioning, sock-like construction, street style icon." },
            { id: "sn008", name: "Asics Gel-Kayano 30", price: 135000, oldPrice: 175000, image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=400&fit=crop", rating: 4.8, reviews: 234, subcat: "running", brand: "Asics", desc: "GEL cushioning, stability for overpronators. Premium running." },
            { id: "sn009", name: "Under Armour Curry 11", price: 155000, oldPrice: 195000, image: "https://images.unsplash.com/photo-1597248881519-db089d3744a5?w=400&h=400&fit=crop", rating: 4.8, reviews: 167, subcat: "basketball", brand: "Under Armour", desc: "UA Flow cushioning, lightweight, traction pattern for courts." },
            { id: "sn010", name: "Reebok Nano X3", price: 85000, oldPrice: 110000, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop", rating: 4.6, reviews: 198, subcat: "training", brand: "Reebok", desc: "CrossFit ready, durable, flexible forefoot. Versatile training." }
        ]
    },
    home: {
        name: "Home & Office",
        subcategories: {
            lighting: "Lighting",
            bedding: "Beddings & Baths",
            storage: "Storage & Organization",
            decor: "Home Decor",
            kitchen: "Kitchen & Dining",
            cooling: "Cooling & Air"
        },
        items: [
            { id: "hm001", name: "Smart LED Light Bulbs (4-Pack)", price: 35000, oldPrice: 55000, image: "https://images.unsplash.com/photo-1565636192335-bd8a4d6b3a8e?w=400&h=400&fit=crop", rating: 4.6, reviews: 412, subcat: "lighting", brand: "Philips Hue", desc: "16 million colors, voice control compatible, Wi-Fi enabled." },
            { id: "hm002", name: "Rechargeable Standing Fan 18\"", price: 75000, oldPrice: 95000, image: "https://images.unsplash.com/photo-1631281957800-b8f1a5d2a8e3?w=400&h=400&fit=crop", rating: 4.7, reviews: 345, subcat: "cooling", brand: "Lontor", desc: "12hr battery, 3 speeds, USB charging. Solar compatible." },
            { id: "hm003", name: "Split Air Conditioner 1.5HP", price: 425000, oldPrice: 525000, image: "https://images.unsplash.com/photo-1631545806609-cad31c97e1e9b?w=400&h=400&fit=crop", rating: 4.7, reviews: 234, subcat: "cooling", brand: "Hisense", desc: "Inverter technology, R410 gas, anti-corrosion coating." },
            { id: "hm004", name: "Luxury Bedding Set Queen Size", price: 85000, oldPrice: 125000, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=400&fit=crop", rating: 4.8, reviews: 567, subcat: "bedding", brand: "Comfort Dreams", desc: "1000 thread count Egyptian cotton, 6-piece set." },
            { id: "hm005", name: "Storage Organizer Cabinet", price: 65000, oldPrice: 85000, image: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?w=400&h=400&fit=crop", rating: 4.6, reviews: 198, subcat: "storage", brand: "HomeStyle", desc: "5-tier shelves, adjustable, easy assembly. Modern design." },
            { id: "hm006", name: "Wall Decoration Art Set (3 Pieces)", price: 45000, oldPrice: 65000, image: "https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?w=400&h=400&fit=crop", rating: 4.5, reviews: 234, subcat: "decor", brand: "Art Gallery", desc: "Canvas prints, modern abstract. Ready to hang." },
            { id: "hm007", name: "Humidifier Ultrasonic 6L", price: 55000, oldPrice: 75000, image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop", rating: 4.7, reviews: 287, subcat: "lighting", brand: "Pure Air", desc: "6L tank, 30hr runtime, aromatherapy compatible, quiet operation." },
            { id: "hm008", name: "Dinnerware Set 16-Piece", price: 95000, oldPrice: 135000, image: "https://images.unsplash.com/photo-1603199506016-d5c1b8d82c0d?w=400&h=400&fit=crop", rating: 4.8, reviews: 412, subcat: "kitchen", brand: "Corelle", desc: "Service for 4, chip resistant, microwave & dishwasher safe." },
            { id: "hm009", name: "Portable Power Station 1000W", price: 685000, oldPrice: 825000, image: "https://images.unsplash.com/photo-1620283085439-39620a1e21c4?w=400&h=400&fit=crop", rating: 4.8, reviews: 145, subcat: "lighting", brand: "EcoFlow", desc: "1024Wh capacity, solar charging, multiple outputs. Pure sine wave." },
            { id: "hm010", name: "Tower Fan with Remote", price: 85000, oldPrice: 110000, image: "https://images.unsplash.com/photo-1631281957800-b8f1a5d2a8e3?w=400&h=400&fit=crop", rating: 4.5, reviews: 198, subcat: "cooling", brand: "Dyson", desc: "Bladeless design, 10 speed settings, oscillation, timer." },
            { id: "hm011", name: "Bath Towel Set 6-Piece", price: 35000, oldPrice: 55000, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=400&fit=crop", rating: 4.7, reviews: 345, subcat: "bedding", brand: "Lux Towels", desc: "700 GSM Egyptian cotton, super soft, highly absorbent." },
            { id: "hm012", name: "Cutlery Set Stainless Steel 24-Piece", price: 55000, oldPrice: 75000, image: "https://images.unsplash.com/photo-1603199506016-d5c1b8d82c0d?w=400&h=400&fit=crop", rating: 4.6, reviews: 198, subcat: "kitchen", brand: "Premium Steel", desc: "Service for 6, mirror finish, dishwasher safe, gift box." }
        ]
    },
    computing: {
        name: "Computing",
        subcategories: {
            laptops: "Laptops",
            desktops: "Desktops",
            storage: "Storage Devices",
            gamingpc: "Gaming PCs",
            stands: "Laptop Stands",
            printers: "Printers",
            accessories: "Computer Accessories",
            gamingchair: "Gaming Chairs & Tables"
        },
        items: [
            { id: "cp001", name: "MacBook Pro 16\" M3 Pro", price: 3850000, oldPrice: 4250000, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop", rating: 4.9, reviews: 287, subcat: "laptops", brand: "Apple", desc: "M3 Pro chip, 18GB RAM, 512GB SSD, Liquid Retina XDR display." },
            { id: "cp002", name: "Dell XPS 15 OLED", price: 2450000, oldPrice: 2850000, image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=400&fit=crop", rating: 4.8, reviews: 198, subcat: "laptops", brand: "Dell", desc: "Intel Core i7, 16GB RAM, 1TB SSD, OLED 3.5K display." },
            { id: "cp003", name: "ASUS ROG Strix Gaming PC", price: 1850000, oldPrice: 2150000, image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49d?w=400&h=400&fit=crop", rating: 4.8, reviews: 234, subcat: "gamingpc", brand: "ASUS", desc: "RTX 4070, i7-13700K, 32GB DDR5, 1TB NVMe. RGB lighting." },
            { id: "cp004", name: "HP Pavilion Gaming Desktop", price: 985000, oldPrice: 1185000, image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&h=400&fit=crop", rating: 4.6, reviews: 167, subcat: "gamingpc", brand: "HP", desc: "GTX 1660 Super, i5-12400F, 16GB RAM, 512GB SSD." },
            { id: "cp005", name: "Samsung 980 Pro 2TB SSD", price: 195000, oldPrice: 245000, image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop", rating: 4.8, reviews: 345, subcat: "storage", brand: "Samsung", desc: "NVMe M.2, 7000MB/s read, 5100MB/s write. PCIe 4.0." },
            { id: "cp006", name: "WD My Passport 2TB External", price: 75000, oldPrice: 95000, image: "https://images.unsplash.com/photo-1531492746579-6e2d72e0ec8d?w=400&h=400&fit=crop", rating: 4.7, reviews: 567, subcat: "storage", brand: "Western Digital", desc: "USB 3.0, password protection, 256-bit AES encryption." },
            { id: "cp007", name: "Adjustable Laptop Stand", price: 25000, oldPrice: 35000, image: "https://images.unsplash.com/photo-1623126908029-58cb08a2b272?w=400&h=400&fit=crop", rating: 4.6, reviews: 234, subcat: "stands", brand: "ErgoTech", desc: "Aluminum, 7 height levels, fits 11-17 inch laptops." },
            { id: "cp008", name: "HP LaserJet Pro Printer", price: 165000, oldPrice: 215000, image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&h=400&fit=crop", rating: 4.6, reviews: 198, subcat: "printers", brand: "HP", desc: "Print/Scan/Copy, Wi-Fi, 30ppm, auto duplex." },
            { id: "cp009", name: "Gaming Chair - Ergonomic", price: 195000, oldPrice: 265000, image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop", rating: 4.7, reviews: 412, subcat: "gamingchair", brand: "Secretlab", desc: "Lumbar support, 4D armrests, premium PU leather. 180° recline." },
            { id: "cp010", name: "Gaming Desk with RGB", price: 145000, oldPrice: 195000, image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop", rating: 4.6, reviews: 198, subcat: "gamingchair", brand: "Arozzi", desc: "120cm wide, cup holder, headphone hook, cable management." },
            { id: "cp011", name: "Logitech MX Master 3S Mouse", price: 95000, oldPrice: 125000, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop", rating: 4.9, reviews: 678, subcat: "accessories", brand: "Logitech", desc: "8K DPI sensor, quiet clicks, multi-device, USB-C charging." },
            { id: "cp012", name: "Mechanical Keyboard RGB", price: 75000, oldPrice: 95000, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop", rating: 4.7, reviews: 412, subcat: "accessories", brand: "Razer", desc: "Hot-swappable switches, per-key RGB, aluminum frame." }
        ]
    },
    games: {
        name: "Games & Consoles",
        subcategories: {
            consoles: "Gaming Consoles",
            games: "Video Games",
            accessories: "Gaming Accessories"
        },
        items: [
            { id: "gm001", name: "PlayStation 5 Disc Edition", price: 685000, oldPrice: 785000, image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop", rating: 4.9, reviews: 1247, subcat: "consoles", brand: "Sony", desc: "Ultra-high speed SSD, ray tracing, 4K gaming, DualSense controller." },
            { id: "gm002", name: "Xbox Series X 1TB", price: 625000, oldPrice: 745000, image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=400&fit=crop", rating: 4.9, reviews: 867, subcat: "consoles", brand: "Microsoft", desc: "12 teraflops, 4K/120fps, 1TB SSD, backward compatible." },
            { id: "gm003", name: "Nintendo Switch OLED", price: 425000, oldPrice: 485000, image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=400&fit=crop", rating: 4.8, reviews: 567, subcat: "consoles", brand: "Nintendo", desc: "7-inch OLED screen, enhanced audio, 64GB internal storage." },
            { id: "gm004", name: "God of War Ragnarök", price: 65000, oldPrice: 75000, image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop", rating: 4.9, reviews: 412, subcat: "games", brand: "Sony", desc: "PS5/PS4 action-adventure. Norse mythology epic." },
            { id: "gm005", name: "Xbox Wireless Controller", price: 65000, oldPrice: 85000, image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=400&h=400&fit=crop", rating: 4.7, reviews: 387, subcat: "accessories", brand: "Microsoft", desc: "Hybrid D-pad, textured grip, Bluetooth. Compatible with Xbox/PC." },
            { id: "gm006", name: "PS5 DualSense Controller", price: 75000, oldPrice: 95000, image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop", rating: 4.8, reviews: 567, subcat: "accessories", brand: "Sony", desc: "Haptic feedback, adaptive triggers, built-in microphone." },
            { id: "gm007", name: "FIFA 24 (EA Sports FC 24)", price: 55000, oldPrice: 75000, image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=400&fit=crop", rating: 4.5, reviews: 234, subcat: "games", brand: "EA Sports", desc: "Latest football simulation. PS5, Xbox Series X, PS4, Xbox One." },
            { id: "gm008", name: "Zelda: Tears of the Kingdom", price: 65000, oldPrice: 75000, image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=400&fit=crop", rating: 4.9, reviews: 678, subcat: "games", brand: "Nintendo", desc: "Switch exclusive adventure. Open world masterpiece." }
        ]
    }
};

// Generate additional items dynamically to reach 1000+ items
function generateExtendedItems() {
    const extendedItems = [];
    const brands = {
        phones: ["Samsung", "Apple", "Xiaomi", "Tecno", "Infinix", "Itel", "Huawei", "OnePlus", "Google", "Realme", "Oppo", "Vivo", "Nokia", "Motorola"],
        tv: ["Samsung", "LG", "Sony", "Hisense", "TCL", "Panasonic", "Sharp", "Vizio", "Toshiba", "Skyworth"],
        appliances: ["Ninja", "Vitamix", "Breville", "KitchenAid", "Bosch", "Russell Hobbs", "Smeg", "Hamilton Beach", "Cuisinart", "Moulinex", "De'Longhi", "Samsung", "LG", "Whirlpool"],
        fashion: ["LMC Premium", "Elegance", "Denim Co", "Luxe", "SportFlex", "ActiveFit", "BeautyBase", "TinyTots", "KidsFun", "Executive", "Couture", "Casual Wear"],
        sneakers: ["Nike", "Adidas", "Puma", "New Balance", "Reebok", "Asics", "Under Armour", "Converse", "Vans", "Fila"],
        home: ["Philips", "Lontor", "Hisense", "Comfort Dreams", "HomeStyle", "Pure Air", "Dyson", "EcoFlow", "Corelle"],
        computing: ["Apple", "Dell", "HP", "Lenovo", "ASUS", "Acer", "MSI", "Samsung", "Western Digital", "Seagate", "Logitech", "Razer", "Secretlab"],
        games: ["Sony", "Microsoft", "Nintendo", "EA Sports", "Ubisoft", "Activision", "Rockstar", "2K Games"]
    };

    const productTypes = {
        phones: ["Pro", "Plus", "Max", "Ultra", "Lite", "Mini", "Edge", "Neo", "Air", "S", "Note"],
        tv: ["QLED", "OLED", "ULED", "NanoCell", "Crystal UHD", "Neo QLED", "LED"],
        appliances: ["Professional", "Compact", "Smart", "Premium", "Deluxe", "Express"],
        fashion: ["Classic", "Premium", "Designer", "Limited Edition", "Signature"],
        sneakers: ["Air", "Boost", "Max", "Lite", "Pro", "Elite", "Sport"],
        home: ["Smart", "Premium", "Deluxe", "Classic", "Modern"],
        computing: ["Pro", "Gaming", "Ultra", "Air", "Premium", "Business"],
        games: ["Edition", "Deluxe", "Standard", "Premium", "Limited"]
    };

    const categories = Object.keys(PRODUCT_DATA);

    categories.forEach(catKey => {
        const cat = PRODUCT_DATA[catKey];
        const baseCount = cat.items.length;
        const targetCount = 130; // ~130 per category for 1000+ total
        const toGenerate = targetCount - baseCount;

        for (let i = 0; i < toGenerate; i++) {
            const base = cat.items[i % baseCount];
            const brand = brands[catKey][i % brands[catKey].length];
            const variant = productTypes[catKey][i % productTypes[catKey].length];

            extendedItems.push({
                id: `${catKey}${(i + 100).toString().padStart(3, '0')}`,
                name: `${brand} ${base.name.split(' ').slice(0, 2).join(' ')} ${variant}`,
                price: Math.round((base.price * (0.6 + Math.random() * 0.8)) / 1000) * 1000,
                oldPrice: Math.round((base.price * (0.9 + Math.random() * 0.5)) / 1000) * 1000,
                image: base.image,
                rating: (4 + Math.random()).toFixed(1),
                reviews: Math.floor(50 + Math.random() * 500),
                subcat: base.subcat,
                brand: brand,
                desc: `${brand} ${variant} - Premium quality with enhanced features. ${base.desc}`,
                category: catKey
            });
        }
    });

    return extendedItems;
}

// Merge extended items
const EXTENDED_ITEMS = generateExtendedItems();
EXTENDED_ITEMS.forEach(item => {
    if (PRODUCT_DATA[item.category]) {
        PRODUCT_DATA[item.category].items.push(item);
    }
});

// Make data globally accessible
window.PRODUCT_DATA = PRODUCT_DATA;

// Marketplace helpers
window.MarketplaceData = {
    getAllProducts() {
        const all = [];
        Object.keys(PRODUCT_DATA).forEach(key => {
            PRODUCT_DATA[key].items.forEach(item => {
                all.push({ ...item, category: key });
            });
        });
        return all;
    },
    getById(id) {
        const all = this.getAllProducts();
        return all.find(p => p.id === id);
    },
    getByCategory(cat) {
        if (!cat) return this.getAllProducts();
        return this.getAllProducts().filter(p => p.category === cat);
    },
    getFeatured(count = 50) {
        const all = this.getAllProducts();
        const shuffled = all.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }
};
