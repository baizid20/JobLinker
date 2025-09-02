import React from 'react';
import { useLoaderData } from 'react-router';

const HomePages = () => {
    const Alldata = useLoaderData()
    const data = Alldata.Alldata;
   
  
    return(
<div className='w-full py-10 flex border-4 bg-white border-[#9CAFAA] justify-center my-30 rounded-xl items-center gap-x-5 flex-wrap '>
  {
    data.map(d =>{ 
      return       <div  key ={ d.id } className="card w-96 shadow-sm">
  <figure>
    <img
      src={d.img} />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{d.jobTitle}</h2>
    <p className='font-normal'>{d.jobDescription}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-secondary">Details</button>
      <button className="btn btn-primary">Apply</button>
    </div>
  </div>
</div>
    })
  }
        </div>
  
    )
     
};

export default HomePages;