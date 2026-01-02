'use client'
import { useState, useEffect } from 'react'
import axios from "axios"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()
  const [isLogin, setIsLogin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const response = await axios.get("/login-check")
        setIsLogin(response.data?.isLoggedIn ?? false)
      } catch (error) {
        setIsLogin(false)
      }
      setLoading(false)
    }
    checkLogin()
  }, [])

  useEffect(() => {
    if (!loading) {
      if (!isLogin) {
        console.log("Login Not Complete")
        router.push("/login")
      } else {
        console.log("Login Complete")
        router.push("/admin")
      }
    }
  }, [loading, isLogin, router])

  if (loading) {
    return <div>Loading...</div>
  }

  return null

}
