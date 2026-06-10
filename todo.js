
let inp=document.querySelector("input");
let abtn=document.getElementById("add");
let ul=document.querySelector("ul");
abtn.addEventListener("click",()=>{addtask();})
inp.addEventListener("keydown",(event)=>{
    
    if(event.key==="Enter"){
        if(inp.value.trim()===""){
    return;
}
        addtask();
    
    }
})


    
function addtask(){
if(inp.value===""){
    return;
}
    let li=document.createElement("li");
    let del=document.createElement("button")
    let done=document.createElement("button")
    del.innerText="Delete";
    done.innerText="Done";
    li.innerText=inp.value;
    ul.append(li)
    li.append(done)
    li.append(del)
    inp.value="";
    del.addEventListener("click",()=>{
    li.remove();
})
    done.addEventListener("click",()=>{
    li.classList.toggle("completed");
});

}
