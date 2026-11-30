package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Parte Juan Perez Garcia por espacios. Pasa el nombre a mayusculas y el ultimo
 * apellido a minusculas, y muestra el resultado.
 *
 * SOLUCIÓN: split separa las tres palabras. partes[0] es el nombre y la ultima posicion es
 * Garcia. Se transforman por separado y se vuelven a unir.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E18_StringComplejo_Resuelto {
    public static void main(String[] args) {
        String nombreCompleto = "Juan Perez Garcia";
        String[] partes;
        String nombreMayusculas;
        String apellidoMinusculas;

        partes = nombreCompleto.split(" ");
        if (partes.length >= 2) {
            nombreMayusculas = partes[0].toUpperCase();
            apellidoMinusculas = partes[partes.length - 1].toLowerCase();
            System.out.println("Resultado: " + nombreMayusculas + " " + apellidoMinusculas);
        } else {
            System.out.println("Hace falta al menos nombre y apellido");
        }
    }
}
