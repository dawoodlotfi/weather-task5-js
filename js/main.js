const search_input=document.getElementById('infop');
const btn_call=document.getElementById('btncall');
let all_info=[]
const privKey='4aec2a4308bd4929b52123028250311 '


async function callApi(city){
    let calp = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${privKey}&q=${city}&days=3`)
    let final= await calp.json()
    all_info=final;
    console.log(all_info)
   
    
   
    display()
    console.log(all_info.forecast.forecastday[0].date)
}

callApi('london')

search_input.addEventListener('keyup',function(){
  let dnd=search_input.value.toLocaleLowerCase()
   callApi(dnd)

})

btn_call.addEventListener('click',function(){
    let dnd=search_input.value.toLocaleLowerCase()
    callApi(dnd)
})


function display(){
    all_info
    let cont=`<div class="col-md-4 ">
       <div class="day1 text-light ps-2 rounded-3 ">
        <div class="d-flex justify-content-between p-3">
          <p></p>
          <p >${all_info.forecast.forecastday[0].date}</p>
        </div>
       
        <p class="h3">${all_info.location.name}</p>
         <div class='d-flex d-sm-block '>
         <p class="h1 p-2 fs-1">${all_info.current.temp_c}<sup>o</sup>c </p>
         <div>
         <img class='p-2' src='https:${all_info.current.condition.icon}'>
         </div>
        </div>
       

         <p class='text-info'>${all_info.current.condition.text}</p>
 
         
       </div>
      </div>
      
      <div class="col-md-4 ">
       <div class="day1  text-light ps-2 rounded-3 day2">
        <div class="d-flex justify-content-between p-3">
          <p></p>
          <p >${all_info.forecast.forecastday[1].date}</p>
        </div>

        
        <div class='text-center'>
        <img class='m-auto' src='https:${all_info.forecast.forecastday[1].day.condition.icon}'>
        </div>
        <p class='text-center fs-1'>${all_info.forecast.forecastday[1].day.maxtemp_c}<sup>o</sup>c</p>
        
        
         <p class='text-center text-light fs-4'>${all_info.forecast.forecastday[1].day.mintemp_c}<sup>o</sup></p>
         <p class='text-info text-center'>${all_info.forecast.forecastday[1].day.condition.text}</p>
        
       </div>
      </div>
      
       <div class="col-md-4 ">
       <div class="day1 text-light ps-2 rounded-3">
        <div class="d-flex justify-content-between p-3">
          <p></p>
          <p >${all_info.forecast.forecastday[2].date}</p>
        </div>
        <div class='text-center'>
        <img class='m-auto' src='https:${all_info.forecast.forecastday[2].day.condition.icon}'>
        </div>
         <p class='text-center fs-1'>${all_info.forecast.forecastday[2].day.maxtemp_c}<sup>o</sup>c</p>
        <p class='text-center text-gray fs-4'>${all_info.forecast.forecastday[2].day.mintemp_c}<sup>o</sup></p>
         <p class='text-info text-center'>${all_info.forecast.forecastday[2].day.condition.text}</p>
          
       </div>
      </div>`

    document.getElementById('show').innerHTML=cont;
}