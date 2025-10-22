 import React from "react";
 import axios from "axios";

 function App() {
   async function getRes(){
  //     await fetch('/api/data')
  // .then(res => {
  //   if (res.headers.get('content-type')?.includes('application/json')) {
  //     return res.json();
  //   } else {
  //     throw new Error('Expected JSON, got something else');
  //   }
  // })
  // .catch(console.error);

  //  
  axios.get(' http://localhost:5000')
  .then((e)=>{
    console.log(e.data.name);
  })
  .catch((e)=>{
    console.log(e)
  })
}

   return (
     <div>
      <button onClick={()=> getRes()}>send</button>
     </div>
   );
 }

 export default App;