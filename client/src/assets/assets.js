
import bed from '../assets/bedlogo.png'
import sofa from '../assets/sofalogo.png'
import chair from '../assets/chairlogo.png'
import table from '../assets/tablelogo.png'
import wardrobe from '../assets/wardrobelogo.png'
import fridge from '../assets/fridgelogo.png'


export const category = [
    {
        text: 'Beds',
        path: '/beds',
        image: bed,
        bgColor:'#D4D4D4'
    },
    {
        text: 'Sofas',
        path: '/sofas',
        image: sofa,
        bgColor:'#E5E5E5'
    },
    {
        text: 'Chairs',
        path: '/chairs',
        image: chair,
        bgColor:'#D4D4D4'
    },
    {
        text: 'Tables',
        path: '/tables',
        image: table,
        bgColor:'#E5E5E5'
    },
    {
        text: 'Wardrobes',
        path: '/wardrobes',
        image: wardrobe,
        bgColor:'#D4D4D4'
    },
    {
        text: 'Fridges',
        path: '/fridges',
        image: fridge,
        bgColor:'#E5E5E5'
    },
    {
        text: 'Sofas',
        path: '/sofas',
        image: sofa,
        bgColor:'#E5E5E5'
    },
    {
        text: 'Chairs',
        path: '/chairs',
        image: chair,
        bgColor:'#D4D4D4'
    },
    {
        text: 'Tables',
        path: '/tables',
        image: table,
        bgColor:'#E5E5E5'
    },
    {
        text: 'Wardrobes',
        path: '/wardrobes',
        image: wardrobe,
        bgColor:'#D4D4D4'
    },
    
  
]

export const dummyProducts = [

    {
        _id : '000ab',
        name: 'Modern Sofa',
        category: 'sofa',
        price : '520',
        offerPrice: '480',
         image : ['sofa.png, sofa1.jpg','sofa2.jpg','sofa3.jpg','sofa4.jpg, sofa5.jpg, sofa6.jpg, sofa7.jpg, sofa8.jpg, sofa9.jpg, sofa10.jpg'],
        description : [
            'Beautiful and strong sofa',
            'Budget friendly and comfortable'
        ],
        createdAt : '2025-03-25T07:17:56.018Z',
        updatedAt: '2025-04-25T07:17:56.018Z',
        inStock : true
    },

    {
        _id : '000ac',
        name: 'Luxury Bed',
        category: 'bed',
        price : '780',
        offerPrice: '720',
         image : ['bed1.jpg','bed2.jpg','bed3.jpg','bed4.jpg'],
        description : [
            'Premium wooden bed',
            'Strong and long lasting'
        ],
        createdAt : '2025-03-25T07:17:56.018Z',
        updatedAt: '2025-04-25T07:17:56.018Z',
        inStock : true
    },

    {
        _id : '000ad',
        name: 'Dining Table',
        category: 'table',
        price : '430',
        offerPrice: '390',
         image : ['table1.jpg','table2.jpg','table3.jpg','table4.jpg'],
        description : [
            'Elegant dining table',
            'Perfect for family dinners'
        ],
        createdAt : '2025-03-25T07:17:56.018Z',
        updatedAt: '2025-04-25T07:17:56.018Z',
        inStock : true
    },

    {
        _id : '000ae',
        name: 'Office Chair',
       category: 'chair',
        price : '180',
        offerPrice: '150',
         image : ['chair1.jpg','chair2.jpg','chair3.jpg','chair4.jpg'],
        description : [
            'Ergonomic office chair',
            'Comfortable for long working hours'
        ],
        createdAt : '2025-03-25T07:17:56.018Z',
        updatedAt: '2025-04-25T07:17:56.018Z',
        inStock : true
    },

    {
        _id : '000af',
        name: 'Wardrobe Closet',
        category: 'wardrobe',
        price : '640',
        offerPrice: '590',
         image : ['wardrobe1.jpg','wardrobe2.jpg','wardrobe3.jpg','wardrobe4.jpg'],
        description : [
            'Spacious wardrobe',
            'Modern design with strong wood'
        ],
        createdAt : '2025-03-25T07:17:56.018Z',
        updatedAt: '2025-04-25T07:17:56.018Z',
        inStock : true
    },

    {
        _id : '000ag',
        name: 'Coffee Table',
        category: 'table',
        price : '220',
        offerPrice: '195',
         image : ['coffee1.jpg','coffee2.jpg','coffee3.jpg','coffee4.jpg'],
        description : [
            'Stylish coffee table',
            'Perfect for living rooms'
        ],
        createdAt : '2025-03-25T07:17:56.018Z',
        updatedAt: '2025-04-25T07:17:56.018Z',
        inStock : true
    },

    {
        _id : '000ah',
        name: 'Recliner Sofa',
        category: 'sofa',
        price : '820',
        offerPrice: '760',
        image : ['recliner1.jpg','recliner2.jpg','recliner3.jpg','recliner4.jpg', 'recliner5.jpg', 'recliner6.jpg', 'recliner7.jpg', 'recliner8.jpg', 'recliner9.jpg',],
        description : [
            'Luxury recliner sofa',
            'High comfort seating'
        ],
        createdAt : '2025-03-25T07:17:56.018Z',
        updatedAt: '2025-04-25T07:17:56.018Z',
        inStock : true
    },

    {
        _id : '000ai',
        name: 'King Size Bed',
        category: 'bed',
        price : '910',
        offerPrice: '850',
         image : ['kingbed.jpg','kingbed2.jpg','kingbed3.jpg','kingbed4.jpg','kingbed5.jpg', 'kingbed6.jpg', 'kingbed7.jpg','kingbed8.jpg','kingbed9.jpg',],
        description : [
            'Large king size bed',
            'Comfortable and durable'
        ],
        createdAt : '2025-03-25T07:17:56.018Z',
        updatedAt: '2025-04-25T07:17:56.018Z',
        inStock : true
    },

    {
        _id : '000aj',
        name: 'Wooden Chair',
       category: 'chair',
        price : '120',
        offerPrice: '95',
        image : ['woodchair1.jpg','woodchair2.jpg','woodchair3.jpg','woodchair4.jpg', 'woodchair5.jpg', 'woodchair6.jpg', 'woodchair7.jpg', '8.jpg','woodchair9.jpg',],
        description : [
            'Classic wooden chair',
            'Strong and lightweight'
        ],
        createdAt : '2025-03-25T07:17:56.018Z',
        updatedAt: '2025-04-25T07:17:56.018Z',
        inStock : true
    }

]

import delivary from '../assets/delivary.jpg'
import price from '../assets/price.png'
import quality from '../assets/quality.png'

export const features = [
    {
        icon : delivary,
        title: 'Fastest Delivery',
        description : 'Groceries delivered in under 30 minutes.'
    },

    {
        icon : quality,
        title : ' Quelity',
        description : 'Good qulity prouce stright from the source.'
    },

    {
        icon : price,
        title: 'Afforatble Prices',
        description : 'Quality groceries at unbeatable prices',

    }
]


import chair1  from "../assets/woodchair1.jpg";
import bed1 from "../assets/kingbed.jpg";
import sofa1 from "../assets/sofa1.jpg";


export const orders = [
  {
    _id: "ord1",
    totalAmount: 2599,
    status: "Delivered",
    items: [
      {
        name: "Wooden Chair",
        image: [chair1],   // ✅ FIXED
        price: 1299,
        quantity: 1
      },
      {
        name: "Modern Bed",
        image: [bed1],   // ✅ FIXED
        price: 1300,
        quantity: 1
      },
      {
        name: "Modern Sofa",
        image: [sofa1],   // ✅ FIXED
        price: 1300,
        quantity: 1
      }
    ]
  }
]



//  adding   = easy return , free relocation , cancel anytime , free mantaince, easy return , rirst qulity product 