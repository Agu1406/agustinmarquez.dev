package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.List;

/**
 * OBJETIVO: Simula el ciclo de vida de los beans: al arrancar el contenedor se llama a iniciar() de cada bean en orden de registro, y al cerrarlo se llama a destruir() en orden inverso.
 *
 * SOLUCIÓN: El contenedor guarda los beans en una lista. arrancar la recorre hacia delante y cerrar hacia atras, igual que @PostConstruct y @PreDestroy en Spring.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E09_CicloDeVidaBean_Resuelto {
    interface CicloDeVida {
        void iniciar();

        void destruir();
    }

    static class ConexionBaseDatos implements CicloDeVida {
        @Override
        public void iniciar() {
            System.out.println("Conexion abierta");
        }

        @Override
        public void destruir() {
            System.out.println("Conexion cerrada");
        }
    }

    static class CacheMemoria implements CicloDeVida {
        @Override
        public void iniciar() {
            System.out.println("Cache cargada");
        }

        @Override
        public void destruir() {
            System.out.println("Cache vaciada");
        }
    }

    static class Contenedor {
        private final List<CicloDeVida> beans = new ArrayList<>();

        void registrar(CicloDeVida bean) {
            beans.add(bean);
        }

        void arrancar() {
            int posicion;

            for (posicion = 0; posicion < beans.size(); posicion++) {
                beans.get(posicion).iniciar();
            }
        }

        void cerrar() {
            int posicion;

            for (posicion = beans.size() - 1; posicion >= 0; posicion--) {
                beans.get(posicion).destruir();
            }
        }
    }

    public static void main(String[] args) {
        Contenedor contenedor;

        contenedor = new Contenedor();
        contenedor.registrar(new ConexionBaseDatos());
        contenedor.registrar(new CacheMemoria());

        System.out.println("Arrancando");
        contenedor.arrancar();
        System.out.println("\nCerrando");
        contenedor.cerrar();
    }
}
