import { useState } from 'react'
import img from './img/7.svg'
import img2 from './img/entrance.svg'
import img3 from './img/marketplaces-logos-m 1.svg'
import img4 from './img/wb2_1-min 1.svg'
import img5 from './img/Group 3.svg'
import img6 from './img/ozon1-min 1.svg'
import img7 from './img/7 (1).svg'
import img8 from './img/entrance (1).svg'
import img9 from './img/Group 54.svg'
import img10 from './img/capabilities-1 1.svg'
import userImg from './img/removal 1.svg'
import userImg2 from './img/removal 3.svg'
import Frame32 from './img/Frame 32.svg'
import Frame69 from './img/Frame 69.svg'
import imgF1 from './img/Group 25.svg'
import imgF2 from './img/Group.svg'
import imgF3 from './img/Group (1).svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <header className='headerMin'>
      <div><img src={img7} alt="" /></div>
      <div className='main'><img src={img8} alt="" /><img src={img9} alt="" /></div>
    </header>
    <header className='header'>
     <div style={{display: 'flex', gap: 15, alignItems: 'center'}}>
     <div>
      <img src={img} alt="" />
     </div>
     <div>
      <p>Аналитика и оцифровка продаж </p>
      <p>Wildberries и Ozon</p>
     </div>
     </div>
     <div style={{display: 'flex', gap: 30 , alignItems: 'center'}}>
      <p>О нас</p>
      <p>Возможности</p>
      <p>Тарифы</p>
     </div>
     <div style={{display: 'flex', gap: 25, alignItems: 'center'}}>
      <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
        <div><img src={img2} alt="" /></div>
        <p>Вход</p>
      </div>
      <div>
      <button className='btn'>Зарегистрироваться</button>
      </div>
     </div>
    </header>
    <div className='box1'>
     <div className='box1Item1'>
      <div className='box1Item2'>
      <h1>Внутренняя аналитика и финансовый учёт для бизнеса на маркетплейсах</h1>
      <img src={img3} alt="" className='img1' />
      </div>
      <p style={{marginTop: 30, width: 500}} className='p'>Увеличивай прибыль, автоматизируй рутину и экономь время на сборе и анализе отчётов</p>
      <div className='box1Item3'>
         <p style={{color: '#FFFFFF'}}>Начните свой 3-дневный пробный период с неограниченным доступом ко всем возможностям</p>
         <div className='box1Item4'>
          <input type="text" placeholder='Введите ваш email'/>
          <button>Попробовать</button>
         </div>
      </div>
     </div>s
     <div className='box1Item5'>
      <div>
      <img src={img4} alt="" className='img4' />
      </div>
      <div>
      <img src={img5} alt="" className='img5' />
      </div>
      <div>
      <img src={img6} alt="" className='img6' />
      </div>
     </div>
    </div>
    <div className='box2'>
       <div className='box2Item1'>
         <div className='box2Item2'>
          <h1 style={{color: '#2A84EE'}}>777</h1>
          <p>Увеличивай прибыль, автоматизируй рутину и экономь время на сборе и анализе отчётов</p>
         </div>
         <div className='box2Item2'>
          <h1 style={{color: '#2A84EE'}}>777</h1>
          <p>Увеличивай прибыль, автоматизируй рутину и экономь время на сборе и анализе отчётов</p>
         </div>
         <div className='box2Item2'>
          <h1 style={{color: '#2A84EE'}}>100.000</h1>
          <p>Увеличивай прибыль, автоматизируй рутину и экономь время на сборе и анализе отчётов</p>
         </div>
       </div> 
    </div>
    <div className='box3'>
      <h1>Возможности сервиса</h1>
      <div>
        <div className='box3Item1'>
          <div>
            <h4>Финансовая аналитика</h4>
          </div>
          <div>
            <h4>Товарная аналитика</h4>
          </div>
          <div>
            <h4>Аналитика внутренней рекламы</h4>
          </div>
          <div>
            <h4>Статистика</h4>
          </div>
          <div>
            <h4>Инструменты</h4>
          </div>
        </div>
        <div className='box3Item3'>
          <div className='box3Item2'>
            <h2>Инструменты для финансовой аналитики</h2>
            <div className='divP'>
            <p>Отчёт о прибылях и убытках </p>
            <p>Отчёт о прибылях и убытках </p>
            <p>Отчёт о прибылях и убытках </p>
            <p>Отчёт о прибылях и убытках </p>
            </div>
            <button className='btn3'>Попробовать бесплатно</button>
          </div>
          <div>
            <img src={img10} alt="" />
          </div>
        </div>
      </div>
    </div>
    <div className='box4'>
       <div className='box4Item1'>
        <h1>Начните экономить своё время</h1>
        <p>3-дневный пробный период с неограниченным доступом ко всем возможностям</p>
        <div className='box4Item2'>
          <input type="text" placeholder='Введите ваш email' className='inp2' />
          <button className='btnBox4'>Попробовать</button>
        </div>
       </div>
       <div>
        <img src={userImg} alt="" className='userImg' />
       </div>
    </div>
    <div className='box5'>
      <div className='box5Item1'> 
        <h1 className='box5H1'>Собираем единые отчёты по всем вашим магазинам</h1>
        <p>C Mpassistant вы сможете:</p>
        <div className='box5Item2'>
          <p>Сможете видеть прибыль по всем магазинам и маркетплейсам в одном месте</p>
        </div>
        <div className='box5Item2'>
          <p>Сможете видеть прибыль по всем магазинам и маркетплейсам в одном месте</p>
        </div>
        <div className='box5Item2'>
          <p>Не потратите время на сбор данных из нескольких кабинетов или маркетплейсов</p>
        </div>
        <div className='box5Item2'>
          <p>Сможете видеть прибыль по всем магазинам и маркетплейсам в одном месте</p>
        </div>
      </div>
       <div>
        <img src={Frame32}  className='imgFrame32' alt="" />
       </div>
    </div>
    <div className='box6'>
      <h1>Почему выбирают Mpassistant</h1>
       <div className='box6Item1'>
         <div className='div1'>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div><img src={Frame69} alt="" /></div>
              <h2>Точность данных</h2>
           </div>
           <p style={{marginTop: 5}}>Полный набор инструментов для внутренней аналитики для Wildberries и Ozon. Более 10 полезных отчётов с удобными настраиваемыми фильтрами и параметрами.</p>
         </div>
         <div className='div1'>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div><img src={Frame69} alt="" /></div>
              <h2>Точность данных</h2>
           </div>
           <p style={{marginTop: 5}}>Полный набор инструментов для внутренней аналитики для Wildberries и Ozon. Более 10 полезных отчётов с удобными настраиваемыми фильтрами и параметрами.</p>
         </div>
         <div className='div1'>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div><img src={Frame69} alt="" /></div>
              <h2>Точность данных</h2>
           </div>
           <p style={{marginTop: 5}}>Полный набор инструментов для внутренней аналитики для Wildberries и Ozon. Более 10 полезных отчётов с удобными настраиваемыми фильтрами и параметрами.</p>
         </div>
         <div className='div1'>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div><img src={Frame69} alt="" /></div>
              <h2>Точность данных</h2>
           </div>
           <p style={{marginTop: 5}}>Полный набор инструментов для внутренней аналитики для Wildberries и Ozon. Более 10 полезных отчётов с удобными настраиваемыми фильтрами и параметрами.</p>
         </div>
         <div className='div1'>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div><img src={Frame69} alt="" /></div>
              <h2>Точность данных</h2>
           </div>
           <p style={{marginTop: 5}}>Полный набор инструментов для внутренней аналитики для Wildberries и Ozon. Более 10 полезных отчётов с удобными настраиваемыми фильтрами и параметрами.</p>
         </div>
         <div className='div1'>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div><img src={Frame69} alt="" /></div>
              <h2>Точность данных</h2>
           </div>
           <p style={{marginTop: 5}}>Полный набор инструментов для внутренней аналитики для Wildberries и Ozon. Более 10 полезных отчётов с удобными настраиваемыми фильтрами и параметрами.</p>
         </div>
       </div>
    </div>
     <div className='box4'>
       <div className='box4Item1'>
        <h1>Начните экономить своё время</h1>
        <p>3-дневный пробный период с неограниченным доступом ко всем возможностям</p>
        <div className='box4Item2'>
          <input type="text" placeholder='Введите ваш email' className='inp2' />
          <button className='btnBox4'>Попробовать</button>
        </div>
       </div>
       <div>
        <img src={userImg2} alt="" className='userImg' />
       </div>
    </div>
    <div className='box7'>
     <h1>Выберите тариф</h1>
     <div className='box7Otem1'>
       <button className='btnBox1'>1 месяц</button>
       <button className='btnBox'>3 месяц</button>
       <button className='btnBox'>6 месяц</button>
       <button className='btnBox'>12 месяц</button>
     </div>
     <div className='box7Item2'>
      <div className='box7Div'>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
        <h2>Стартовый</h2>
        <h3 className='divPar'>- 10%</h3>
        </div>
        <h3 style={{marginTop: 20, fontSize: 20, color: '#2A84EE'}}>4 990 ₽</h3>
        <button className='btn1Box7'>Попробовать</button>
        <button className='btn2Box7'>Подробнее</button>
      </div>
      <div className='box7Div'>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
        <h2>Стартовый</h2>
        <h3 className='divPar'>- 5%</h3>
        </div>
        <h3 style={{marginTop: 20, fontSize: 20, color: '#2A84EE'}}>4 990 ₽</h3>
        <button className='btn1Box7'>Попробовать</button>
        <button className='btn2Box7'>Подробнее</button>
      </div>
      <div className='box7Div'>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
        <h2>Стартовый</h2>
        <h3 className='divPar'>- 15%</h3>
        </div>
        <h3 style={{marginTop: 20, fontSize: 20, color: '#2A84EE'}}>4 990 ₽</h3>
        <button className='btn1Box7'>Попробовать</button>
        <button className='btn2Box7'>Подробнее</button>
      </div>
     </div>
    </div>
    <div className='box8'>
       <h1>Часто задаваемые вопросы</h1>
       <p>Собрали ответы на часто задаваемые вопросы от вас</p>
       <div className=''>
        <div>
          <div className='divBox8'>
         <h3>Чем вы отличаетесь от Mpstats и других систем аналитики?</h3>
         <p>Мы специализируемся на внутренней финансовой аналитике, поэтому данные у нас более точные и полезные. Другие сервисы аналитики обычно специализируются на внешнем анализе продаж всех поставщиков и берут данные из открытых источников. Мы же собираем данные только по вашим кабинетам, по тем доступам, которые вы нам предоставили.</p>
          </div>
          <div className='divBox9'>
         <h3>Чем вы отличаетесь от Mpstats и других систем аналитики?</h3>
          </div>
          <div className='divBox9'>
         <h3>Чем вы отличаетесь от Mpstats и других систем аналитики?</h3>
          </div>
          <div className='divBox9'>
         <h3>Чем вы отличаетесь от Mpstats и других систем аналитики?</h3>
          </div>
          <div className='divBox9'>
         <h3>Чем вы отличаетесь от Mpstats и других систем аналитики?</h3>
          </div>
          <div className='divBox9'>
         <h3>Чем вы отличаетесь от Mpstats и других систем аналитики?</h3>
          </div>
          <div className='divBox9'>
         <h3>Чем вы отличаетесь от Mpstats и других систем аналитики?</h3>
          </div>
        </div>
       </div>
    </div>
    <footer className='footer'>
      <div className='divFooter'>
      <div>
       <img src={img} alt="" />
       <p>Аналитика и оцифровка продаж Wildberries и Ozon</p>
       <div>
        <img src={imgF1} alt="" />
        <img src={imgF2} alt="" />
        <img src={imgF3} alt="" />
       </div>
       <p>© 2022–2023 Mpassistant</p>
       <p>Информация, размещённая на сайте, не является публичной офертой</p>
      </div>
      <div>
        <h3>Сервис</h3>
        <p>Для кого</p>
        <p>Возможности</p>
        <p>Тарифы</p>
      </div>
      <div>
        <h3>Клиентам</h3>
        <p>Клиентам</p>
        <p>Возможности</p>
        <p>Восстановления пароля</p>
      </div>
      </div>
    </footer>
    </>
  )
}

export default App
