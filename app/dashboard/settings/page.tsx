"use client"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { createClient } from '@/utils/supabase/component'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { useUser } from "@/contexts/user-context"

// ✅ Validation Schemas
const profileSchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name is too long"),
  email: z.string().email("Invalid email address"),
})

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
})

type ProfileFormData = z.infer<typeof profileSchema>
type PasswordFormData = z.infer<typeof passwordSchema>

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const supabase = createClient()
  const { refreshUser } = useUser()

  // --- Forms ---
  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    formState: { errors: profileErrors, isSubmitting: isProfileSubmitting },
    setValue: setProfileValue,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", email: "" },
  })

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    formState: { errors: passwordErrors, isSubmitting: isPasswordSubmitting },
    reset: resetPasswordForm,
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "" },
  })

  // Prevent hydration mismatch
  useEffect(() => setMounted(true), [])

  // Load user info
  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user: authUser },
        error,
      } = await supabase.auth.getUser()

      if (authUser) {
        setProfileValue("email", authUser.email || "")
        setProfileValue("name", authUser.user_metadata?.name || "")
      } else if (error) {
        toast.error("Failed to load user data.")
      }
    }
    fetchUser()
  }, [supabase, setProfileValue])

  // --- Save profile changes ---
  const onProfileSubmit = async (data: ProfileFormData) => {
    const { error } = await supabase.auth.updateUser({
      data: { name: data.name },
    })

    if (error) {
      toast.error(error.message || "Failed to update profile.")
    } else {
      toast.success("Profile updated successfully!")
      await refreshUser()
    }
  }

  // --- Change password ---
  const onPasswordSubmit = async (data: PasswordFormData) => {
    const { error } = await supabase.auth.updateUser({
      password: data.newPassword,
    })

    if (error) {
      toast.error(error.message || "Failed to change password.")
    } else {
      toast.success("Password changed successfully!")
      resetPasswordForm()
    }
  }

  if (!mounted) return null

  return (
    <div className="mt-6 space-y-6">
      {/* ===== Appearance ===== */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label>Theme</Label>
            <p className="text-sm text-muted-foreground mb-4">
              Select your preferred theme
            </p>
            <div className="flex gap-4">
              {[
                { label: "Light", value: "light" },
                { label: "Dark", value: "dark" },
                { label: "System", value: "system" },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setTheme(option.value)
                    toast.success(`Theme set to ${option.label}`)
                  }}
                  className={`relative group rounded-lg border transition-colors w-40 h-28 flex flex-col items-center justify-end p-4 text-left outline-none focus:ring-2 focus:ring-primary/50
                    ${
                      theme === option.value
                        ? "border-primary ring-2 ring-primary/50"
                        : "border-muted bg-muted/50 hover:border-primary/50"
                    }`}
                >
                  <div className="absolute top-3 right-3">
                    {theme === option.value && (
                      <span className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center bg-background">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                      </span>
                    )}
                  </div>
                  <div className="flex-1 w-full flex items-center justify-center">
                    {option.value === "light" ? (
                      <div className="w-16 h-8 rounded bg-white border border-gray-200 shadow-inner flex items-center justify-center">
                        <span className="w-4 h-4 bg-gray-200 rounded mr-1"></span>
                        <span className="w-4 h-4 bg-gray-300 rounded"></span>
                      </div>
                    ) : option.value === "dark" ? (
                      <div className="w-16 h-8 rounded bg-zinc-900 border border-zinc-700 shadow-inner flex items-center justify-center">
                        <span className="w-4 h-4 bg-zinc-700 rounded mr-1"></span>
                        <span className="w-4 h-4 bg-zinc-800 rounded"></span>
                      </div>
                    ) : (
                      <div className="w-16 h-8 rounded border border-gray-300 dark:border-zinc-700 shadow-inner flex items-center justify-center bg-gradient-to-r from-white to-zinc-900">
                        <span className="text-xs font-medium">Auto</span>
                      </div>
                    )}
                  </div>
                  <span className="mt-3 text-sm font-medium">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ===== Profile Settings ===== */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              {...registerProfile("name")}
              placeholder="Enter your name"
            />
            {profileErrors.name && (
              <p className="text-sm text-destructive">
                {profileErrors.name.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              {...registerProfile("email")}
              disabled
              className="opacity-70 cursor-not-allowed"
            />
            <p className="text-xs text-muted-foreground">
              Email cannot be changed.
            </p>
          </div>

          <Button
            onClick={handleSubmitProfile(onProfileSubmit)}
            disabled={isProfileSubmitting}
          >
            {isProfileSubmitting ? "Saving..." : "Save Changes"}
          </Button>
        </CardContent>
      </Card>

      {/* ===== Password Settings ===== */}
      <Card>
        <CardHeader>
          <CardTitle>Password Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current-password">Current Password</Label>
            <Input
              id="current-password"
              type="password"
              {...registerPassword("currentPassword")}
              placeholder="Enter current password"
            />
            {passwordErrors.currentPassword && (
              <p className="text-sm text-destructive">
                {passwordErrors.currentPassword.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="new-password">New Password</Label>
            <Input
              id="new-password"
              type="password"
              {...registerPassword("newPassword")}
              placeholder="Enter new password"
            />
            {passwordErrors.newPassword && (
              <p className="text-sm text-destructive">
                {passwordErrors.newPassword.message}
              </p>
            )}
          </div>

          <Button
            onClick={handleSubmitPassword(onPasswordSubmit)}
            disabled={isPasswordSubmitting}
          >
            {isPasswordSubmitting ? "Changing..." : "Change Password"}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
