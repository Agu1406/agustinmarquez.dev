package ev3.ut8_frameworksspring.u02repaso.ejercicios.resueltos;

import java.util.Properties;

/**
 * OBJETIVO: Crea una clase Configuracion que lea valores de un Properties, con valor por defecto si la clave no existe. Anade getEntero, que devuelva el valor por defecto si el texto no es un numero valido.
 *
 * SOLUCIÓN: getProperty(clave, porDefecto) cubre la clave que falta. getEntero captura NumberFormatException y devuelve el valor por defecto, como haria un @Value con valor por defecto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ValorDePropiedad_Resuelto {
    static class Configuracion {
        private final Properties propiedades = new Properties();

        Configuracion() {
            propiedades.setProperty("app.nombre", "Agenda de aula");
            propiedades.setProperty("servidor.puerto", "8080");
            propiedades.setProperty("servidor.hilos", "muchos");
        }

        String get(String clave, String porDefecto) {
            return propiedades.getProperty(clave, porDefecto);
        }

        int getEntero(String clave, int porDefecto) {
            String texto;

            texto = propiedades.getProperty(clave);
            if (texto == null) {
                return porDefecto;
            }
            try {
                return Integer.parseInt(texto.trim());
            } catch (NumberFormatException ex) {
                return porDefecto;
            }
        }
    }

    public static void main(String[] args) {
        Configuracion configuracion;

        configuracion = new Configuracion();

        System.out.println("Nombre: " + configuracion.get("app.nombre", "sin nombre"));
        System.out.println("Idioma (falta, usa defecto): " + configuracion.get("app.idioma", "es"));
        System.out.println("Puerto: " + configuracion.getEntero("servidor.puerto", 80));
        System.out.println("Hilos (no numerico, usa defecto): " + configuracion.getEntero("servidor.hilos", 4));
        System.out.println("Timeout (falta, usa defecto): " + configuracion.getEntero("servidor.timeout", 30));
    }
}
