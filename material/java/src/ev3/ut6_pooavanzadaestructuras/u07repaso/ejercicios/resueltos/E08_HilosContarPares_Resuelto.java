package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

import java.util.concurrent.atomic.AtomicInteger;

/**
 * OBJETIVO: Dos hilos recorren cada uno una mitad de un array de 1 a 20 y cuentan los pares en
 * un AtomicInteger compartido. El principal espera y muestra el total, que debe ser 10.
 *
 * SOLUCIÓN: Cada hilo recorre su rango con un for e incrementa el AtomicInteger solo si el
 * numero es par. join garantiza que el principal lee el total ya completo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_HilosContarPares_Resuelto {

    public static void main(String[] args) throws InterruptedException {
        int[] datos;
        AtomicInteger pares;
        Thread primeraMitad;
        Thread segundaMitad;
        int indice;

        datos = new int[20];
        pares = new AtomicInteger(0);
        for (indice = 0; indice < datos.length; indice++) {
            datos[indice] = indice + 1;
        }

        primeraMitad = new Thread(() -> {
            int posicion;

            for (posicion = 0; posicion < 10; posicion++) {
                if (datos[posicion] % 2 == 0) {
                    pares.incrementAndGet();
                }
            }
        });
        segundaMitad = new Thread(() -> {
            int posicion;

            for (posicion = 10; posicion < 20; posicion++) {
                if (datos[posicion] % 2 == 0) {
                    pares.incrementAndGet();
                }
            }
        });

        primeraMitad.start();
        segundaMitad.start();
        primeraMitad.join();
        segundaMitad.join();

        System.out.println("Numeros pares: " + pares.get());
    }
}
