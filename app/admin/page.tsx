'use client'
import { useState, useEffect } from 'react'
import axios from "axios"
import { useRouter } from "next/navigation"

export default function AdminPage() {
  const router = useRouter()
  const [isLogin, setIsLogin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const response = await axios.get("/login-check")
        setIsLogin(response.data?.isLoggedIn ?? false)
      } catch (error) {
        console.error("Error checking login:", error)
        setIsLogin(false)
      }
      setLoading(false)
    }

    checkLogin()
  }, [])

  useEffect(() => {
    if (!loading && !isLogin) {
      console.log("Login Not Complete, redirecting to login")
      router.push("/login")
    }
  }, [loading, isLogin, router])

  if (loading) {
    return <div>Loading...</div>
  }

  if (!isLogin) {
    return null
  }

  return (
    <h1>Hello</h1>
  )
}