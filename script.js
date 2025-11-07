let button = document.querySelector('button')
let taskuri = document.querySelector('#taskuri')
let butoane
let no_task = document.querySelector('.no_task')
button.addEventListener('click', ()=>{
    let input=document.querySelector('#search')
    if(!input.value)return
    let task = document.createElement('div')
    no_task.style.display='none'
    task.className='task'
    task.innerHTML=`<input class='checkbox' type="checkbox">
                <p class="text_task">${input.value}</p>
                <svg class="delete" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
                `
    taskuri.appendChild(task)
    input.value=''
    butoane = document.querySelectorAll('.delete')
    butoane.forEach(btn=>{
    btn.addEventListener('click', ()=>{
        btn.parentElement.classList.add('hidden')
    })
})
    let checkboxes=document.querySelectorAll('.checkbox')
    checkboxes.forEach(check =>{
        check.addEventListener('click',(e) =>{
            let task = e.target.closest('.task')
            let input2 = task.children[0]
            let text2 = task.children[1]
            if(input2.checked===true){
                text2.classList.add('text-bifat')
                task.classList.add('bifat')
            }
            else if(input2.checked===false){
                task.classList.remove('bifat')
                text2.classList.remove('text-bifat')
            }
        })
    })
    const media=window.matchMedia('(max-width:500px)')
    let texts=document.querySelectorAll('.text_task')
    texts.forEach(text=>{
        if(media.matches){
            if(text.textContent.length>=16){
                text.style.overflowX='scroll'
            }
            else{
                text.style.overflowX='hidden'
            }
        }
        else{
            if(text.textContent.length>=35){
                text.style.overflowX='scroll'
            }
            else{
                text.style.overflowX='hidden'
            }
        }
        
    })
})
