import React from 'react'
import UseFetch from './UseFetch';

const Users = () => {
    const{ data,error ,loading} = UseFetch("https://jsonplaceholder.typicode.com/users");
    console.log(data);
    if (loading) return <p>loading....</p>;
    if(error) return <p>error occured</p>
  return (
    <div>
      <h2>Users List</h2>
      {data.map((users) =>(
        <p key = {users.id}>{users.name} - {users.username}</p>

      ))}
    </div>
  )
}

export default Users
