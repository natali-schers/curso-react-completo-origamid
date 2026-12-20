import {UserContext} from "../context/UserContext";
import React from "react";

// Aula useContext 1
const UseContextClass = () => {
    const user = React.useContext(UserContext);

    console.log(user);

    return (
        <p>{user.name}</p>
    );
};

export default UseContextClass;
