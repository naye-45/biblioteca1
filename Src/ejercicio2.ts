interface  libro{
    id_libro:string;
    titulo:string;
    autor:string;
    categoria:string;
    subcategoria:String
    disponible:boolean;

    agregarlibro():void;
    eliminarlibro():void;
    buscarlibro():undefined;
    listarlibro():void;


    
}
class libros {
    protected libro:libro[]=[];
    id_libro:string;
    titulo:string;
    autor:string;
    categoria:string;
    subcategoria:String
    disponible:boolean;

    constructor( id_libro:string,titulo:string, autor:string,categoria:string,
    disponible:boolean,subcategoria:string){
        this.id_libro=id_libro;
        this.titulo=titulo;
        this.autor=autor;
        this.categoria=categoria;
        this.disponible=disponible;
        this.subcategoria=subcategoria
    }
    agregarlibro(libro:libro):void{
        this.libro.push(libro);
        console.log("Libro agregado correctamente ");
    }
     eliminarlibro(id_libro:string):void{
        this.libro=this.libro.filter(
            libro => libro.id_libro !== id_libro
        );

        console.log("Libro eliminado")
    }

    buscarlibro(titulo:string):libro | undefined{
        return this.libro.find(libro=> libro.titulo === titulo);

        

    }

    listarlibro():void{
        this.libro.forEach(libro => {
            console.log(`
                id_libro:${libro.id_libro}
                titulo:${libro.titulo}
                autor:${libro.autor}
                categoria:${libro.categoria}
                disponible:${libro.disponible}
                `
                
            );
        });
    }

}
//  INTERFACE USUARIO 

interface usuario{
    id_usuario:string;
    nombre:string;
    correo:string;
    telefono:string;

    registrarusuario():void;
    buscarusuario():undefined;
    listarusuario():void;



}

// CLASE DE USUARIO 

class usuarios{
    private usuario:usuario[]=[];
    id_usuario:string;
    nombre:string;
    correo:string;
    telefono:string;

    constructor(id_usuario:string,nombre:string, correo:string,telefono:string){
        this.id_usuario=id_usuario;
        this.nombre=nombre;
        this.correo=correo;
        this.telefono=telefono
    }

    registrarusuario(usuario:usuario):void{
        this.usuario.push(usuario);
        console.log("Usuario registrado correctamente");
    }

    buscarusuario(id_usuario:string): usuario | undefined{
        return this.usuario.find(usuario => usuario.id_usuario === id_usuario)
    }
    listarUsuarios(): void {


      console.log(" LISTA DE USUARIOS ");

        this.usuario.forEach(usuario => {

            console.log(`
                ID: ${usuario.id_usuario}
                nombre:${usuario.nombre}
                correo:${usuario.correo}
                telefono:${usuario.telefono}
           

            `);

        });
    }
}
 

// CLASE PRESTAMO

class prestamos {
    private prestamo:prestamo[]=[];

    libro: libro;
    usuario: usuario;
    fechaPrestamo: Date;

    constructor(libro: libro, usuario: usuario) {
        this.libro = libro;
        this.usuario = usuario;
        this.fechaPrestamo = new Date();
    }

    prestarLibro(id_libro: string, id_usuario: string): void {

        const libro = this.libro.find(
            libro => libro.id_libro === id_libro
        );

        const usuario = this.usuario.find(
            usuario => usuario.id_usuario === id_usuario
        );

        if (!libro) {
            console.log("Libro no encontrado");
            return;
        }

        if (!usuario) {
            console.log("Usuario no encontrado");
            return;
        }

        if (!libro.disponible) {
            console.log("El libro no está disponible");
            return;
        }

        this.prestamo.push(prestamos);
        libro.disponible=false;


        console.log(`Libro "${libro.titulo}" prestado a ${usuario.nombre}`);
    }

    devolverLibro(id_libro: string): void {

        const prestamo = this.prestamo.find(
            prestamo => prestamo.libro.id_libro === id_libro
        );

        if (!prestamo) {
            console.log("No existe préstamo para este libro");
            return;
        }

        prestamo.libro.disponible = true;

        this.prestamo = this.prestamo.filter(
            p => p.libro.id_libro !== id_libro
        );

        console.log(`Libro "${prestamo.libro.titulo}" devuelto correctamente`);
    }

    listarPrestamos():void {


        this.prestamo.forEach(prestamo => {

            console.log(`
            Libro: ${prestamo.libro.titulo}
            Usuario: ${prestamo.usuario.nombre}
            Fecha: ${prestamo.fechaPrestamo}

            `);

        });
    }


}

class biblioteca extends prestamos{
    
}


