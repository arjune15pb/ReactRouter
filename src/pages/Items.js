import { Link } from "react-router-dom";
import { ITEMS } from "../data/ItemData";
function Items() {
  return (
    <>
      <main>
        <h1>Items Page</h1>
        <ul>
          {ITEMS.map((item)=>(
            <Link to={`${item.id}`}><li>{item.title}</li></Link>
          ))}
        
        </ul>
       
      </main>
    </>
  );
}

export default Items;
