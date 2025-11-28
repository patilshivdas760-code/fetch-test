// const cl = console.log

// const formId = document.getElementById('formId');
// const postContainer = document.getElementById('postContainer');
// const titleControl = document.getElementById('title');
// const contentControl = document.getElementById('content');
// const userIdControl = document.getElementById('userId');
// const loader = document.getElementById('loader');
// const addBtn = document.getElementById('addBtn');
// const updateBtn = document.getElementById('updateBtn');


// function blogObjToArr(obj){

// let arr = [];
//      for(const key in obj){
//         obj [key].id = key 
//         arr.push(obj[key])
//      }
//      return arr
// }

// let BASE_URL = "https://post-2-a7061-default-rtdb.firebaseio.com";

// let POST_URL = `${BASE_URL}/blog.json`;

// function fetchalldata (){
  
//    fetch (POST_URL,{
//       method : "get",
//       body : null,
//       Header : {
//          "auth" :" toke from ls",
//          "content-type" : "apllication/json"
//       }
//    })
//    .then (res => res.res.json())
//    .then(data=>{
//         let blogsArr = blogObjToArr(data);
//         createCards(blogsArr);
//    })
//    .catch(err=>{
//       cl('invalied email or phone')
//    })
// }

// fetchalldata()

// function onSubmit (eve){
//    eve.preventDefault();

//    let postObj = {
//        name : titleControl.value,
//        content : contentControl.value,
//    }
//    fetch(POST_URL, {
//       method : "post",
//       body : JSON.stringify(postObj),
//       headers : {
//          "auth" : "token from ls",
//          "content-type" : "application/json"
//       }
//    })
//    .then(res=> res.json)
//    .then(data=>{
//       formId.reset();
//       cl(' blog created succesfully !!!')

//       let card = document.createElement('div');
//       card.className = "card mb-3 bg-white rounded";
//       card.id = data.name;
//       card.innerHTML  =`<div class="card-header">
//                             <h3 class="m-0">${postObj.name}</h3>
//                         </div>
//                         <div class="card-body">
//                             <p class="m-0">${postObj.content}</p>
//                         </div>
//                         <div class="card-footer d-flex justify-content-between">
//                             <button class="btn btn-sm btn-outline-primary" onclick = "onEdit(this)">Edit</button>
//                             <button class="btn btn-sm btn-outline-danger" onclick = "onRemove(this)">Remove</button>
//                         </div>`
//       postContainer.append(card);
//    // }
//    .catch(err=>('error'));
// }


// function createCards (arr){
//    let  result = arr.map (blog=>{
//       return  `   
//                     <div class="card mb-3 bg-white rounded"  id = "${blog.id}" >
//                         <div class="card-header">
//                             <h3 class="m-0">${blog.name}</h3>
//                         </div>
//                         <div class="card-body">
//                             <p class="m-0">${blog.content}</p>
//                         </div>
//                         <div class="card-footer d-flex justify-content-between">
//                             <button class="btn btn-sm btn-outline-primary" onclick="onEdit(this)">Edit</button>
//                             <button class="btn btn-sm btn-outline-danger" onclick="onRemove(this)">Remove</button>
//                         </div>
//                     </div>`
//    }).join('');
//    postconteiner.innerHTML= result;
// }

// function onremove (ele) {
   
// }

