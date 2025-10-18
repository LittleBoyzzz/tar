'use client'
import { useState } from "react";
import Image from "next/image";
// import Counter from "./components/Counter"
import Header from "./components/Header"
// import styles from "./page.module.css";
// function Header(){
//   return (
//     <>
//     <p> This is header </p>
//     </>
//   );
// }

function Counter(props){
  const [count, setCount] = useState(props.initCount)
  return (
    <div>
      {count}
      <button type="button" onClick={() => setCount(count+1)}>Increase</button>
      <button type="button" onClick={() => setCount(count-1)}>Decrease</button>
      <button type="button" onClick={() => setCount(count*0)}>Reset</button>
    </div>
  
  );
}

function Footer(){
  return (
    <div>
    <p>This is Footer</p>
    </div>
  )
}

export default function Home() {
  return (
    <div>
      <Header/>
      <Counter initCount={100000000000}/>
      <Counter initCount={-10}/>
      <Footer/>
    </div>
  );
}
