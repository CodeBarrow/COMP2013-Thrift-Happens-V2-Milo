import type {FormComponentProps} from "./ThriftHappensApp";
import type {Fit, ClothingCategory, ClothingSize} from "../data/data";


const fit: Fit[] = ["men", "women", "kids"];
const clothingCategory: ClothingCategory[] = ["hoodie", "shirt", "pants", "shorts", "t-shirt"];
const clothingSize: ClothingSize[] = ["XS", "S", "M", "L", "XL", "XXL"];

export default function FormComponent() {
    ({}: FormComponentProps) {
        return (
            <div>
                <label htmlFor = "image">Image: </label>
                <input 
                type = "text"
                name = "image"
                id = "image"
                value = {clothesArticle.image}
                onChange = {handleOnChange}/>
                <br/>
                <label htmlFor = "fit">Fit:</label>
                <select
                name = "fit"
                id = "fit"
                value = {clothesArticle.fit}
                onChange = {handleOnChange}
                > {fit.map((fit) => (
                    <option key = {fit} value = {fit}>
                        {fit}
                    </option>))}
                </select>
                <br/>
                <label htmlFor = "color">Color: </label>
                <input
                type = "text"
                name = "image"
                id = "image"
                value = {clothesArticle.color}
                onChange = {handleOnChange}
                />
                <br/>
                <label htmlFor = "Description">Description: </label>
                <input
                type = "text"
                name = "image"
                id = "image"
                value = {clothesArticle.Description}
                onChange = {handleOnChange}
                />
                <button>Submit:</button>


            </div>
        )
    }
}