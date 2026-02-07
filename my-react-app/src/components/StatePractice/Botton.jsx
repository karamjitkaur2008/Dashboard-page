import React from "react";

const Button = React.memo (({ count, onClick, label }) => {
  console.log(`Rendering ${label} Button`);
  return (
    <button onClick={onClick} style={{ margin: "10px", padding: "10px 20px" }}>
      {label}: {count}
    </button>
  );
});

export default Button;
