import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)

const mapAuthUser = (authUser, profile = null) => {
  if (!authUser) return null
  const meta = authUser.user_metadata || {}
  return {
    id: authUser.id,
    email: profile?.email || authUser.email || '',
    name: profile?.name || meta.name || authUser.email?.split('@')[0] || 'Contributor',
    role: profile?.role || meta.role || 'talent',
    domain: profile?.domain || meta.domain || 'Software Engineering & SWE Eval',
    level: profile?.level || meta.level || 'Senior / Staff',
    availability: profile?.availability || meta.availability || '20–30 hrs/week',
    profileUrl: profile?.profile_url || meta.profile_url || '',
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Always verify the JWT directly with the Supabase Auth server via getUser()
  // so deleted/revoked accounts can never reuse a cached localStorage session.
  const verifyAndLoadUser = async () => {
    const {
      data: { user: verifiedUser },
      error,
    } = await supabase.auth.getUser()

    if (error || !verifiedUser) {
      await supabase.auth.signOut({ scope: 'local' })
      setUser(null)
      setLoading(false)
      return null
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', verifiedUser.id)
      .maybeSingle()

    // No profile row means the account was removed by an admin: block access entirely.
    if (!profile) {
      await supabase.auth.signOut({ scope: 'local' })
      setUser(null)
      setLoading(false)
      return { restricted: true }
    }

    if (profile.account_status && profile.account_status !== 'active') {
      await supabase.auth.signOut({ scope: 'local' })
      setUser(null)
      setLoading(false)
      return { restricted: true }
    }

    const mapped = mapAuthUser(verifiedUser, profile)
    setUser(mapped)
    setLoading(false)
    return mapped
  }

  useEffect(() => {
    let mounted = true

    verifyAndLoadUser()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return
      if (event === 'SIGNED_OUT' || !session) {
        setUser(null)
        setLoading(false)
        return
      }
      verifyAndLoadUser()
    })

    const handleFocus = () => {
      verifyAndLoadUser()
    }
    window.addEventListener('focus', handleFocus)

    return () => {
      mounted = false
      subscription.unsubscribe()
      window.removeEventListener('focus', handleFocus)
    }
  }, [])

  const signUpTalent = async ({ name, email, password, domain, level, availability, profileUrl }) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role: 'talent',
          domain,
          level,
          availability,
          profile_url: profileUrl || '',
        },
      },
    })
    if (error) {
      const msg = error.message?.toLowerCase() || ''
      if (msg.includes('already registered') || msg.includes('already exists')) {
        return {
          error: {
            message: 'An account with this email already exists. Please sign in or reset your password.',
          },
        }
      }
      return { error }
    }
    if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      return {
        error: {
          message: 'An account with this email already exists. Please sign in or reset your password.',
        },
      }
    }
    if (data.session?.user) {
      await verifyAndLoadUser()
    }
    return {
      data,
      needsEmailConfirmation: !data.session,
    }
  }

  const signInTalent = async ({ email, password }) => {
    // Clear any stale local session before authenticating with Supabase Auth server
    await supabase.auth.signOut({ scope: 'local' })

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) return { error }

    const verified = await verifyAndLoadUser()
    if (verified?.restricted) {
      return {
        error: {
          message:
            'This profile has been restricted and queued for deletion. Contact support if you need assistance.',
        },
      }
    }
    if (!verified) {
      return { error: { message: 'Account session could not be verified. Please try again.' } }
    }
    return { data }
  }

  const signInWithOAuth = async (provider) => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/mashlabs`,
      },
    })
    return { data, error }
  }

  const resetPassword = async (email) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })
    return { data, error }
  }

  const updatePassword = async (newPassword) => {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    })
    return { data, error }
  }

  const logout = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  const requestProfileDeletion = async () => {
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser()
    if (!currentUser) return { error: { message: 'Not authenticated.' } }

    const { error } = await supabase
      .from('profiles')
      .update({
        account_status: 'deletion_requested',
        deletion_requested_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq('id', currentUser.id)

    if (error) return { error }
    await supabase.auth.signOut()
    setUser(null)
    return { error: null }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signUpTalent,
        signInTalent,
        signInWithOAuth,
        resetPassword,
        updatePassword,
        logout,
        requestProfileDeletion,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
