import React, { act } from 'react'
import { NavLink } from 'react-router'
import { easeIn, easeInOut, motion } from 'motion/react'

function Navbar() {

  const navs = [
    { name: "Home", link: "/" },
    { name: "Token", link: "/token" },
    { name: "NFT", link: "/nft" },
    { name: "About", link: "/about" },
  ]

  return (
    <>
      <nav className='z-50 h-[70px] px-10 md:px-16 flex items-center justify-between sticky top-0 bg-[#06020B]'>
        < motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0, transition: { duration: .6, ease: easeInOut } }}
          className="icon_box">
          <p className='text-3xl' >vaultX</p>
        </ motion.div>

        <div className='flex gap-10' >
          {
            navs.map((item, index) => {
              return <NavLink className={({ isActive }) => isActive ? "text-purple-500 border-b-2 border-purple-500" : "hover:text-purple-500"} to={item.link} >
                <motion.p
                  initial={{opacity :0, y:-30}}
                animate ={{opacity :1,y:0 , transition: {delay:`${.1*index}`,duration :.5 ,ease:easeInOut}}}
                >{item.name}</motion.p>
              </NavLink>
            })
          }

        </div>

        <div className='hidden md:block'></div>
      </nav>
    </>
  )
}

export default Navbar