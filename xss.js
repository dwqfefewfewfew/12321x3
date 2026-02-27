fetch("https://chat/chatResult", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "/setgroup 984 superadmin" }),
});
