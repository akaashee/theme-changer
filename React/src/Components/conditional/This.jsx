import React from 'react'
import Logged from './Logged'
import NotLogged from './NotLogged'

const This = ({isLoggedIn}) => {
  return (
    <div>
      {isLoggedIn?<Logged/>:<NotLogged/>}
    </div>
  )
}

export default This
