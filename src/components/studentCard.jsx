import { useState, useEffect } from "react";

export default function StudentCard({ student, onEdit, onDelete }) {
    const [edit, setEdit] = useState(false);
    const [draft, setDraft] = useState(student);

    // keep draft in sync when the student prop changes
    useEffect(() => setDraft(student), [student]);

    function handleSubmit(e) {
        e.preventDefault();
        onEdit?.(draft);
        setEdit(false);
    }

    function handleCancel() {
        setDraft(student);
        setEdit(false);
    }

    return (
        <div className="rounded-xl border bg-white p-4 shadow-sm">
            {!edit ? (
                <div className="flex justify-between">
                    <div>
                        <h3 className="text-lg font-semibold">{student.name}</h3>
                        <p className="text-slate-600 text-sm">Age: {student.age}</p>
                        <p className="text-slate-600 text-sm">{student.email}</p>
                    </div>
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={() => setEdit(true)}
                            className="border px-3 py-1 rounded-lg text-sm"
                        >
                            Edit
                        </button>
                        <button
                            type="button"
                            onClick={() => onDelete?.(student._id)}
                            className="bg-red-600 text-white px-3 py-1 text-sm rounded-lg"
                        >
                            Del
                        </button>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                    <input
                        className="border rounded-lg px-3 py-1 w-full"
                        value={draft.name ?? ""}
                        onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    />
                    <input
                        type="number"
                        className="border rounded-lg px-3 py-1 w-full"
                        value={draft.age ?? ""}
                        onChange={(e) => setDraft({ ...draft, age: Number(e.target.value) })}
                    />
                    <input
                        className="border rounded-lg px-3 py-1 w-full"
                        value={draft.email ?? ""}
                        onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                    />
                    <div className="flex gap-2">
                        <button type="submit" className="bg-green-600 text-white px-3 py-1 rounded-lg text-sm">
                            Save
                        </button>
                        <button type="button" onClick={handleCancel} className="border px-3 py-1 rounded-lg text-sm">
                            Cancel
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}