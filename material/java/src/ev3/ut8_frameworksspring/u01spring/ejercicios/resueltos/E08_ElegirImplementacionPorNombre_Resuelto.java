package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

import java.util.HashMap;
import java.util.Map;

/**
 * OBJETIVO: Registra tres implementaciones de la interfaz MetodoPago con un nombre cada una (tarjeta, bizum, transferencia) y elige una por nombre. Si el nombre no existe, debe fallar con un mensaje claro.
 *
 * SOLUCIÓN: El mapa nombre a implementacion hace de qualifier (como @Qualifier en Spring). La Tienda recibe el mapa y busca el nombre pedido.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ElegirImplementacionPorNombre_Resuelto {
    interface MetodoPago {
        String pagar(double importe);
    }

    static class PagoTarjeta implements MetodoPago {
        @Override
        public String pagar(double importe) {
            return "Pagado con tarjeta: " + importe;
        }
    }

    static class PagoBizum implements MetodoPago {
        @Override
        public String pagar(double importe) {
            return "Pagado con bizum: " + importe;
        }
    }

    static class PagoTransferencia implements MetodoPago {
        @Override
        public String pagar(double importe) {
            return "Pagado con transferencia: " + importe;
        }
    }

    static class Tienda {
        private final Map<String, MetodoPago> metodos;

        Tienda(Map<String, MetodoPago> metodos) {
            this.metodos = metodos;
        }

        String cobrar(String nombreMetodo, double importe) {
            MetodoPago metodo;

            metodo = metodos.get(nombreMetodo);
            if (metodo == null) {
                throw new IllegalArgumentException("Metodo de pago desconocido: " + nombreMetodo);
            }
            return metodo.pagar(importe);
        }
    }

    public static void main(String[] args) {
        Map<String, MetodoPago> metodos;
        Tienda tienda;
        String[] pruebas;

        metodos = new HashMap<>();
        metodos.put("tarjeta", new PagoTarjeta());
        metodos.put("bizum", new PagoBizum());
        metodos.put("transferencia", new PagoTransferencia());
        tienda = new Tienda(metodos);
        pruebas = new String[] {"bizum", "tarjeta", "efectivo"};

        for (String prueba : pruebas) {
            try {
                System.out.println(tienda.cobrar(prueba, 49.90));
            } catch (IllegalArgumentException ex) {
                System.out.println("Error: " + ex.getMessage());
            }
        }
    }
}
