import React from 'react'
import { quickLinks, sitemapLinks, socialLinks } from '../data/data'
import Animated from './Animated'
import {Mail, Phone} from 'lucide-react'
const Footer = () => {
    const date = new Date();
  return (
    <footer className='px-auto relative mt-44 overflow-hidden'>
      <div className='max-w-7xl mx-auto'>
    <div className='flex flex-wrap gap-6 justify-between pb-8'>
{/* col-1 */}
<div className='flex flex-col items-start text-left'>
     <Animated>
        <img src="/assets/logo.svg" alt="logo" />
    </Animated>
    <Animated delay={0.2}>
    <p className='mt-3 text-sm/5.5 text-zinc-600 max-w-81.25'>Serving freshly prepared dishes with authentic flavors, premium ingredients and exceptional hospitality every day.</p>
    </Animated>
    <div className='flex items-center gap-1.5 mt-6'>
        {socialLinks.map((item,index)=>(
            <Animated key={index} delay={index*0.5}>
                <a href="" className='size-7.5 rounded-full border border-slate-300
                grid place-content-center'>{item.icon}</a>
            </Animated>
        ))}
    </div>
</div>

{/* {col-2} */}
<div>
<p className='font-medium mb-5'>Quick Links</p>
<div className='flex flex-col gap-2.5'>
    {quickLinks.map((link,index)=>(
<Animated key={index} delay={index*0.05}>
<a href={link.href} className='text-zinc-600 hover:text-zinc-500'>{link.name}</a>
</Animated>
    ))}
</div>
</div>
{/* col-3 */}
<div>
<p className='font-medium mb-5'>Get In Touch</p>
<div className='space-y-2'>
<Animated>
<a href='mailto:nischal345@gmail.com' className='flex items-center
gap-1 text-zinc-600 hover:text-zinc-500'>
    <Mail size={16} className='shrink-0'/>
    rananischal345@gmail.com
</a>
    </Animated>
    <Animated delay={0.2}>
<a href='tel:9817524699' className='flex items-center
gap-1 text-zinc-600 hover:text-zinc-500'>
    <Phone size={16} className='shrink-0'/>
   9817524699
</a>
    </Animated>
</div>
</div>
{/* col-4 */}
<div>
<p className='font-medium mb-5'>SiteMap </p>
<div className='flex flex-col gap-2.5'>
    {sitemapLinks.map((link,index)=>(
<Animated key={index} delay={index*0.05}>
<a href={link.href} className='text-zinc-600 hover:text-zinc-500'>{link.name}</a>
</Animated>
    ))}
</div>
</div>
    </div> 
    {/* {all rights} */}
    <hr />
    <div className='text-zinc-500 flex justify-between mt-3 font-medium'>
        <p> © {date.getFullYear()}. All Right Reserved</p>
        <p>Designed by Nischal</p>
    </div>
      </div>
    </footer>
  )
}

export default Footer
