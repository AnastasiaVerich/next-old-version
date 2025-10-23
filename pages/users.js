import Link from "next/link";
import {useEffect, useState} from "react";
import MainContainer from "../components/MainContainer";

const Users = ({users}) => {


    return (
        <MainContainer title={'Пользователи'}>
            <h1>Список пользователей</h1>
            <ul>
                {users.map(u => (
                    <Link href={`/users/${u.id}`} key={u.id}>
                        <li>{u.name}</li>
                    </Link>

                ))}
            </ul>
        </MainContainer>
    )
}
export default Users

export async function getStaticProps(context) {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    let data = []
    if (response.ok) {
        data = await response.json()
    }

    return {
        props: {users: data}
    }
}