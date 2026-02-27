import { Item } from '../models/Item.js';
import { Mission } from '../models/Mission.js';
import { Request } from '../models/Request.js';
import { Store } from '../models/Store.js';
import { StoreProduct } from '../models/StoreProduct.js';

const seedItems = [
  {
    id: 'it_101',
    title: 'Omega First-Year Mini Drafter (Official)',
    price: 450,
    type: 'flash',
    status: 'ACTIVE',
    condition: 'Like New',
    proofOfBill: true,
    returnDeadline: '2026-03-05',
    image:
      'https://images.unsplash.com/photo-1620023419086-45ef42306d15?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'it_102',
    title: 'SIT Laboratory Coat (Size L)',
    price: 200,
    type: 'thrift',
    status: 'ACTIVE',
    condition: 'Good',
    proofOfBill: false,
    image:
      'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'it_103',
    title: 'Basic Electrical Engineering (Mittle & Mittal)',
    price: 300,
    type: 'flash',
    status: 'ACTIVE',
    condition: 'Like New',
    proofOfBill: true,
    returnDeadline: '2026-03-10',
    image:
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'it_104',
    title: 'TI-36X Pro Engineering Calculator',
    price: 1500,
    type: 'thrift',
    status: 'ACTIVE',
    condition: 'Excellent',
    proofOfBill: true,
    image:
      'https://images.unsplash.com/photo-1574607383077-47ddc2dc51c4?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'it_105',
    title: 'Engineering Graphics Workbook (Unused)',
    price: 150,
    type: 'flash',
    status: 'ACTIVE',
    condition: 'New',
    proofOfBill: false,
    returnDeadline: '2026-03-01',
    image:
      'https://images.unsplash.com/photo-1603484477859-abe6a73f9366?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'it_106',
    title: 'Philips 20W Pedestal Fan (Hostel)',
    price: 800,
    type: 'thrift',
    status: 'ACTIVE',
    condition: 'Good',
    proofOfBill: false,
    image:
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'it_107',
    title: 'Digital Multimeter (MAS830L)',
    price: 400,
    type: 'thrift',
    status: 'ACTIVE',
    condition: 'Good',
    proofOfBill: true,
    image:
      'https://images.unsplash.com/photo-1553406830-ef2513450d76?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'it_108',
    title: 'C Programming for Problem Solving (Balagurusamy)',
    price: 250,
    type: 'flash',
    status: 'PENDING_ADMIN',
    condition: 'Fair',
    proofOfBill: false,
    returnDeadline: '2026-03-15',
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=400',
  },
];

const seedMissions = [
  {
    id: 'miss_1',
    ngoName: 'SIT Robin Hood Army',
    title: 'Excess Hostel Meal Distribution',
    target: 50,
    collected: 42,
    status: 'ACTIVE',
    lat: 17.385,
    lng: 78.4867,
  },
  {
    id: 'miss_2',
    ngoName: 'Hyderabad Youth Drive',
    title: 'Lake Cleaning Volunteer Drive',
    target: 30,
    collected: 12,
    status: 'ACTIVE',
    lat: 17.42,
    lng: 78.45,
  },
  {
    id: 'miss_3',
    ngoName: 'Goonj Hyderabad Chapter',
    title: 'Engineering Textbook Donation',
    target: 150,
    collected: 142,
    status: 'ACTIVE',
    lat: 17.45,
    lng: 78.4,
  },
  {
    id: 'miss_4',
    ngoName: 'SIT Volunteers Group',
    title: 'Winter Blanket Drive (Nampally)',
    target: 25,
    collected: 0,
    status: 'PENDING_ADMIN',
    lat: 17.4,
    lng: 78.48,
  },
];

const seedRequests = [
  {
    id: 'req_1',
    userId: 'u_1',
    userName: 'Arjun K.',
    title: 'Mini Drafter & Board for EG Exam',
    status: 'OPEN',
    timestamp: Date.now() - 7200000,
  },
  {
    id: 'req_2',
    userId: 'u_2',
    userName: 'Anjali P.',
    title: 'Extension Board (Min 4 Sockets)',
    status: 'OPEN',
    timestamp: Date.now() - 18000000,
  },
];

const seedStores = [
  {
    id: 'store_stationery',
    name: 'Campus Stationery',
    type: 'stationery',
    description: 'Official SIT stationery store near Main Block.',
    location: 'Main Block - Ground Floor',
    isActive: true,
  },
  {
    id: 'store_bakery',
    name: 'Campus Bakery',
    type: 'bakery',
    description: 'Fresh bakes and snacks for hostel students.',
    location: 'Hostel Plaza',
    isActive: true,
  },
];

const seedStoreProducts = [
  {
    id: 'prod_pen',
    storeId: 'store_stationery',
    name: 'Gel Pen (Blue)',
    price: 15,
    category: 'Stationery',
    description: 'Smooth-writing 0.7mm blue gel pen, exam friendly.',
    isAvailable: true,
  },
  {
    id: 'prod_notebook',
    storeId: 'store_stationery',
    name: 'A4 Notebook (200 pages)',
    price: 80,
    category: 'Stationery',
    description: 'Single-line ruled notebook with hard cover.',
    isAvailable: true,
  },
  {
    id: 'prod_labcoat',
    storeId: 'store_stationery',
    name: 'Lab Coat Rental (1 Day)',
    price: 50,
    category: 'Lab Essentials',
    description: 'Cleaned lab coat rental for practicals.',
    isAvailable: true,
  },
  {
    id: 'prod_puff',
    storeId: 'store_bakery',
    name: 'Veg Puff',
    price: 25,
    category: 'Snacks',
    description: 'Freshly baked flaky veg puff.',
    isAvailable: true,
  },
  {
    id: 'prod_tea',
    storeId: 'store_bakery',
    name: 'Masala Tea',
    price: 20,
    category: 'Beverages',
    description: 'Hot masala tea in paper cup.',
    isAvailable: true,
  },
  {
    id: 'prod_combo',
    storeId: 'store_bakery',
    name: 'Evening Combo (Tea + Puff)',
    price: 40,
    category: 'Combos',
    description: 'One masala tea with one veg puff.',
    isAvailable: true,
  },
];

export async function seedIfEmpty() {
  const [itemCount, missionCount, requestCount, storeCount, productCount] =
    await Promise.all([
      Item.countDocuments({}),
      Mission.countDocuments({}),
      Request.countDocuments({}),
      Store.countDocuments({}),
      StoreProduct.countDocuments({}),
    ]);

  const ops = [];
  if (itemCount === 0) ops.push(Item.insertMany(seedItems));
  if (missionCount === 0) ops.push(Mission.insertMany(seedMissions));
  if (requestCount === 0) ops.push(Request.insertMany(seedRequests));
  if (storeCount === 0) ops.push(Store.insertMany(seedStores));
  if (productCount === 0) ops.push(StoreProduct.insertMany(seedStoreProducts));
  await Promise.all(ops);
}

