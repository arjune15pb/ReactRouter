
import { useParams } from "react-router-dom"
import { ITEMS } from "../data/ItemData";
export default function(){
    const params=useParams();
    const item = ITEMS.find((item) => (item.id === params.item_id));
    console.log(item);
    return (
        <>
        <h1>Item Details</h1>
        <h3>{item.title}</h3>
        <h3>{item.description}</h3>
        </>
    )
}