import axios from "axios";
import { useEffect, useState } from "react";
import Card from "./componenet/Card.jsx"
import { Opacity } from "lucide-react";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=20`,
    );

    setUserData(response.data);
    console.log(response);
  };

  let printUserData = (
    <h1 className="text-gray-500 bg-white rounded-xl text-2xl m-5 p-5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">
      Loading....
    </h1>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (ele, idx) {
      return (
        <div key={idx}>
          <Card ele={ele}/>
        </div>
      );
    });
  }

  useEffect(() => {
    getData();
  }, [index]);

  return (

    <div className="h-full p-10 bg-black text-white">
      <h1 className="flex flex-wrap gap-5 p-5">{printUserData}</h1>

      <div className="flex justify-center gap-2">
        <button

        style={{opacity:index==1 ? 0.5 : 1}}
          onClick={() => setIndex(index - 1)}
          disabled={index === 1}
          className="active:scale-95 bg-yellow-400 font-bold text-black rounded-md px-3 mb-8 text-3xl"
        >
          Prev
        </button>
<h4>Page {index}</h4>
        <button
          onClick={() => setIndex(index + 1)}
          className="active:scale-95 bg-yellow-400 font-bold text-black rounded-md px-3 mb-8 text-3xl"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
