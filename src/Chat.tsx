import React from 'react';

// function ParentComponent() {
//   const name = 'John';
//   const age = 30;
//   return <ChildComponent name={name} age={age} />;
// }
function ChildComponent(props) {
  return (
    <div>
      <p>
        dear {props.UserName} youe age is {props.Password}.
      </p>
    </div>
  );
}

export default ChildComponent;
