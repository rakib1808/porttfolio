import React from 'react'

const FillButton = ({ href, type = 'button', children, className = '', ...props }) => {
    const Tag = href ? 'a' : 'button'

    return (
        <Tag
            href={href}
            type={href ? undefined : type}
            className={`group relative inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full overflow-hidden border-2 border-red-600 font-semibold text-white hover:text-gray-900 dark:hover:text-white transition-colors duration-500 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
            {...props}
        >
            {/* ভরাট রঙ: হোভারে নিচে গুটিয়ে যায়, মাউস সরালে নিচ থেকে উঠে আসে */}
            <span
                aria-hidden='true'
                className='absolute inset-0 bg-linear-to-r from-red-600 to-red-800 origin-bottom scale-y-100 group-hover:scale-y-0 transition-transform duration-500 ease-in-out'
            />
            <span className='relative z-10 inline-flex items-center gap-2'>{children}</span>
        </Tag>
    )
}

export default FillButton