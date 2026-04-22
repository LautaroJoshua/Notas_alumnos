/*
1. Se quiere agregar los apellidos de:
- Abellaneda                nota: 7                     inasistencia: 2
- Briseño                   nota: 9                     inasistencia: 9
- Cordoba                   nota: 6                     inasistencia: 3
- Geronimo                  nota: 2                     inasistencia: 9

2. Se quiere saber el  promedio de notas total de cada alumno:
3. Saber si cada alumno aprueba con 7 o mas, y queda libre si tiene mas de 6 inasistencias:
4. Ingresar los datos de cada alumno desde promp (permite desde la consola el ingreso de las notas, despues de ingresar a todos los alumnos que ingresemos la nota) 

NOMBRE DE ALUMNOS:

1.  Albarracin:            notas:9                     Inasistencia: 10 
2.  Amado:                 notas: 1                    Inasistencia: 9
3.  Ascara:                notas: 8                    Inasistencia: 8
4.  Banegas:               notas :2                    Inasistencia: 7
5.  Bascari:               notas: 9                    Inasistencia: 6
6.  Bravo:                 notas: 3                    Inasistencia: 5
7.  Calderon:              notas: 7                    Inasistencia: 4
8.  Carrizo:               notas: 4                    Inasistencia: 3
9.  Chasarreta:            notas: 6                    Inasistencia: 2
10. Diarte:                notas: 8                    Inasistencia: 1
11. Diaz:                  notas: 9                    Inasistencia: 9
12. Diez:                  nota: 10                    Inasistencia: 10
*/


let alumnos = [
    {nombre: "Albarracin", nota: 9, inasistencia: 10},
    {nombre: "Amado", nota: 1, inasistencia: 9},
    {nombre: "Ascara", nota: 8, inasistencia: 8},
    {nombre: "Banegas", nota: 2, inasistencia: 7},
    {nombre: "Bascari", nota: 9, inasistencia: 6},
    {nombre: "Bravo", nota: 3, inasistencia: 5},
    {nombre: "Calderon", nota: 7, inasistencia: 4},
    {nombre: "Carrizo", nota: 4, inasistencia: 3},
    {nombre: "Chasarreta", nota: 6, inasistencia: 2},
    {nombre: "Diarte", nota: 8, inasistencia: 1},
    {nombre: "Diaz", nota: 9, inasistencia: 9},
    {nombre: "Diez", nota: 10, inasistencia: 10}
];

let cantidadAlumnos = parseInt(prompt("Ingrese la cantidad de alumnos que quiere agregar:"));
for (let i = 0; i < cantidadAlumnos; i++) {
    let nombre = prompt("Nombre: ");
    let nota = parseInt(prompt("Notas: "));
    let inasistencia = parseInt(prompt("Inasistencia: "));
    alumnos.push({nombre, nota, inasistencia});
}

alumnos.forEach(alumno => {
    let estadoNotas = alumno.nota >= 7 ? "Aprobado" : "Desaprobado";
    let estadoInasistencia = alumno.inasistencia > 6 ? "Libre" : "Regular";
    console.log(
        `Nombre: ${alumno.nombre} | Nota: ${alumno.nota} | Inasistencias: ${alumno.inasistencia} | ${estadoNotas} | ${estadoInasistencia}`
    );
});

let suma = 0;
alumnos.forEach(alumno => {
    suma += alumno.nota;
});

let promedio = suma / alumnos.length; // "length" loguitud del vector "alumnos"

console.log("Se muestras la suma:", suma);
console.log("Promedio de notas:", promedio);