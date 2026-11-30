package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Crea dos String, Juan y Perez, concatenalos con un espacio y muestra Nombre
 * completo: y Hola, con el resultado.
 *
 * SOLUCIÓN: nombre y apellido se unen con + y un espacio en medio. Se guarda el resultado en
 * una variable nueva y se imprime dos veces.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_CrearYConcatenarStrings_Resuelto {
    public static void main(String[] args) {
        String nombre = "Juan";
        String apellido = "Perez";
        String nombreCompleto;

        nombreCompleto = nombre + " " + apellido;
        System.out.println("Nombre completo: " + nombreCompleto);
        System.out.println("Hola, " + nombreCompleto);
    }
}
