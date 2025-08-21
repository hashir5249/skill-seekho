"use client";

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import type { User, Course, Banner, Purchase, Lecture } from '@/lib/types';
import { users as initialUsers, courses as initialCourses, banners as initialBanners, purchases as initialPurchases } from '@/lib/mock-data';
import { ADMIN_EMAIL, ADMIN_PASSWORD } from '@/lib/constants';
import { useRouter } from 'next/navigation';

interface AppContextType {
  user: User | null;
  users: User[];
  courses: Course[];
  banners: Banner[];
  purchases: Purchase[];
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  signup: (name: string, email: string, pass: string) => boolean;
  updatePassword: (userId: string, newPass: string) => void;
  grantCourseAccess: (email: string, courseId: string) => { success: boolean, message: string };
  revokeCourseAccess: (userId: string, courseId: string) => void;
  addCourse: (course: Omit<Course, 'id' | 'lectures'>) => void;
  updateCourse: (course: Course) => void;
  deleteCourse: (courseId: string) => void;
  addLecture: (courseId: string, lecture: Omit<Lecture, 'id'>) => void;
  addBanner: (banner: Omit<Banner, 'id'>) => void;
  updateBanner: (banner: Banner) => void;
  deleteBanner: (bannerId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [banners, setBanners] = useState<Banner[]>(initialBanners);
  const [purchases, setPurchases] = useState<Purchase[]>(initialPurchases);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('skills-seekho-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string, pass: string): boolean => {
    const foundUser = users.find(u => u.email === email && u.password === pass);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('skills-seekho-user', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('skills-seekho-user');
    router.push('/login');
  };

  const signup = (name: string, email: string, pass: string): boolean => {
    if (users.some(u => u.email === email)) {
      return false; // User already exists
    }
    const newUser: User = { id: (users.length + 1).toString(), name, email, password: pass, role: 'user' };
    setUsers(prev => [...prev, newUser]);
    setUser(newUser);
    localStorage.setItem('skills-seekho-user', JSON.stringify(newUser));
    return true;
  };

  const updatePassword = (userId: string, newPass: string) => {
    setUsers(prevUsers => prevUsers.map(u => u.id === userId ? { ...u, password: newPass } : u));
    if (user?.id === userId) {
      const updatedUser = { ...user, password: newPass };
      setUser(updatedUser);
      localStorage.setItem('skills-seekho-user', JSON.stringify(updatedUser));
    }
  };

  const grantCourseAccess = (email: string, courseId: string) => {
    const targetUser = users.find(u => u.email === email);
    if (!targetUser) return { success: false, message: 'User not found.' };

    const alreadyHasAccess = purchases.some(p => p.userId === targetUser.id && p.courseId === courseId);
    if (alreadyHasAccess) return { success: false, message: 'User already has access.' };

    setPurchases(prev => [...prev, { userId: targetUser.id, courseId }]);
    return { success: true, message: 'Access granted successfully.' };
  };

  const revokeCourseAccess = (userId: string, courseId: string) => {
    setPurchases(prev => prev.filter(p => !(p.userId === userId && p.courseId === courseId)));
  };

  const addCourse = (course: Omit<Course, 'id' | 'lectures'>) => {
    const newCourse: Course = { ...course, id: (courses.length + 1).toString(), lectures: [] };
    setCourses(prev => [...prev, newCourse]);
  };

  const updateCourse = (updatedCourse: Course) => {
    setCourses(prev => prev.map(c => c.id === updatedCourse.id ? updatedCourse : c));
  };
  
  const deleteCourse = (courseId: string) => {
    setCourses(prev => prev.filter(c => c.id !== courseId));
  };

  const addLecture = (courseId: string, lecture: Omit<Lecture, 'id'>) => {
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        const newLecture = { ...lecture, id: `l${c.lectures.length + 1}` };
        return { ...c, lectures: [...c.lectures, newLecture] };
      }
      return c;
    }));
  };

  const addBanner = (banner: Omit<Banner, 'id'>) => {
    const newBanner: Banner = { ...banner, id: (banners.length + 1).toString() };
    setBanners(prev => [...prev, newBanner]);
  };

  const updateBanner = (updatedBanner: Banner) => {
    setBanners(prev => prev.map(b => b.id === updatedBanner.id ? updatedBanner : b));
  };

  const deleteBanner = (bannerId: string) => {
    setBanners(prev => prev.filter(b => b.id !== bannerId));
  };


  return (
    <AppContext.Provider value={{ user, users, courses, banners, purchases, login, logout, signup, updatePassword, grantCourseAccess, revokeCourseAccess, addCourse, updateCourse, deleteCourse, addLecture, addBanner, updateBanner, deleteBanner }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
