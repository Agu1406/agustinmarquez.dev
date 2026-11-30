package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

import java.lang.reflect.Constructor;

/**
 * OBJETIVO: Crea un contenedor que, con reflexion, lea los parametros del constructor de una clase y cree cada dependencia de forma recursiva. Prueba con la cadena Informe depende de Estadistica, que depende de Datos.
 *
 * SOLUCIÓN: obtener toma el primer constructor, pide con obtener cada tipo de parametro y llama a newInstance con esos argumentos. Es el autowiring por constructor de Spring.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_AutowireConstructor_Resuelto {
    static class Datos {
        int[] notas() {
            return new int[] {6, 8, 9, 7};
        }
    }

    static class Estadistica {
        private final Datos datos;

        Estadistica(Datos datos) {
            this.datos = datos;
        }

        double media() {
            int suma;

            suma = 0;
            for (int nota : datos.notas()) {
                suma += nota;
            }
            return (double) suma / datos.notas().length;
        }
    }

    static class Informe {
        private final Estadistica estadistica;

        Informe(Estadistica estadistica) {
            this.estadistica = estadistica;
        }

        String resumen() {
            return "Nota media: " + estadistica.media();
        }
    }

    static class Contenedor {
        <T> T obtener(Class<T> tipo) {
            Constructor<?> constructor;
            Class<?>[] tiposParametros;
            Object[] argumentos;
            int posicion;

            try {
                constructor = tipo.getDeclaredConstructors()[0];
                constructor.setAccessible(true);
                tiposParametros = constructor.getParameterTypes();
                argumentos = new Object[tiposParametros.length];
                for (posicion = 0; posicion < tiposParametros.length; posicion++) {
                    argumentos[posicion] = obtener(tiposParametros[posicion]);
                }
                return tipo.cast(constructor.newInstance(argumentos));
            } catch (ReflectiveOperationException ex) {
                throw new IllegalStateException("No se pudo crear " + tipo.getSimpleName(), ex);
            }
        }
    }

    public static void main(String[] args) {
        Contenedor contenedor;
        Informe informe;

        contenedor = new Contenedor();
        informe = contenedor.obtener(Informe.class);

        System.out.println(informe.resumen());
    }
}
