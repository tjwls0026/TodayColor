import React, {useState} from 'react';
import Home from './Home';
import Color from './Color'
import './styles/RealHome.css';

export default function RealHome() {
    const[isSlide,setIsSlide] = useState(false);
    const handleStart = () => {
        setIsSlide(true);
    }

    return(
        <div className='marster-box'>
            <div className={`slidebox ${isSlide ? 'go-up' :' '}`}>
                <div className='Home'>
                    <Home onStart={handleStart}/>
                </div>
                <div className='Color'>
                    <Color/>
                </div>
            </div>
        </div>
    )
}