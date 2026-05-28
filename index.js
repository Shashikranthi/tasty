const menuItems = [{
        id: 1,
        name: "Paneer Tikka Masala",
        description: "Cubes of cottage cheese marinated in spices and cooked in a rich tomato gravy",
        price: 320,
        image: "https://cookingfromheart.com/wp-content/uploads/2017/03/Paneer-Tikka-Masala-4.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.7
    },
    {
        id: 2,
        name: "Vegetable Biryani",
        description: "Fragrant basmati rice cooked with assorted vegetables and aromatic spices",
        price: 280,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlg7JYWWJNnY-MJVGm02itthRtcc105HPt4Q&s",
        category: "veg",
        subCategory: "main",
        rating: 4.5
    },
    {
        id: 3,
        name: "Dal Makhani",
        description: "Black lentils slow-cooked with butter and cream",
        price: 240,
        image: "https://www.pureindianfoods.com/cdn/shop/articles/Dal-Makhani.webp?v=1753479167",
        category: "veg",
        subCategory: "main",
        rating: 4.6
    },
    {
        id: 4,
        name: "Palak Paneer",
        description: "Cottage cheese cubes in a smooth spinach gravy",
        price: 290,
        image: "https://www.whiskaffair.com/wp-content/uploads/2014/07/Palak-Paneer-2-3.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.5
    },
    {
        id: 5,
        name: "Vegetable Korma",
        description: "Mixed vegetables cooked in a creamy, mildly spiced gravy",
        price: 260,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/veg-kurma-vegetable-korma-recipe.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.4
    },
    {
        id: 6,
        name: "Malai Kofta",
        description: "Vegetable balls in a rich creamy gravy",
        price: 320,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/06/malai-kofta-recipe.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.6
    },
    {
        id: 7,
        name: "Chana Masala",
        description: "Chickpeas cooked in a spicy tomato-based gravy",
        price: 220,
        image: "https://sharethespice.com/wp-content/uploads/2022/07/Chana-Masala-Featured-500x500.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.3
    },
    {
        id: 8,
        name: "Aloo Gobi",
        description: "Potatoes and cauliflower cooked with Indian spices",
        price: 210,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/aloo-gobi-recipe.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.2
    },
    {
        id: 9,
        name: "Bhindi Masala",
        description: "Okra sautéed with onions and spices",
        price: 230,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Bi7BZKTp0hYCMh_RA_XLAZua7KEa-uJJnw&s",
        category: "veg",
        subCategory: "main",
        rating: 4.4
    },
    {
        id: 10,
        name: "Rajma Masala",
        description: "Kidney beans in a thick gravy with Indian spices",
        price: 240,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/05/rajma-recipe-rajma-masala.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.5
    },
    {
        id: 11,
        name: "Mushroom Masala",
        description: "Mushrooms cooked in a rich onion-tomato gravy",
        price: 270,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2024/12/mushroom-curry-recipe-indian.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.3
    },
    {
        id: 12,
        name: "Baingan Bharta",
        description: "Smoked eggplant mashed and cooked with spices",
        price: 250,
        image: "https://rainbowplantlife.com/wp-content/uploads/2022/05/baingan-bharta-new-cover-photo-1-of-1.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.4
    },
    {
        id: 13,
        name: "Mix Veg Curry",
        description: "Assorted vegetables in a spicy curry",
        price: 240,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoKAK-7pr4SWrABEkUUFW8rnaIQccWayxVEg&s",
        category: "veg",
        subCategory: "main",
        rating: 4.3
    },
    {
        id: 14,
        name: "Paneer Butter Masala",
        description: "Cottage cheese in a rich buttery tomato gravy",
        price: 330,
        image: "https://www.vegrecipesofindia.com/wp-content/uploads/2020/01/paneer-butter-masala-5.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.8
    },
    {
        id: 15,
        name: "Methi Malai Mutter",
        description: "Fenugreek leaves with peas in a creamy gravy",
        price: 260,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2024/03/methi-matar-malai-recipe.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.4
    },
    {
        id: 16,
        name: "Kadai Paneer",
        description: "Cottage cheese with bell peppers in a kadai gravy",
        price: 310,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/kadai-paneer-recipe.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.6
    },
    {
        id: 17,
        name: "Aloo Jeera",
        description: "Potatoes tempered with cumin seeds",
        price: 200,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2018/04/jeera-aloo-recipe.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.3
    },
    {
        id: 18,
        name: "Dum Aloo",
        description: "Baby potatoes in a rich spicy gravy",
        price: 280,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/dum-aloo-recipe.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.5
    },
    {
        id: 19,
        name: "Navratan Korma",
        description: "Nine vegetables in a rich creamy gravy",
        price: 300,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRea0HfCWNE6W1TV3SwdJPZpLxZVk5h-PtWTg&s",
        category: "veg",
        subCategory: "main",
        rating: 4.5
    },
    {
        id: 20,
        name: "Sarson ka Saag",
        description: "Mustard greens cooked with spices",
        price: 250,
        image: "https://shwetainthekitchen.com/wp-content/uploads/2021/01/Sarson-ka-Saag.jpg",
        category: "veg",
        subCategory: "main",
        rating: 4.4
    },
    {
        id: 21,
        name: "Butter Chicken",
        description: "Tender chicken pieces in a creamy tomato and butter based gravy",
        price: 380,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/07/chicken-butter-masala-recipe.jpg",
        category: "nonveg",
        subCategory: "main",
        rating: 4.8
    },
    {
        id: 22,
        name: "Chicken Biryani",
        description: "Aromatic basmati rice cooked with succulent chicken pieces and spices",
        price: 350,
        image: "https://www.licious.in/blog/wp-content/uploads/2022/06/chicken-hyderabadi-biryani-01-750x750.jpg",
        category: "nonveg",
        subCategory: "main",
        rating: 4.8
    },
    {
        id: 23,
        name: "Fish Curry",
        description: "Fresh fish cooked in a tangy and spicy coconut based gravy",
        price: 420,
        image: "https://www.licious.in/blog/wp-content/uploads/2022/03/shutterstock_1891229335-min-750x750.jpg",
        category: "nonveg",
        subCategory: "main",
        rating: 4.4
    },
    {
        id: 24,
        name: "Tandoori Chicken",
        description: "Chicken marinated in yogurt and spices, cooked in a clay oven",
        price: 420,
        image: "https://sinfullyspicy.com/wp-content/uploads/2014/07/1200-by-1200-images-2.jpg",
        category: "nonveg",
        subCategory: "main",
        rating: 4.7
    },
    {
        id: 25,
        name: "Mutton Rogan Josh",
        description: "Tender mutton cooked in a rich, aromatic gravy",
        price: 480,
        image: "https://static.toiimg.com/thumb/53192600.cms?imgsize=418831&width=800&height=800",
        category: "nonveg",
        subCategory: "main",
        rating: 4.6
    },
    {
        id: 26,
        name: "Chicken Tikka Masala",
        description: "Grilled chicken chunks in a rich, creamy tomato sauce",
        price: 360,
        image: "https://dantoombs.com/wp-content/uploads/2025/06/Chicken-tikka-masala-720x540.jpg",
        category: "nonveg",
        subCategory: "main",
        rating: 4.7
    },
    {
        id: 27,
        name: "Prawn Curry",
        description: "Fresh prawns cooked in a spicy coconut gravy",
        price: 450,
        image: "https://i.ytimg.com/vi/aAy3nW9SiPA/maxresdefault.jpg",
        category: "nonveg",
        subCategory: "main",
        rating: 4.5
    },
    {
        id: 28,
        name: "Chicken Korma",
        description: "Chicken cooked in a creamy, mild yogurt-based gravy",
        price: 370,
        image: "https://images.slurrp.com/prod/recipe_images/transcribe/main%20course/shahi-chicken-korma.webp?impolicy=slurrp-20210601&width=1200&height=675",
        category: "nonveg",
        subCategory: "main",
        rating: 4.4
    },
    {
        id: 29,
        name: "Egg Curry",
        description: "Hard-boiled eggs in a spicy onion-tomato gravy",
        price: 250,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/egg-curry-recipe.webp",
        category: "nonveg",
        subCategory: "main",
        rating: 4.3
    },
    {
        id: 30,
        name: "Chicken Chettinad",
        description: "Spicy chicken curry from the Chettinad region",
        price: 390,
        image: "https://www.whiskaffair.com/wp-content/uploads/2020/09/Chicken-Chettinad-Curry-2-3.jpg",
        category: "nonveg",
        subCategory: "main",
        rating: 4.6
    },
    {
        id: 31,
        name: "Fish Fry",
        description: "Crispy fried fish marinated with spices",
        price: 320,
        image: "https://i0.wp.com/gomathirecipes.com/wp-content/uploads/2022/09/5-20.jpg?fit=800%2C534&ssl=1",
        category: "nonveg",
        subCategory: "main",
        rating: 4.5
    },
    {
        id: 32,
        name: "Mutton Biryani",
        description: "Fragrant basmati rice with tender mutton pieces",
        price: 450,
        image: "https://delishglobe.com/wp-content/uploads/2024/10/Mutton-Biryani.png",
        category: "nonveg",
        subCategory: "main",
        rating: 4.7
    },
    {
        id: 33,
        name: "Chicken Kolhapuri",
        description: "Spicy chicken curry from Kolhapur region",
        price: 380,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/09/kolhapuri-chicken-recipe.jpg",
        category: "nonveg",
        subCategory: "main",
        rating: 4.5
    },
    {
        id: 34,
        name: "Goan Fish Curry",
        description: "Fish in a tangy coconut based Goan curry",
        price: 400,
        image: "https://static.wixstatic.com/media/798804_a6039d082e724801a10a74fe1bdebefc~mv2.jpg/v1/fill/w_568,h_426,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/798804_a6039d082e724801a10a74fe1bdebefc~mv2.jpg",
        category: "nonveg",
        subCategory: "main",
        rating: 4.6
    },
    {
        id: 35,
        name: "Kadai Chicken",
        description: "Chicken cooked in a kadai with bell peppers",
        price: 370,
        image: "https://www.whiskaffair.com/wp-content/uploads/2020/09/Kadai-Chicken-2-3.jpg",
        category: "nonveg",
        subCategory: "main",
        rating: 4.6
    },
    {
        id: 36,
        name: "Chicken Handi",
        description: "Chicken cooked in a handi with rich gravy",
        price: 390,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDmWsOjcZsLFrzlg2YdD4DLBwaHomp1wrLvw&s",
        category: "nonveg",
        subCategory: "main",
        rating: 4.7
    },
    {
        id: 37,
        name: "Mutton Korma",
        description: "Mutton in a rich creamy korma gravy",
        price: 470,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2018/05/mutton-korma-goat-korma-recipe.jpg",
        category: "nonveg",
        subCategory: "main",
        rating: 4.6
    },
    {
        id: 38,
        name: "Chicken Do Pyaza",
        description: "Chicken with double onions in rich gravy",
        price: 360,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_PNBQpDfUoQonHKtfdZbDvQpqEoOzWedC0w&s",
        category: "nonveg",
        subCategory: "main",
        rating: 4.5
    },
    {
        id: 39,
        name: "Prawn Masala",
        description: "Prawns in spicy tomato onion masala",
        price: 440,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjiVwT8iiElUhnm2pNYxWY_VSTN1YeEPJw2g&s",
        category: "nonveg",
        subCategory: "main",
        rating: 4.6
    },
    {
        id: 40,
        name: "Egg Bhurji",
        description: "Scrambled eggs with onions and spices",
        price: 220,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOaxI-9FZ4In18_Sjtzp7UtzqMXpXCvO0EtQ&s",
        category: "nonveg",
        subCategory: "main",
        rating: 4.4
    },
    {
        id: 41,
        name: "Paneer Tikka",
        description: "Cottage cheese cubes marinated in spices and grilled",
        price: 280,
        image: "https://www.indianveggiedelight.com/wp-content/uploads/2021/08/air-fryer-paneer-tikka-featured.jpg",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.7
    },
    {
        id: 42,
        name: "Vegetable Spring Rolls",
        description: "Crispy rolls filled with mixed vegetables",
        price: 220,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTur-66-aocCKge4Ty-ut8cXAGDUYlwSOFQfw&s",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.5
    },
    {
        id: 43,
        name: "French Fries",
        description: "Crispy golden potato fries served with ketchup",
        price: 180,
        image: "https://www.inspiredtaste.net/wp-content/uploads/2022/10/Baked-French-Fries-Recipe-1200.jpg",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.4
    },
    {
        id: 44,
        name: "Garlic Bread",
        description: "Toasted bread with garlic butter and herbs",
        price: 150,
        image: "https://static01.nyt.com/images/2018/12/11/dining/as-garlic-bread/as-garlic-bread-googleFourByThree-v2.jpg",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.3
    },
    {
        id: 45,
        name: "Crispy Corn",
        description: "Crispy fried corn with spices and herbs",
        price: 200,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/09/crispy-corn.jpg",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.5
    },
    {
        id: 46,
        name: "Mushroom Tikka",
        description: "Button mushrooms marinated and grilled",
        price: 240,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHcTWVyu-Ny_pIOrxvWinvmOuxsdo-16JtSw&s",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.4
    },
    {
        id: 47,
        name: "Aloo Tikki",
        description: "Spiced potato patties served with chutneys",
        price: 180,
        image: "https://sinfullyspicy.com/wp-content/uploads/2023/03/1-1.jpg",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.5
    },
    {
        id: 48,
        name: "Cheese Balls",
        description: "Deep fried cheese balls with mozzarella filling",
        price: 260,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/cheese-balls.webp",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.6
    },
    {
        id: 49,
        name: "Hara Bhara Kabab",
        description: "Spinach and green pea kababs",
        price: 220,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfHVo86pfZ98tQRR2cbDfCCeLFlDjecnw5Qg&s",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.5
    },
    {
        id: 50,
        name: "Corn Cheese Balls",
        description: "Cheese balls with sweet corn filling",
        price: 250,
        image: "https://www.temptingtreat.com/wp-content/uploads/2025/01/corn-cheese-balls-p3.jpg",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.6
    },
    {
        id: 51,
        name: "Paneer 65",
        description: "Spicy fried cottage cheese cubes",
        price: 270,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/06/paneer-65-recipe.jpg",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.5
    },
    {
        id: 52,
        name: "Vegetable Cutlet",
        description: "Mixed vegetable patties coated with breadcrumbs",
        price: 200,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/06/cutlet-recipe-veg-cutlet-500x500.jpg",
        category: "veg-start",
        subCategory: "starters",
        rating: 4.4
    },
    {
        id: 53,
        name: "Chicken Tikka",
        description: "Succulent chicken pieces marinated and grilled to perfection",
        price: 320,
        image: "https://www.whiskaffair.com/wp-content/uploads/2020/06/Chicken-Tikka-2-3.jpg",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.8
    },
    {
        id: 54,
        name: "Chicken Lollipop",
        description: "Crispy fried chicken wings in spicy sauce",
        price: 350,
        image: "https://5.imimg.com/data5/ECOM/Default/2024/2/383889520/ML/JS/WV/30496816/1707135193849-sku-3272-0.jpg",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.6
    },
    {
        id: 55,
        name: "Fish Fingers",
        description: "Crispy fried fish strips with tartar sauce",
        price: 320,
        image: "https://www.recipetineats.com/tachyon/2020/01/Fish-Fingers_5.jpg?resize=500%2C500",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.6
    },
    {
        id: 56,
        name: "Chicken Wings",
        description: "Spicy chicken wings with barbecue sauce",
        price: 340,
        image: "https://dishnthekitchen.com/wp-content/uploads/2024/09/squareHotHoneyWings-735x735.jpg",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.7
    },
    {
        id: 57,
        name: "Chicken Manchurian",
        description: "Chicken in spicy Indo-Chinese sauce",
        price: 330,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuY5uvZERp64quby8o408wbamB5M_ueDOR7w&s",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.7
    },
    {
        id: 58,
        name: "Prawn Fry",
        description: "Crispy fried prawns with spices",
        price: 380,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqL_dXJdVNsEe36fIifVFUzwPkH-HIJOsQ5g&s",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.6
    },
    {
        id: 59,
        name: "Mutton Seekh Kabab",
        description: "Minced mutton kababs on skewers",
        price: 400,
        image: "https://www.bbassets.com/media/uploads/p/l/40197984_7-fresho-mutton-seekh-kabab-regular.jpg",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.7
    },
    {
        id: 60,
        name: "Chicken 65",
        description: "Spicy deep fried chicken cubes",
        price: 320,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/chicken-65-restaurant-style-500x375.jpg",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.6
    },
    {
        id: 61,
        name: "Fish Tikka",
        description: "Fish cubes marinated and grilled",
        price: 350,
        image: "https://nishkitchen.com/wp-content/uploads/2019/02/Fish-tikka-1B.jpg",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.5
    },
    {
        id: 62,
        name: "Chicken Spring Rolls",
        description: "Crispy rolls with chicken filling",
        price: 300,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvhcQ5Xi3-d0cqKNI2GYBjjptbXlJ9pft_vg&s",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.5
    },
    {
        id: 63,
        name: "Egg Pakora",
        description: "Boiled eggs in spicy batter",
        price: 220,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8Y263hLamj3fd2KWCZfHmBR7t36NA_xEbmg&s",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.4
    },
    {
        id: 64,
        name: "Chicken Reshmi Kabab",
        description: "Soft creamy chicken kababs",
        price: 360,
        image: "https://i0.wp.com/blendofspicesbysara.com/wp-content/uploads/2021/04/PXL_20210403_202602593.PORTRAIT-01.jpeg?w=800&ssl=1",
        category: "nonveg-start",
        subCategory: "starters",
        rating: 4.7
    },
    {
        id: 65,
        name: "Vegetable Mandi",
        description: "Aromatic rice with mixed vegetables and Arabian spices",
        price: 380,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTAJrQulfoaZnbUntgh5Dn7TY2m-LFaDsHow&s",
        category: "veg-mandi",
        subCategory: "mandi",
        rating: 4.6
    },
    {
        id: 66,
        name: "Paneer Mandi",
        description: "Fragrant rice with cottage cheese and Arabian spices",
        price: 420,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH7dIQfPBzsIKFM3TXL0GYnyPo-YWo3krvCQ&s",
        category: "veg-mandi",
        subCategory: "mandi",
        rating: 4.7
    },
    {
        id: 67,
        name: "Mushroom Mandi",
        description: "Aromatic rice with mushrooms and spices",
        price: 400,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXqOHyZrPSyXzqopj_sL0i8gZ9PoErBZI4xA&s",
        category: "veg-mandi",
        subCategory: "mandi",
        rating: 4.5
    },

    {
        id: 69,
        name: "Mix Veg Mandi",
        description: "Assorted vegetables with fragrant rice",
        price: 390,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXqOHyZrPSyXzqopj_sL0i8gZ9PoErBZI4xA&s",
        category: "veg-mandi",
        subCategory: "mandi",
        rating: 4.5
    },
    {
        id: 70,
        name: "Paneer Tikka Mandi",
        description: "Grilled paneer with aromatic mandi rice",
        price: 440,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDX8bDuRiu5o4XnquPvP_9LYGMDfQYEVgG6A&s",
        category: "veg-mandi",
        subCategory: "mandi",
        rating: 4.6
    },
    {
        id: 71,
        name: "Chicken Mandi",
        description: "Traditional Yemeni dish with fragrant rice and tender chicken",
        price: 450,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJPMpPQHth0JHQof3zfluyVWUsZNrVvF-j7g&s",
        category: "nonveg-mandi",
        subCategory: "mandi",
        rating: 4.9
    },
    {
        id: 72,
        name: "Mutton Mandi",
        description: "Aromatic rice with slow-cooked tender mutton pieces",
        price: 520,
        image: "https://cdn.uengage.io/uploads/57431/image-654815-1754671818.jpeg",
        category: "nonveg-mandi",
        subCategory: "mandi",
        rating: 4.8
    },
    {
        id: 73,
        name: "Fish Mandi",
        description: "Fragrant rice with grilled fish and Arabian spices",
        price: 480,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToQkYA0MAG-bgiDxcEQAXRdGyo09wcuk2pHQ&s",
        category: "nonveg-mandi",
        subCategory: "mandi",
        rating: 4.7
    },
    {
        id: 74,
        name: "Prawn Mandi",
        description: "Jumbo prawns cooked with aromatic rice and spices",
        price: 550,
        image: "https://imranrestaurant.in/wp-content/uploads/2024/05/Prawns-Fry-Mandi.jpg",
        category: "nonveg-mandi",
        subCategory: "mandi",
        rating: 4.8
    },
    {
        id: 75,
        name: "Mixed Grill Mandi",
        description: "Combination of chicken, mutton, and fish with fragrant rice",
        price: 650,
        image: "https://imranrestaurant.in/wp-content/uploads/2024/05/chicken-grill-mandi.jpg",
        category: "nonveg-mandi",
        subCategory: "mandi",
        rating: 4.9
    },
    {
        id: 76,
        name: "Chicken Tikka Mandi",
        description: "Grilled chicken tikka pieces with aromatic mandi rice",
        price: 470,
        image: "https://cdn.uengage.io/uploads/57431/image-423194-1754735513.jpeg",
        category: "nonveg-mandi",
        subCategory: "mandi",
        rating: 4.7
    },
    {
        id: 77,
        name: "Gulab Jamun",
        description: "Soft milk-based dumplings soaked in sweet rose-flavored syrup",
        price: 150,
        image: "https://www.cadburydessertscorner.com/hubfs/dc-website-2022/articles/soft-gulab-jamun-recipe-for-raksha-bandhan-from-dough-to-syrup-all-you-need-to-know/soft-gulab-jamun-recipe-for-raksha-bandhan-from-dough-to-syrup-all-you-need-to-know.webp",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.9
    },
    {
        id: 78,
        name: "Rasmalai",
        description: "Soft cottage cheese patties soaked in sweetened, thickened milk",
        price: 180,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/10/rasmalai-recipe.jpg",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.8
    },
    {
        id: 79,
        name: "Mango Kulfi",
        description: "Traditional Indian ice cream with mango flavor",
        price: 120,
        image: "https://bakewithshivesh.com/wp-content/uploads/2020/04/C7F4525D-BE57-4A88-AA55-5F74746288CF.jpeg",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.6
    },
    {
        id: 80,
        name: "Gajar Halwa",
        description: "Carrot pudding cooked with milk, sugar, and dry fruits",
        price: 160,
        image: "https://feastwithsafiya.com/wp-content/uploads/2021/10/gajar-ka-halwa.jpg",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.7
    },
    {
        id: 81,
        name: "Kheer",
        description: "Rice pudding cooked with milk and sugar, garnished with nuts",
        price: 140,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/06/kheer-recipe.jpg",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.5
    },
    {
        id: 82,
        name: "Rasgulla",
        description: "Soft cottage cheese balls in light sugar syrup",
        price: 130,
        image: "https://madhurasrecipe.com/wp-content/uploads/2023/10/Rasgulla-Featured-Image.jpg",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.6
    },
    {
        id: 83,
        name: "Besan Ladoo",
        description: "Sweet gram flour balls with ghee and sugar",
        price: 110,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9kynp6eMOxlLE4jug1zbIpbMz45-_qVyBjw&s",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.4
    },
    {
        id: 84,
        name: "Jalebi",
        description: "Crispy deep-fried spirals soaked in sugar syrup",
        price: 100,
        image: "https://static.toiimg.com/photo/53099699.cms",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.5
    },
    {
        id: 85,
        name: "Shahi Tukda",
        description: "Bread pudding with rich condensed milk and dry fruits",
        price: 170,
        image: "https://www.whiskaffair.com/wp-content/uploads/2019/03/Shahi-Tukda-2-3.jpg",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.6
    },
    {
        id: 86,
        name: "Badam Milk",
        description: "Almond flavored milk with saffron and cardamom",
        price: 90,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWpC_dXgZAmOhd6YmxR4g4iJNtk9EVanebDQ&s",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.4
    },
    {
        id: 87,
        name: "Chocolate Brownie",
        description: "Rich chocolate brownie with walnut pieces",
        price: 180,
        image: "https://icecreambakery.in/wp-content/uploads/2024/12/Brownie-Recipe-with-Cocoa-Powder-1200x821.jpg",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.7
    },
    {
        id: 88,
        name: "Ice Cream Sundae",
        description: "Vanilla ice cream with chocolate sauce and nuts",
        price: 160,
        image: "https://naturesyoke.com/wp-content/uploads/2021/06/Ice-Cream-Sundae-Bar.jpg",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.6
    },
    {
        id: 89,
        name: "Fruit Custard",
        description: "Custard with mixed fresh fruits",
        price: 140,
        image: "https://images.archanaskitchen.com/images/recipes/indian/sweet-recipes/Recipe_For_Beginners_Fruit_Custard_Recipe_With_Custard_Powder_1_4833fbbaca.jpg",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.5
    },
    {
        id: 90,
        name: "Chocolate Mousse",
        description: "Rich chocolate mousse with cream",
        price: 190,
        image: "https://hips.hearstapps.com/hmg-prod/images/chocolate-mousse-index-65ca3e7349e19.jpg?crop=0.8888888888888888xw:1xh;center,top&resize=1200:*",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.7
    },
    {
        id: 91,
        name: "Apple Pie",
        description: "Traditional apple pie with cinnamon",
        price: 200,
        image: "https://www.southernliving.com/thmb/bbDY1d_ySIrCFcq8WNBkR-3x6pU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/2589601_Mailb_Mailbox_Apple_Pie_003-da802ff7a8984b2fa9aa0535997ab246.jpg",
        category: "dessert",
        subCategory: "dessert",
        rating: 4.6
    },
    {
        id: 92,
        name: "Mango Lassi",
        description: "Refreshing yogurt-based drink with mango pulp",
        price: 120,
        image: "https://media.bluediamond.com/uploads/2023/01/24175942/14_Dairy-Free_Mango_Lassi-2430x1620.jpg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.7
    },
    {
        id: 93,
        name: "Masala Chai",
        description: "Traditional Indian spiced tea with milk",
        price: 60,
        image: "https://namhah.com/wp-content/uploads/2019/01/masala.jpg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.8
    },
    {
        id: 94,
        name: "Fresh Lime Soda",
        description: "Refreshing lime juice with soda and mint",
        price: 80,
        image: "https://gunjanchopra.com/content/images/2022/08/FI-2.jpg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.5
    },
    {
        id: 95,
        name: "Virgin Mojito",
        description: "Mint, lime, and soda mocktail",
        price: 110,
        image: "https://staticcookist.akamaized.net/wp-content/uploads/sites/22/2021/07/virgin-mojito.jpeg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.6
    },
    {
        id: 96,
        name: "Cold Coffee",
        description: "Chilled coffee with milk and ice cream",
        price: 140,
        image: "https://saltedcaramel670.wordpress.com/wp-content/uploads/2018/05/iced-coffee-2-glasses-1666043595-1526751686436.jpg?w=908&h=718&crop=1",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.7
    },
    {
        id: 97,
        name: "Fresh Orange Juice",
        description: "Freshly squeezed orange juice",
        price: 90,
        image: "https://www.farmerboys.com/images/menu/orange-juice.jpg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.5
    },
    {
        id: 98,
        name: "Pina Colada Mocktail",
        description: "Pineapple and coconut non-alcoholic cocktail",
        price: 150,
        image: "https://cocktail-society.com/wp-content/uploads/2022/11/non-alcoholic-Pina-Colada-Mocktail.jpg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.6
    },
    {
        id: 99,
        name: "Watermelon Cooler",
        description: "Fresh watermelon juice with mint",
        price: 100,
        image: "https://ichef.bbci.co.uk/food/ic/food_16x9_1600/recipes/watermelon_cooler_57906_16x9.jpg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.4
    },
    {
        id: 100,
        name: "Hot Chocolate",
        description: "Rich chocolate drink with whipped cream",
        price: 130,
        image: "https://foodal.com/wp-content/uploads/2022/11/The-Best-Homemade-Hot-Chocolate.jpg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.7
    },
    {
        id: 101,
        name: "Iced Tea",
        description: "Chilled tea with lemon and mint",
        price: 85,
        image: "https://realfood.tesco.com/media/images/RFO-1400x919-IcedTea-8e156836-69f4-4433-8bae-c42e174212c1-0-1400x919.jpg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.3
    },
    {
        id: 102,
        name: "Berry Smoothie",
        description: "Mixed berry yogurt smoothie",
        price: 160,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp1qAjuwLuh7wJ2KUQwk6owwzo6R3-BKaXdQ&s",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.6
    },
    {
        id: 103,
        name: "Masala Lemonade",
        description: "Lemonade with Indian spices and mint",
        price: 95,
        image: "https://5.imimg.com/data5/OV/TL/GLADMIN-6085908/masala-lemonade.jpg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.5
    },
    {
        id: 104,
        name: "Mango Shake",
        description: "Thick mango milkshake",
        price: 130,
        image: "https://recipe52.com/wp-content/uploads/2020/06/Thai-Peanut-Noodles.jpg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.7
    },
    {
        id: 105,
        name: "Strawberry Shake",
        description: "Fresh strawberry milkshake",
        price: 140,
        image: "https://www.bluebell.com/wp-content/uploads/2023/06/stars-stripes-strawberry-shake-2450.jpg",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.6
    },
    {
        id: 106,
        name: "Chocolate Shake",
        description: "Rich chocolate milkshake",
        price: 150,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHhQ9CIw42wDRtzJEnQmeqPMYQ9TDNBEUziQ&s",
        category: "drinks",
        subCategory: "drinks",
        rating: 4.7
    },
    {
        id: 107,
        name: "Mojito",
        description: "Classic rum cocktail with mint and lime",
        price: 320,
        image: "https://in.thebar.com/_next/image?url=https%3A%2F%2Fcms.in.thebar.com%2FPR1670%2Fpublic%2F2025-10%2FTrending%252010%2520October%2520Blue%2520Ocean%2520Mojito_Banner_0.jpg%3FVersionId%3DN4RVTk9z_REK52YXGhcFLS9OqX7HF7Jt&w=3840&q=75",
        category: "bar",
        subCategory: "bar",
        rating: 4.8
    },
    {
        id: 108,
        name: "Old Fashioned",
        description: "Classic whiskey cocktail with bitters",
        price: 380,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgUdxAZAcOOIaWYmUVw7sqksDrlpJ8sEJyQg&s",
        category: "bar",
        subCategory: "bar",
        rating: 4.7
    },
    {
        id: 109,
        name: "Margarita",
        description: "Tequila cocktail with lime juice and salt rim",
        price: 350,
        image: "https://punchdrink.com/wp-content/uploads/2021/06/Social-Modern-Classic-Cocktail-Recipe-Tommys-Margarita.jpg",
        category: "bar",
        subCategory: "bar",
        rating: 4.6
    },
    {
        id: 110,
        name: "Whiskey Sour",
        description: "Whiskey, lemon juice, and simple syrup",
        price: 340,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxwoHI951qj-hfJG3d3D4EP0oI-SyduQRuKA&s",
        category: "bar",
        subCategory: "bar",
        rating: 4.5
    },
    {
        id: 111,
        name: "Cosmopolitan",
        description: "Vodka cranberry cocktail with lime",
        price: 360,
        image: "https://www.inspiredtaste.net/wp-content/uploads/2016/06/Best-Cosmopolitan-Cocktail-Recipe-1-1200.jpg",
        category: "bar",
        subCategory: "bar",
        rating: 4.7
    },
    {
        id: 112,
        name: "Pina Colada",
        description: "Rum cocktail with pineapple and coconut",
        price: 370,
        image: "https://heritagecb.com/wp-content/uploads/2021/07/two-pina-colada-drinks-at-home-scaled.jpg",
        category: "bar",
        subCategory: "bar",
        rating: 4.8
    },
    {
        id: 113,
        name: "Gin & Tonic",
        description: "Classic gin cocktail with tonic water",
        price: 320,
        image: "https://d32miag6ta013h.cloudfront.net/master_cocktails/3429/en-gl/large/f20_bombay_assetbank_servekeyvisual_bombaygin_gintoniccoretwists_ontrade_outdoor-(1).jpg",
        category: "bar",
        subCategory: "bar",
        rating: 4.6
    },
    {
        id: 114,
        name: "Bloody Mary",
        description: "Vodka cocktail with tomato juice and spices",
        price: 330,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr4m-TegmjuvTAMf8Um58ijgY1dkAHVEPZeA&s",
        category: "bar",
        subCategory: "bar",
        rating: 4.5
    },
    {
        id: 115,
        name: "Manhattan",
        description: "Classic whiskey and vermouth cocktail",
        price: 390,
        image: "https://www.foodandwine.com/thmb/7A6wLrQRKdzFlNK6O_JtV-SMrKQ=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/manhattan-FT-RECIPE0724-94baa533ea654ce292ca2d2c483edb77.jpeg",
        category: "bar",
        subCategory: "bar",
        rating: 4.7
    },
    {
        id: 116,
        name: "Martini",
        description: "Classic gin or vodka cocktail",
        price: 380,
        image: "https://d3bbd6es2y3ctk.cloudfront.net/wp-content/uploads/2025/02/24212539/MARTINI-range-shot_large_feature.jpg",
        category: "bar",
        subCategory: "bar",
        rating: 4.8
    },
    {
        id: 117,
        name: "Moscow Mule",
        description: "Vodka cocktail with ginger beer and lime",
        price: 350,
        image: "https://simmerandsauce.com/wp-content/uploads/2017/07/fullsizeoutput_165b8-768x567.jpeg",
        category: "bar",
        subCategory: "bar",
        rating: 4.6
    },
    {
        id: 118,
        name: "Sangria",
        description: "Wine cocktail with fresh fruits",
        price: 400,
        image: "https://www.watermelon.org/wp-content/uploads/2022/08/Watermelon-Sangria_2022.jpg",
        category: "bar",
        subCategory: "bar",
        rating: 4.7
    },
    {
        id: 119,
        name: "Long Island Iced Tea",
        description: "Strong cocktail with multiple spirits",
        price: 420,
        image: "https://ichef.bbci.co.uk/food/ic/food_16x9_1600/recipes/long_island_iced_tea_42582_16x9.jpg",
        category: "bar",
        subCategory: "bar",
        rating: 4.8
    },
    {
        id: 120,
        name: "Whiskey on the Rocks",
        description: "Whiskey served over ice cubes",
        price: 350,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6Jt6bPAw1Cqks7sA8fkEBIL9Sd3eCShUhnA&s",
        category: "bar",
        subCategory: "bar",
        rating: 4.6
    },
    {
        id: 122,
        name: "Vanilla Ice Cream",
        description: "Classic vanilla ice cream made with real vanilla beans",
        price: 120,
        image: "https://thumbs.dreamstime.com/b/waffle-cone-three-scoops-berry-vanilla-ice-cream-against-blurred-ocean-backdrop-capturing-refreshing-summer-vibe-366855264.jpg",
        category: "icecream",
        subCategory: "dessert",
        rating: 4.8
    },
    {
        id: 123,
        name: "Chocolate Fudge Ice Cream",
        description: "Rich chocolate ice cream with chocolate fudge swirls",
        price: 140,
        image: "https://www.coldlove.in/cdn/shop/files/Chocolate_Fudge-a-Licious_Ice_Cream.png?v=1723217243",
        category: "icecream",
        subCategory: "dessert",
        rating: 4.9
    },
    {
        id: 124,
        name: "Strawberry Ice Cream",
        description: "Creamy strawberry ice cream with real strawberry pieces",
        price: 130,
        image: "https://www.milkmaid.in/sites/default/files/2023-07/Strawberry-Ice-Cream-335x300_2_11zon_11zon.jpeg",
        category: "icecream",
        subCategory: "dessert",
        rating: 4.7
    },
    {
        id: 125,
        name: "Butterscotch Ice Cream",
        description: "Smooth butterscotch flavored ice cream with caramel chunks",
        price: 140,
        image: "https://icecreambakery.in/wp-content/uploads/2025/02/butterscotch-ice-cream-recipe.jpg",
        category: "icecream",
        subCategory: "dessert",
        rating: 4.6
    },
    {
        id: 126,
        name: "Mango Ice Cream",
        description: "Seasonal mango ice cream made with fresh mango pulp",
        price: 150,
        image: "https://i0.wp.com/s.lightorangebean.com/media/20240914141651/Easy-Mango-Coconut-Ice-Cream_done.png?resize=480%2C270&quality=80&ssl=1",
        category: "icecream",
        subCategory: "dessert",
        rating: 4.8
    },
    {
        id: 127,
        name: "Cookies & Cream Ice Cream",
        description: "Vanilla ice cream with chocolate cookie pieces",
        price: 140,
        image: "https://www.kingarthurbaking.com/sites/default/files/styles/featured_image/public/2022-05/cookies-and-cream-ice-cream_0422.jpg?itok=-gxLG1uG",
        category: "icecream",
        subCategory: "dessert",
        rating: 4.7
    },
    {
        id: 128,
        name: "Pista Ice Cream",
        description: "Pistachio flavored ice cream with pistachio nuts",
        price: 150,
        image: "https://5.imimg.com/data5/SELLER/Default/2021/3/CQ/JZ/KK/60135453/green-pista.jpg",
        category: "icecream",
        subCategory: "dessert",
        rating: 4.6
    },
    {
        id: 129,
        name: "Choco Chip Ice Cream",
        description: "Vanilla ice cream with chocolate chips",
        price: 130,
        image: "https://tiimg.tistatic.com/fp/1/007/595/vegetarian-creamy-choco-chip-pure-chocolate-ice-cream-087.jpg",
        category: "icecream",
        subCategory: "dessert",
        rating: 4.5
    },
    {
        id: 130,
        name: "Coffee Ice Cream",
        description: "Coffee flavored ice cream with coffee beans",
        price: 140,
        image: "https://www.livewellbakeoften.com/wp-content/uploads/2024/06/Coffee-Ice-Cream-10s.jpg",
        category: "icecream",
        subCategory: "dessert",
        rating: 4.7
    },
    {
        id: 131,
        name: "Rainbow Ice Cream",
        description: "Three flavors of ice cream - vanilla, strawberry, chocolate",
        price: 160,
        image: "https://www.keep-calm-and-eat-ice-cream.com/wp-content/uploads/2023/09/Rainbow-ice-cream-hero-09.jpg",
        category: "icecream",
        subCategory: "dessert",
        rating: 4.6
    },

    // Naan & Breads Section (132-141)
    {
        id: 132,
        name: "Butter Naan",
        description: "Soft leavened bread baked in tandoor with butter",
        price: 60,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLZ7K3zDimLSh_zPQzYJpxsLuKFFlohsgjhQ&s",
        category: "naan",
        subCategory: "bread",
        rating: 4.8
    },
    {
        id: 133,
        name: "Garlic Naan",
        description: "Tandoor baked naan topped with garlic and butter",
        price: 80,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxu7EL4I3YHcOi5-VR1UrZZVm8DuDX1ljdGw&s",
        category: "naan",
        subCategory: "bread",
        rating: 4.9
    },
    {
        id: 134,
        name: "Cheese Naan",
        description: "Naan stuffed with mozzarella cheese and baked",
        price: 100,
        image: "https://www.casseroleetchocolat.fr/wp-content/uploads/2025/02/cheese-naan-12.jpeg",
        category: "naan",
        subCategory: "bread",
        rating: 4.7
    },
    {
        id: 135,
        name: "Paneer Naan",
        description: "Naan stuffed with spiced paneer filling",
        price: 110,
        image: "https://www.mygingergarlickitchen.com/wp-content/rich-markup-images/1x1/1x1-indian-paneer-stuffed-naan-video-recipe.jpg",
        category: "naan",
        subCategory: "bread",
        rating: 4.6
    },
    {
        id: 136,
        name: "Aloo Naan",
        description: "Naan stuffed with spiced potato filling",
        price: 90,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM76FPC6ufDVwWOXU-UAsUEObN5f0hhpsqeQ&s",
        category: "naan",
        subCategory: "bread",
        rating: 4.5
    },
    {
        id: 137,
        name: "Keema Naan",
        description: "Naan stuffed with minced meat filling",
        price: 120,
        image: "https://www.teaforturmeric.com/wp-content/uploads/2024/08/Keema-Naan-10.jpg",
        category: "naan",
        subCategory: "bread",
        rating: 4.7
    },
    {
        id: 138,
        name: "Roti",
        description: "Whole wheat Indian bread",
        price: 30,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/2020-05-08_19_34_28_Chapati_being_made_in_a_pan_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg/250px-2020-05-08_19_34_28_Chapati_being_made_in_a_pan_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg",
        category: "naan",
        subCategory: "bread",
        rating: 4.4
    },
    {
        id: 139,
        name: "Tandoori Roti",
        description: "Whole wheat bread baked in tandoor",
        price: 40,
        image: "https://www.cookwithmanali.com/wp-content/uploads/2021/07/Tandoori-Roti-500x375.jpg",
        category: "naan",
        subCategory: "bread",
        rating: 4.5
    },
    {
        id: 140,
        name: "Kulcha",
        description: "Leavened bread stuffed with potatoes or paneer",
        price: 90,
        image: "https://www.vegrecipesofindia.com/wp-content/uploads/2018/10/kulcha-recipe-1.jpg",
        category: "naan",
        subCategory: "bread",
        rating: 4.6
    },
    {
        id: 141,
        name: "Laccha Paratha",
        description: "Layered whole wheat flatbread",
        price: 70,
        image: "https://5.imimg.com/data5/SELLER/Default/2023/11/363422062/DJ/UR/UC/17806333/laccha-paratha.jpg",
        category: "naan",
        subCategory: "bread",
        rating: 4.5
    },
    {
        id: 142,
        name: "Margherita Pizza",
        description: "Classic pizza with tomato sauce, mozzarella and basil",
        price: 250,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX2w-6ljxAJtEImAJ4zBsRnou1CoSAVmgvQw&s",
        category: "veg-pizza",
        subCategory: "pizza",
        rating: 4.7
    },
    {
        id: 143,
        name: "Veggie Supreme Pizza",
        description: "Pizza topped with bell peppers, onions, olives, corn and mushrooms",
        price: 300,
        image: "https://www.thursdaynightpizza.com/wp-content/uploads/2022/06/veggie-pizza-side-view-out-of-oven-720x480.png",
        category: "veg-pizza",
        subCategory: "pizza",
        rating: 4.8
    },
    {
        id: 144,
        name: "Paneer Tikka Pizza",
        description: "Pizza topped with paneer tikka, onions and capsicum",
        price: 320,
        image: "https://i.pinimg.com/564x/76/42/b9/7642b9241623cf0363eeff86b4ade51e.jpg",
        category: "veg-pizza",
        subCategory: "pizza",
        rating: 4.7
    },
    {
        id: 145,
        name: "Corn & Cheese Pizza",
        description: "Pizza with sweet corn and extra cheese",
        price: 280,
        image: "https://api.pizzahut.io/v1/content/en-in/in-1/images/pizza/corn-&-cheese.2d0ca196e3f309375afeeb35a7ff565b.1.jpg",
        category: "veg-pizza",
        subCategory: "pizza",
        rating: 4.6
    },
    {
        id: 146,
        name: "Mushroom Pizza",
        description: "Pizza topped with fresh mushrooms and herbs",
        price: 290,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXMJhWv-cYtmjjVABnTIS72-XmKUaJaBSrUg&s",
        category: "veg-pizza",
        subCategory: "pizza",
        rating: 4.6
    },
    {
        id: 147,
        name: "Chicken Supreme Pizza",
        description: "Pizza topped with chicken, bell peppers, onions and olives",
        price: 350,
        image: "https://cdn.uengage.io/uploads/59252/image-453798-1744185271.jpeg",
        category: "nonveg-pizza",
        subCategory: "pizza",
        rating: 4.8
    },
    {
        id: 148,
        name: "Pepperoni Pizza",
        description: "Classic pizza with pepperoni slices and cheese",
        price: 340,
        image: "https://www.moulinex-me.com/medias/?context=bWFzdGVyfHJvb3R8MTQzNTExfGltYWdlL2pwZWd8YUdObEwyaG1aQzh4TlRrMk9EWXlOVGM0TmpreE1DNXFjR2N8MmYwYzQ4YTg0MTgzNmVjYTZkMWZkZWZmMDdlMWFlMjRhOGIxMTQ2MTZkNDk4ZDU3ZjlkNDk2MzMzNDA5OWY3OA",
        category: "nonveg-pizza",
        subCategory: "pizza",
        rating: 4.7
    },
    {
        id: 149,
        name: "Chicken Tikka Pizza",
        description: "Pizza topped with chicken tikka pieces and onions",
        price: 360,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHymx4Nht9zWLRRNyAHnoMDYk5Ei18hc8aVw&s",
        category: "nonveg-pizza",
        subCategory: "pizza",
        rating: 4.8
    },
    {
        id: 150,
        name: "BBQ Chicken Pizza",
        description: "Pizza with BBQ chicken, onions and cheese",
        price: 370,
        image: "https://www.pamperedchef.com/iceberg/com/recipe/11508-lg.jpg",
        category: "nonveg-pizza",
        subCategory: "pizza",
        rating: 4.7
    },
    {
        id: 151,
        name: "Meat Lovers Pizza",
        description: "Pizza with chicken, sausage, pepperoni and ham",
        price: 400,
        image: "https://www.thecookierookie.com/wp-content/uploads/2023/09/meat-lovers-pizza-recipe-3.jpg",
        category: "nonveg-pizza",
        subCategory: "pizza",
        rating: 4.9
    },
    {
        id: 152,
        name: "Veggie Burger",
        description: "Burger with veggie patty, lettuce, tomato and mayo",
        price: 180,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5cwRE4h3vfxnZPndGuyhmrWpgi_lk1w7KNg&s",
        category: "veg-burger",
        subCategory: "burger",
        rating: 4.5
    },
    {
        id: 153,
        name: "Paneer Burger",
        description: "Burger with grilled paneer patty and special sauce",
        price: 200,
        image: "https://mcdonaldsblog.in/wp-content/uploads/2016/06/mcspicy-paneer-1-1.jpg",
        category: "veg-burger",
        subCategory: "burger",
        rating: 4.6
    },
    {
        id: 154,
        name: "Corn & Cheese Burger",
        description: "Burger with corn patty and melted cheese",
        price: 190,
        image: "https://vps029.manageserver.in/menu/wp-content/uploads/2024/01/veg-burger-.jpg",
        category: "veg-burger",
        subCategory: "burger",
        rating: 4.5
    },
    {
        id: 155,
        name: "Mushroom Burger",
        description: "Burger with grilled mushroom patty and herbs",
        price: 210,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR6qpun-DK5AlZKBbBhPpR38QN_zzBtlPFow&s",
        category: "veg-burger",
        subCategory: "burger",
        rating: 4.6
    },
    {
        id: 156,
        name: "Aloo Tikki Burger",
        description: "Burger with spiced potato patty and chutney",
        price: 170,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzs3tCGfW5xuyaNkpqQW42DuWMPl6_b9-4Dg&s",
        category: "veg-burger",
        subCategory: "burger",
        rating: 4.5
    },
    {
        id: 157,
        name: "Chicken Burger",
        description: "Classic burger with chicken patty, lettuce and mayo",
        price: 220,
        image: "https://www.licious.in/blog/wp-content/uploads/2022/08/shutterstock_574607542.jpg",
        category: "nonveg-burger",
        subCategory: "burger",
        rating: 4.7
    },
    {
        id: 158,
        name: "Chicken Cheese Burger",
        description: "Burger with chicken patty and extra cheese",
        price: 240,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTnV2_6-dyi-BMgtpbrVhm0lNstbxr9eWXIA&s",
        category: "nonveg-burger",
        subCategory: "burger",
        rating: 4.8
    },
    {
        id: 159,
        name: "Spicy Chicken Burger",
        description: "Burger with spicy chicken patty and jalapenos",
        price: 230,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-G3x5O01E0FnXGJ9LpBk77peDMctUeZ5tNA&s",
        category: "nonveg-burger",
        subCategory: "burger",
        rating: 4.7
    },
    {
        id: 160,
        name: "BBQ Chicken Burger",
        description: "Burger with BBQ chicken and onion rings",
        price: 250,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAE38ewzS29HRCyk3HbjCpWufCIO6SkqvLZw&s",
        category: "nonveg-burger",
        subCategory: "burger",
        rating: 4.8
    },
    {
        id: 161,
        name: "Chicken Tikka Burger",
        description: "Burger with chicken tikka pieces and mint sauce",
        price: 260,
        image: "https://coox-new.s3.ap-south-1.amazonaws.com/images/d/dishes/Chicken%20Tikka%20Burgers-34-dish-img.jpeg?v=1734191237714",
        category: "nonveg-burger",
        subCategory: "burger",
        rating: 4.7
    },
    {
        id: 162,
        name: "Veg Grilled Sandwich",
        description: "Grilled sandwich with vegetables and cheese",
        price: 150,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/veg-grilled-sandwich-recipe.jpg",
        category: "veg-sandwich",
        subCategory: "sandwich",
        rating: 4.5
    },
    {
        id: 163,
        name: "Paneer Sandwich",
        description: "Sandwich with grilled paneer and mint chutney",
        price: 170,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuJaWmClKYlUHS0zMwMA_ZzsY7D52UVDIJNw&s",
        category: "veg-sandwich",
        subCategory: "sandwich",
        rating: 4.6
    },
    {
        id: 164,
        name: "Corn & Cheese Sandwich",
        description: "Sandwich with corn and melted cheese",
        price: 160,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/corn-sandwich-recipe.jpg",
        category: "veg-sandwich",
        subCategory: "sandwich",
        rating: 4.5
    },
    {
        id: 165,
        name: "Club Sandwich",
        description: "Triple decker sandwich with vegetables and mayo",
        price: 180,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2024/05/vegetarian-club-sandwich-recipe.jpg",
        category: "veg-sandwich",
        subCategory: "sandwich",
        rating: 4.6
    },
    {
        id: 166,
        name: "Mushroom Sandwich",
        description: "Sandwich with sautéed mushrooms and herbs",
        price: 170,
        image: "https://c.ndtvimg.com/2022-10/s1ivkn4g_sandwich_625x300_28_October_22.jpg",
        category: "veg-sandwich",
        subCategory: "sandwich",
        rating: 4.5
    },

    // Non-Veg Sandwich Section (167-171)
    {
        id: 167,
        name: "Chicken Sandwich",
        description: "Grilled sandwich with chicken slices and mayo",
        price: 190,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjaFqafSQ_iLOjCUtCbRarVi3nmoZSj16xFg&s",
        category: "nonveg-sandwich",
        subCategory: "sandwich",
        rating: 4.7
    },
    {
        id: 168,
        name: "Chicken Cheese Sandwich",
        description: "Sandwich with chicken and melted cheese",
        price: 210,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcon7lOyesk_YPqDXjnwBr1RYZFu2U39cJqw&s",
        category: "nonveg-sandwich",
        subCategory: "sandwich",
        rating: 4.8
    },
    {
        id: 169,
        name: "Chicken Tikka Sandwich",
        description: "Sandwich with chicken tikka and mint sauce",
        price: 220,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvWp9sO3FdayCbhw0XXzNGVnkaNdbedWoJ0A&s",
        category: "nonveg-sandwich",
        subCategory: "sandwich",
        rating: 4.7
    },
    {
        id: 170,
        name: "Egg Sandwich",
        description: "Sandwich with boiled eggs and mayo",
        price: 150,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/09/egg-sandwich-recipe-500x375.jpg",
        category: "nonveg-sandwich",
        subCategory: "sandwich",
        rating: 4.5
    },
    {
        id: 171,
        name: "Club Chicken Sandwich",
        description: "Triple decker sandwich with chicken and vegetables",
        price: 230,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxUsVhoEWoFavkq0pj6gUvOVgq85oF8gXO3A&s",
        category: "nonveg-sandwich",
        subCategory: "sandwich",
        rating: 4.8
    },
    {
        id: 172,
        name: "Student Combo Meal",
        description: "1 Burger + Fries + Soft Drink (Special student price)",
        price: 200,
        originalPrice: 280,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1Hlnl6IFSqUFpJ6ZXy5kslocgWX-dorYo0g&s",
        category: "student-offers",
        subCategory: "combo",
        rating: 4.8,
        isStudentOffer: true
    },
    {
        id: 173,
        name: "Pizza + Coke Combo",
        description: "Medium Pizza + 2 Cokes (Student special)",
        price: 350,
        originalPrice: 450,
        image: "https://img.clevup.in/360704/mealfortwoperson-1717761139173.jpeg?format=webp",
        category: "student-offers",
        subCategory: "combo",
        rating: 4.7,
        isStudentOffer: true
    },
    {
        id: 174,
        name: "Budget Biryani Meal",
        description: "Veg/Chicken Biryani + Raita + Soft Drink",
        price: 220,
        originalPrice: 300,
        image: "https://static.vecteezy.com/system/resources/previews/055/427/033/large_2x/vibrant-biryani-with-side-dishes-of-chicken-raita-and-lemon-drink-photo.jpg",
        category: "student-offers",
        subCategory: "combo",
        rating: 4.6,
        isStudentOffer: true
    },
    {
        id: 175,
        name: "Quick Lunch Box",
        description: "Rice + Dal + 2 Veg + Roti + Sweet (Student special)",
        price: 180,
        originalPrice: 250,
        image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/dq5vhvljrxzc2ln8a0ep",
        category: "student-offers",
        subCategory: "combo",
        rating: 4.5,
        isStudentOffer: true
    },
    {
        id: 176,
        name: "Ice Cream Sundae Special",
        description: "2 Scoops Ice Cream + Toppings (Student price)",
        price: 120,
        originalPrice: 160,
        image: "https://static.vecteezy.com/system/resources/previews/060/536/559/large_2x/two-scoops-of-ice-cream-in-a-waffle-cone-photo.jpg",
        category: "student-offers",
        subCategory: "dessert",
        rating: 4.7,
        isStudentOffer: true
    }
];
let cart = [];
let orderId = generateOrderId();
let bookedTables = [];
let selectedTable = null;
let appliedCoupon = null;
const availableCoupons = {
    'STUDENT15': {
        discount: 15,
        description: '15% off for students',
        type: 'percentage'
    },
    'FIRSTORDER': {
        discount: 20,
        description: '20% off on first order',
        type: 'percentage'
    },
    'WEEKEND10': {
        discount: 10,
        description: '10% off on weekends',
        type: 'percentage'
    },
    'FAMILY25': {
        discount: 25,
        description: '25% off on family meals',
        type: 'percentage'
    },
    'FLAT100': {
        discount: 100,
        description: 'Flat ₹100 off',
        type: 'fixed'
    }
};

function generateOrderId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `TGO${timestamp.toString().slice(-6)}${random.toString().padStart(3, '0')}`;
}

function generateBookingId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `BKG${timestamp.toString().slice(-6)}${random.toString().padStart(3, '0')}`;
}

function initializeTables() {
    const tableGrid = document.getElementById('table-grid');
    tableGrid.innerHTML = '';

    for (let i = 1; i <= 20; i++) {
        const tableItem = document.createElement('div');
        tableItem.className = 'table-item';
        tableItem.textContent = i;
        tableItem.dataset.tableNumber = i;

        tableItem.addEventListener('click', function() {
            document.querySelectorAll('.table-item').forEach(table => {
                table.classList.remove('selected');
            });
            this.classList.add('selected');
            selectedTable = parseInt(this.dataset.tableNumber);
            showNotification(`Table ${selectedTable} selected`);
        });

        tableGrid.appendChild(tableItem);
    }
    updateTableStatus();
}

function updateTableStatus() {
    const availableCount = 20 - bookedTables.length;
    const bookedCount = bookedTables.length;

    document.getElementById('available-count').textContent = `Available (${availableCount})`;
    document.getElementById('booked-count').textContent = `Booked (${bookedCount})`;
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    let backgroundColor = '';
    switch (type) {
        case 'success':
            backgroundColor = 'var(--accent-color)';
            break;
        case 'warning':
            backgroundColor = '#FF9800';
            break;
        case 'error':
            backgroundColor = '#f44336';
            break;
        default:
            backgroundColor = 'var(--accent-color)';
    }

    notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background-color: ${backgroundColor};
                color: white;
                padding: 15px 25px;
                border-radius: 5px;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
                z-index: 1001;
                font-weight: 600;
                animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
                max-width: 300px;
            `;

    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
                    @keyframes slideIn {
                        from { transform: translateX(100%); opacity: 0; }
                        to { transform: translateX(0); opacity: 1; }
                    }
                    @keyframes fadeOut {
                        from { opacity: 1; }
                        to { opacity: 0; }
                    }
                `;
        document.head.appendChild(style);
    }
}
document.addEventListener('DOMContentLoaded', function() {
    initializeTables();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('booking-date').value = tomorrow.toISOString().split('T')[0];
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));
            this.classList.add('active');
            const pageId = this.getAttribute('data-page');
            document.getElementById(pageId).classList.add('active');
            if (pageId === 'billing') {
                updateCartDisplay();
            }
            if (pageId === 'book-table') {
                resetBookingForm();
            }
        });
    });
    document.querySelector('.explore-menu-btn').addEventListener('click', function() {
        navLinks.forEach(l => l.classList.remove('active'));
        pages.forEach(page => page.classList.remove('active'));

        document.querySelector('[data-page="menu"]').classList.add('active');
        document.getElementById('menu').classList.add('active');
    });
    document.getElementById('back-to-menu').addEventListener('click', function() {
        navLinks.forEach(l => l.classList.remove('active'));
        pages.forEach(page => page.classList.remove('active'));

        document.querySelector('[data-page="menu"]').classList.add('active');
        document.getElementById('menu').classList.add('active');
    });
    displayMenuItems('all');
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const category = this.getAttribute('data-category');
            displayMenuItems(category);
        });
    });
    document.getElementById('apply-coupon').addEventListener('click', applyCoupon);

    document.getElementById('remove-coupon').addEventListener('click', removeCoupon);
    document.getElementById('coupon-code').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            applyCoupon();
        }
    });
    document.getElementById('confirm-booking').addEventListener('click', function() {
        const name = document.getElementById('booking-name').value.trim();
        const phone = document.getElementById('booking-phone').value.trim();
        const date = document.getElementById('booking-date').value;
        const time = document.getElementById('booking-time').value;
        const guests = document.getElementById('booking-guests').value;
        const requests = document.getElementById('special-requests').value.trim();
        if (!name) {
            showNotification('Please enter your name', 'warning');
            document.getElementById('booking-name').focus();
            return;
        }

        if (!phone) {
            showNotification('Please enter your phone number', 'warning');
            document.getElementById('booking-phone').focus();
            return;
        }
        const phoneRegex = /^[6-9]\d{9}$/;
        const cleanedPhone = phone.replace(/\D/g, '');
        if (!phoneRegex.test(cleanedPhone)) {
            showNotification('Please enter a valid 10-digit Indian phone number', 'warning');
            document.getElementById('booking-phone').focus();
            return;
        }

        if (!date) {
            showNotification('Please select a date', 'warning');
            document.getElementById('booking-date').focus();
            return;
        }
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
            showNotification('Please select a future date', 'warning');
            document.getElementById('booking-date').focus();
            return;
        }

        if (!time) {
            showNotification('Please select a time', 'warning');
            document.getElementById('booking-time').focus();
            return;
        }

        if (!selectedTable) {
            showNotification('Please select a table number', 'warning');
            return;
        }
        const bookingId = generateBookingId();
        if (!bookedTables.includes(selectedTable)) {
            bookedTables.push(selectedTable);
        }
        document.querySelectorAll('.table-item').forEach(table => {
            if (parseInt(table.dataset.tableNumber) === selectedTable) {
                table.classList.add('booked');
                table.classList.remove('selected');
                table.title = 'This table is booked';
            }
        });
        const formattedDate = new Date(date).toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const formattedTime = new Date(`2000-01-01T${time}`).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
        document.getElementById('booking-details').innerHTML = `
                    <h4>📋 Booking Details</h4>
                    <p><strong>📝 Booking ID:</strong> ${bookingId}</p>
                    <p><strong>👤 Name:</strong> ${name}</p>
                    <p><strong>📞 Phone:</strong> +91 ${cleanedPhone}</p>
                    <p><strong>📅 Date:</strong> ${formattedDate}</p>
                    <p><strong>⏰ Time:</strong> ${formattedTime}</p>
                    <p><strong>👥 Number of Guests:</strong> ${guests}</p>
                    <p><strong>🪑 Table Number:</strong> ${selectedTable}</p>
                    ${requests ? `<p><strong>💬 Special Requests:</strong> ${requests}</p>` : ''}
                    <div style="margin-top: 15px; padding: 10px; background-color: #e8f5e9; border-radius: 5px; border-left: 4px solid var(--accent-color);">
                        <p style="margin: 0; color: #2e7d32; font-size: 14px;">
                            <i class="fas fa-info-circle"></i> Please arrive 10 minutes before your booking time.
                        </p>
                    </div>
                `;

        document.getElementById('booking-form').style.display = 'none';
        document.getElementById('booking-success').style.display = 'block';

        updateTableStatus();

        showNotification(`Table ${selectedTable} booked successfully! Booking ID: ${bookingId}`);


        selectedTable = null;
    });

    document.getElementById('new-booking').addEventListener('click', function() {
        resetBookingForm();
    });

    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            paymentOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            const method = this.getAttribute('data-method');
            document.getElementById('qr-payment').style.display = 'none';
            document.getElementById('card-payment').style.display = 'none';
            document.getElementById('cash-payment').style.display = 'none';
            document.getElementById(`${method}-payment`).style.display = 'block';
        });
    });
    const cardNumberInput = document.getElementById('card-number');
    const expiryDateInput = document.getElementById('expiry-date');
    const cvvInput = document.getElementById('cvv');
    const cardHolderInput = document.getElementById('card-holder');
    cardNumberInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 16) {
            value = value.substring(0, 16);
        }
        value = value.replace(/(\d{4})(?=\d)/g, '$1 ');

        e.target.value = value;
        updateCardDisplay();
        const isValid = validateCardNumber(value);
        const errorElement = document.getElementById('card-number-error');

        if (value && !isValid) {
            e.target.classList.add('error');
            errorElement.style.display = 'block';
        } else {
            e.target.classList.remove('error');
            errorElement.style.display = 'none';
        }
    });
    expiryDateInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 4) {
            value = value.substring(0, 4);
        }
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2);
        }
        e.target.value = value;
        updateCardDisplay();
        const isValid = validateExpiryDate(value);
        const errorElement = document.getElementById('expiry-error');
        if (value && !isValid) {
            e.target.classList.add('error');
            errorElement.style.display = 'block';
        } else {
            e.target.classList.remove('error');
            errorElement.style.display = 'none';
        }
    });
    cvvInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        const cardNumber = document.getElementById('card-number').value;
        const cardBrand = getCardBrand(cardNumber);
        const maxLength = cardBrand === 'amex' ? 4 : 3;
        if (value.length > maxLength) {
            value = value.substring(0, maxLength);
        }
        e.target.value = value;
        const isValid = validateCVV(value, cardBrand);
        const errorElement = document.getElementById('cvv-error');
        if (value && !isValid) {
            e.target.classList.add('error');
            errorElement.style.display = 'block';
        } else {
            e.target.classList.remove('error');
            errorElement.style.display = 'none';
        }
    });
    cardHolderInput.addEventListener('input', function(e) {
        updateCardDisplay();
        const errorElement = document.getElementById('card-holder-error');
        if (!e.target.value.trim()) {
            e.target.classList.add('error');
            errorElement.style.display = 'block';
        } else {
            e.target.classList.remove('error');
            errorElement.style.display = 'none';
        }
    });
    const receiptOptions = document.querySelectorAll('.receipt-option');
    const whatsappForm = document.getElementById('whatsapp-form');
    const emailForm = document.getElementById('email-form');
    const receiptPreview = document.getElementById('receipt-preview');
    receiptOptions.forEach(option => {
        option.addEventListener('click', function() {
            const receiptType = this.getAttribute('data-receipt-type');
            whatsappForm.classList.remove('active');
            emailForm.classList.remove('active');
            receiptPreview.style.display = 'none';
            if (receiptType === 'whatsapp') {
                whatsappForm.classList.add('active');
            } else if (receiptType === 'email') {
                emailForm.classList.add('active');
            } else if (receiptType === 'print') {
                updateReceiptPreview();
                receiptPreview.style.display = 'block';
                setTimeout(() => {
                    window.print();
                }, 500);
            }
        });
    });
    document.getElementById('cancel-whatsapp').addEventListener('click', function() {
        whatsappForm.classList.remove('active');
        document.getElementById('whatsapp-number').value = '';
    });

    document.getElementById('cancel-email').addEventListener('click', function() {
        emailForm.classList.remove('active');
        document.getElementById('email-address').value = '';
    });
    document.getElementById('send-whatsapp').addEventListener('click', function() {
        const phoneNumber = document.getElementById('whatsapp-number').value.trim();

        if (!phoneNumber) {
            alert('Please enter your WhatsApp number');
            return;
        }
        const cleanedNumber = phoneNumber.replace(/[^\d+]/g, '');

        if (cleanedNumber.length < 10) {
            alert('Please enter a valid phone number');
            return;
        }
        const receiptText = generateReceiptText();
        const encodedText = encodeURIComponent(receiptText);
        const whatsappUrl = `https://wa.me/${cleanedNumber}?text=${encodedText}`;
        window.open(whatsappUrl, '_blank');
        showNotification('WhatsApp receipt link opened! Please send the message to receive your receipt.');
        whatsappForm.classList.remove('active');
        document.getElementById('whatsapp-number').value = '';
    });
    document.getElementById('send-email').addEventListener('click', function() {
        const email = document.getElementById('email-address').value.trim();
        if (!email) {
            alert('Please enter your email address');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        const receiptText = generateReceiptText();
        const subject = encodeURIComponent(`Your TastyGo Restaurant Receipt - Order ${orderId}`);
        const body = encodeURIComponent(receiptText);
        const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
        window.location.href = mailtoLink;
        showNotification('Email client opened! Please send the email to receive your receipt.');

        emailForm.classList.remove('active');
        document.getElementById('email-address').value = '';
    });
    document.getElementById('confirm-payment').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty. Please add items before confirming payment.');
            return;
        }
        const activePaymentMethod = document.querySelector('.payment-option.active').getAttribute('data-method');
        if (activePaymentMethod === 'card') {
            const cardNumber = document.getElementById('card-number').value;
            const cardHolder = document.getElementById('card-holder').value;
            const expiryDate = document.getElementById('expiry-date').value;
            const cvv = document.getElementById('cvv').value;
            const cardBrand = getCardBrand(cardNumber);
            let isValid = true;
            if (!validateCardNumber(cardNumber)) {
                document.getElementById('card-number').classList.add('error');
                document.getElementById('card-number-error').style.display = 'block';
                isValid = false;
            }
            if (!cardHolder.trim()) {
                document.getElementById('card-holder').classList.add('error');
                document.getElementById('card-holder-error').style.display = 'block';
                isValid = false;
            }
            if (!validateExpiryDate(expiryDate)) {
                document.getElementById('expiry-date').classList.add('error');
                document.getElementById('expiry-error').style.display = 'block';
                isValid = false;
            }
            if (!validateCVV(cvv, cardBrand)) {
                document.getElementById('cvv').classList.add('error');
                document.getElementById('cvv-error').style.display = 'block';
                isValid = false;
            }
            if (!isValid) {
                alert('Please fix the errors in the card details before proceeding.');
                return;
            }
            document.getElementById('processing').style.display = 'block';
            setTimeout(() => {
                document.getElementById('processing').style.display = 'none';
                alert('Card payment successful! Thank you for your order. Your food will be ready soon.');
                document.getElementById('receipt-sharing').style.display = 'block';
                document.getElementById('receipt-sharing').scrollIntoView({
                    behavior: 'smooth'
                });
                orderId = generateOrderId();
                cart = [];
                updateCartDisplay();
            }, 2000);

        } else if (activePaymentMethod === 'qr') {
            alert('Please scan the QR code to complete your payment.');
            setTimeout(() => {
                document.getElementById('receipt-sharing').style.display = 'block';
                document.getElementById('receipt-sharing').scrollIntoView({
                    behavior: 'smooth'
                });
                orderId = generateOrderId();
                cart = [];
                updateCartDisplay();
            }, 1000);

        } else if (activePaymentMethod === 'cash') {
            alert('Please proceed to the counter to pay with cash when your order is ready.');
            document.getElementById('receipt-sharing').style.display = 'block';
            document.getElementById('receipt-sharing').scrollIntoView({
                behavior: 'smooth'
            });
            orderId = generateOrderId();
            cart = [];
            updateCartDisplay();
        }
    });
    const ratingStars = document.querySelectorAll('.rating-star');
    ratingStars.forEach(star => {
        star.addEventListener('click', function() {
            const ratingGroup = this.parentElement;
            const value = parseInt(this.getAttribute('data-value'));
            const stars = ratingGroup.querySelectorAll('.rating-star');
            stars.forEach(s => {
                const starValue = parseInt(s.getAttribute('data-value'));
                if (starValue <= value) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
    });
    document.getElementById('submit-feedback').addEventListener('click', function() {
        const name = document.getElementById('customer-name').value;
        const foodRating = document.querySelectorAll('#food-quality-rating .rating-star.active').length;
        const serviceRating = document.querySelectorAll('#service-quality-rating .rating-star.active').length;
        const ambienceRating = document.querySelectorAll('#ambience-rating .rating-star.active').length;
        const comments = document.getElementById('feedback-comments').value;

        if (!name) {
            alert('Please enter your name');
            return;
        }

        if (foodRating === 0 || serviceRating === 0 || ambienceRating === 0) {
            alert('Please provide ratings for all categories');
            return;
        }
        console.log({
            name,
            foodRating,
            serviceRating,
            ambienceRating,
            comments
        });
        document.getElementById('feedback-form').style.display = 'none';
        document.getElementById('thank-you-message').style.display = 'block';
    });
});

function applyCoupon() {
    const couponCode = document.getElementById('coupon-code').value.trim().toUpperCase();

    if (!couponCode) {
        showNotification('Please enter a coupon code', 'warning');
        return;
    }

    if (appliedCoupon) {
        showNotification('A coupon is already applied. Remove it first to apply a new one.', 'warning');
        return;
    }

    if (availableCoupons[couponCode]) {
        appliedCoupon = {
            code: couponCode,
            ...availableCoupons[couponCode]
        };
        document.getElementById('applied-coupon-code').textContent = `Applied: ${couponCode}`;
        document.getElementById('applied-coupon-desc').textContent = appliedCoupon.description;
        document.getElementById('applied-coupon').style.display = 'block';
        document.getElementById('coupon-code').value = '';
        updateCartDisplay();

        showNotification(`Coupon ${couponCode} applied successfully!`, 'success');
    } else {
        showNotification('Invalid coupon code. Please check and try again.', 'error');
    }
}

function removeCoupon() {
    if (appliedCoupon) {
        const removedCode = appliedCoupon.code;
        appliedCoupon = null;
        document.getElementById('applied-coupon').style.display = 'none';
        updateCartDisplay();
        showNotification(`Coupon ${removedCode} removed.`, 'warning');
    }
}

function resetBookingForm() {
    document.getElementById('booking-name').value = '';
    document.getElementById('booking-phone').value = '';
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('booking-date').value = tomorrow.toISOString().split('T')[0];
    document.getElementById('booking-time').value = '19:00';

    document.getElementById('booking-guests').value = '2';
    document.getElementById('special-requests').value = '';
    selectedTable = null;
    document.querySelectorAll('.table-item').forEach(table => {
        table.classList.remove('selected');
    });
    document.getElementById('booking-form').style.display = 'block';
    document.getElementById('booking-success').style.display = 'none';
}

function validateCardNumber(cardNumber) {
    const cleaned = cardNumber.replace(/\s/g, '');
    if (!/^\d{16}$/.test(cleaned)) return false;

    let sum = 0;
    let isEven = false;
    for (let i = cleaned.length - 1; i >= 0; i--) {
        let digit = parseInt(cleaned.charAt(i), 10);
        if (isEven) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }
        sum += digit;
        isEven = !isEven;
    }
    return (sum % 10) === 0;
}

function getCardBrand(cardNumber) {
    const cleaned = cardNumber.replace(/\s/g, '');
    if (/^4[0-9]{12}(?:[0-9]{3})?$/.test(cleaned)) return 'visa';
    if (/^5[1-5][0-9]{14}$/.test(cleaned)) return 'mastercard';
    if (/^3[47][0-9]{13}$/.test(cleaned)) return 'amex';
    if (/^6(?:011|5[0-9]{2})[0-9]{12}$/.test(cleaned)) return 'discover';
    if (/^(508[5-9]|60698|607[0-8]|6079[0-8]|608[0-4]|6521[5-9]|652[2-9]|6530|6531[0-4])/.test(cleaned)) return 'rupay';
    return 'unknown';
}

function validateExpiryDate(expiryDate) {
    if (!/^\d{2}\/\d{2}$/.test(expiryDate)) return false;
    const [month, year] = expiryDate.split('/').map(num => parseInt(num, 10));
    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;
    if (month < 1 || month > 12) return false;
    if (year < currentYear || (year === currentYear && month < currentMonth)) return false;
    return true;
}

function validateCVV(cvv, cardBrand) {
    if (!/^\d{3,4}$/.test(cvv)) return false;
    if (cardBrand === 'amex') return cvv.length === 4;
    return cvv.length === 3;
}

function formatCardNumber(cardNumber) {
    const cleaned = cardNumber.replace(/\D/g, '');
    return cleaned.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function updateCardDisplay() {
    const cardNumber = document.getElementById('card-number').value;
    const cardHolder = document.getElementById('card-holder').value;
    const expiryDate = document.getElementById('expiry-date').value;

    if (cardNumber) {
        const formattedNumber = formatCardNumber(cardNumber);
        const maskedNumber = formattedNumber.replace(/\d(?=\d{4})/g, '*');
        document.getElementById('card-number-display').textContent = maskedNumber;
    } else {
        document.getElementById('card-number-display').textContent = '**** **** **** ****';
    }

    if (cardHolder) {
        document.getElementById('card-holder-display').textContent = cardHolder.toUpperCase();
    } else {
        document.getElementById('card-holder-display').textContent = 'CARD HOLDER';
    }

    if (expiryDate) {
        document.getElementById('card-expiry-display').textContent = expiryDate;
    } else {
        document.getElementById('card-expiry-display').textContent = 'MM/YY';
    }

    if (cardNumber) {
        const brand = getCardBrand(cardNumber);
        const logoImg = document.getElementById('card-logo-img');
        switch (brand) {
            case 'visa':
                logoImg.src = 'https://img.icons8.com/color/48/000000/visa.png';
                break;
            case 'mastercard':
                logoImg.src = 'https://img.icons8.com/color/48/000000/mastercard.png';
                break;
            case 'amex':
                logoImg.src = 'https://img.icons8.com/color/48/000000/american-express.png';
                break;
            case 'discover':
                logoImg.src = 'https://img.icons8.com/color/48/000000/discover.png';
                break;
            case 'rupay':
                logoImg.src = 'https://img.icons8.com/color/48/000000/rupay.png';
                break;
            default:
                logoImg.src = 'https://img.icons8.com/color/48/000000/bank-card-back-side.png';
        }
    }
}

function displayMenuItems(category) {
    const container = document.getElementById('menu-items-container');
    container.innerHTML = '';

    let filteredItems = menuItems;
    if (category !== 'all') {
        if (category === 'veg') {
            filteredItems = menuItems.filter(item => item.category === 'veg');
        } else if (category === 'nonveg') {
            filteredItems = menuItems.filter(item => item.category === 'nonveg');
        } else if (category === 'veg-start') {
            filteredItems = menuItems.filter(item => item.category === 'veg-start');
        } else if (category === 'nonveg-start') {
            filteredItems = menuItems.filter(item => item.category === 'nonveg-start');
        } else if (category === 'veg-mandi') {
            filteredItems = menuItems.filter(item => item.category === 'veg-mandi');
        } else if (category === 'nonveg-mandi') {
            filteredItems = menuItems.filter(item => item.category === 'nonveg-mandi');
        } else if (category === 'dessert') {
            filteredItems = menuItems.filter(item => item.category === 'dessert');
        } else if (category === 'icecream') {
            filteredItems = menuItems.filter(item => item.category === 'icecream');
        } else if (category === 'naan') {
            filteredItems = menuItems.filter(item => item.category === 'naan');
        } else if (category === 'veg-pizza') {
            filteredItems = menuItems.filter(item => item.category === 'veg-pizza');
        } else if (category === 'nonveg-pizza') {
            filteredItems = menuItems.filter(item => item.category === 'nonveg-pizza');
        } else if (category === 'veg-burger') {
            filteredItems = menuItems.filter(item => item.category === 'veg-burger');
        } else if (category === 'nonveg-burger') {
            filteredItems = menuItems.filter(item => item.category === 'nonveg-burger');
        } else if (category === 'veg-sandwich') {
            filteredItems = menuItems.filter(item => item.category === 'veg-sandwich');
        } else if (category === 'nonveg-sandwich') {
            filteredItems = menuItems.filter(item => item.category === 'nonveg-sandwich');
        } else if (category === 'student-offers') {
            filteredItems = menuItems.filter(item => item.category === 'student-offers');
        } else if (category === 'drinks') {
            filteredItems = menuItems.filter(item => item.category === 'drinks');
        } else if (category === 'bar') {
            filteredItems = menuItems.filter(item => item.category === 'bar');
        }
    }

    if (filteredItems.length === 0) {
        container.innerHTML = '<div style="text-align: center; grid-column: 1 / -1; padding: 40px; font-size: 20px; color: var(--secondary-color);">No items found in this category.</div>';
        return;
    }

    filteredItems.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = `menu-item ${item.category}-item`;
        let symbol = '';
        let symbolClass = '';
        if (item.category === 'veg' || item.category === 'veg-start' || item.category === 'veg-mandi' ||
            item.category === 'dessert' || item.category === 'drinks' || item.category === 'icecream' ||
            item.category === 'naan' || item.category === 'veg-pizza' || item.category === 'veg-burger' ||
            item.category === 'veg-sandwich' || item.category === 'student-offers') {
            symbol = 'V';
            symbolClass = 'veg';
        } else if (item.category === 'nonveg' || item.category === 'nonveg-start' || item.category === 'nonveg-mandi' ||
            item.category === 'nonveg-pizza' || item.category === 'nonveg-burger' || item.category === 'nonveg-sandwich') {
            symbol = 'NV';
            symbolClass = 'nonveg';
        } else if (item.category === 'bar') {
            symbol = 'B';
            symbolClass = 'bar';
        }
        let priceDisplay = `₹${item.price.toFixed(2)}`;
        if (item.isStudentOffer && item.originalPrice) {
            priceDisplay = `
                        <span style="text-decoration: line-through; color: #999; font-size: 16px;">₹${item.originalPrice.toFixed(2)}</span>
                        <span style="color: var(--student-color);">₹${item.price.toFixed(2)}</span>
                    `;
        }

        itemElement.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="menu-item-img">
                    <div class="menu-item-content">
                        <div class="item-header">
                            <h3 class="item-title">${item.name}</h3>
                            <span class="item-price">${priceDisplay}</span>
                        </div>
                        <p class="item-description">${item.description}</p>
                        ${item.isStudentOffer ? '<div style="background-color: var(--student-color); color: white; padding: 5px 10px; border-radius: 5px; font-size: 12px; display: inline-block; margin-bottom: 10px;"><i class="fas fa-graduation-cap"></i> Student Offer</div>' : ''}
                        <div class="item-footer">
                            <div class="veg-nonveg">
                                <div class="${symbolClass}" title="${symbol === 'V' ? 'Vegetarian' : symbol === 'NV' ? 'Non-Vegetarian' : 'Bar'}">${symbol}</div>
                            </div>
                            <div class="rating">
                                ${getStarRating(item.rating)}
                            </div>
                            <button class="add-to-cart" data-id="${item.id}">Add to Cart</button>
                        </div>
                    </div>
                `;

        container.appendChild(itemElement);
    });
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.getAttribute('data-id'));
            addToCart(itemId);
        });
    });
}

function getStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }

    return stars + ` <span style="color: #666; font-size: 14px;">(${rating})</span>`;
}

function addToCart(itemId) {
    const item = menuItems.find(menuItem => menuItem.id === itemId);
    const existingItem = cart.find(cartItem => cartItem.id === itemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    updateCartDisplay();
    showNotification(`${item.name} added to cart!`);
}

function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    const subtotalElement = document.getElementById('subtotal');
    const discountElement = document.getElementById('discount');
    const discountRow = document.getElementById('discount-row');
    const taxElement = document.getElementById('tax');
    const serviceChargeElement = document.getElementById('service-charge');
    const totalElement = document.getElementById('total');
    const qrAmountElement = document.getElementById('qr-amount');
    const cashAmountElement = document.getElementById('cash-amount');

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-message">Your cart is empty. Add items from the menu.</div>';
        subtotalElement.textContent = '₹0.00';
        discountRow.style.display = 'none';
        taxElement.textContent = '₹0.00';
        serviceChargeElement.textContent = '₹0.00';
        totalElement.textContent = '₹0.00';
        qrAmountElement.textContent = '₹0.00';
        cashAmountElement.textContent = '₹0.00';
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        let categoryBadge = '';
        let badgeClass = '';
        switch (item.category) {
            case 'veg':
                categoryBadge = 'Vegetarian';
                badgeClass = 'veg-category';
                break;
            case 'nonveg':
                categoryBadge = 'Non-Veg';
                badgeClass = 'nonveg-category';
                break;
            case 'veg-start':
                categoryBadge = 'Veg Starter';
                badgeClass = 'veg-start-category';
                break;
            case 'nonveg-start':
                categoryBadge = 'Non-Veg Starter';
                badgeClass = 'nonveg-start-category';
                break;
            case 'veg-mandi':
                categoryBadge = 'Veg Mandi';
                badgeClass = 'veg-mandi-category';
                break;
            case 'nonveg-mandi':
                categoryBadge = 'Non-Veg Mandi';
                badgeClass = 'nonveg-mandi-category';
                break;
            case 'dessert':
                categoryBadge = 'Dessert';
                badgeClass = 'dessert-category';
                break;
            case 'icecream':
                categoryBadge = 'Ice Cream';
                badgeClass = 'icecream-category';
                break;
            case 'naan':
                categoryBadge = 'Naan';
                badgeClass = 'naan-category';
                break;
            case 'veg-pizza':
            case 'nonveg-pizza':
                categoryBadge = 'Pizza';
                badgeClass = 'pizza-category';
                break;
            case 'veg-burger':
            case 'nonveg-burger':
                categoryBadge = 'Burger';
                badgeClass = 'burger-category';
                break;
            case 'veg-sandwich':
            case 'nonveg-sandwich':
                categoryBadge = 'Sandwich';
                badgeClass = 'sandwich-category';
                break;
            case 'student-offers':
                categoryBadge = 'Student Offer';
                badgeClass = 'student-offers-category';
                break;
            case 'drinks':
                categoryBadge = 'Drinks';
                badgeClass = 'drinks-category';
                break;
            case 'bar':
                categoryBadge = 'Bar';
                badgeClass = 'bar-category';
                break;
        }
        let symbol = '';
        let symbolClass = '';
        if (item.category === 'veg' || item.category === 'veg-start' || item.category === 'veg-mandi' ||
            item.category === 'dessert' || item.category === 'drinks' || item.category === 'icecream' ||
            item.category === 'naan' || item.category === 'veg-pizza' || item.category === 'veg-burger' ||
            item.category === 'veg-sandwich' || item.category === 'student-offers') {
            symbol = 'V';
            symbolClass = 'veg';
        } else if (item.category === 'nonveg' || item.category === 'nonveg-start' || item.category === 'nonveg-mandi' ||
            item.category === 'nonveg-pizza' || item.category === 'nonveg-burger' || item.category === 'nonveg-sandwich') {
            symbol = 'NV';
            symbolClass = 'nonveg';
        } else if (item.category === 'bar') {
            symbol = 'B';
            symbolClass = 'bar';
        }

        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        cartItemElement.innerHTML = `
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="veg-nonveg">
                            <div class="${symbolClass}" title="${symbol === 'V' ? 'Vegetarian' : symbol === 'NV' ? 'Non-Vegetarian' : 'Bar'}">${symbol}</div>
                            <span class="cart-item-category ${badgeClass}">${categoryBadge}</span>
                        </div>
                    </div>
                    <div class="cart-item-price">₹${itemTotal.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                        <span class="item-quantity">${item.quantity}</span>
                        <button class="quantity-btn increase" data-id="${item.id}">+</button>
                        <button class="remove-item" data-id="${item.id}">Remove</button>
                    </div>
                `;

        cartItemsContainer.appendChild(cartItemElement);
    });
    let discount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.type === 'percentage') {
            discount = subtotal * (appliedCoupon.discount / 100);
        } else if (appliedCoupon.type === 'fixed') {
            discount = Math.min(appliedCoupon.discount, subtotal);
        }
    }

    const discountedSubtotal = subtotal - discount;
    const tax = discountedSubtotal * 0.05;
    const serviceCharge = discountedSubtotal * 0.10;
    const total = discountedSubtotal + tax + serviceCharge;

    subtotalElement.textContent = `₹${subtotal.toFixed(2)}`;

    if (discount > 0) {
        discountElement.textContent = `-₹${discount.toFixed(2)}`;
        discountRow.style.display = 'flex';
    } else {
        discountRow.style.display = 'none';
    }

    taxElement.textContent = `₹${tax.toFixed(2)}`;
    serviceChargeElement.textContent = `₹${serviceCharge.toFixed(2)}`;
    totalElement.textContent = `₹${total.toFixed(2)}`;
    qrAmountElement.textContent = `₹${total.toFixed(2)}`;
    cashAmountElement.textContent = `₹${total.toFixed(2)}`;
    document.querySelectorAll('.decrease').forEach(button => {
        button.addEventListener('click', function() {
            updateCartItemQuantity(parseInt(this.dataset.id), -1);
        });
    });

    document.querySelectorAll('.increase').forEach(button => {
        button.addEventListener('click', function() {
            updateCartItemQuantity(parseInt(this.dataset.id), 1);
        });
    });

    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            removeCartItem(parseInt(this.dataset.id));
        });
    });
}

function updateCartItemQuantity(itemId, change) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex !== -1) {
        cart[itemIndex].quantity += change;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        updateCartDisplay();
    }
}

function removeCartItem(itemId) {
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex !== -1) {
        const itemName = cart[itemIndex].name;
        cart.splice(itemIndex, 1);
        updateCartDisplay();
        showNotification(`${itemName} removed from cart.`);
    }
}

function generateReceiptText() {
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    let discount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.type === 'percentage') {
            discount = subtotal * (appliedCoupon.discount / 100);
        } else if (appliedCoupon.type === 'fixed') {
            discount = Math.min(appliedCoupon.discount, subtotal);
        }
    }

    const discountedSubtotal = subtotal - discount;
    const tax = discountedSubtotal * 0.05;
    const serviceCharge = discountedSubtotal * 0.10;
    const total = discountedSubtotal + tax + serviceCharge;

    let receiptText = `TastyGo Restaurant\n`;
    receiptText += `Phone: 9032916230\n`;
    receiptText += `Address: 100 Feet Road, Tadigadapa, Vijayawada\n\n`;
    receiptText += `BILL RECEIPT\n`;
    receiptText += `Order ID: ${orderId}\n`;
    receiptText += `Date: ${new Date().toLocaleDateString()}\n`;
    receiptText += `Time: ${new Date().toLocaleTimeString()}\n\n`;
    receiptText += `----------------------------------------\n`;

    cart.forEach(item => {
        receiptText += `${item.name}\n`;
        receiptText += `  ${item.quantity} x ₹${item.price} = ₹${(item.price * item.quantity).toFixed(2)}\n`;
    });

    receiptText += `\n----------------------------------------\n`;
    receiptText += `Subtotal: ₹${subtotal.toFixed(2)}\n`;

    if (appliedCoupon) {
        receiptText += `Discount (${appliedCoupon.code}): -₹${discount.toFixed(2)}\n`;
    }

    receiptText += `GST (5%): ₹${tax.toFixed(2)}\n`;
    receiptText += `Service Charge: ₹${serviceCharge.toFixed(2)}\n`;
    receiptText += `Total: ₹${total.toFixed(2)}\n\n`;
    receiptText += `Payment Status: Paid\n`;
    receiptText += `----------------------------------------\n`;
    receiptText += `Thank you for dining with us!\n`;
    receiptText += `Visit again soon!`;

    return receiptText;
}

function updateReceiptPreview() {
    const receiptDate = document.getElementById('receipt-date');
    const orderIdElement = document.getElementById('order-id');
    const receiptItems = document.getElementById('receipt-items');
    const receiptSubtotal = document.getElementById('receipt-subtotal');
    const receiptDiscount = document.getElementById('receipt-discount');
    const receiptDiscountRow = document.getElementById('receipt-discount-row');
    const receiptTax = document.getElementById('receipt-tax');
    const receiptService = document.getElementById('receipt-service');
    const receiptTotal = document.getElementById('receipt-total');

    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    let discount = 0;
    if (appliedCoupon) {
        if (appliedCoupon.type === 'percentage') {
            discount = subtotal * (appliedCoupon.discount / 100);
        } else if (appliedCoupon.type === 'fixed') {
            discount = Math.min(appliedCoupon.discount, subtotal);
        }
    }

    const discountedSubtotal = subtotal - discount;
    const tax = discountedSubtotal * 0.05;
    const serviceCharge = discountedSubtotal * 0.10;
    const total = discountedSubtotal + tax + serviceCharge;

    receiptDate.textContent = new Date().toLocaleString();
    orderIdElement.textContent = orderId;

    receiptItems.innerHTML = '';
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'receipt-item';
        itemElement.innerHTML = `
                    <div class="receipt-item-name">${item.name}</div>
                    <div class="receipt-item-qty">${item.quantity}</div>
                    <div class="receipt-item-price">₹${(item.price * item.quantity).toFixed(2)}</div>
                `;
        receiptItems.appendChild(itemElement);
    });

    receiptSubtotal.textContent = `₹${subtotal.toFixed(2)}`;

    if (appliedCoupon) {
        receiptDiscount.textContent = `-₹${discount.toFixed(2)}`;
        receiptDiscountRow.style.display = 'flex';
    } else {
        receiptDiscountRow.style.display = 'none';
    }

    receiptTax.textContent = `₹${tax.toFixed(2)}`;
    receiptService.textContent = `₹${serviceCharge.toFixed(2)}`;
    receiptTotal.textContent = `₹${total.toFixed(2)}`;
}