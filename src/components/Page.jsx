import React from 'react'
//modulcss ese hi name de diya.
import modulecss from "./page.module.css"
const Page = () => {
    console.log(modulecss)
  return (
    <div>
        <h1 className={modulecss.test}>Page 
            Comp New And learn module</h1>

        <p className={modulecss.hello}>
            Lorem ipsum dolor sit 
            amet consectetur adipisicing elit. Eum placeat error ad corporis est voluptatibus ex cum adipisci, animi, nemo tempora repudiandae. Fuga, ratione similique. Totam laborum accusamus doloremque voluptatem?
        </p>
    </div>
  )
}

export default Page