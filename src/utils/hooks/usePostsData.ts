import Axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { postsRequestAsync, postsRequestError, postsRequestSuccess } from "../../store/posts/postsActions";
import { IPostsContextData, RootState } from "../../store/reducer";

export function usePostsData(){
  const posts=useSelector<RootState, IPostsContextData>(state=>state.postsData.postsData)
  const loading = useSelector<RootState, boolean>(state=>state.postsData.loading)
   
    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(postsRequestAsync())
    },[dispatch])
    return {posts, loading}
}
// export function usePostsData(){
//     const [posts, setPosts] = useState({});
//     const dispatch=useDispatch()
//     useEffect(()=>{
//         Axios
//         .get("/api/posts")
//         .then((resp) => {
//         const children = resp.data?.data?.children || [];

//         // Превращаем массив Reddit ({ data: { ... } }) в плоский массив IPostContextData[]
//         const formattedPosts = children.map((item: any) => ({
//           ...item.data,
//           // Достаем icon_img из вложенного sr_detail на верхний уровень, как в вашем интерфейсе IPostContextData
//           icon_img: item.data?.sr_detail?.icon_img || "",
//         }));
//         dispatch(postsRequestSuccess({data: formattedPosts}))
//         setPosts({ data: formattedPosts });
//       })
//       .catch((error)=>{
//         console.log('ERR posts action',error)
//         dispatch(postsRequestError(String(error)))
//       })
//     },[dispatch])
//     return [posts]
// }