package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Jugador}. Su constructor recibe {@code nombre} y
 * {@code edad} y fija solo por dentro {@code online = false}, {@code saldo = 0.0} y
 * {@code nivel = 1}. Crea un jugador, ponlo online y muestra todos sus datos.
 *
 * SOLUCIÓN: No todos los atributos tienen que llegar por parámetro. El constructor pone
 * los valores iniciales fijos y después el programa los cambia con el operador punto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E14_ConstructorValoresPorDefecto_Resuelto {

    static class Jugador {
        String nombre;
        int edad;
        boolean online;
        double saldo;
        int nivel;

        Jugador(String nombre, int edad) {
            this.nombre = nombre;
            this.edad = edad;
            this.online = false;
            this.saldo = 0.0;
            this.nivel = 1;
        }
    }

    public static void main(String[] args) {
        Jugador jugador = new Jugador("Diego", 19);

        jugador.online = true;

        System.out.println("Nombre: " + jugador.nombre);
        System.out.println("Edad: " + jugador.edad);
        System.out.println("Online: " + jugador.online);
        System.out.println("Saldo: " + jugador.saldo);
        System.out.println("Nivel: " + jugador.nivel);
    }
}
