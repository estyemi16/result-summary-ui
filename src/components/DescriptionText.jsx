import React from 'react'

const DescriptionText = (props) => {
    const { text, color, bg, size, weight, align, className } = props
    return (
        <>
            <p className={`
                ${color ? color : 'text-black'} 
                ${bg ? bg : ''} 
                ${size ? size : 'text-base'} 
                ${weight ? weight : 'font-normal'}
                ${align ? align : 'text-left'}
                ${className ? className : ''}
                `}>
                {text}
            </p>
        </>
    )
}

export default DescriptionText