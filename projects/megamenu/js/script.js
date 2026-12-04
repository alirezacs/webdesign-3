let listItems = document.querySelectorAll(".dropdown-li");
let subDropdown = document.getElementById('sub-dropdown');
listItems.forEach(li => {
    li.addEventListener('mouseenter', e => {
        subDropdown.style.display = 'block'
    })
    li.addEventListener('mouseleave', e => {
        subDropdown.style.display = 'none'
    })
})