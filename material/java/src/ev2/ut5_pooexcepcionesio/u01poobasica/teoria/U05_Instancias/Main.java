package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U05_Instancias;

/**
 * Cada objeto guarda su propio estado: si cambias un atributo en una instancia,
 * las demás no se enteran. Lo que se comparte es la clase (el código), no los
 * valores.
 *
 * Un objeto puede guardar otro objeto (composición): el {@link Coche} tiene un
 * {@link Contador} de kilómetros; cada coche avanza el suyo.
 *
 * Si queremos ver un objeto en consola de forma legible, sobrescribimos
 * {@code toString} con {@code @Override}.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, de
 * E01 a E10.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio
 *      GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {
    public static void main(String[] args) {
        Contador contador1;
        Contador contador2;
        Coche coche1;
        Coche coche2;

        // 1) Estado propio: dos contadores sueltos.
        contador1 = new Contador();
        contador2 = new Contador();
        contador1.incrementar();
        contador1.incrementar();
        contador2.incrementar();
        System.out.println("contador1 = " + contador1.valor + ", contador2 = " + contador2.valor);

        // 2) Composición: cada coche tiene su propio Contador de kilómetros.
        coche1 = new Coche("Seat", "Rojo", 180);
        coche2 = new Coche("Ford", "Azul", 200);
        coche1.avanzar();
        coche1.avanzar();
        coche2.avanzar();
        System.out.println(coche1);
        System.out.println(coche2);
    }
}
