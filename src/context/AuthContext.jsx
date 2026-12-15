

import { createContext, useContext, useEffect, useState } from "react"

import { apiRequest, tokenStore } from "../lib/api"

const AuthContext = createContext(null)

const shapeUser = function (data) {
    if (!data) return null

    return {
        id: data.id,
        email: data.email,
        full_name: data.full_name,
        user_metadata: { full_name: data.full_name },
    }
}

export const AuthProvider = function ({ children }) {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(function () {
        const restoreSession = async function () {
            if (!tokenStore.getAccess() && !tokenStore.getRefresh()) {
                setLoading(false)
                return
            }

            try {
                const data = await apiRequest("/api/auth/me/")
                setUser(shapeUser(data))
            } catch {
                setUser(null)
            } finally {
                setLoading(false)
            }
        }

        restoreSession()
    }, [])

    const register = async function (fullName, email, password) {
        const data = await apiRequest("/api/auth/register/", {
            method: "POST",
            body: { full_name: fullName, email, password },
            auth: false,
        })

        tokenStore.set(data.access, data.refresh)
        setUser(shapeUser(data.user))
    }

    const login = async function (email, password) {
        const data = await apiRequest("/api/auth/login/", {
            method: "POST",
            body: { email, password },
            auth: false,
        })

        tokenStore.set(data.access, data.refresh)
        setUser(shapeUser(data.user))
    }

    const logout = async function () {
        const refresh = tokenStore.getRefresh()

        try {
            if (refresh) {
                await apiRequest("/api/auth/logout/", {
                    method: "POST",
                    body: { refresh },
                    auth: false,
                })
            }
        } catch {
        } finally {
            tokenStore.clear()
            setUser(null)
        }
    }

    return (
        <AuthContext.Provider value={{ user, loading, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = function () {
    return useContext(AuthContext)
}