package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase Informe con un Formateador opcional inyectado por setter. Sin formateador devuelve el texto tal cual; con formateador lo transforma a mayusculas.
 *
 * SOLUCIÓN: El campo formateador empieza en null. El setter lo asigna. generar comprueba si hay formateador antes de usarlo, porque la dependencia es opcional.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_InyeccionSetter_Resuelto {
    interface Formateador {
        String dar(String texto);
    }

    static class FormateadorMayusculas implements Formateador {
        @Override
        public String dar(String texto) {
            return texto.toUpperCase();
        }
    }

    static class Informe {
        private Formateador formateador;

        void setFormateador(Formateador formateador) {
            this.formateador = formateador;
        }

        String generar(String texto) {
            if (formateador == null) {
                return texto;
            }
            return formateador.dar(texto);
        }
    }

    public static void main(String[] args) {
        Informe informe;

        informe = new Informe();
        System.out.println("Sin formateador: " + informe.generar("resumen del trimestre"));

        informe.setFormateador(new FormateadorMayusculas());
        System.out.println("Con formateador: " + informe.generar("resumen del trimestre"));
    }
}
