package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

import java.util.HashMap;
import java.util.Map;

/**
 * OBJETIVO: Crea un contenedor que asocie un contrato (interfaz) con una implementacion y permita pedir el contrato. Cambia la implementacion de Notificador de SMS a Email registrando otra clase, sin tocar el codigo que lo usa.
 *
 * SOLUCIÓN: Un Map<Class<?>, Object> guarda la implementacion registrada para cada contrato. Quien pide Notificador.class recibe lo que haya registrado en ese momento.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_ContratoEImplementacion_Resuelto {
    interface Notificador {
        String avisar(String mensaje);
    }

    static class NotificadorSms implements Notificador {
        @Override
        public String avisar(String mensaje) {
            return "SMS: " + mensaje;
        }
    }

    static class NotificadorEmail implements Notificador {
        @Override
        public String avisar(String mensaje) {
            return "EMAIL: " + mensaje;
        }
    }

    static class Contenedor {
        private final Map<Class<?>, Object> implementaciones = new HashMap<>();

        <T> void registrar(Class<T> contrato, T implementacion) {
            implementaciones.put(contrato, implementacion);
        }

        <T> T obtener(Class<T> contrato) {
            Object implementacion;

            implementacion = implementaciones.get(contrato);
            if (implementacion == null) {
                throw new IllegalStateException("No hay implementacion de " + contrato.getSimpleName());
            }
            return contrato.cast(implementacion);
        }
    }

    public static void main(String[] args) {
        Contenedor contenedor;
        Notificador notificador;

        contenedor = new Contenedor();

        contenedor.registrar(Notificador.class, new NotificadorSms());
        notificador = contenedor.obtener(Notificador.class);
        System.out.println(notificador.avisar("Clase manana"));

        contenedor.registrar(Notificador.class, new NotificadorEmail());
        notificador = contenedor.obtener(Notificador.class);
        System.out.println(notificador.avisar("Clase manana"));
    }
}
