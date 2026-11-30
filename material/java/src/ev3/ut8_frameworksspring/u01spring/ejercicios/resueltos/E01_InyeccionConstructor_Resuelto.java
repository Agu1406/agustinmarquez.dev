package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la interfaz Saludador con dos implementaciones (formal e informal) y la clase Recepcion, que recibe el Saludador por constructor. Desde main, crea dos recepciones con saludos distintos.
 *
 * SOLUCIÓN: Recepcion guarda el Saludador en un campo final y lo usa en recibir. Quien crea la Recepcion decide la implementacion; la clase no hace new de ninguna.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_InyeccionConstructor_Resuelto {
    interface Saludador {
        String saludar(String nombre);
    }

    static class SaludoFormal implements Saludador {
        @Override
        public String saludar(String nombre) {
            return "Buenos dias, " + nombre + ". Bienvenido.";
        }
    }

    static class SaludoInformal implements Saludador {
        @Override
        public String saludar(String nombre) {
            return "Hola " + nombre + ", pasa!";
        }
    }

    static class Recepcion {
        private final Saludador saludador;

        Recepcion(Saludador saludador) {
            this.saludador = saludador;
        }

        String recibir(String visitante) {
            return saludador.saludar(visitante);
        }
    }

    public static void main(String[] args) {
        Recepcion recepcionFormal;
        Recepcion recepcionInformal;

        recepcionFormal = new Recepcion(new SaludoFormal());
        recepcionInformal = new Recepcion(new SaludoInformal());

        System.out.println(recepcionFormal.recibir("Marta"));
        System.out.println(recepcionInformal.recibir("Marta"));
    }
}
