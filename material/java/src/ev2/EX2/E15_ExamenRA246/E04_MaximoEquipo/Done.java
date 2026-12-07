package ev2.EX2.E15_ExamenRA246.E04_MaximoEquipo;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: indice del maximo de puntos; -1 si vacio.
 *
 * SOLUCION: recorrer con &gt;; null o length 0 -> -1.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static int indiceMaximo(JugadorHecho[] equipo) {
        int posicion;
        int indiceMaximo;

        if (equipo == null || equipo.length == 0) {
            return -1;
        }
        indiceMaximo = 0;
        for (posicion = 1; posicion < equipo.length; posicion++) {
            if (equipo[posicion].puntos > equipo[indiceMaximo].puntos) {
                indiceMaximo = posicion;
            }
        }
        return indiceMaximo;
    }

    public static void check(JugadorHecho[] equipo, int expected, String etiqueta) {
        int result;
        String verdict;

        result = indiceMaximo(equipo);
        verdict = result == expected ? "OK" : "ERRO";
        System.out.println("indiceMaximo " + etiqueta + " -> " + result
                + " [" + verdict + "]");
    }

    public static void main(String[] args) {
        check(new JugadorHecho[] {
                new JugadorHecho("A", 12),
                new JugadorHecho("B", 25),
                new JugadorHecho("C", 8)
        }, 1, "[12,25,8]");
        check(new JugadorHecho[0], -1, "vacio");
    }
}

class JugadorHecho {
    String nombre;
    int puntos;

    JugadorHecho(String nombre, int puntos) {
        this.nombre = nombre;
        this.puntos = puntos;
    }
}
