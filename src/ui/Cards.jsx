
export default function Cards({plugin}) {
  return (
    <div>
        <div>
            <img className='w-full h-130 mb-2 rounded-lg' src={plugin.img} alt="" />
            
        </div>
        <h2 className='text-[20px]' >{plugin.title}</h2>
        <p  className='text-[489DFF]'>${plugin.price}</p>
        <button  className='mt-4  hover:bg-violet-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700 ... bg-[#489DFf] px-12.5 py-4 rounded-lg text-white' >Buy</button>
    </div>
  )
}