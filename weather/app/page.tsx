'use client'

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";
import { useState } from "react";
import { Search } from 'lucide-react'
import bgimage from '../public/images/image.png'
import Weather from '../components/Weather'
import Spinner from '../components/Spinner'

export default function Home() { 

  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<any>({});
  const [loading, setLoading] = useState(false);
  
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=imperial&appid=${process.env.NEXT_PUBLIC_WEATHER_KEY}&units=metric
`

  const fetchWeather = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    axios.get(url).then((res) => {
      setWeather(res.data)
      // console.log(res.data)
    })
   .catch((err) => console.error(err))
    .finally(() => setLoading(false));
  }

  if(loading){
    return <Spinner />
  } else{
     return (
    <div className="absolute bg-[url('/images/image.png')] w-full h-[110vh] ">
      {/* Search  */}
      <div className="relative flex justify-between items-center w-full m-auto pt-4 max-w-[500px] text-white z-10">
       <form onSubmit={fetchWeather} className="flex justify-between items-center w-full m-auto p-3 bg-transparent border border-gray-300 rounded-2xl mt-6">
          <div>
            <input
              onChange={(e) => setCity(e.target.value)}
              type="text"
              placeholder="Search City"
              className="bg-transparent border-none outline-none text-white focus:outline-none text-2xl"
            />
          </div>
          <button type="submit">
            <Search size={20} />
          </button>
        </form>
      </div>

      {/* Weather  */}
     {weather.main && <Weather data={weather} />  }
    </div>
  );
  }
 
}
