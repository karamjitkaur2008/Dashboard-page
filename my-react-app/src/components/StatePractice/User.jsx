import React, { useState, useEffect } from "react";

const User = () => {
    const [user, setUser] = useState([]);

    useEffect(() => {
        fetch("https://dummyjson.com/users?delay=1000")
            .then((res) => res.json())
            .then((data) => setUser(data.users));
    }, []);

    return (
        <div>
            <h2>User List</h2>
            {user.map((user) => (
                <p key={user.id}>{user.firstName} {user.lastName}</p>
            ))}
        </div>
    );
};

export default User;
