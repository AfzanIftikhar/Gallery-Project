import { useEffect, useState } from 'react'

import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(0)

  useEffect(() => {

      getData()
  
     },[index])
  
  
  const getData = async() => {

    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
    
    console.log(response.data);

    setUserData(response.data)
    
    
  }

  
  


  return (
    <div className='bg-gray-800  min-h-screen'>
   


      <div className='h-full w-full p-5 flex flex-wrap gap-7'>

         {userData.map((elem,idx) =>{
          return <a href={elem.url}>
             <div key={idx} className='w-60 ml-10 h-70 bg-gray-700  rounded overflow-hidden'>
            <img className='w-full h-[70%]   ' src={elem.download_url} alt="" />
            <h1 className='p-5 font-bold text-2xl'>{elem.author}</h1>
          </div>
          </a>
         
         })}



        
      </div>

         <div className='flex items-center justify-center gap-7'>
         <button 
         className='px-8 py-2 rounded text-white bg-amber-700 cursor-pointer active:scale-95 '
         onClick={()=>{
           
         if(index>1){

           setIndex(index - 1)
         }
         
          setUserData([])
         }}
         >Prev
         </button>
         <h4 className='text-white font-bold capitalize'>page {index}</h4>
         <button 
         className='px-8 py-2 rounded text-white bg-amber-700 cursor-pointer active:scale-95 '
         onClick={()=>{
           setUserData([])
          setIndex(index + 1)
         }}
         >
          Next
          </button>
         </div>

    </div>
  )
}

export default App
