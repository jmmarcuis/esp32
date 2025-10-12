"use client"
import { createContext, useContext, useEffect, useState, ReactNode } from "react"
import { createClient } from '@/utils/supabase/component'

interface UserContextType {
  user: {
    name: string
    email: string
  }
  loading: boolean
  refreshUser: () => Promise<void>
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<{ name: string; email: string }>({
    name: "Loading...",
    email: "Loading...",
  })
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchUser = async () => {
    setLoading(true)
    const { data, error } = await supabase.auth.getUser()
    if (data?.user) {
      const name = data.user.user_metadata?.name || "User"
      const email = data.user.email || "No email"
      setUser({ name, email })
    } else if (error) {
      console.error("Error fetching user:", error)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchUser()
  }, [])

  return (
    <UserContext.Provider value={{ user, loading, refreshUser: fetchUser }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}