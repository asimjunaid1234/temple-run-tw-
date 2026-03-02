import { useState } from 'react'
import './App.css'
import logo from "./image/logo.png"
import hero from "./image/hero.jpg"
import tr1 from "./image/tr1.png"
import tr2 from "./image/tr2.png"
import trl from "./image/trl.jpg"
import trpa from "./image/trpa.jpeg"
import idol from "./image/idol.png"
import dmon from "./image/dmon.png"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <body className='w-full h-full'>
        <header className='w-full h-18 bg-black flex justify-center fixed'>
          <div className='w-[70%] flex justify-between '>
            <img src={logo} alt="" />
            
             <ul className='flex list-none gap-7.5 items-center text-white' >
            <li className='font-bold'>CARREER</li>
            <li className='font-bold'>LICENSING</li>
            <li className='font-bold'>PRESS</li>
            <li className='font-bold'>FAQ</li>
            <li className='font-bold'>FUN</li>
            <li className='font-bold'>CONTACT</li>
            </ul>
          </div>
        </header>
        <section className='h-[633px] w-full flex justify-center items-center '
        style={{backgroundImage: `url(${hero})`, backgroundSize: '100% 100%'}}
        >
          <div className='w-[400px] h-[400px] flex justify-center items-center flex-col'>
            <h1 className='font-extrabold text-4xl'>IMANGI STUDIO</h1>
            <p>CREATORS OF TEMPLE RUN</p>
          </div>
        </section>
        <section className='w-full h-[100px] flex justify-center items-center'>
          <h1 className='font-bold text-4xl'>OUR GAMES</h1>
        </section>

        <section className='w-full h-[911px] flex justify-center'>
          <div className='w-[70%] h-[811px] grid grid-cols-2 grid-rows-2 gap-y-[90px] gap-x-[90px]'>
            <div>
              <img src={tr1} alt="" className='w-full rounded-[20px]'/>
              <p className='text-center mt-[20px] text-[25px] text-gray-500'>Temple Run</p>
            </div>
            <div>
              <img src={tr2} alt="" className='w-full rounded-[20px]' />
              <p className='text-center mt-[20px] text-[25px] text-gray-500'>Temple Run 2</p>
            </div>
            <div>
              <img src={trl} alt="" className='w-full rounded-[20px]' />
              <p className='text-center mt-[20px] text-[25px] text-gray-500'>Temple Run: Legends</p>
            </div>
            <div>
              <img src={trpa} alt="" className='w-full rounded-[20px]' />
              <p className='text-center mt-[20px] text-[25px] text-gray-500'>Temple Run: Puzzle Adventure</p>
            </div>
          </div>

        </section>


        <section className='w-full h-[670px] flex justify-center'>
          <div className='w-[80%] h-full flex '>
            <div className='w-[60%] h-full'>
                <h1  className='font-bold text-4xl'>WE ARE <br/> IMANGI STUDIOS</h1>
        <p className='w-[75%] mt-[35px] ' ><span className='font-bold'>IN THE BEGINNING…</span> Imangi Studios was founded by husband and wife team Keith Shepherd and Natalia Luckyanova in 2008 with the goal of creating fun family-friendly games for everyone to enjoy! In 2011 the studio developed the mega-hit Temple Run and in 2013 developed another mega-hit Temple Run 2. Combined, these two games have been downloaded over 2.5 billion times. Imangi Studios has also developed Temple Run: Brave (with Pixar), Temple Run: Oz (with Disney), Max Adventure and Harbor Master.</p>
        
        <p className='w-[75%] mt-[35px]'>TODAY: Imangi has grown out of its startup phase and entered into its next phase, one of growth. Imangi is now led by a team of industry veterans and focused on publishing successful games, developing new Temple Run games, and forming partnerships with other companies.</p>
       
        <p className='w-[75%] mt-[35px]'>This focus on growth has seen Imangi expand in terms of its team size, but also its strategy and scope. Imangi is focused on growing and developing the Temple Run brand through a variety of opportunities including new mobile games (both runner and non-runner) and beyond. Imangi is developing a team and culture that reflects the Temple Run mantra of Fun, Wonder, Danger, and Adventure!</p>

            </div>

          <div className='w-[40%] h-full '>
          <img src={idol} alt="" className='w-[75%]'/>

          </div>

          </div>
        </section>

        <section className='w-full h-[450px] bg-black flex'>
          <div className='w-[50%] h-[100%]'>
            <img src={dmon} alt="" className='relative -top-[57px] -right-[120px]' />

          </div>
          <div className='w-[50%] h-[100%] flex flex-col gap-[20px] text-[#F0FFFF] '>
            <h1 className='mt-[100px] font-extrabold'>CAREERS</h1>
            <p className='font-bold'>Come join the most exciting team in the industry!</p>
            <button className='w-[150px] h-[40px] bg-white rounded-[5px] border-0 cursor-pointer text-black hover:text-white hover:bg-transparent hover:border hover:border-white' >See Careers</button>
          </div>

        </section>
        <footer className='w-full h-[100px] flex justify-center items-center text-white bg-black'>
          <p className='font-bold'>COPYRIGHT © 2026 IMANGI STUDIOS, LLC. ALL RIGHTS RESERVED. | PRIVACY POLICY</p>

        </footer>

        
      </body>
    </>
  )
}

export default App
