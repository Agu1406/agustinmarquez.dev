package ev2.ut5_pooexcepcionesio.u01poobasica.teoria;

/**
 * De una misma clase se pueden crear varios objetos. Cada uno es independiente y tiene
 * sus propios valores de atributo.
 *
 * La demo ampliada con varias clases del dominio juego está en
 * {@link U11_EjemploObjetosJuego}, que usa {@link U08_Jugador}, {@link U09_Partida} y
 * {@link U10_Inventario}.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, de E01 a E10.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see U11_EjemploObjetosJuego
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U07_Objetos {

    static class Persona {
        String nombre;
        int edad;
    }

    public static void main(String[] args) {
        Persona ana = new Persona();
        Persona luis = new Persona();

        ana.nombre = "Ana";
        ana.edad = 20;

        luis.nombre = "Luis";
        luis.edad = 24;

        System.out.println(ana.nombre + ", " + ana.edad);
        System.out.println(luis.nombre + ", " + luis.edad);
    }
}
