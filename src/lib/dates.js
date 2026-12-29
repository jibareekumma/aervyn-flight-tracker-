export const addDays = function (days) {
    const date = new Date()
    date.setDate(date.getDate() + days)
    return date.toLocaleDateString("en-CA")
}
