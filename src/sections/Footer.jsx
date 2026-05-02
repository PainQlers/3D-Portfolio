import React from 'react'
import { socialImgs } from '../constants'

const Footer = () => {
  return (
    <footer className='footer'>
        <div className="footer-container">
            <div className="flex flx-col justify-center md:items-start">
                <a href="/">Visit my blog</a>
            </div>
            <div className="socials">
                {socialImgs.map((img) => (
                    <a className='icon' target='_blank' href={img.url} key={img.url}>
                        <img src={img.imgPath} className='w-6 rounded-sm' />
                    </a>
                ))}
            </div>

            <div className='flex flex-col justify-center items-center'>
                <p className='text-center md:text-end'>
                    © {new Date().getFullYear()} Punsakorn | Bright. All rights reserved.
                </p>
            </div>
        </div>
    </footer>
  )
}

export default Footer