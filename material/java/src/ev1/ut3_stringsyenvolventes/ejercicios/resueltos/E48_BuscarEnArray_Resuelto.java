package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Busca el nombre Marta en el array Ana, Luis, Marta y Pedro comparando con equals.
 * Muestra la posicion donde aparece o un aviso si no esta.
 *
 * SOLUCIÓN: Un while recorre el array hasta encontrar el nombre o llegar al final.
 * posicionEncontrada vale -1 mientras no se ha encontrado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E48_BuscarEnArray_Resuelto {
    public static void main(String[] args) {
        String[] nombres = {"Ana", "Luis", "Marta", "Pedro"};
        String buscado = "Marta";
        int posicion = 0;
        int posicionEncontrada = -1;

        while (posicion < nombres.length && posicionEncontrada == -1) {
            if (nombres[posicion].equals(buscado)) {
                posicionEncontrada = posicion;
            }
            posicion++;
        }
        if (posicionEncontrada >= 0) {
            System.out.println(buscado + " esta en la posicion " + posicionEncontrada);
        } else {
            System.out.println(buscado + " no esta en el array");
        }
    }
}
