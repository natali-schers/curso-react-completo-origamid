import React from "react";

// Aula useMemo e useCallback
const UseMemoClass = () => {
  const [count, setCount] = React.useState(0);

  const value = React.useMemo(() => {
    const localItem = window.localStorage.getItem('product');

    console.log('Aconteceu o memo');

    return localItem;
  }, []);

  console.log(value);

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
};

export default UseMemoClass;
