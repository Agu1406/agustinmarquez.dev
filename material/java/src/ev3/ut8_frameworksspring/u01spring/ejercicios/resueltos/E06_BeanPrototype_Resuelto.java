package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

import java.util.function.Supplier;

/**
 * OBJETIVO: Haz que el contenedor cree una instancia nueva en cada peticion (alcance prototype). Comprueba con == y con un contador de instancias creadas.
 *
 * SOLUCIÓN: obtener llama a la fabrica cada vez y no guarda nada. Tres peticiones dan tres objetos distintos y el contador llega a 3.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_BeanPrototype_Resuelto {
    static class Ticket {
        static int creados = 0;
        private final int numero;

        Ticket() {
            creados++;
            numero = creados;
        }

        int getNumero() {
            return numero;
        }
    }

    static class ContenedorPrototype {
        private final Supplier<Ticket> fabrica;

        ContenedorPrototype(Supplier<Ticket> fabrica) {
            this.fabrica = fabrica;
        }

        Ticket obtener() {
            return fabrica.get();
        }
    }

    public static void main(String[] args) {
        ContenedorPrototype contenedor;
        Ticket primero;
        Ticket segundo;
        Ticket tercero;

        contenedor = new ContenedorPrototype(Ticket::new);
        primero = contenedor.obtener();
        segundo = contenedor.obtener();
        tercero = contenedor.obtener();

        System.out.println("Primero == segundo: " + (primero == segundo));
        System.out.println("Numeros: " + primero.getNumero() + ", " + segundo.getNumero() + ", " + tercero.getNumero());
        System.out.println("Instancias creadas: " + Ticket.creados);
    }
}
