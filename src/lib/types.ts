export type User = {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'user' | 'admin';
};

export type Lecture = {
  id: string;
  title: string;
  videoUrl: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  lectures: Lecture[];
};

export type Banner = {
  id: string;
  title: string;
  imageUrl: string;
  buttonText: string;
  buttonLink: string;
};

export type Purchase = {
  userId: string;
  courseId: string;
};

export type FAQ = {
  question: string;
  answer: string;
};
