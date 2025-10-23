import A from "./A";
import Head from "next/head";

const MainContainer = ({children,title}) =>{
    return(
        <>
            <Head>
                <meta keywords={'работу хочу'}></meta>
                <title>{title}</title>
            </Head>

            <div className={'navbar'}>
                <A text={'Главная'} href={"/"}/>
                <A text={'Пользователи'} href={"/users"}/>
            </div>

            <div>
                {children}
            </div>
        </>
    )
}

export default MainContainer