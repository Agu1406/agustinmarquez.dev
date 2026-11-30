package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Parte de Daniel, guarda una copia de la referencia y usa += para anadir un espacio
 * y Masso. Muestra la variable y la copia para comprobar que el texto original no se ha
 * modificado.
 *
 * SOLUCIÓN: += no cambia el objeto original: crea un String nuevo y la variable pasa a apuntar
 * a el. La copia sigue apuntando a Daniel.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_MasIgualCreaNuevo_Resuelto {
    public static void main(String[] args) {
        String nombre = "Daniel";
        String antiguo = nombre;

        nombre += " Masso";
        System.out.println("nombre: " + nombre);
        System.out.println("antiguo: " + antiguo);
        System.out.println("Son el mismo objeto: " + (nombre == antiguo));
    }
}
