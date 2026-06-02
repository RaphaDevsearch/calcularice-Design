import {
  createElement,
  buttons
}from "./Extensions.js";

const App = document.querySelector("#app");
App.innerHTML = "";

const Input = createElement("div", { 
  className: "header" ,
  children: [
    createElement("input",{
      attributes : {
        type: "text",
        placeholder: "0",
        readonly: true
      }
    })
  ]
})
const Body = createElement("div", { 
  className: "body",
  children: buttons.map(btn =>
    createElement("button", {
      className: btn.className || "",
      children: [
        document.createTextNode(btn.text)
      ]
    })
  )
})
const caltulator = createElement("div",{
  className: "calculator",
  children: [
    Input,
    Body
  ]
});

App.appendChild(caltulator);



