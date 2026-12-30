import React from 'react';

// Chia sẻ danh sách yêu thích giữa HomeScreen và tab "Yêu thích"
export const FavoritesContext = React.createContext<{
  likedIds: string[];
  toggleLike: (id: string) => void;
  setLiked: (id: string, liked: boolean) => void;
}>({
  likedIds: [],
  toggleLike: () => {},
  setLiked: () => {},
});
