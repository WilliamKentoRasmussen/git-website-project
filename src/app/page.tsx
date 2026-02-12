'use client'
import Link from 'next/link'
import Image from "next/image";
import { useState } from 'react';

const myVar = "Sup nerd"
function MyButton() {
  return (
    <button className="cool">I'm a button</button>
  );
}


function DisplayUser(){
  return (
    <div>
      <h1>
        {userWilliam.name}
      </h1>
    </div>
  )
}

const userWilliam = {
  name: "Willima",
  age: 22,
  school: "DTU"

}

function AdminPanel(){
  return (
    <div>
      <h1 className="cool">
        You are admin
      </h1>
    </div>
  )
}

function LoginForm(){
  return (
    <div>
      <h1 className="cool">
        You are not logged in 
      </h1>
    </div>
  )
}




export default function Home() {
  
  const [count, setCount] = useState(0)

  let isLoggedIn = true;
  function handleClick() {
        alert('You clicked me!');
        setCount(count+1)
      }


  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">

      <Link href="/dashboard">Blog not</Link>
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
      
        {count}

        <button className="square" onClick={handleClick}>
          Click me
        </button>
  
        
        <div>
          {isLoggedIn ? (
            <AdminPanel />
          ) : (
            <LoginForm />
          )}
        </div>

        <div>
          {isLoggedIn && <AdminPanel />}
        </div>
        
        
        
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={10000}
          height={20}
          priority
        />

        <MyButton />
        
        <a href = "https://react.dev/learn/creating-a-react-app">
          press<br/> here
          {myVar}
        </a>
      </main>
    </div>
  );
}


