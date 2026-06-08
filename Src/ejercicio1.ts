// INTERFACES 

interface  libro{
    id_libro:string;
    titulo:string;
    autor:string;
    categoria:string;
    subcategoria:String
    disponible:boolean;

}

//  INTERFACE USUARIO 

interface usuario{
    id_usuario:string;
    nombre:string;
    correo:string;
    telefono:string;

}


// INTERFACE PRESTAMOS

interface prestamo{
    id:string;
    libro: libro;
    usuario: usuario;
    fechaPrestamo: Date;
}

class biblioteca{
    private libros:libro[]=[];
    private usuarios:usuario[]=[];
    private prestamos:prestamo[]=[]


    // gestion de libros

    agregarlibro(libro:libro):void{
        this.libros.push(libro);
        console.log("libro encontrado correctamente ");
    }

    eliminarlibro(id_libro:string):void{
        this.libros.filter(
            libros => libros.id_libro !==  id_libro
        );

        console.log("libro eliminado");

    }
    buscarlibro(titulo:string):libro|undefined{
        return this.libros.find (libros => libros.titulo === titulo);

    }

   listarLibros(): libro[] {
    console.log(" Lista de Libros:");
    this.libros.forEach(l => {
        console.log(`${l.id_libro} - ${l.titulo} (${l.autor}) - Disponible: ${l.disponible}`);
    });
    return this.libros;
    }    


    /// Gestion de USUARIOS

    registrarusuario(usuario:usuario):void{
        this.usuarios.push(usuario);
        console.log("usuario encontrado correctamente");
    }

    buscarusuario(id_usuario:string):usuario | undefined{
        return this.usuarios.find(usuarios => usuarios.id_usuario === id_usuario);
        
    }
    listarusuario(): usuario[] {
    console.log("lista de usuarios");
    this.usuarios.forEach(u => {
        console.log(`${u.id_usuario}- ${u.nombre} - ${u.correo} - ${u.telefono}`);
    });
    return this.usuarios;
}

    // gestion de PRESTAMOS

    prestarlibro(id_libro:string,id_usuario:string):void{
        const libro = this.libros.find(l => l.id_libro === id_libro);
        const usuario = this.usuarios.find(u => u.id_usuario === id_usuario);

        if(!libro){
            console.log("Libro no encontrado");
            return
        }

        if(!usuario){
            console.log("usuario no encontrado");
            return
        }
        if(!libro.disponible){
            console.log("Libro ya prestado");
        }

        const nuevoPrestamo:prestamo ={
            id: `${libro.id_libro}-${usuario.id_usuario}`,
            libro,
            usuario,
            fechaPrestamo:new Date()
        };

        this.prestamos.push(nuevoPrestamo);
        libro.disponible=false;

        console.log(`Libro "${libro.titulo}" prestado a ${usuario.nombre}`);
    } 
        devolverLibro(id_libro: string): void {

        const prestamo = this.prestamos.find(
            prestamos => prestamos.libro.id_libro === id_libro
        );

        if (!prestamo) {
            console.log("No existe préstamo para este libro");
            return;
        }

        prestamo.libro.disponible = true;

        this.prestamos = this.prestamos.filter(
            p => p.libro.id_libro !== id_libro
        );

        console.log(`Libro "${prestamo.libro.titulo}" devuelto correctamente`);
    }

    listarPrestamos():void {


        this.prestamos.forEach(prestamo => {

            console.log(`
            Libro: ${prestamo.libro.titulo}
            Usuario: ${prestamo.usuario.nombre}
            Fecha: ${prestamo.fechaPrestamo}

            `);

        });
    }







}

const biblioteca1 = new biblioteca();
// Caso 1: Registrar 5 libros y 3 usuarios y mostrar info

const libro1 = biblioteca1.agregarlibro({
  id_libro: "001",
  titulo: "nueva_vida",
  autor: "Robert C. Martin",
  categoria: "Programación",
  subcategoria:"",
  disponible: true,
});

const libro2 = biblioteca1.agregarlibro({
  id_libro: "005",
  titulo: "The Pragmatic Programmer",
  autor: "Andrew Hunt",
  categoria: "Programación",
  subcategoria:"",
  disponible: true,
});

const libro3 = biblioteca1.agregarlibro({
  id_libro: "004",
  titulo: "Design Patterns",
  autor: "Erich Gamma",
  categoria: "Arquitectura",
  subcategoria:"",
  disponible: true,
});

const libro4 = biblioteca1.agregarlibro({

  id_libro:"0009",
  titulo: "Refactoring",
  autor: "Martin Fowler",
  categoria: "Arquitectura",
  subcategoria:"",
  disponible: true,
});

const libro5 = biblioteca1.agregarlibro({
  id_libro:"005",
  titulo: "Domain-Driven Design",
  autor: "Eric Evans",
  categoria: "Arquitectura",
  subcategoria:"",
  disponible: true,
});

const usuario1 = biblioteca1.registrarusuario({
  id_usuario: "002",
  nombre: "María López",
  correo: "maria.lopez@email.com",
  telefono: "555-0101",
});

const usuario2 = biblioteca1.registrarusuario({
  id_usuario:"003",
  nombre: "Carlos Pérez",
  correo: "carlos.perez@email.com",
  telefono: "555-0202",
});

const usuario3 = biblioteca1.registrarusuario({
  id_usuario:"004",
  nombre: "Ana Gómez",
  correo: "ana.gomez@email.com",
  telefono: "555-0303",
});

console.log("Caso 1: Libros almacenados");
biblioteca1.listarLibros()

console.log("Caso 1: Usuarios almacenados");
console.log(biblioteca1.listarusuario());

// Caso 2: Realizar un préstamo

try {
  const libronueva_vida = biblioteca1.buscarlibro("Clean Code");
  if (!libronueva_vida) throw new Error("No se encontró el libro nuevo.");

  

  console.log(" Caso 2: Préstamo realizado");
  console.log("Libro después del préstamo:", biblioteca1.listarLibros().find(l => l.id_libro === libronueva_vida.id_libro));
} catch (e) {
  console.log("Error en Caso 2:", (e as Error).message);
}

// Caso 3: Intentar prestar nuevamente el mismo libro
try {
  const libronueva_vida = biblioteca1.buscarlibro("Clean Code");
  if (!libronueva_vida) throw new Error("No se encontró el libro Clean Code.");

  console.log("Esto NO debería imprimirse (porque el libro ya está prestado).");
} catch (e) {
  console.log("\n=== Caso 3: Error esperado al prestar nuevamente ===");
  console.log("Mensaje:", (e as Error).message);
}

// Caso 4: Realizar una devolución
try {
  const libronuevo = biblioteca1.buscarlibro("Clean Code");
  if (!libronuevo) throw new Error("No se encontró el libro Clean Code.");

  

  console.log("\n=== Caso 4: Devolución realizada ===");
  console.log("Libro después de la devolución:", biblioteca1.listarLibros().find(l => l.id_libro === libronuevo.id_libro));
} catch (e) {
  console.log("Error en Caso 4:", (e as Error).message);
}

// Caso 5: Listar todos los préstamos realizados
console.log("\n=== Caso 5: Préstamos realizados ===");
console.log(biblioteca1.listarPrestamos());





