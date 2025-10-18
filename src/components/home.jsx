import { useState, useEffect } from "react";
import StudentCard from "./studentCard.jsx";
import StudentForm from "./studentForm.jsx";
import {fetchStudents, createStudent, updateStudent, deleteStudent} from "../lib/api";

export default function home() {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect (()=>{
        (async()=>{
            try {
                setLoading(true);
                const data = await fetchStudents();
                setStudents(data);
            } catch (err) {
                setError(err.messsage);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    async function handleAdd(student) {
        const created = await createStudent(student);
        setStudents( s=> [...s, created] );
        console.log("Created student:", created);
    };

    async function handleEdit(st) {
        try {
            const updated = await updateStudent(st._id, st);
            setStudents(prev=> prev.map(x=> x._id === st._id?updated:x))
            console.log("Updated student:", updated);
        } catch (err) {
            console.error("Update failed:", err);
            setError(err.message || "Update failed");
        }
    };

    async function handleDelete(id) {
        // snapshot
        const prev = students;
        // optimistic removal
        setStudents(s => s.filter(st => st._id !== id));

        try {
            await deleteStudent(id);
            console.log("Deleted student with id:", id);
        } catch (err) {
            // rollback on failure
            setStudents(prev);
            console.error("Delete failed:", err);
        }
    };

    return (
        <main>
            <StudentForm onSubmit={handleAdd}/>
            {loading&& <p>Loading...</p>}
            {error && <p className="text-red-600">Error: {error}</p>}
            {students.map( st=> (
                <StudentCard 
                    key={st._id}
                    student={st}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            ))}
        </main>
    )

}