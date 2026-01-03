import { LearningComponent } from "./Component/LearningComponent"

function App() {

  // Pass the Item array value in the ArrayMethod Component

  return (
    <> 
    {/* <></> this is the empty element */}
    {/* Fragment   this is the react fragment . use this u can pass the multiple element in the single element*/}
    <p>Hi Moorthy</p>
    <LearningComponent/>
      {/* <div>Hello Learning</div> */}
      {/* <Header/> */}
      {/* <Student name="Ram" age="23" isMarried="False"/>
      <Student name="Sam" age="20" isMarried="False"/>
      <Student name="raj" age="19" isMarried="False"/>
      <Student name="Kumar" age="30" isMarried="ture"/>
      <Student />
      <Children>
        <p>Hello Buddy</p>
        <p>How to working Today</p>
      </Children> */}

      {/* <ArrayMethod items={items} /> */}
    </>
  )
}

export default App
