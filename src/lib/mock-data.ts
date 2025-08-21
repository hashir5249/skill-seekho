import type { User, Course, Banner, Purchase, FAQ, Lecture } from './types';
import { ADMIN_EMAIL, ADMIN_PASSWORD } from './constants';

export const users: User[] = [
  { id: '1', name: 'Admin User', email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: 'admin' },
  { id: '2', name: 'Test User', email: 'test@example.com', password: 'password123', role: 'user' },
];

export const categories: string[] = ['Marketing', 'Engineering', 'Design', 'Business'];

export const courses: Course[] = [
  {
    id: '1',
    title: 'Advanced Digital Marketing',
    description: 'Master digital marketing with our comprehensive course. Learn SEO, SMM, and content marketing from industry experts.',
    price: 5000,
    thumbnail: 'https://placehold.co/600x400.png',
    category: 'Marketing',
    lectures: [
      { id: 'l1', title: 'Introduction to SEO', videoUrl: 'https://www.youtube.com/embed/Z5_7wUS_2LI' },
      { id: 'l2', title: 'On-Page SEO Techniques', videoUrl: 'https://www.youtube.com/embed/Z5_7wUS_2LI' },
    ],
  },
  {
    id: '2',
    title: 'Full-Stack Web Development',
    description: 'Become a full-stack developer. This course covers everything from front-end frameworks like React to back-end technologies like Node.js.',
    price: 8000,
    thumbnail: 'https://placehold.co/600x400.png',
    category: 'Engineering',
    lectures: [
      { id: 'l1', title: 'HTML & CSS Basics', videoUrl: 'https://www.youtube.com/embed/Z5_7wUS_2LI' },
      { id: 'l2', title: 'JavaScript Fundamentals', videoUrl: 'https://www.youtube.com/embed/Z5_7wUS_2LI' },
    ],
  },
  {
    id: '3',
    title: 'UI/UX Design Principles',
    description: 'Learn the fundamentals of user interface and user experience design. Create intuitive and beautiful digital products.',
    price: 4500,
    thumbnail: 'https://placehold.co/600x400.png',
    category: 'Design',
    lectures: [],
  },
  {
    id: '4',
    title: 'Startup Business Management',
    description: 'Launch and grow your own business. This course covers business planning, finance, and marketing for startups.',
    price: 6000,
    thumbnail: 'https://placehold.co/600x400.png',
    category: 'Business',
    lectures: [],
  },
  {
    id: '5',
    title: 'Social Media Mastery',
    description: 'Unlock the power of social media for your brand. Learn strategies for Facebook, Instagram, Twitter, and more.',
    price: 3500,
    thumbnail: 'https://placehold.co/600x400.png',
    category: 'Marketing',
    lectures: [],
  },
];

export const banners: Banner[] = [
  {
    id: '1',
    title: 'New Year Sale! 50% Off All Courses',
    imageUrl: 'https://placehold.co/1200x400.png',
    buttonText: 'Browse Courses',
    buttonLink: '/',
  },
  {
    id: '2',
    title: 'Learn In-Demand Engineering Skills',
    imageUrl: 'https://placehold.co/1200x400.png',
    buttonText: 'Explore Engineering',
    buttonLink: '/?category=Engineering',
  },
  {
    id: '3',
    title: 'Become a Design Pro',
    imageUrl: 'https://placehold.co/1200x400.png',
    buttonText: 'Start Designing',
    buttonLink: '/?category=Design',
  },
];

export const purchases: Purchase[] = [
  { userId: '2', courseId: '2' },
];

export const faqs: FAQ[] = [
    {
        question: "How do I purchase a course?",
        answer: "To purchase a course, you must be signed in. Navigate to the course you wish to buy, click 'Purchase Now', and you will be redirected to WhatsApp to complete the payment with our team."
    },
    {
        question: "When will I get access to my course after payment?",
        answer: "After you complete the payment via WhatsApp, our admin team will verify it. Once verified, the admin will grant you access to the course. You will then find the course in your 'My Courses' page."
    },
    {
        question: "Can I download the course videos?",
        answer: "For security reasons, course videos are not downloadable. They can only be streamed online through your 'My Courses' page."
    },
    {
        question: "How do I change my password?",
        answer: "You can change your password from the 'My Account' page. You will find an option to update your security settings there."
    }
]
