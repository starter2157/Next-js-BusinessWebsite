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
    return (
    <div className='w-screen h-screen flex justify-center items-center'>
      Loading...
    </div>
  )}

  if (!isLogin) {
    return null
  }

  return (
    <div className="bg-linear-to-t from-amber-100 to-blue-300 relative h-screen w-screen">
      <div className='flex justify-between items-end px-20 py-10'>
        <a href="#" className='font-[Rubik] text-4xl font-bold'>Dee-Ice</a>
        <div id="Gap" className='flex text-lg font-normal gap-x-[30px]'>
          <a href="#">สินค้า</a>
          <a href="#">ลูกน้อง</a>
          <a href="#">ร้านค้า</a>
          <a href="#">รายรับรายจ่าย</a>
        </div>
      </div>
      <div className='my-[80px] relative flex flex-col justify-center items-center'>
        <h1 className='font-medium text-5xl mb-10'>ระบบบัญชีโรงงานน้ำแข็งปะทิว</h1>
        <div className='flex gap-[20px]'>
          <button className='font-bold bg-black text-white py-3 px-4 rounded-3xl text-lg'>เพิ่มค่าใช้จ่าย</button>
          <button className='font-bold bg-black text-white py-3 px-4 rounded-3xl text-lg'>เพิ่มรายรับ</button>
        </div>
      </div>
      <div>
        
      </div>
    </div>
  )
}