package ev2.EX2.E15_ExamenRA246.E03_CopiaEquipo;

import java.util.Arrays;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: copia superficial vs profunda de Jugador[].
 *
 * SOLUCION: copyOf vs new Jugador por elemento.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static JugadorHecho[] copiaSuperficial(JugadorHecho[] origen) {
        return Arrays.copyOf(origen, origen.length);
    }

    public static JugadorHecho[] copiaProfunda(JugadorHecho[] origen) {
        JugadorHecho[] copia;
        int posicion;

        copia = new JugadorHecho[origen.length];
        for (posicion = 0; posicion < origen.length; posicion++) {
            copia[posicion] = new JugadorHecho(origen[posicion].nombre,
                    origen[posicion].puntos);
        }
        return copia;
    }

    public static void main(String[] args) {
        JugadorHecho[] origen;
        JugadorHecho[] superficial;
        JugadorHecho[] profunda;
        String verdict;

        origen = new JugadorHecho[] {new JugadorHecho("Ana", 10)};
        superficial = copiaSuperficial(origen);
        profunda = copiaProfunda(origen);
        origen[0].puntos = 99;

        verdict = superficial[0].puntos == 99 ? "OK" : "ERRO";
        System.out.println("superficial comparte -> "
                + (superficial[0].puntos == 99) + " [" + verdict + "]");

        verdict = profunda[0].puntos == 10 ? "OK" : "ERRO";
        System.out.println("profunda aislada -> "
                + (profunda[0].puntos == 10) + " [" + verdict + "]");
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
