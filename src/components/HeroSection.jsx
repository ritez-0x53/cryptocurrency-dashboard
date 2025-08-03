import React from 'react'
import NFT from "/nft.svg"
import { easeIn, easeInOut, motion } from 'motion/react'
import Orb from './Orb'

function HeroSection() {
    return (<>
        <div className='hero md:grid md:grid-cols-2 min-h-[560px] pt-[3rem] px-10]' >
            {/* card-1 */}
            <div>
                < motion.h2
                initial = {{opacity:0 , y:30}}
                animate = {{opacity:1 , y:0 , transition: {duration:1 , ease:easeInOut}}}
                
                >Live Crypto Prices, Charts, Market Trends & NFTs</motion.h2>
                < motion.h4 
                 initial = {{opacity:0 , y:20}}
                animate = {{opacity:1 , y:0 , transition: {duration:1,delay:.5, ease:easeInOut}}}

                className='ml-8 mt-12'>Track your favorite cryptocurrencies, discover top NFTs, and explore real-time market data—all from one sleek dashboard.</motion.h4>

                <div className='my-10 flex justify-center' >
                    <motion.button 
                    initial={{opacity:0}}
                    animate={{opacity:1,transition:{duration:1,ease:easeInOut}}}
                    className='rounded-xl py-2 px-4 border-purple-500 border-2' >Track NFT Market</motion.button>
                </div>
            </div>

            <motion.div
            initial = {{opacity:0,x:100}}
            animate = {{opacity:1, x:0, transition : {duration : 1 , ease:easeInOut}}}
            className='flex justify-center items-start' >
                {/* <img src={NFT} alt="NFT" className='w-[60%]' /> */}

                <Orb
                        hoverIntensity={1}
                        rotateOnHover={true}
                        hue={0}
                        forceHoverState={false}/>
            </motion.div>
        </div>
    </>
    )
}

export default HeroSection