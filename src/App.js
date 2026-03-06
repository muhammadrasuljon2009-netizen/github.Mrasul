import logo from './img/logo.svg';
import logo2 from './img/Logo (1).svg';
import group from './img/Group 4.svg';
import laptop from './img/laptop image.svg';
import our from './img/Our claints.svg';
import image from './img/image.png';
import group9 from './img/Group 9.svg';
import group68 from './img/Group 68.svg';
import group132 from './img/Group 132.svg';
import fotoNoutbuk from './img/1458 copy 1.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className='header'>
        <div>
          <img src={logo2} style={{ marginTop: 15 }} />
        </div>
        <div style={{ display: 'flex', gap: 40, }}>
          <p style={{ color: 'gray' }}>Feature</p>
          <p style={{ color: 'gray' }}>Download</p>
          <p style={{ color: 'gray' }}>Pricing</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <p style={{ color: 'gray' }}>Login</p>
          <button className='btnUp'>Sing up</button>
        </div>
      </header>
      <div className='box1'>
        <div style={{ width: 450 }}>
          <h1 style={{ fontSize: 50 }}>Develop Your Life With One Step.</h1>
          <p>Pushing the possibilities of the internet. Good for
            the last software. Make it A software night.</p>
          <div className="inputBox">
            <input type="email" placeholder="Enter your email" />
            <button>Send</button>
          </div>
          <img style={{ marginTop: 30 }} src={group} />
        </div>
        <div><img src={laptop} /></div>
      </div>
      <div><img className='imgGlobal' src={our} /></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40, marginLeft: 155, marginTop: 150 }}>
        <div className='box2'>
          <div className='item1'>
            <img src={image} />
            <h3>Easy Settings</h3>
            <p>A complete about-face in
              core economic amsterday bilamco progressive.</p>
          </div>
          <div className='item1'>
            <img src={image} />
            <h3>Easy Settings</h3>
            <p>A complete about-face in
              core economic amsterday bilamco progressive.</p>
          </div>
          <div className='item1'>
            <img src={image} />
            <h3>Easy Settings</h3>
            <p>A complete about-face in
              core economic amsterday bilamco progressive.</p>
          </div>
          <div className='item1'>
            <img src={image} />
            <h3>Easy Settings</h3>
            <p>A complete about-face in
              core economic amsterday bilamco progressive.</p>
          </div>
        </div>
        <div className='box3'>
          <h1 style={{ fontSize: 40 }}>A complete software solution for you.</h1>
          <p>The source of powerful qorld and making future sure. Its a  straight forward software.</p>
          <p>Where possibilities are made possible. We must have expand Possibilities of better tomorrow. The directly secure of your network deliveing  services.</p>
          <div className='box3-Item1'>
            <button className='btn2'>Learn more</button>
            <p style={{ color: 'red' }}>Ask?</p>
          </div>
        </div>
      </div>
      <div className='divBox'>
        <div style={{ width: 400 }}>
          <h1>Discover & growth with analysis.</h1>
          <p>Software with new dimensions. The better future
            and information about the virtual world.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <img src={group9} />
            <p>Software with new dimensions the better.</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <img src={group9} />
            <p>Software with new dimensions the better.</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <img src={group9} />
            <p>Software with new dimensions the better.</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <img src={group9} />
            <p>Software with new dimensions the better.</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <img src={group9} />
            <p>Software with new dimensions the better.</p>
          </div>
        </div>
        <div><img src={group68} /></div>
      </div>
      <div className='divBox2'>
        <div><img src={group132} /></div>
        <div className='divBox2Item1'>
          <h1>Serving information with  security.</h1>
          <p>The source of powerful qorld and making future sure. Its a straight forward software. Paired with dynamic image of the actual tool for you.</p>
          <p>Where possibilities are made possible. We must have expand Possibilities of better tomorrow. The directly secure of your network deliveing  services.</p>
        </div>
      </div>
      <div className='divBox3'>
        <div className='divBox3Item1'>
          <h1>Get our software</h1>
          <p>The source of powerful qorld and making your future sure. It’s a  straight forward software for you.</p>
          <p>The source of powerful qorld and making future sure. Its a  straight forward software. Paired with dynamic image of the actual tool and the performance.</p>
          <button className='box3Btn'>Download now</button>
        </div>
        <div><img src={fotoNoutbuk} /></div>
      </div>
      <div>
        <div style={{width: 600, textAlign: 'center', marginLeft: 430, marginTop: 100}}>
          <h1>Best Pricing Plan</h1>
          <p>Empowering the Internet Generation. Driving the Communication Revolution. Technology at the speed of life. Empowered by Innovation.</p>
          <div style={{display: 'flex', gap: 20, alignItems: 'center', marginLeft: 200}}>
            <h4>Monthly</h4>
            <label class="switch">
              <input type="checkbox"/>
                <span class="slider"></span>
            </label>
            <h4>Quarterly</h4>
          </div>
          <input className='inpRange' type="range" min="0" max="200"  />
        </div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 50, gap: 50}}>
          <div className='box3Item1'>
            <h3 style={{color: 'gray', paddingTop: 40}}>BASIC PLAN</h3>
             <h1>$0</h1>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <button className='box3Btn1'>Buy Plan</button>
          </div>
          <div className='box3Item1'>
            <h3 style={{color: 'gray', paddingTop: 40}}>BASIC PLAN</h3>
             <h1>$855</h1>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <button className='box3Btn1'>Buy Plan</button>
          </div>
          <div className='box3Item1'>
            <h3 style={{color: 'gray', paddingTop: 40}}>BASIC PLAN</h3>
             <h1>$1422</h1>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <div className='itemBox2'>
              <img src={group9}/>
              <p>Limited Acess Library</p>
              <h4 style={{marginLeft: 90}}>Yes</h4>
             </div>
             <button className='box3Btn1'>Buy Plan</button>
          </div>
        </div>
      </div>
      <footer className='footer'>
        <div style={{width: 230}}>
          <p>Software with new look. Live the life that you expect.</p>
        </div>
        <div>
          <h3>Useful link</h3>
          <p>Behance</p>
          <p>Dribbble</p>
        </div>
        <div>
          <h3>Useful link</h3>
          <p>Behance</p>
          <p>Dribbble</p>
        </div>
        <div>
          <h3>Useful link</h3>
          <p>Behance</p>
          <p>Downers Grove, IL 60515</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
