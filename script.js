// toaster

function createToaster(config){
    return function(str){
        let div = document.createElement("div")
        div.textContent = str
        div.className = `d-inline 
        ${config.theme === "dark" ? "bg-dark text-white" : "bg-light text-black"} px-5 py-3 rounded`

        
        document.querySelector(".parent").appendChild(div)

        if(config.positionX !== "left" || config.positionY !== "top"){
            document.querySelector(".parent").className += `${config.positionX === "right" ? " end-0" : "start-0"}
            ${config.positionY === "bottom" ? " bottom-0" : "top-0"}`
        }

        setTimeout(() => {
            document.querySelector(".parent").removeChild(div)
        },config.duration*1000)
    } 
}

let toaster = createToaster({
    positionX: "right",
    positionY: "bottom",
    theme: "dark",
    duration: 3
})

toaster("Download Done")
setTimeout(() => {
    toaster("Pranjal accepted your request")
},2000)

setTimeout(() => {
    toaster("X accepted your request")
},1500)