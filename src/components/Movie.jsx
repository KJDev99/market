import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { IoSearch } from 'react-icons/io5'
import { HashLoader } from 'react-spinners'

export default function Movie() {

    const [data, setData] = useState()
    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState('panda')

    const getData = async function () {
        setLoading(true)
        try {
            const res = await axios.get(`https://www.omdbapi.com/?apikey=8df60ba5&s=${search}`)
            console.log(res.data.Search);
            setData(res.data.Search)
        } catch (e) {
            console.log(e);
        } finally {
            setLoading(false)
        }
    }

    const Search = function () {
        getData()
    }

    useEffect(() => {
        getData()
        // console.log(search);
    }, [])

    if (loading) {
        return <div className='fixed h-screen w-full bg-[#3f3e3ebe] z-[30] top-0 left-0 flex items-center justify-center'>
            <HashLoader
                color="#ffffff"
                size={60}
            />
        </div>
    }

    return (
        <section className="text-gray-600 body-font">
            <div className="container px-5 py-12 mx-auto">

                <div className='flex mb-3 justify-center'>
                    <input value={search} onChange={(e) => setSearch(e.target.value)} type='text' placeholder='text' className='border w-md px-2 h-10 rounded-l border-[#922a2a] outline-none' />
                    <button className='h-10 px-4 rounded-r bg-[#922a2a] text-white' onClick={Search}>
                        <IoSearch />
                    </button>
                </div>

                <div className="flex flex-wrap -m-4">

                    {
                        data && data.map((item) => {
                            return <div key={item.imdbID} className="p-4 md:w-1/4">
                                <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
                                    <img className="lg:h-80 w-full object-fill object-center" src={item.Poster == 'N/A' ? 'https://dummyimage.com/720x600' : item.Poster} alt="blog" />
                                    <div className="p-6">
                                        <div className='flex justify-between'>
                                            <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">{item.Type}</h2>
                                            <h2 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">{item.Year}</h2>
                                        </div>
                                        <h1 className="title-font text-lg font-medium text-gray-900 mb-3">{item.Title}</h1>
                                    </div>
                                </div>
                            </div>
                        })
                    }

                </div>
            </div>
        </section>
    )
}
