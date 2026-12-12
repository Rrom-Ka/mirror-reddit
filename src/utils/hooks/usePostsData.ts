import Axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { updatePostData } from "../../store";

export function usePostsData(){
    const [post, setPost] = useState({});
    const dispatch=useDispatch()
    useEffect(()=>{
        Axios
        .get("/api/posts")
        .then((resp) => {
        const children = resp.data?.data?.children || [];

        // Превращаем массив Reddit ({ data: { ... } }) в плоский массив IPostContextData[]
        const formattedPosts = children.map((item: any) => ({
          ...item.data,
          // Достаем icon_img из вложенного sr_detail на верхний уровень, как в вашем интерфейсе IPostContextData
          icon_img: item.data?.sr_detail?.icon_img || "",
        }));
        dispatch(updatePostData({data: formattedPosts}))
        setPost({ data: formattedPosts });
      })
      .catch(console.log)
    },[dispatch])
    // dispatch(updatePostData(post))
    return [post]
}