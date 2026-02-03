let element1=React.createElement("h1",{id:"one" ,style:{color:"red",backgroundColor:"yellow"}},"hellooooooo bhaiii")
let element2=React.createElement("h2",{},"hellooooooo bhaiii")
let div1=React.createElement("div",{},[element1,element2])

let root=ReactDOM.createRoot(document.getElementById('root'))
root.render(div1)