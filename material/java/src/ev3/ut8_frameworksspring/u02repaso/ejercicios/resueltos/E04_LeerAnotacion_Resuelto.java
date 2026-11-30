package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;

/**
 * OBJETIVO: Crea tu propia anotacion @Componente (visible en tiempo de ejecucion) y aplicala a dos de tres clases. Con reflexion, comprueba cual de las tres esta marcada.
 *
 * SOLUCIÓN: La anotacion lleva @Retention(RUNTIME) para poder leerse en ejecucion. isAnnotationPresent devuelve true solo en las clases marcadas, que es lo que hace el escaneo de Spring con @Component.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_LeerAnotacion_Resuelto {
    @Retention(RetentionPolicy.RUNTIME)
    @interface Componente {
    }

    @Componente
    static class ServicioCorreo {
    }

    @Componente
    static class ServicioInformes {
    }

    static class ClaseSuelta {
    }

    public static void main(String[] args) {
        Class<?>[] clases;

        clases = new Class<?>[] {ServicioCorreo.class, ServicioInformes.class, ClaseSuelta.class};

        for (Class<?> clase : clases) {
            System.out.println(clase.getSimpleName() + " es componente: " + clase.isAnnotationPresent(Componente.class));
        }
    }
}
