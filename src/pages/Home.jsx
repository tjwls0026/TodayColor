import  './styles/Home.css'
import React, { useState} from 'react'

import Color from './Color.jsx';
import Logo from '../components/logo.jsx';
import TextLogo from '../components/TextLogo.jsx';

function Home({onStart}) {
    return (
        <div className='ColorLogo'>
            <TextLogo onArrowClick={onStart}/>
            <Logo/>
        </div>
    )
}

export default Home