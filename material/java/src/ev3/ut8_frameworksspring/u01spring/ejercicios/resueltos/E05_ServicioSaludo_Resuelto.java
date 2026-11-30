package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Crea un servicio de saludo y usalo desde main.
 *
 * SOLUCIÓN: Clase estatica con metodo texto().
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_ServicioSaludo_Resuelto {
    public static void main(String[] args) {
        ServicioSaludo saludo = new ServicioSaludo("Hola DAM");
        System.out.println(saludo.texto());
    }

    static class ServicioSaludo {
        private final String mensaje;

        ServicioSaludo(String mensaje) {
            this.mensaje = mensaje;
        }

        String texto() {
            return mensaje;
        }
    }
}
