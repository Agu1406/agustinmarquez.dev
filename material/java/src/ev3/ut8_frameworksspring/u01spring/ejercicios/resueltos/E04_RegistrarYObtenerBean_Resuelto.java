package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

import java.util.HashMap;
import java.util.Map;

/**
 * OBJETIVO: Crea un contenedor con un Map que registre beans por nombre y los devuelva con su tipo. Si el nombre no existe, debe lanzar IllegalStateException. Registra un bean Registro y pide uno que no existe.
 *
 * SOLUCIÓN: El contenedor guarda los objetos en un HashMap. obtener busca el nombre, lanza excepcion si no esta y devuelve el bean convertido con Class.cast.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_RegistrarYObtenerBean_Resuelto {
    static class Registro {
        String anotar(String mensaje) {
            return "[LOG] " + mensaje;
        }
    }

    static class Contenedor {
        private final Map<String, Object> beans = new HashMap<>();

        void registrar(String nombre, Object bean) {
            beans.put(nombre, bean);
        }

        <T> T obtener(String nombre, Class<T> tipo) {
            Object bean;

            bean = beans.get(nombre);
            if (bean == null) {
                throw new IllegalStateException("No existe el bean '" + nombre + "'");
            }
            return tipo.cast(bean);
        }
    }

    public static void main(String[] args) {
        Contenedor contenedor;
        Registro registro;

        contenedor = new Contenedor();
        contenedor.registrar("registro", new Registro());

        registro = contenedor.obtener("registro", Registro.class);
        System.out.println(registro.anotar("Contenedor listo"));

        try {
            contenedor.obtener("correo", Registro.class);
        } catch (IllegalStateException ex) {
            System.out.println("Error: " + ex.getMessage());
        }
    }
}
