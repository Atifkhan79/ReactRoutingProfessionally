import React from 'react'
import { useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    // optimization api calls with loader  fastly worked
    const data = useLoaderData();



    /* const [data, setData] = React.useState([]);

    useEffect(() => {
        fetch('https://github.com/Atifkhan79')
        .then((response)=>{
            return response.json();
        }).then((data)=>{
            console.log(data);
            setData(data);
        })
    }, []) */

    return (
        <div className='text-3xl p-4 bg-amber-200 text-center'>Github Followers : {data.length}
        {/* <img src={data.avatar_url} alt="Git picture" width={300} /> */}
         </div>
    )        
}

export default Github


export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/Atifkhan79/followers');
    return response.json();
}

