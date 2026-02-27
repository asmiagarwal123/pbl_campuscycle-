import { Item } from '../models/Item.js';
import { Mission } from '../models/Mission.js';
import { Request } from '../models/Request.js';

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

export async function seedIfEmpty() {
  const [itemCount, missionCount, requestCount] = await Promise.all([
    Item.countDocuments({}),
    Mission.countDocuments({}),
    Request.countDocuments({}),
  ]);

  const ops = [];
  if (itemCount === 0) ops.push(Item.insertMany(seedItems));
  if (missionCount === 0) ops.push(Mission.insertMany(seedMissions));
  if (requestCount === 0) ops.push(Request.insertMany(seedRequests));
  await Promise.all(ops);
}

