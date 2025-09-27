import { useEffect, useState } from 'react'
import axios  from 'axios';

function App() {

  const [posts, setPosts] = useState([]);

  useEffect(()=> {
    fetch("http://localhost:8000/posts").then(res => res.json()).then((data)=> setPosts(data));
  }, []);

  const handleLike = async (id: any) => {
    try {
      const response:any = await axios.post("http://localhost:8000/like", {
        id: id
      })
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
    <div style={{display:"flex", flexDirection:"column", gap:"1em"}}>
      {posts.map((items : any) => {
        return(
          <div>
            <p>{items?.title}</p>
            <p>{items.content}</p>
            <p>Liked : {items.liked ? "Yes" : "No"}</p>
            <button onClick={()=> handleLike(items.id)}>Like</button>
          </div>
        )
      })}
    </div>
    </>
  )
}

export default App
