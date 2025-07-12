
import Banner from '../components/UI/Banner'
import Cards from '../components/UI/Cards'
import GetData from '../HOC/custome/GetData'

const Home = () => {

const data =GetData('services')
//  const carddata=[{
//   title:'card 1',
//   description:' lorem   Lorem ipsum dolor sit amet consectetur adipisicing elit. Error non rerum perspiciatis corporis delectus ad similique neque provident laudantium. Quia aliquid et facere aliquam facilis cupiditate asperiores soluta dolore adipisci.',
//   img:"https://images.unsplash.com/photo-1519865885898-a54a6f2c7eea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNwbGFzaHxlbnwwfHwwfHx8MA%3D%3D"
//  },
// {
// title:'card 2',
// description:' Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis voluptates a doloremque quia! Asperiores, voluptate cumque, possimus tempore consectetur provident alias totam deleniti veniam molestiae id explicabo, dolor earum at.',
// img:"https://plus.unsplash.com/premium_photo-1664124381855-3131b9a386d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHNwbGFzaHxlbnwwfHwwfHx8MA%3D%3Dhttps://images.unsplash.com/photo-1518469164615-97026679ea59?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNwbGFzaHxlbnwwfHwwfHx8MA%3D%3D"
// }
// ];



  return (
   <div className='pb-10'>
  
      <Banner/>
      <div className='flex justify-center items-center'>
        {data.map((val,i)=>{
          return <Cards title={val.title}
          description={val.summary} image={val?.coverImage?.url} key={i}/>

        })}
      </div>
   </div>
  )
}

export default Home