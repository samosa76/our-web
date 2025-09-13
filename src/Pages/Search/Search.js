import { useState } from "react";

function Search(params) {

    const [title, setTitle] = useState("Test")

    
    const [inputValue, setInputValue] = useState("");

    
    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };

    
    const handleButtonClick = () => {

        setTitle(inputValue);
    };

    return (
        <div>
            <div>
                <input
                    type="text"
                    placeholder="Search"
                    value={inputValue}
                    onChange={handleInputChange}
                />
            </div>

            <div>
                <input 
                type="submit" 
                value="Submit" 
                onClick={handleButtonClick}
                />
            </div>

            <div>
                <h1>{title}</h1>
            </div>
        </div>
    )
}

export default Search;