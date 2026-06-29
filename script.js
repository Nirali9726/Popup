let cli = document.querySelector(".cli")

cli.addEventListener("click",()=>{
    var arr = ["Login","New emails","Meeting in 10 minutes","New msg"]
    for(let i=0;i<arr.length;i++){
        setTimeout(()=>{
            alert(arr[i]);           
        },1000*i);
    }
})