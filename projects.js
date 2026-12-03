// Written by tools/build.py. Do not edit by hand.
window.PROJECTS = [
  {
    "id": "brewly",
    "moment": "Making coffee",
    "title": "Brewly",
    "short": "A coffee machine that makes everyone the right coffee, in the order they leave home, and reminds them of the day ahead.",
    "long": "Brewly is a smart capsule coffee machine that connects to your phone, notices when you actually get out of bed (not just snooze), and starts your morning by greeting you on its built-in display. An AI decides what to brew based on the time of day and how busy your day is, and learns your taste over time. While the coffee is made, the display shows your key reminders and the best public transport route with the exact time to leave. In a shared home, every member has their own profile, and when several people wake up at once, the machine queues the coffee by who needs to leave first.",
    "person": "Gets out of bed and walks into the kitchen.",
    "receives": "Access to all members' data about their alarms and plans for the day.",
    "does": "Chooses the proper type of coffee based on the person's alarm time and daily tasks. Queues the members based on who leaves the house first. Sets the proper reminders (about filling the machine, public transport route to the destination and daily notes).",
    "returns": "The right coffee, ready on time, with the day's reminders and the time to leave on the display.",
    "names": "Natalija Simonovic, Stefani Pamukliyska",
    "products": [
      "projects/group-04/product-1.jpg",
      "projects/group-04/product-2.jpg",
      "projects/group-04/product-3.jpg"
    ],
    "time": "07:40",
    "video": "projects/group-04/video.mp4",
    "videoWebm": "projects/group-04/video.webm",
    "poster": "projects/group-04/poster.jpg",
    "prototypes": [
      {
        "src": "projects/group-04/prototype-1.mp4",
        "width": 816,
        "height": 400,
        "poster": "projects/group-04/prototype-1.jpg"
      }
    ]
  },
  {
    "id": "smart-closet",
    "moment": "Picking an outfit for the day",
    "title": "Smart Closet",
    "short": "A wardrobe that suggests what to wear each day and tells you when a garment is worn out, thanks to small stickers on your clothes.",
    "long": "An AI-powered wardrobe management system that combines intelligent garment stickers, a wireless device manager, and a mobile app to simplify everyday dressing and packing by selecting outfits based on weather, location, personal style, and calendar events. Beyond styling, it monitors garment usage, composition, and lifespan, helping users manage seasonal wardrobes, identify replacement needs, and make smarter resale or disposal decisions.",
    "person": "Opens the wardrobe in the morning and finds an outfit already chosen for the weather and the day's plans.",
    "receives": "The person's location and local weather, upcoming events and trips from Google Calendar, details of each garment (type, colour, composition), their style preferences, and usage data from the smart stickers showing which items are worn and how often.",
    "does": "Selects outfits that suit the day's weather and plans, helps with packing for trips, tracks each garment's usage and lifespan, and flags when an item may need to be replaced, resold or discarded.",
    "returns": "A daily outfit selection and packing suggestions for trips, plus alerts when garments should be replaced, resold or discarded.",
    "names": "Isabella Torres, Mia Mirkovic",
    "products": [
      "projects/group-07/product-1.jpg",
      "projects/group-07/product-2.jpg",
      "projects/group-07/product-3.jpg"
    ],
    "time": "07:50",
    "video": "projects/group-07/video.mp4",
    "videoWebm": "projects/group-07/video.webm",
    "poster": "projects/group-07/poster.jpg",
    "prototypes": [
      {
        "src": "projects/group-07/prototype-1.mp4",
        "width": 1280,
        "height": 720,
        "poster": "projects/group-07/prototype-1.jpg"
      }
    ]
  },
  {
    "id": "keyminder",
    "moment": "Leaving the house",
    "title": "Keyminder",
    "short": "A key holder that reminds you what to bring, based on your plans for the day.",
    "long": "An AI-driven key holder with a screen and gesture control. When a key is removed or a finger presses the recognition panel, the screen shows the items the key owner needs to bring, based on their calendar, the weather and their habits. With hand gestures, the user can check the items to bring for different events.",
    "person": "Takes the key from the key holder.",
    "receives": "Which hook was lifted or a fingerprint, the person's calendar, the weather forecast and their habits.",
    "does": "Recognises the person, lists the items they need to bring and checks whether they have taken them all.",
    "returns": "A list on the screen of the items the person needs to bring.",
    "names": "Keyi, Ayşe-Oya, Riccardo Andrea",
    "products": [
      "projects/group-03/product-1.jpg",
      "projects/group-03/product-2.jpg",
      "projects/group-03/product-3.jpg",
      "projects/group-03/product-4.jpg"
    ],
    "time": "08:30",
    "video": "projects/group-03/video.mp4",
    "videoWebm": "projects/group-03/video.webm",
    "poster": "projects/group-03/poster.jpg",
    "prototypes": [
      {
        "src": "projects/group-03/prototype-1.mp4",
        "width": 1280,
        "height": 720,
        "poster": "projects/group-03/prototype-1.jpg"
      }
    ]
  },
  {
    "id": "materidex",
    "moment": "Noticing a material on the street",
    "title": "Materidex",
    "short": "A pocket scanner that turns any material you find in the city into a high-quality image and a detailed AI prompt for your designs.",
    "long": "Materidex is a small, square aluminum device you carry in your pocket or clip to your belt. When a designer spots an interesting material on the street, like a Corten steel bench, they hold the device close to the surface and press the orange button. Its precision lenses, ring light and depth sensor capture the material in extreme detail. The AI analyses the scan and turns it into a high-resolution texture, PBR maps, a color palette, technical specs and a ready-to-use prompt and code. Everything is saved automatically in a personal online Material Library, where materials can be searched, explored in 3D and exported for 3D modelling, rendering or AI image generation.",
    "person": "Spots an interesting material, holds the device close to its surface and presses the button to scan it.",
    "receives": "A close-up scan of the surface: high-resolution images under the ring light and depth data from the sensor.",
    "does": "Recognises the material, extracts its colour palette, measures roughness, reflectance, relief and pattern scale, and generates seamless texture maps. Then writes a descriptive prompt and a JSON file with the material's properties, and saves everything to the person's library.",
    "returns": "A notification on the phone and a new entry in the Material Library: the scanned image, its 3D texture maps, color palette, technical specs, and a ready-to-use AI prompt and JSON code to recreate the material in 3D or AI tools.",
    "names": "Jacopo Pianezza, Aditya Jadhav, Dilay Dikbas",
    "products": [
      "projects/group-02/product-1.jpg",
      "projects/group-02/product-2.jpg",
      "projects/group-02/product-3.jpg",
      "projects/group-02/product-4.jpg",
      "projects/group-02/product-5.jpg",
      "projects/group-02/product-6.jpg",
      "projects/group-02/product-7.jpg",
      "projects/group-02/product-8.jpg",
      "projects/group-02/product-9.jpg",
      "projects/group-02/product-10.jpg",
      "projects/group-02/product-11.jpg"
    ],
    "time": "12:45",
    "video": "projects/group-02/video.mp4",
    "videoWebm": "projects/group-02/video.webm",
    "poster": "projects/group-02/poster.jpg",
    "prototypes": [
      {
        "src": "projects/group-02/prototype-1.mp4",
        "width": 1280,
        "height": 832,
        "poster": "projects/group-02/prototype-1.jpg"
      },
      {
        "src": "projects/group-02/prototype-2.mp4",
        "width": 1280,
        "height": 722,
        "poster": "projects/group-02/prototype-2.jpg"
      }
    ]
  },
  {
    "id": "voila",
    "moment": "Looking for something to wear",
    "title": "Voilà",
    "short": "An app that helps you find outfits you love and shows you where to shop for them.",
    "long": "A personalised fashion styling app that helps users create their ideal outfits based on their individual style and aesthetic preferences. By uploading personal photos, inspiration images, preferred colours, textures and materials, users can discover curated outfits that reflect their personality. The app combines these preferences with clothing currently available in physical retail stores, directing users to specific locations where they can find and purchase the selected pieces.",
    "person": "Uploads photos and style preferences, browses the suggested outfits and finds where to buy them.",
    "receives": "Personal photos, inspiration images, style preferences, favourite colours and textures, and current store inventories.",
    "does": "Analyses personal style, matches preferences with available clothing, creates personalised outfits and recommends where to shop.",
    "returns": "Personalised outfit suggestions, matching clothing items and directions to the stores where they are available.",
    "names": "Daria Moldoveanu, Zahraa Al Habbobi, Alessandro Ocarino",
    "products": [
      "projects/group-05/product-1.jpg",
      "projects/group-05/product-2.jpg",
      "projects/group-05/product-3.jpg",
      "projects/group-05/product-4.jpg",
      "projects/group-05/product-5.jpg",
      "projects/group-05/product-6.jpg",
      "projects/group-05/product-7.jpg"
    ],
    "time": "17:30",
    "video": "projects/group-05/video.mp4",
    "videoWebm": "projects/group-05/video.webm",
    "poster": "projects/group-05/poster.jpg",
    "prototypes": [
      {
        "src": "projects/group-05/prototype-1.mp4",
        "width": 858,
        "height": 1494,
        "poster": "projects/group-05/prototype-1.jpg"
      },
      {
        "src": "projects/group-05/prototype-2.mp4",
        "width": 858,
        "height": 1494,
        "poster": "projects/group-05/prototype-2.jpg"
      }
    ]
  },
  {
    "id": "cartquest",
    "moment": "Going to the supermarket",
    "title": "CartQuest",
    "short": "A shopping trolley with a touchscreen that guides you through the supermarket, keeps you within budget and lets you pay without queuing.",
    "long": "CartQuest is an AI-powered smart shopping trolley designed to make grocery shopping more efficient, affordable and engaging. Through an integrated touchscreen, it offers interactive navigation, budget optimisation, personalised product recommendations and contactless payment, transforming the traditional supermarket experience into a seamless and intuitive shopping journey.",
    "person": "Unlocks the trolley with a QR code, sets a budget, follows the map on the screen and pays on the trolley.",
    "receives": "The shopper's grocery list, spending budget, real-time location within the supermarket and selected products, combined with information about product prices, availability, shelf locations, discounts and current promotions.",
    "does": "Estimates the total, suggests cheaper alternatives, plans the shortest route, ticks off products as they go in and suggests related offers.",
    "returns": "On the trolley's screen: an arcade-style map of the shop, the running total, cheaper alternatives and offers. Payment happens on the trolley.",
    "names": "Zina Fares, Xinbo Li, Jifeng Zhan",
    "products": [
      "projects/group-06/product-1.jpg",
      "projects/group-06/product-2.jpg"
    ],
    "time": "18:30",
    "video": "projects/group-06/video.mp4",
    "videoWebm": "projects/group-06/video.webm",
    "poster": "projects/group-06/poster.jpg",
    "prototypes": [
      {
        "src": "projects/group-06/prototype-1.mp4",
        "width": 1280,
        "height": 720,
        "poster": "projects/group-06/prototype-1.jpg"
      }
    ]
  },
  {
    "id": "story-lamp",
    "moment": "Telling a child a story",
    "title": "Story Lamp",
    "short": "A lamp that reads stories aloud and turns their words into animated pictures.",
    "long": "A soft, round lamp for story time. Each cartridge holds a different story. As the lamp reads it aloud, the story’s letters form characters, objects and places on the curved screen.",
    "person": "The child chooses a story cartridge, inserts it and presses Play.",
    "receives": "The story text stored on the cartridge and a signal from the Play button.",
    "does": "Arranges the story’s letters into animated scenes and syncs them with the narration.",
    "returns": "A story told through voice, light and animated letters.",
    "names": "Francesco Ori, Alara Gurel",
    "products": [
      "projects/group-01/product-1.jpg",
      "projects/group-01/product-2.jpg"
    ],
    "time": "21:00",
    "video": "projects/group-01/video.mp4",
    "videoWebm": "projects/group-01/video.webm",
    "poster": "projects/group-01/poster.jpg",
    "prototypes": [
      {
        "src": "projects/group-01/prototype-1.mp4",
        "width": 1280,
        "height": 674,
        "poster": "projects/group-01/prototype-1.jpg"
      }
    ]
  }
];
