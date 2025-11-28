const cl = console.log;

const formId = document.getElementById('formId');
const postContainer = document.getElementById('postContainer');
const titleControl = document.getElementById('title');
const contentControl = document.getElementById('content');
const userIdControl = document.getElementById('userId');
const loader = document.getElementById('loader');
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');

function blogObjToArr(obj) {

    let arr = [];
    for (const key in obj) {
        obj[key].id = key
        arr.push(obj[key])
    }
    return arr
}
function snackBar (title,icon) {
    Swal.fire({
        title,
        icon,
        timer:2000
    })
}

let BASE_URL = `https://post-2-a7061-default-rtdb.firebaseio.com`;
let POST_URL = `${BASE_URL}/blog.json`;

function fetchAllData () {
    fetch(POST_URL,{
        method : "GET",
        body : null,
        header : {
            "auth": "Token for Ls",
            "content-type": "application/json"
        }
    })
    .then(res => res.json())
    .then(data => {
        // cl(data);
        let blogsArr = blogObjToArr(data);
        createCards(blogsArr);
    })
    .catch(err => snackBar(err,'error'))
}

fetchAllData();

function onSubmit (eve) {
    eve.preventDefault();

    let postObj = {
        name : titleControl.value,
        content : contentControl.value,
    }

    fetch(POST_URL , {
        method : "POST",
        body : JSON.stringify(postObj),
        headers : {
            "auth": "Token for Ls",
            "content-type": "application/json"
        }
    })
    .then(res => res.json())
    .then(data => {
        cl(data);
        formId.reset();
        snackBar(`New blog created successfully !!!`,'success')



        
        let card = document.createElement('div');
        card.className = "card mb-3 bg-white rounded";
        card.id = data.name;
        card.innerHTML = `
                        <div class="card-header">
                            <h3 class="m-0">${postObj.name}</h3>
                        </div>
                        <div class="card-body">
                            <p class="m-0">${postObj.content}</p>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button class="btn btn-sm btn-outline-primary" onclick = "onEdit(this)">Edit</button>
                            <button class="btn btn-sm btn-outline-danger" onclick = "onRemove(this)">Remove</button>
                        </div>
        `
        postContainer.append(card);
    })
    .catch(err => snackBar(err,'error'));
}
function createCards (arr) {
    let result = arr.map(blog => {
        return `                    
                    <div class="card mb-3 bg-white rounded"  id = "${blog.id}" >
                        <div class="card-header">
                            <h3 class="m-0">${blog.name}</h3>
                        </div>
                        <div class="card-body">
                            <p class="m-0">${blog.content}</p>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button class="btn btn-sm btn-outline-primary" onclick="onEdit(this)">Edit</button>
                            <button class="btn btn-sm btn-outline-danger" onclick="onRemove(this)">Remove</button>
                        </div>
                    </div>
        `
    
    }).join('');
    postContainer.innerHTML=result;
}


function onRemove (ele) {
  Swal.fire({
  title: "Are you sure, to delete it",
  showCancelButton: true,
  confirmButtonText: "Remove"
}).then((result) => {
  if (result.isConfirmed) {
    let REMOVE_ID = ele.closest('.card').id;
    cl(REMOVE_ID);
    cl(ele.closest(".card"));
    let REMOVE_URL = `${BASE_URL}/blog/${REMOVE_ID}.json`;

    fetch(REMOVE_URL,{
        method : "DELETE",
        body : null,
        headers : {
            "auth": "Token for Ls",
            "content-type": "application/json"
        }
    })
    .then(res => res.json())
    .then(data => {
        cl(data);
        ele.closest('.card').remove();
        snackBar(`The blog with id ${REMOVE_ID} is removed successfully !!!`,'success');
    })
    .catch(err => snackBar(err,'error'))
  }
});    
}

function onEdit (ele) {
    let EDIT_ID = ele.closest('.card').id;
    cl(EDIT_ID);
    localStorage.setItem('EDIT_ID', EDIT_ID);
let EDIT_URL = `${BASE_URL}/blog/${EDIT_ID}.json`;

        fetch(EDIT_URL,{
            method:"GET",
            body:null,
            headers : {
                 "auth": "Token for Ls",
                "content-type": "application/json"
            }
        })
        .then(res => res.json())
        .then(data => {
            cl(data);

            titleControl.value = data.name;
            contentControl.value = data.content;
            userIdControl.value = data.userId;

            addBtn.classList.add('d-none');
            updateBtn.classList.remove('d-none');
            
        })
        .catch(err => snackBar(err,'error'));
}

function onUpdateBtn () {
    let UPDATE_ID = localStorage.getItem('EDIT_ID');
    let UPDATED_obj = {
        name : titleControl.value,
        content : contentControl.value,
        userId : userIdControl.value,
        id : UPDATE_ID
    }
    let UPDATED_URL = `${BASE_URL}/blog/${UPDATE_ID}.json`;

    fetch(UPDATED_URL,{
        method:"PATCH",
        body:JSON.stringify(UPDATED_obj),
        headers : {
                 "auth": "Token for Ls",
                "content-type": "application/json"
         }
    })
    .then(res => res.json())
    .then(data => {
        let card = document.getElementById(UPDATE_ID);
        card.querySelector('h3').innerText = UPDATED_obj.name;
        card.querySelector('p').innerText = UPDATED_obj.content;

        updateBtn.classList.add('d-none');
        addBtn.classList.remove('d-none');

        formId.reset();
        snackBar(`Blog updated successfully!!!`, 'success');
    })
    .catch(err => snackBar(err,'error'))
}

updateBtn.addEventListener('click',onUpdateBtn);
formId.addEventListener('submit',onSubmit);


