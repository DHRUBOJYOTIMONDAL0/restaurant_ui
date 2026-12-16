/* Site content: edit dishes, prices, cocktails, offers, menu chapters and bar nights here. */

/* Dishes: [id, name, category, price, description, veg(1/0), image] */
const DISH=[
['xlb','Truffle Xiao Long Bao','To start',595,'Six soup dumplings, eighteen pleats each, a shaving of black truffle and ginger vinegar.',1,'xlb'],
['won','Red Oil Wontons','To start',475,'Silky pork wontons in Sichuan chilli oil and black vinegar, crushed peanuts.',0,'wontons'],
['spr','Crispy Spring Rolls','To start',345,'Golden rolls of cabbage, carrot and glass noodles with sweet chilli dip.',1,'k1'],
['har','Prawn Har Gow','To start',495,'Translucent crystal-skin dumplings filled with whole prawn and bamboo shoot.',0,'xlb'],
['kp','Kung Pao Prawns','From the wok',895,'Tiger prawns tossed at full flame with dried chillies, cashews and numbing Sichuan pepper.',0,'kp'],
['grn','Fire-tossed Pak Choi','From the wok',425,'Baby pak choi, wok-charred edges, golden fried garlic and dried chillies.',1,'greens'],
['duck','Cantonese Roast Duck','From the roast',1450,'Mahogany lacquered skin, fanned in an arc with plum sauce, cucumber and spring onion.',0,'duck'],
['dan','Dan Dan Noodles','Noodles & rice',545,'Red chilli-sesame sauce, crispy minced chicken, peanuts and bok choy.',0,'dandan'],
['fr','Prawn Wok Fried Rice','Noodles & rice',565,'Smoky golden jasmine rice, egg, pink prawns, spring onion and a spoon of XO sauce.',0,'wok'],
['man','Mango Pomelo Sago','Something sweet',395,'Bright mango cream, sago pearls, mango cubes, pomelo and a mint leaf.',1,'mango']];

/* Own-table categories */
const TABS=['To start','From the wok','From the roast','Noodles & rice','Something sweet'];

/* Menu book chapters: [name, chinese, chapter, tagline, image, items[name, note, price, veg]] */
const CH=[['Cover'],['Dim Sum','点心','Chapter I','Folded by hand every morning, steamed to order','s2',[['Truffle Xiao Long Bao','Soup dumplings, black truffle, ginger vinegar',595,1],['Crystal Prawn Har Gow','Translucent wheat-starch skin, bamboo shoot',545,0],['Red Oil Wontons','Pork & chive, Sichuan chilli oil, black vinegar',475,0],['Golden Pot Stickers','Pan-crisped, lacy base, sesame soy dip',445,0],['Jade Spinach Dumplings','Water chestnut, shiitake, glass noodle',425,1]]],
['From the Wok','镬炒','Chapter II','Full flame, 400 degrees, forty seconds','k3',[['Kung Pao Prawns','Dried chilli, cashew, Sichuan pepper',895,0],['Fire-tossed Pak Choi','Fried garlic, dried chilli',425,1],['Black Pepper Beef','Flash-seared, onion, capsicum',795,0],['Salt & Pepper Squid','Crisp, chilli, spring onion',695,0],['Mapo Tofu','Silken tofu, fermented bean, pepper oil',465,1]]],
['Roast','烧味','Chapter III','Lacquered, aged, carved at the table','k2',[['Cantonese Roast Duck','Plum sauce, cucumber, pancakes',1450,0],['Char Siu Pork','Honey-glazed, five-spice',795,0],['Crispy Pork Belly','Crackling skin, mustard',745,0],['Soy Chicken','Ginger scallion oil',645,0]]],
['Noodles & Rice','面饭','Chapter IV','Pulled, tossed and fired to order','dandan',[['Dan Dan Noodles','Red chilli-sesame, crispy chicken',545,0],['Prawn Wok Fried Rice','XO sauce, egg, spring onion',565,0],['Hand-pulled Noodles','Chilli oil, greens, black vinegar',495,1],['Yangzhou Veg Fried Rice','Egg, peas, carrot',385,1],['Mango Pomelo Sago','Sweet finish, mint',395,1]]],
['Bar & Tea','茶酒','Chapter V','Cocktails and teas, poured with care','c2',[['Lychee Spritz','Lychee, elderflower, prosecco',650,1],['Jasmine Negroni','Jasmine gin, Campari',750,1],['Sichuan Rita','Blood orange, chilli salt',720,1],['Oolong Fashioned','Smoked oolong bourbon',780,1],['Tea pairing flight','Three teas, three plates',950,1]]],
['Tasting','品味','Chapter VI','Chef\'s seven-course journey','k1',[['Seven-course tasting','Dim sum, wok, roast, sweet',2490,0],['With tea pairing','Three rare teas',3290,0],['With cocktail pairing','Four signature pours',3790,0],['Vegetarian tasting','Seven plant-led courses',2190,1]]]];

/* Cocktails: [name, description, image] */
const CK=[['Lychee Spritz','Lychee, elderflower, prosecco','c3'],['Neon Sour','Plum wine, lemon, egg white','c1'],['Jasmine Negroni','Jasmine gin, Campari, sweet vermouth','c2'],['Oolong Fashioned','Smoked oolong bourbon, orange','c3'],['Yuzu Sunset','Yuzu, mezcal, honey, sunset sparkle','c4'],['Sichuan Rita','Blood orange, chilli salt rim','c1'],['Plum Wine Spritz','Umeshu, soda, shiso','c2'],['Wok Smoke Old Fashioned','Fire-kissed rye, star anise','c4']];

/* Offers: [script line, title, subtitle, detail, badge, image] */
const OF=[['Hand-folded','Dim Sum','Brunch Feast','Saturday & Sunday','Save 30%','offer'],['Golden hour','Happy','Hour Wok','Every evening, 5:45–7:30 PM','2 for 1 spritz','c4'],['Chef\'s table','Roast Duck','Feast','Half duck, rice & 2 cocktails','Save ₹700','k2']];

/* Bar nights: [title, tag, image, when, description] */
const NT=[['Red Room','The Lounge','n1','Thursday','Velvet booths, low light and long pours.'],['Sichuan Rita','Signature','n2','Signature','Blood orange, chilli salt rim, a sprig of fire.'],['Late Night','Weekends','n3','Fri – Sun','Kitchen open late, DJ on the deck till close.'],['Sunset Sessions','Daily','n3','Every evening','Golden-hour cocktails with the sea in view.'],['Neon Fridays','Friday','n2','Friday','Neon sours, house beats, dancing on the deck.'],['Ladies Night','Wednesday','n1','Wednesday','Complimentary spritz on arrival for ladies.'],['Live Sets','Saturday','n2','Saturday','Live musicians from 8 PM on the sunset deck.']];
