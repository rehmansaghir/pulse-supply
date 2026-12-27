export const categories = ['All products', 'Headphones', 'Earbuds', 'Smartwatches', 'Speakers'];
export const fallback = [
 {id:901,title:'Studio Wireless Headphones',price:129,rating:4.8,category:'Headphones',description:'Over-ear wireless headphones with cushioned ear cups and immersive sound.'},
 {id:902,title:'Air Wireless Earbuds',price:69,rating:4.7,category:'Earbuds',description:'Compact wireless earbuds with a pocket-sized charging case.'},
 {id:903,title:'Active Smart Watch',price:159,rating:4.6,category:'Smartwatches',description:'A versatile smartwatch with activity tracking and notification previews.'},
 {id:904,title:'Portable Bluetooth Speaker',price:89,rating:4.5,category:'Speakers',description:'A portable wireless speaker for listening at home or on the move.'},
 {id:905,title:'Studio Lite Headphones',price:79,rating:4.4,category:'Headphones',description:'Lightweight over-ear headphones designed for everyday listening.'},
 {id:906,title:'Pocket Wireless Earbuds',price:49,rating:4.3,category:'Earbuds',description:'Everyday earbuds with a compact charging case.'},
 {id:907,title:'Move Smart Watch',price:119,rating:4.5,category:'Smartwatches',description:'A lightweight smartwatch concept for daily activity tracking.'},
 {id:908,title:'Mini Wireless Speaker',price:59,rating:4.4,category:'Speakers',description:'A compact speaker concept with wireless connectivity.'},
 {id:909,title:'Studio Max Headphones',price:189,rating:4.7,category:'Headphones',description:'Premium over-ear headphone concept with soft ear cushions.'},
 {id:910,title:'Pocket Pro Earbuds',price:89,rating:4.6,category:'Earbuds',description:'Wireless earbud concept with a portable charging case.'}
];
export function classify(title) {
 const t = title.toLowerCase();
 if (/earbuds|ear buds|airpods|earphones|ear phones/.test(t) && !/airpods max/.test(t)) return 'Earbuds';
 if (/headphones|headphone|headset|airpods max|beats solo|beats studio/.test(t)) return 'Headphones';
 if (/smart ?watch|apple watch|galaxy watch|watch series|watch se|watch ultra|watch fit/.test(t)) return 'Smartwatches';
 if (/speaker|echo plus|homepod/.test(t)) return 'Speakers';
 return null;
}
export const money = value => '$' + Number(value).toFixed(2);
