import react from 'react'
import './style/TodayColorLogo.css';
import LogoSquare from './LogoSquare';

export default function TodayColorLogo() {
    return(
        <div className='ColorLogo'>
            <div className="Todays">Today's</div>
            <div className='Colortext'>Color</div>
            <div className='What'>What</div>
            <div className='isyour'>is your</div>
            <div className='Colortext2'>Color</div>
            <div className='for'>for</div>
            <div className='Today'>today?</div>
            <div className='top button'>Top</div>
            <div className='bottom button'>Bottom</div>
            <div className='Colorroom'></div>
            <div className='go'>top/bottom 선택</div>
        </div>
        
    )
}