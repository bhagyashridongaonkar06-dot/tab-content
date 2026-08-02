const cl = console.log; 

const tabheading = document.querySelectorAll('.tab-heading li')
cl(tabheading)

function onClick(eve){
    
    document.querySelector('.tab-heading li.active').classList.remove('active')

    eve.target.classList.add('active')

    let getId = eve.target.getAttribute('data-id')
    cl(getId)

    document.querySelector('.tab-content .active').classList.remove('active')

    document.getElementById(getId).classList.add('active')


}


tabheading.forEach(h =>{
    h.addEventListener('click', onClick)
})

// function onclick(eve){
//   // cl(eve);

//   //remove active class
//   document.querySelector('.tabHeading li.active').classList.remove('active')

//   //add active class
//   eve.target.classList.add('active')

//   // get data-id
//   let getId = eve.target.getAttribute('data-id')
//   cl(getId)

//     //remove active class from tabcontent
//   document.querySelector('.tabcontent .active').classList.remove('active')
    
//   // add active class
//   document.getElementById(getId).classList.add('active')
// }   

// tabHead.forEach(li => {
//     li.addEventListener('click', onclick)
// })

