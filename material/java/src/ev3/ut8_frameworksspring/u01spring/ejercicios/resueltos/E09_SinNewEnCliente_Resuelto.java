package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: El cliente no hace new del servicio: lo pide al mapa.
 *
 * SOLUCIÓN: Contenedor Map; cliente solo get.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_SinNewEnCliente_Resuelto {
    public static void main(String[] args) {
        java.util.Map<String, Object> contenedor = new java.util.HashMap<>();
        contenedor.put("eco", new Eco());
        Eco eco = (Eco) contenedor.get("eco");
        eco.decir("sin new en el cliente");
    }

    static class Eco {
        void decir(String texto) {
            System.out.println(texto);
        }
    }
}
