const list = document.querySelectorAll(".list")
const menuToggle = document.querySelector(".toggle")
const navigation = document.querySelector(".navigation")

list.forEach((element) => {
    element.addEventListener("click", (e) => {
        list.forEach(item => {
            item.className = "list"
        })
        element.classList.toggle("active")
    })

})
;

menuToggle.addEventListener("click", (e) => {
    menuToggle.classList.toggle('active')
    navigation.classList.toggle('active')
})


// for(let i = 0; i < list.length ; i++){
//     list[i].addEventListener("click", (e) => {
//         let j = 0 ;
//         while ( j < list.length) {
//             list[j++].className = "list"
//         }
        
//         list[i].classList.toggle("active")
//     })
// }