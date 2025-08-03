"use client";

import React, { createContext, useContext, useState, useMemo } from "react";
import { Photo, generatePhotos } from "@/constants/photos";

interface PhotoContextType {
  photos: Photo[];
  updatePhotoStatus: (id: string, status: Photo["status"]) => void;
}

const PhotoContext = createContext<PhotoContextType | null>(null);

export function PhotoProvider({ children }: { children: React.ReactNode }) {
  const [photos, setPhotos] = useState<Photo[]>(() => generatePhotos());

  const updatePhotoStatus = (id: string, status: Photo["status"]) => {
    setPhotos(prev => prev.map(photo => 
      photo.id === id ? { ...photo, status } : photo
    ));
  };

  const value = useMemo(() => ({
    photos,
    updatePhotoStatus
  }), [photos]);

  return (
    <PhotoContext.Provider value={value}>
      {children}
    </PhotoContext.Provider>
  );
}

export function usePhotos() {
  const context = useContext(PhotoContext);
  if (!context) {
    throw new Error("usePhotos must be used within PhotoProvider");
  }
  return context;
}