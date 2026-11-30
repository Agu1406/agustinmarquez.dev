package ev1.ut2_controlflujometodos.u02condicionales.ejercicios.resueltos;

/**
 * OBJETIVO: Con el anio 2024, usa un if para mostrar Puede ser bisiesto si es divisible entre 4.
 *
 *
 * SOLUCIÓN: {@code anio % 4 == 0} escribe Puede ser bisiesto. Esta comprobacion no mira los siglos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/04/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_BisiestoSimple_Resuelto {
    public static void main(String[] args) {
        int anio = 2024;
        if (anio % 4 == 0) {
            System.out.println("Puede ser bisiesto");
        }
    }
}
