package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

/**
 * OBJETIVO: Crea objetos sin usar new en el punto de uso: a partir de una Class<?> obten su constructor sin parametros y llama a newInstance. Hazlo con dos implementaciones de la interfaz Saludo.
 *
 * SOLUCIÓN: getDeclaredConstructor() devuelve el constructor vacio y newInstance() crea el objeto. Se usa un metodo generico crear que reciba la clase, igual que hace un contenedor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_InstanciarPorReflexion_Resuelto {
    interface Saludo {
        String decir();
    }

    static class SaludoEspanol implements Saludo {
        @Override
        public String decir() {
            return "Hola, mundo";
        }
    }

    static class SaludoIngles implements Saludo {
        @Override
        public String decir() {
            return "Hello, world";
        }
    }

    static <T> T crear(Class<T> clase) {
        try {
            return clase.getDeclaredConstructor().newInstance();
        } catch (ReflectiveOperationException ex) {
            throw new IllegalStateException("No se pudo crear " + clase.getSimpleName(), ex);
        }
    }

    public static void main(String[] args) {
        Saludo espanol;
        Saludo ingles;

        espanol = crear(SaludoEspanol.class);
        ingles = crear(SaludoIngles.class);

        System.out.println(espanol.decir());
        System.out.println(ingles.decir());
    }
}
