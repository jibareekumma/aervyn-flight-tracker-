

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8000").replace(/\/$/, "")

const ACCESS_KEY = "access_token"
const REFRESH_KEY = "refresh_token"

const FALLBACK_MESSAGE = "Something went wrong. Please try again."
const NETWORK_MESSAGE = "Cannot reach the server. Check your connection and try again."

export const tokenStore = {
    getAccess: function () {
        return localStorage.getItem(ACCESS_KEY)
    },
    getRefresh: function () {
        return localStorage.getItem(REFRESH_KEY)
    },
    set: function (access, refresh) {
        if (access) localStorage.setItem(ACCESS_KEY, access)
        if (refresh) localStorage.setItem(REFRESH_KEY, refresh)
    },
    clear: function () {
        localStorage.removeItem(ACCESS_KEY)
        localStorage.removeItem(REFRESH_KEY)
    },
}

const readMessage = function (data) {
    if (!data) return FALLBACK_MESSAGE
    if (typeof data === "string") return data
    if (data.detail) return data.detail
    const first = Object.values(data)[0]
    if (Array.isArray(first) && first.length) return String(first[0])
    if (typeof first === "string") return first
    return FALLBACK_MESSAGE
}

const refreshAccess = async function () {
    const refresh = tokenStore.getRefresh()
    if (!refresh) return false

    try {
        const response = await fetch(`${API_URL}/api/auth/token/refresh/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refresh }),
        })

        if (!response.ok) {
            tokenStore.clear()
            return false
        }

        const data = await response.json()
        tokenStore.set(data.access, data.refresh || refresh)
        return true
    } catch {
        return false
    }
}

export const apiRequest = async function (path, options = {}) {
    const { method = "GET", body, auth = true } = options

    const send = function () {
        const headers = { "Content-Type": "application/json" }
        const access = tokenStore.getAccess()
        if (auth && access) headers.Authorization = `Bearer ${access}`

        return fetch(`${API_URL}${path}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        })
    }

    let response

    try {
        response = await send()
    } catch {
        throw new Error(NETWORK_MESSAGE)
    }

    if (response.status === 401 && auth) {
        const refreshed = await refreshAccess()
        if (refreshed) {
            try {
                response = await send()
            } catch {
                throw new Error(NETWORK_MESSAGE)
            }
        }
    }

    let data = null

    try {
        data = await response.json()
    } catch {
        data = null
    }

    if (!response.ok) throw new Error(readMessage(data))

    return data
}