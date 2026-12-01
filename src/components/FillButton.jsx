import React from 'react'

const FILL_DELAY = 150


const Letter = ({ char, index }) => {
    const fromTop = index % 2 === 0 //1st word even 2nd word odd.
    const delay = { transitionDelay: `${FILL_DELAY + index * 35}ms` }

    return (
        <span className='relative inline-block overflow-hidden py-0.5'>
            <span
                className={`block transition-none group-hover:transition-transform group-hover:duration-300 group-hover:ease-out ${
                    fromTop ? 'group-hover:translate-y-full' : 'group-hover:-translate-y-full'
                }`}
                style={delay}
            >
                {char}
            </span>
            <span
                aria-hidden='true'
                className={`absolute inset-0 block py-0.5 transition-none group-hover:transition-transform group-hover:duration-300 group-hover:ease-out group-hover:translate-y-0 ${
                    fromTop ? '-translate-y-full' : 'translate-y-full'
                }`}
                style={delay}
            >
                {char}
            </span>
        </span>
    )
}

const AnimatedText = ({ text }) => {
    let letterIndex = 0

    return (
        <span className='inline-flex' aria-label={text}>
            {text.split('').map((char, i) => {
                if (char === ' ') {
                    return <span key={i} aria-hidden='true' className='inline-block w-[0.3em]' />
                }
                const el = <Letter key={i} char={char} index={letterIndex} />
                letterIndex += 1
                return el
            })}
        </span>
    )
}

const FillButton = ({ href, type = 'button', icon, children, className = '', ...props }) => {
    const Tag = href ? 'a' : 'button'

    return (
        <Tag
            href={href}
            type={href ? undefined : type}
            className={`group relative inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full overflow-hidden border-2 border-red-600 font-semibold text-white hover:text-gray-900 dark:hover:text-white transition-colors duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
            {...props}
        >
            <span
                aria-hidden='true'
                className='absolute inset-0 bg-linear-to-r from-red-600 to-red-800 origin-bottom scale-y-100 group-hover:scale-y-0 transition-transform duration-300 ease-in-out'
            />

            <span className='relative z-10 inline-flex items-center gap-2 whitespace-nowrap'>
                {icon}
                {typeof children === 'string' ? <AnimatedText text={children} /> : children}
            </span>
        </Tag>
    )
}

export default FillButton