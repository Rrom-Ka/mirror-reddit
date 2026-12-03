import React, { Children } from "react";
import { usePostsData } from "../utils/hooks/usePostsData";

export interface IPostContextData {
  author?: string;
  created_utc?: Date;
  id?: string;
  num_comments?: number;
  score?: number;
  selftext?: string;
  icon_img?: string;
  subreddit?: string;
  thumbnail?: string;
  title?: string;
  url?: string;
}

interface IPostContextProviderProps {
  children: React.ReactNode;
  postData: IPostContextData;
}

export const postContextList = React.createContext<IPostContextData>({});

export function PostContextListProvider({
  children,
  postData,
}: IPostContextProviderProps) {
  return (
    <postContextList.Provider value={postData}>
      {children}
    </postContextList.Provider>
  );
}
