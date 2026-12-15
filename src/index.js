import './index.css';
import bg from './asset/image.png';
import Papa from 'papaparse';
import menuCsv from './asset/Ivory-and-Ebony-menu.csv';


const homebtn = document.querySelector('#homebtn');
const menurbtn = document.querySelector('#menubtn');
const aboutbtn = document.querySelector('#aboutbtn');

const content = document.querySelector('#content');

document.body.style.backgroundImage = `url("${bg}")`;
document.body.style.backgroundSize = 'cover';
document.body.style.backgroundRepeat = 'no-repeat';
document.body.style.backgroundPosition = 'center';



let home = `
    <div id="restaurant-infos">
        <h1 id="restaurant-name">Ivory<br>&amp; Ebony</h1>
        <p id="restaurant-slogan">Seasonal Ingredients. Modern cooking.</p>
        <button type="button" id = "restaurant-button">View Menu</button>
    </div>
    <div></div>
`

let menu = `
    <div id='menu'>
        <section id='Starters'></section>
        <section id='Mains'></section>
        <section id='Desserts'></section>
    </div>
`

let about = `
    <div id='about-info'>
        <h1 id='about-title'>About</h1>
        <p id='about-content'>
            Ivory & Ebony takes its name from the black and white keys of a piano. We bring that
            same sense of rhythm to dinner,from the first bite to the last spoonful.
            <br><br>
            Our menu starts with ingredients we look forward to each season. Scallops meet brown
            butter and lemon, duck breast comes with roasted figs, and a dark chocolate tart 
            gets a pinch of sea salt. The dining room takes its cue from the name, with black 
            and white details, soft lighting, and room to settle in for the evening.
        </p>
    </div>
    <div><div>
`

const {data:menuData,error} = Papa.parse(menuCsv,{
    header:true,
    skipEmptyLines:true,
    dynamicTyping:{priceCNY:true},
});

homebtn.addEventListener('click',()=>{
    content.innerHTML = home;
});

menurbtn.addEventListener('click',()=>{
    content.innerHTML = menu;

    function getMenuContent(data){
        let content = "";
        data.forEach(dish =>{
            content += `
                <div id='dish'>
                    <h3 id="dish-name">${dish.Name}</h3>
                    <div id="dash-line"></div>
                    <p id="dish-price">${dish.Price_CNY}</p>
                </div>
            `
            console.log(content);
        });
        return content;
    };

    const sections = document.querySelectorAll('section');  
    sections.forEach(sections =>{
        let sectionMenu = `<h2>${sections.id}</h2>`;
        sectionMenu += getMenuContent(menuData.filter(dish => dish.Category === sections.id));
        sections.innerHTML = sectionMenu;
    });
    
});

aboutbtn.addEventListener('click',()=>{
    content.innerHTML = about;
});

(function(){
    content.innerHTML = home;
})()
