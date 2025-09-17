'use client'
import { useGSAP } from '@gsap/react'
import React, { useRef } from 'react'

const ServicesSummary = () => {
    const title1 = useRef(null)
    const title2 = useRef(null)
    const title3 = useRef(null)
    const title4 = useRef(null)
    useGSAP(() => {

    })

    return (
        <>
            <section className='mt-20 overflow-hidden font-light leading-sung text-center mb-42 contact-text-responsive'>
                <div ref={title1}>
                    <p className='font-extralight'>Architecture</p>
                </div>
                <div ref={title2} className="flex items-center justify-center gap-3 translate-x-16">
                    <p className='font-normal'>Development</p>
                    <div className='w-10 h-1 md:w-32 bg-gold'></div>
                    <p>Deployment</p>
                </div>
                <div ref={title3} className="flex items-center justify-center gap-3 -translate-x-48">
                    <p className='uppercase'>Api</p>
                    <div className='w-10 h-1 md:w-32 bg-gold'></div>
                    <p className='italic'>FrontEnds</p>
                    <div className='w-10 h-1 md:w-32 bg-gold'></div>
                    <p>Scalibility</p>
                </div>
                <div ref={title4} className="flex items-center justify-center gap-3 translate-x-48">
                    <p>Databases</p>
                </div>
            </section>
        </>
    )
}

export default ServicesSummary
