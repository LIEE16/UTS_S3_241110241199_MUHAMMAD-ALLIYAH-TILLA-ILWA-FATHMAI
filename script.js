let dataMahasiswaArray = [];

document.getElementById('dataForm').addEventListener('submit', function(event) {
    event.preventDefault(); 
    
    const nama = document.getElementById('nama').value;
    const nim = document.getElementById('nim').value;
    const semester = document.getElementById('semester').value;
    const prodi = document.getElementById('prodi').value;
    const email = document.getElementById('email').value;

    const mahasiswaBaru = {
        no: dataMahasiswaArray.length + 1,
        namaLengkap: nama,
        nim: nim,
        semester: semester,
        programStudi: prodi,
        email: email
    };
    
    dataMahasiswaArray.push(mahasiswaBaru);
    
    tampilkanDataDiConsole();
    
    
    document.getElementById('dataForm').reset();
    
    updateTabelHTML();
});


function tampilkanDataDiConsole() {
    console.clear();
    console.log("--- Data Mahasiswa (Tersimpan di Array) ---");
    console.log(dataMahasiswaArray);
    
    console.log("\n--- Tabel Mahasiswa (Format Console) ---");
    
    const dataUntukConsoleTable = dataMahasiswaArray.map(mhs => {
        return {
            no: mhs.no,
            nama: mhs.namaLengkap,
            info: `${mhs.programStudi} - Semester ${mhs.semester}`
        };
    });
    
    console.table(dataUntukConsoleTable);
}

function updateTabelHTML() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';
    
    dataMahasiswaArray.forEach(mhs => {
        const barisBaru = tableBody.insertRow();
        
        const selNo = barisBaru.insertCell(0);
        const selNama = barisBaru.insertCell(1);
        const selInfo = barisBaru.insertCell(2);
        
        selNo.textContent = mhs.no;
        selNama.textContent = mhs.namaLengkap;
        
        selInfo.innerHTML = `
            <span style="display: block; margin-bottom: 4px;">${mhs.programStudi}</span>
            <span>Semester ${mhs.semester}</span>
        `;
    });
}