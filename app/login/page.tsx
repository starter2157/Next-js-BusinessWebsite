'use client'
import React, { useState, useEffect } from 'react'
import axios from "axios"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const loginTest = await axios.post("/login-action", { username, password })

    if (loginTest.data.message == "Success") {
      setError(false)
      router.push("/admin")
      router.refresh()
    } else {
      setUsername("")
      setPassword("")
      setError(true)
    }
  };

  return (
    <div className="bg-gradient-to-tr from-emerald-200 to-sky-800 relative h-screen w-screen">
      <img
        className="absolute inset-0 w-full h-full object-cover mix-blend-multiply filter brightness-50"
        alt="Main Background Image"
        src="/images/Factory.jpg"
      />

      <div className="absolute inset-0 flex flex-col justify-center items-center max-w-xl mx-auto text-center">
        <h1 className="space-y-8 font-black italic text-white text-3xl sm:text-5xl md:text-9xl md:leading-tight">
          <span className="text-sky-300">Dee</span>-Ice
        </h1>
        <p className="font-normal text-white text-base md:text-lg lg:text-xl">
          Pathio Chumphon Ice Factory
        </p>
        <p className="font-normal text-white text-base md:text-lg lg:text-xl">
          105/6 Chumko, Pathio, Chumphon Thailand
        </p>
        <p className="font-normal text-white text-base md:text-lg lg:text-xl">
          Tel: 077-591-616
        </p>
        <form onSubmit={handleSubmit}>
          <input
            id="username"
            className={`focus bg-white block mx-auto py-1 px-3 my-4 rounded-xl placeholder:text-sm text-sm ${error ? 'border-1 border-red-500 placeholder:text-red-500' : ''}`}
            placeholder={`${error ? 'Please enter new username' : 'Username'}`}
            value={username}
            onChange={(e) => setUsername(e.target.value)} />
          <input
            id="password"
            className={`bg-white block mx-auto py-1 px-3 my-4 rounded-xl placeholder:text-sm text-sm ${error ? 'border-1 border-red-500 placeholder:text-red-500' : ''}`}
            placeholder={`${error ? 'Please enter new password' : 'Password'}`}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" className="block mx-auto font-bold bg-sky-500 py-1 px-4 py-1 cursor-pointer hover:bg-sky-700 text-white rounded-xl">
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}
