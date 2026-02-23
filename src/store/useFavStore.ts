// import { create } from 'zustand';
// import { ArticleType } from '../types/ArticleType';

// type FavStoreState = {
//   favList: ArticleType[];
//   addToFavList: (article: ArticleType) => void;
// };
// export const useFavStore = create<FavStoreState>(set => ({
//   favList: [],
//   addToFavList: article =>
//     set(state => ({ favList: [...state.favList, article] })),
// }));
import { create } from 'zustand';
import { ArticleType } from '../types/ArticleType';

type FavStoreState = {
  favList: ArticleType[];
  addToFavList: (article: ArticleType) => void;
  removeFromFavList: (url: string) => void;
  isFav: (url: string) => boolean;
};

export const useFavStore = create<FavStoreState>((set, get) => ({
  favList: [],

  addToFavList: article =>
    set(state => {
      const exists = state.favList.find(a => a.url === article.url);
      if (exists) return state;
      return { favList: [...state.favList, article] };
    }),

  removeFromFavList: url =>
    set(state => ({
      favList: state.favList.filter(a => a.url !== url),
    })),

  isFav: url => {
    return get().favList.some(a => a.url === url);
  },
}));
