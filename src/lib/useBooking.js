import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { useAuth } from "../context/AuthContext"
import { apiRequest } from "./api"

export const useBooking = function () {

    const { user } = useAuth()
    const navigate = useNavigate()
    const [busy, setBusy] = useState(false)

    const book = async function (offer, roomId) {
        if (!user) return navigate("/login")
        if (!offer?.offerToken) return window.alert("Please search again to book this.")
        if (busy || !window.confirm("Confirm this booking?")) return

        setBusy(true)

        try {
            await apiRequest("/api/bookings/", {
                method: "POST",
                body: { offer_token: offer.offerToken, room_id: roomId ? String(roomId) : undefined },
            })
            document.body.style.overflow = ""
            navigate("/bookings")
        } catch (error) {
            window.alert(error.message)
        } finally {
            setBusy(false)
        }
    }

    return { book, busy }
}
