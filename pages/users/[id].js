import {useRouter} from "next/router";
import s from '../../styles/User.module.scss'
import MainContainer from "../../components/MainContainer";

export default function ({data}) {

    const {query} = useRouter()
    console.log(data)
    return (
        <MainContainer title={`П.${query.id}`}>
            <div className={s.user}>
                <h1>
                    Пользователь c id: {query.id}
                </h1>
                <div>Эмейл пользователя: {data.email}</div>
            </div>
        </MainContainer>
    )
}

export async function getServerSideProps({params}) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`)
    let data = []
    if (response.ok) {
        data = await response.json()
    }

    return {
        props: {data: data}
    }
}