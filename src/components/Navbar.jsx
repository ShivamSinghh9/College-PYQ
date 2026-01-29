

import { NavLink } from 'react-router-dom'
const Navbar = () => {
  return (
    
        <div className='nav'>
            <div className='logo'>
                <h1>ARYABHATTA KNOWLEDGE UNIVERSITY</h1>
            </div>
            <div className='elements'>
                <NavLink
                    className='flex items-center gap-2'
                    to='/home'
                    style={({isActive})=>({
                        color:isActive? 'white' : 'black'
                    })}
                    >
                    HOME
                </NavLink>
                <NavLink
                className='flex items-center gap-2'
                    to='/courses'
                    style={({isActive})=>({
                        color:isActive? 'white' : 'black'
                    })}
                    >
                    COURSES
                </NavLink>
                <NavLink
                className='flex items-center gap-2'
                    to='/info'
                    style={({isActive})=>({
                        color:isActive? 'white' : 'black'
                    })}
                    >
                    ABOUT
                </NavLink>
                <NavLink
                className='flex items-center gap-2'
                    to='/contact'
                    style={({isActive})=>({
                        color:isActive? 'white' : 'black'
                    })}
                    >
                    CONTACT
                </NavLink>
            </div>
            
        </div>
    
        
  )
}

export default Navbar