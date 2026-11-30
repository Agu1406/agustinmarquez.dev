package ev1.ut2_controlflujometodos.u05repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Con un while recorre los colores {rojo, amarillo, verde, rojo} y muestra la accion de cada uno con switch: Detenerse, Precaucion o Avanzar.
 *
 * SOLUCIÓN: Un while recorre el array de colores por posicion; un switch sobre el texto muestra la accion y el default marca un color desconocido.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E30_WhileConSwitchSemaforo_Resuelto {

    public static void main(String[] args) {
        String[] colores;
        int posicion;

        colores = new String[] {"rojo", "amarillo", "verde", "rojo"};
        posicion = 0;

        while (posicion < colores.length) {
            switch (colores[posicion]) {
                case "rojo" -> System.out.println("Detenerse");
                case "amarillo" -> System.out.println("Precaucion");
                case "verde" -> System.out.println("Avanzar");
                default -> System.out.println("Color desconocido");
            }
            posicion++;
        }
    }
}
