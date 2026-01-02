import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function GET(request) {
  const adminCookie = (await cookies()).get("icefactoryadmin")

  if (adminCookie && adminCookie.value === process.env.SESSIONCOOKIEVALUE) {
    return NextResponse.json({ isLoggedIn: true })
  } else {
    return NextResponse.json({ isLoggedIn: false })
  }
}