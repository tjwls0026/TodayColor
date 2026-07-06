import React from 'react';
import './style/TextLogo.css';
export default function TextLogo({onArrowClick}) {
    return(
        <div className='TextLogo'>
            <div id='What' className='whitetext text'>What</div>
            <div id='is' className='whitetext text'>is</div>
            <div id='your' className='whitetext text'>your</div>
            <div id='color' className='text'>color</div>
            <div id='for' className='whitetext text'>for</div>
            <div id='today' className='whitetext text'>today?</div>
            <div className='tul square'></div>
            <div className='smalltul1 square minisquare'></div>
            <div className='smalltul2 square minisquare'></div>
            <div className='smalltul3 square minisquare'></div>
            <div className='smalltul4 square minisquare'></div>
            <div className='smalltul5 square minisquare'></div>
            <div className='smalltul6 square minisquare'></div>
            <div className='down'
            onClick={onArrowClick}
            style={{cursor:'pointer'}}></div>
        </div>
        
    )
}
