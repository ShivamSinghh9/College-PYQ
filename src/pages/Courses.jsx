import { NavLink, Outlet } from 'react-router-dom'

const Courses = () => {
  return (
    <div className='coursemain'>
      <div className='infoheading'>
        <h1>ARYABHATTA KNOWLEDGE UNIVERSITY</h1>
      </div>
      <div className='courseheading'>
        <h1 className='font-bold text-4xl'>AKU QUESTION PAPERS</h1>
        <h3 className='font-semibold text-xl'>It's not an official website.</h3>
      </div>
      <div className='courseelements'>
        <div className='flex items-center justify-center'>
          <NavLink 
          to='/courses/bca' style={({
            isActive})=>({color: isActive?'white':'black'})}
          >
            BCA
          </NavLink>
        </div>
      </div>
        
        
        <Outlet />
    </div>
  )
}

export default Courses