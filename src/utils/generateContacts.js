export function generateContacts(count = 10000) {
    const names = ["Luffy", "Sanji", "Zoro", "Nami", "Ussop", "Chopper", "Robin", "Franky", "Brook"];
    const cities = ["Chennai", "Bangalore", "Hyderabad", "Mumbai", "Delhi", "Pune", "Kochi", "Mohali"];

    return Array.from({ length: count }, (_, i) => ({
        id: i+1,
        name: `${names[Math.floor(Math.random() * names.length)]} ${String.fromCharCode(65 + (i % 26))}`,
        email: `user${i}@mail.com`,
        city: cities[Math.floor(Math.random() * cities.length)]
    }))
}