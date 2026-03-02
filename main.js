let title=document.getElementById('title')
let price=document.getElementById('price')
let taxes=document.getElementById('taxes')
let ads=document.getElementById('ads')
let discount=document.getElementById('discount')
let total=document.getElementById('total')
let submit=document.getElementById('submit')
let category=document.getElementById('category')
let count=document.getElementById('count')


let mood='create';
let  tmp;


// get total
function getTotal(){
    if(price.value!=''){
        let result=(+price.value+ +taxes.value+ +ads.value)- +discount.value;
        total.innerHTML=result;
        total.style.background='#040';
    }else{
        total.innerHTML='';
        total.style.background='rgb(211, 13, 13)';
    }
    
}


//creat product
let datapro;

if(localStorage.product!=null){
     datapro=JSON.parse(localStorage.getItem('product'));
}else{
     datapro=[];
    
}

submit.onclick = function(){

    let newpro = {
        title:title.value.ToLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        category:category.value.ToLowerCase(),
        total:total.innerHTML,
    }

    if( mood=='create'){
    if(count.value > 1){
        for(let i = 0; i < +count.value; i++){
            datapro.push(newpro);
        }
    }else{
        datapro.push(newpro);
    }
    }else{
datapro[tmp]=newpro;
mood='create';
submit.innerHTML='Create';
count.style.display='block';
    }
    localStorage.setItem('product', JSON.stringify(datapro));

    clearData();
    showData();
}


function clearData(){
title.value='';
price.value='';
taxes.value='';
ads.value='';
count.value='';
category.value='';
total.innerHTML='';
discount.value='';

}

// read


function showData(){
    getTotal();
let table='';

for(let i=0;i< datapro.length;i++){
table +=` <tr>
                        <td>${i}</td>
                        <td>${datapro[i].title}</td>
                         <td>${datapro[i].price}</td>
                         <td>${datapro[i].taxes}</td>
                         <td>${datapro[i].ads}</td>
                         <td>${datapro[i].discount}</td>
                         <td>${datapro[i].total}</td>
                         <td>${datapro[i].category}</td>
                          <td><button  onclick=" Update(${i})" id="Update">Update</button></td>
                           <td><button  onclick="deleteData( ${i})" id="Delete">Delete</button></td>
                     </tr>

`


}
document.getElementById('tbody').innerHTML=table;
 let btndelete = document.getElementById('deleteAll');

if(datapro.length>0){
  btndelete.innerHTML=`
    <button onclick="deleteAll()" id="DeleteAll">Delete All (${datapro.length})</button>
    
    `

}else{
    btndelete.innerHTML='';
}

}

//delete

function deleteData(i){

datapro.splice(i,1);
localStorage.product=JSON.stringify(datapro);
showData();

}


function  deleteAll(){
datapro=[];
localStorage.product=JSON.stringify(datapro);
showData();
}


//update
function Update(i){
title.value=datapro[i].title;
price.value=datapro[i].price;
taxes.value=datapro[i].taxes;
ads.value=datapro[i].ads;
discount.value=datapro[i].discount;
category.value=datapro[i].category;

getTotal()
count.style.display='none';
submit.innerHTML='Update'

 mood='Update';
 tmp=i;

 scroll({
    top:0,
    behavior:"smooth",
 })

}

//search
let searchmood ='title';

function getsearchmood(id){
    let search =document.getElementById('search')
if(id=='SearchByTitle'){
searchmood ='title';
search.Placeholder='SearchByTitle';
}else{
searchmood ='Category';
search.Placeholder='SearchByCategory';

}

search.focus()
}



function searchdata(value){
    let table = '';

    for(let i = 0; i < datapro.length; i++){
        if(searchmood == 'title'){
            if(datapro[i].title.toLowerCase().includes(value.toLowerCase())){
                table += `
                <tr>
                    <td>${i}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="Update(${i})">Update</button></td>
                    <td><button onclick="deleteData(${i})">Delete</button></td>
                </tr>
                `;
            }
        } else {
            if(datapro[i].category.toLowerCase().includes(value.toLowerCase())){
                table += `
                <tr>
                    <td>${i}</td>
                    <td>${datapro[i].title}</td>
                    <td>${datapro[i].price}</td>
                    <td>${datapro[i].taxes}</td>
                    <td>${datapro[i].ads}</td>
                    <td>${datapro[i].discount}</td>
                    <td>${datapro[i].total}</td>
                    <td>${datapro[i].category}</td>
                    <td><button onclick="Update(${i})">Update</button></td>
                    <td><button onclick="deleteData(${i})">Delete</button></td>
                </tr>
                `;
            }
        }
    }

    document.getElementById('tbody').innerHTML = table;
}



showData();
