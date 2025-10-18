const API = import.meta.env.VITE_API_URL

export async function fetchStudents() {
    const res = await fetch(`${API}/api/students`);
    if (!res.ok) {
        throw new Error("Failed to fetch students");
    }
    return await res.json();
}

export async function createStudent(student) {
    const res = await fetch(`${API}/api/students`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(student),
    });
    if (!res.ok) {
        throw new Error("Failed to create student");
    }
    return await res.json();
}

export async function updateStudent(id, student) {
    const res = await fetch(`${API}/api/students/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(student),
    });
    if (!res.ok) {
        throw new Error("Failed to update student");
    }
    return await res.json();
}

export async function deleteStudent(id) {
    const res = await fetch(`${API}/api/students/${id}`, {
        method: "DELETE",
    });
    if (!res.ok) {
        throw new Error("Failed to delete student");
    }
    return await res.json();
}   

