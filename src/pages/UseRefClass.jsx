import React from "react";

// Aula useRef
const UseRefClass = () => {
    const [comments, setComments] = React.useState([]);
    const [input, setInput] = React.useState('');
    const inputElement = React.useRef();

    function handleClick () {
        if (input !== null && input !== '') {
            setComments([...comments, input])
            setInput('')
            inputElement.current.focus();
        }
    }

    return (
        <div>
            <ul>
                {comments.map((comment, index) => (
                    <li key={index}>{comment}</li>
                ))}
            </ul>

            <input type="text" value={input} onChange={({target}) => setInput(target.value)} ref={inputElement}/>

            <button onClick={handleClick}>Comentar</button>
        </div>
    );
};

export default UseRefClass;
