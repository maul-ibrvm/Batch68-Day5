interface Student {
    name: string;
    class: string;
    score: number;
}

// Bagian 1: Data siswa

const students: Student[] = [
    { name: "85", class: "Memasak", score: 78 },
    { name: "Donald Trump", class: "Bisnis", score: 85 },
    { name: "Benyamin Netanyahu", class: "Politik", score: 92 },
    { name: "John F Kennedy", class: "Politik", score: 74 },
    { name: "Vladimir Putin", class: "Politik", score: 88 },
    { name: "Muhammad Maulana Ibrahim", class: "Teknik Informatika", score: 95 },
    { name: "Prabowo Subianto", class: "Pertahanan", score: 67 },
    { name: "Joko Widodo", class: "Teknik Kayu", score: 81 },
    { name: "Johran Mamdani", class: "Ekonomi", score: 90 },
    { name: "Jokola Nichola", class: "Kelistrikan", score: 76 }
];

// Bagian 2: Mengambil elemen HTML

const searchInput = document.getElementById("searchInput") as HTMLInputElement;
const tableBody = document.getElementById("studentTableBody") as HTMLTableSectionElement;
const studentCount = document.getElementById("studentCount") as HTMLElement;
const averageScore = document.getElementById("averageScore") as HTMLElement;

// Bagian 3: Function untuk menampilkan data

function renderStudents(studentData: Student[]): void {

    const tableRows: string[] = studentData.map(function (
        student: Student,
        index: number
    ): string {

        let colorClass: string = "";

        if (student.score >= 91) {
            colorClass = "table-success";
        } else if (student.score >= 80) {
            colorClass = "table-primary";
        } else if (student.score >= 70) {
            colorClass = "table-warning";
        } else {
            colorClass = "table-danger";
        }

        return `
            <tr class="${colorClass}">
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.class}</td>
                <td>${student.score}</td>
            </tr>
        `;
    });

    tableBody.innerHTML = tableRows.join("");

    if (studentData.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="4" class="empty-message">
                    Data siswa tidak ditemukan.
                </td>
            </tr>
        `;
    }

    const totalScore: number = studentData.reduce(
        function (total: number, student: Student): number {
            return total + student.score;
        },
        0
    );

    const average: number =
        studentData.length > 0
            ? totalScore / studentData.length
            : 0;

    studentCount.textContent = studentData.length.toString();
    averageScore.textContent = average.toFixed(2);
}

// Bagian 4: Event pencarian

searchInput.addEventListener("input", function (): void {

    const keyword: string = searchInput.value
        .toLowerCase()
        .trim();

    const filteredStudents: Student[] = students.filter(
        function (student: Student): boolean {
            return student.name
                .toLowerCase()
                .includes(keyword);
        }
    );

    renderStudents(filteredStudents);
});

// Tampilkan data pertama kali

renderStudents(students);