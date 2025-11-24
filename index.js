import React from "react";
import ReactDOM from "react-dom/client";

//Napisz skrypt który zdefiniuje zmienną o wartości takiej aby po dekrementacji 
// wyszła liczba 23, podany wynik wyświetl w formie alertu.
let x = 24;

function Dekre(){
  return(
    --x
  )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Dekre />);
