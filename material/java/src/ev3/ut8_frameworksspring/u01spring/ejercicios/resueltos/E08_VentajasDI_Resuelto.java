package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Lista tres ventajas de la inyeccion de dependencias con un ejemplo minimo en codigo.
 *
 * SOLUCIÓN: ServicioPedidos recibe Notificador por constructor (inyeccion). Se comparan el uso
 * directo de EmailNotificador con la abstraccion, y se resumen las ventajas por consola.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_VentajasDI_Resuelto {

    interface Notificador {
        void enviar(String mensaje);
    }

    static class EmailNotificador implements Notificador {

        @Override
        public void enviar(String mensaje) {
            System.out.println("[email] " + mensaje);
        }
    }

    static class ServicioPedidos {
        private final Notificador notificador;

        ServicioPedidos(Notificador notificador) {
            this.notificador = notificador;
        }

        void confirmarPedido(String idPedido) {
            notificador.enviar("Pedido " + idPedido + " confirmado");
        }
    }

    public static void main(String[] args) {
        Notificador canal;
        ServicioPedidos servicio;

        canal = new EmailNotificador();
        servicio = new ServicioPedidos(canal);
        servicio.confirmarPedido("P-42");

        System.out.println("[1] - Tests: puedes inyectar un Notificador falso sin enviar correos reales.");
        System.out.println("[2] - Acoplamiento: ServicioPedidos no conoce EmailNotificador, solo Notificador.");
        System.out.println("[3] - Configuracion: en Spring eliges la implementacion en un solo sitio.");
    }
}