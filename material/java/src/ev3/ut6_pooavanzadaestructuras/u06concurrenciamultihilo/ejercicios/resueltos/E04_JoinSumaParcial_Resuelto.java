package ev3.ut6_pooavanzadaestructuras.u06concurrenciamultihilo.ejercicios.resueltos;

/**
 * OBJETIVO: Rellena un array con los numeros del 1 al 100. Dos hilos suman cada uno una mitad.
 * El hilo principal espera con join y muestra la suma total, que debe ser 5050.
 *
 * SOLUCIÓN: Una clase Runnable SumaRango guarda su resultado parcial. Tras join de ambos hilos
 * el principal suma los dos parciales sin riesgo de carrera.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_JoinSumaParcial_Resuelto {

    static class SumaRango implements Runnable {
        private final int[] datos;
        private final int desde;
        private final int hasta;
        private long resultado;

        SumaRango(int[] datos, int desde, int hasta) {
            this.datos = datos;
            this.desde = desde;
            this.hasta = hasta;
        }

        @Override
        public void run() {
            int indice;

            resultado = 0;
            for (indice = desde; indice < hasta; indice++) {
                resultado += datos[indice];
            }
        }

        long getResultado() {
            return resultado;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        int[] datos;
        SumaRango primeraMitad;
        SumaRango segundaMitad;
        Thread hiloUno;
        Thread hiloDos;
        int indice;

        datos = new int[100];
        for (indice = 0; indice < datos.length; indice++) {
            datos[indice] = indice + 1;
        }

        primeraMitad = new SumaRango(datos, 0, 50);
        segundaMitad = new SumaRango(datos, 50, 100);
        hiloUno = new Thread(primeraMitad);
        hiloDos = new Thread(segundaMitad);
        hiloUno.start();
        hiloDos.start();
        hiloUno.join();
        hiloDos.join();

        System.out.println("Suma total: " + (primeraMitad.getResultado() + segundaMitad.getResultado()));
    }
}
